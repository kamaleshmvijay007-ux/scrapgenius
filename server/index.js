// ScrapGenius — Cloud Run Backend API (v43)
// Zero-dependency Node.js server implementing:
//   - Server-side exact-paisa settlement math (₹150.00 min, 5%+5% fees, hidden paisa platform fees)
//   - Idempotent order creation & 48h Escrow Hold (blocks double-charges)
//   - Razorpay HMAC-SHA256 signature verification (live when RAZORPAY_KEY_SECRET is set, else safe sandbox)
//   - Developer Control sync & Audit Log endpoints
const http = require('http');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 8080);
const RAZORPAY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';
const DEV_PIN = process.env.DEV_PIN || '2026';
const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';
const SUPABASE_ENABLED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

async function sbInsert(table, row) {
  if (!SUPABASE_ENABLED) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    });
  } catch (_) {
    // Non-fatal fallback: keep in-memory store authoritative if DB is unreachable
  }
}

// In-memory store (synced to Supabase REST tables when SUPABASE_URL & SUPABASE_ANON_KEY are configured)
const orders = new Map();
const idempotency = new Map();
const profiles = new Map();
const posts = new Map();
const auditLogs = [];
const devControls = {
  maintenanceMode: false,
  features: { marketplace: true, auction: true, signups: true, funTree: true, aiCamera: true },
  broadcast: { enabled: false, text: '' },
  globalCmd: null,
  rules: {
    minPriceInr: 150.00,
    buyerFeePct: 5.0,
    sellerFeePct: 5.0,
    buyerPlatformFeeInr: 4.50,
    sellerPlatformFeeInr: 4.50,
    courierBase: { small: 50.00, medium: 90.00, large: 160.00 },
    courierBufferInr: 10.00,
    gatewayFeePct: 2.0,
    greenTaxPct: 0.0,
    nonGreenDefaultTaxPct: 12.0
  },
  scrapRates: {
    paper: 12,
    plastic: 18,
    metal: 32,
    glass: 6,
    ewaste: 45
  },
  referral: {
    enabled: true,
    couponInr: 20,
    rareSeeds: 1,
    minTasksRequired: 1
  }
};

function toPaisa(inr) { return Math.round(Number(inr || 0) * 100); }
function fromPaisa(p) { return Math.round(Number(p || 0)) / 100; }

function logEvent(type, message, orderId = '') {
  const prev = auditLogs.length ? auditLogs[0].hash : 'GENESIS0000';
  const ts = new Date().toISOString();
  const hash = crypto.createHash('sha256').update(`${prev}|${ts}|${type}|${orderId}|${message}`).digest('hex').slice(0, 16);
  auditLogs.unshift({ ts, type, orderId, message, prevHash: prev, hash });
  if (auditLogs.length > 500) auditLogs.length = 500;
  sbInsert('sg_audit_logs', { hash, type, order_id: orderId, message, prev_hash: prev, ts });
}

function calcSettlement({ itemPriceInr, isGreen = true, courierSize = 'small', paymentMethod = 'upi' }) {
  const r = devControls.rules;
  const rawP = toPaisa(itemPriceInr);
  const minP = toPaisa(r.minPriceInr);
  if (rawP < minP) return { minViolation: true, minRequiredInr: r.minPriceInr };
  const buyerFeeP = Math.round(rawP * (r.buyerFeePct / 100));
  const sellerFeeP = Math.round(rawP * (r.sellerFeePct / 100));
  const buyerPlatP = toPaisa(r.buyerPlatformFeeInr);
  const sellerPlatP = toPaisa(r.sellerPlatformFeeInr);
  const taxPct = isGreen ? r.greenTaxPct : r.nonGreenDefaultTaxPct;
  const taxP = Math.round(rawP * (taxPct / 100));
  const cBaseP = toPaisa(r.courierBase[courierSize] || r.courierBase.small);
  const cBufP = toPaisa(r.courierBufferInr);
  const preGwP = rawP + buyerFeeP + buyerPlatP + taxP + cBaseP + cBufP;
  const gwP = (paymentMethod === 'card' || paymentMethod === 'netbanking') ? Math.round(preGwP * (r.gatewayFeePct / 100)) : 0;
  const buyerTotalP = preGwP + gwP;
  const sellerPayoutP = Math.max(0, rawP - sellerFeeP - sellerPlatP);
  const devProfitP = buyerFeeP + sellerFeeP + buyerPlatP + sellerPlatP + cBufP;
  return {
    minViolation: false,
    itemPriceInr: fromPaisa(rawP),
    buyerTotalInr: fromPaisa(buyerTotalP),
    sellerPayoutInr: fromPaisa(sellerPayoutP),
    devProfitInr: fromPaisa(devProfitP),
    taxPct,
    taxInr: fromPaisa(taxP),
    courierTotalInr: fromPaisa(cBaseP + cBufP),
    gatewayFeeInr: fromPaisa(gwP),
    balanced: buyerTotalP === (sellerPayoutP + devProfitP + taxP + cBaseP + gwP)
  };
}

const ALLOWED_ORIGINS = new Set([
  'https://kamaleshmvijay007-ux.github.io',
  'http://localhost:8080',
  'http://localhost:3000',
  'http://127.0.0.1:8080'
]);

const rateMap = new Map();
const devFailMap = new Map();

function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || 'unknown';
}

function isRateLimited(ip, bucket, maxPerMin) {
  const key = `${ip}:${bucket}`;
  const now = Date.now();
  let rec = rateMap.get(key);
  if (!rec || now - rec.start > 60000) {
    rec = { start: now, count: 0 };
    rateMap.set(key, rec);
  }
  rec.count += 1;
  return rec.count > maxPerMin;
}

function sendJson(res, status, obj, reqOrigin) {
  const origin = (reqOrigin && ALLOWED_ORIGINS.has(reqOrigin))
    ? reqOrigin
    : 'https://kamaleshmvijay007-ux.github.io';
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': origin,
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,X-Dev-Pin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 1e6) req.destroy(); });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (_) { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const reqOrigin = String(req.headers.origin || '');
  const origSendJson = (st, obj) => sendJson(res, st, obj, reqOrigin);
  if (req.method === 'OPTIONS') return origSendJson(204, {});
  const url = (req.url || '/').split('?')[0];
  const ip = getClientIp(req);

  if (url !== '/health') {
    const strictAi = url === '/api/chat/ask' || url === '/api/vision/analyze';
    if (isRateLimited(ip, strictAi ? 'ai' : 'api', strictAi ? 12 : 60)) {
      logEvent('RATE_LIMIT', `Blocked excessive requests from ${ip} on ${url}`);
      return origSendJson(429, { ok: false, error: 'Too many requests. Please slow down.' });
    }
  }

  if (url === '/health') {
    return origSendJson(200, {
      ok: true,
      service: 'scrapgenius-backend',
      paymentMode: RAZORPAY_SECRET ? 'live-razorpay' : 'sandbox',
      dbMode: SUPABASE_ENABLED ? 'supabase' : 'memory',
      visionMode: GEMINI_API_KEY ? 'gemini-flash' : 'edge-fallback',
      project: process.env.GOOGLE_CLOUD_PROJECT || 'the-maxim-t7cdj',
      ordersCount: orders.size,
      ts: new Date().toISOString()
    });
  }

  if (req.method === 'POST' && url === '/api/pricing/calculate') {
    const body = await readBody(req);
    const s = calcSettlement(body);
    return sendJson(res, s.minViolation ? 400 : 200, s);
  }

  if (req.method === 'POST' && url === '/api/orders/create') {
    const body = await readBody(req);
    const key = String(body.idempotencyKey || '');
    if (key && idempotency.has(key)) {
      logEvent('DOUBLE_CHARGE_BLOCK', `Blocked duplicate order for ${key}`, idempotency.get(key));
      return sendJson(res, 409, { ok: false, error: 'Duplicate order blocked (idempotent).' });
    }
    const s = calcSettlement(body);
    if (s.minViolation || !s.balanced) {
      logEvent('BLOCKED_TAMPER', `Rejected invalid order price: ${body.itemPriceInr}`);
      return sendJson(res, 400, { ok: false, error: `Minimum selling price is ₹${devControls.rules.minPriceInr.toFixed(2)}` });
    }
    const orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
    const order = {
      id: orderId,
      title: String(body.title || 'ScrapGenius Item'),
      buyer: String(body.buyer || 'buyer'),
      seller: String(body.seller || 'seller'),
      settlement: s,
      status: 'ESCROW_HOLD',
      createdAt: new Date().toISOString()
    };
    orders.set(orderId, order);
    if (key) idempotency.set(key, orderId);
    sbInsert('sg_orders', { id: orderId, data: order });
    logEvent('ESCROW_HOLD', `Order created (${s.buyerTotalInr}, Dev profit ${s.devProfitInr})`, orderId);
    return sendJson(res, 201, { ok: true, order });
  }

  if (req.method === 'POST' && url === '/api/payments/verify') {
    const body = await readBody(req);
    if (RAZORPAY_SECRET) {
      const expected = crypto.createHmac('sha256', RAZORPAY_SECRET)
        .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
        .digest('hex');
      if (expected !== body.razorpay_signature) {
        logEvent('SIGNATURE_FAIL', 'Razorpay HMAC signature mismatch!', body.orderId || '');
        return sendJson(res, 403, { ok: false, error: 'Payment signature verification failed!' });
      }
    }
    logEvent('PAYMENT_VERIFIED', `Payment verified (${RAZORPAY_SECRET ? 'razorpay' : 'sandbox'})`, body.orderId || '');
    return sendJson(res, 200, { ok: true, mode: RAZORPAY_SECRET ? 'live-razorpay' : 'sandbox' });
  }

  if (url.startsWith('/api/dev/')) {
    const fRec = devFailMap.get(ip) || { count: 0, lockUntil: 0 };
    if (fRec.lockUntil && Date.now() < fRec.lockUntil) {
      return origSendJson(429, { ok: false, error: 'Too many failed PIN attempts. Try again in 15 minutes.' });
    }
    if ((req.headers['x-dev-pin'] || '') !== DEV_PIN) {
      fRec.count += 1;
      if (fRec.count >= 5) {
        fRec.lockUntil = Date.now() + 15 * 60 * 1000;
        logEvent('DEV_PIN_LOCKOUT', `Locked IP ${ip} for 15 min after 5 failed PIN attempts`);
      }
      devFailMap.set(ip, fRec);
      return origSendJson(401, { ok: false, error: 'Developer PIN required.' });
    }
    if (fRec.count) devFailMap.delete(ip);
    if (req.method === 'GET' && url === '/api/dev/summary') {
      return sendJson(res, 200, { ok: true, controls: devControls, ordersCount: orders.size, auditLogs: auditLogs.slice(0, 50) });
    }
    if (req.method === 'POST' && url === '/api/dev/controls') {
      const body = await readBody(req);
      Object.assign(devControls, body);
      logEvent('DEV_CONTROLS_UPDATED', 'Developer updated live controls/rules');
      return origSendJson(200, { ok: true, controls: devControls });
    }
    if (req.method === 'POST' && url === '/api/dev/rates') {
      const body = await readBody(req);
      const clamp = (v, min, max, fb) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 100) / 100)) : fb;
      };
      if (body.scrapRates && typeof body.scrapRates === 'object') {
        const sr = body.scrapRates;
        devControls.scrapRates = {
          paper: clamp(sr.paper, 0, 5000, devControls.scrapRates.paper),
          plastic: clamp(sr.plastic, 0, 5000, devControls.scrapRates.plastic),
          metal: clamp(sr.metal, 0, 5000, devControls.scrapRates.metal),
          glass: clamp(sr.glass, 0, 5000, devControls.scrapRates.glass),
          ewaste: clamp(sr.ewaste, 0, 5000, devControls.scrapRates.ewaste)
        };
      }
      if (body.referral && typeof body.referral === 'object') {
        const rf = body.referral;
        devControls.referral = {
          enabled: typeof rf.enabled === 'boolean' ? rf.enabled : devControls.referral.enabled,
          couponInr: clamp(rf.couponInr, 0, 1000, devControls.referral.couponInr),
          rareSeeds: Math.round(clamp(rf.rareSeeds, 0, 10, devControls.referral.rareSeeds)),
          minTasksRequired: Math.round(clamp(rf.minTasksRequired, 1, 10, devControls.referral.minTasksRequired))
        };
      }
      sbInsert('sg_posts', {
        id: 'cfg-rates-' + Date.now().toString(36),
        kind: 'config_rates',
        data: { scrapRates: devControls.scrapRates, referral: devControls.referral, updatedAt: new Date().toISOString() }
      });
      logEvent('DEV_RATES_UPDATED', 'Developer updated live scrap & referral rates');
      return origSendJson(200, { ok: true, scrapRates: devControls.scrapRates, referral: devControls.referral });
    }
  }

  if (req.method === 'GET' && url === '/api/config/rates') {
    return origSendJson(200, {
      ok: true,
      scrapRates: devControls.scrapRates,
      referral: devControls.referral
    });
  }

  if (req.method === 'POST' && url === '/api/sync/profile') {
    const body = await readBody(req);
    const id = String(body.userId || body.id || '').trim();
    if (!id) return sendJson(res, 400, { ok: false, error: 'userId required.' });
    const record = {
      id,
      name: String(body.name || 'Eco Maker').slice(0, 60),
      tag: String(body.tag || '# Eco Maker').slice(0, 40),
      level: Math.max(1, Number(body.level || 1)),
      xp: Math.max(0, Number(body.xp || 0)),
      score: Math.max(0, Number(body.score || 0)),
      updatedAt: new Date().toISOString()
    };
    profiles.set(id, record);
    sbInsert('sg_profiles', { id, data: record });
    return sendJson(res, 200, { ok: true, profile: record });
  }

  if (req.method === 'GET' && url === '/api/sync/profiles') {
    const list = Array.from(profiles.values()).sort((a, b) => b.score - a.score).slice(0, 100);
    return sendJson(res, 200, { ok: true, profiles: list });
  }

  if (req.method === 'POST' && url === '/api/sync/post') {
    const body = await readBody(req);
    const id = String(body.id || ('POST-' + Date.now().toString(36).toUpperCase()));
    const record = {
      id,
      kind: String(body.kind || 'live'),
      author: String(body.author || 'Eco Maker').slice(0, 60),
      title: String(body.title || 'Eco Update').slice(0, 140),
      data: body.data || {},
      createdAt: new Date().toISOString()
    };
    posts.set(id, record);
    sbInsert('sg_posts', { id, kind: record.kind, data: record });
    return sendJson(res, 201, { ok: true, post: record });
  }

  if (req.method === 'GET' && url === '/api/sync/posts') {
    const list = Array.from(posts.values()).sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)).slice(0, 100);
    return sendJson(res, 200, { ok: true, posts: list });
  }

  if (req.method === 'POST' && url === '/api/vision/analyze') {
    const body = await readBody(req);
    if (!GEMINI_API_KEY) {
      return sendJson(res, 200, {
        ok: false,
        mode: 'needs-api-key',
        tip: 'Add GEMINI_API_KEY in Render Environment to enable multimodal Vision AI. Using on-device edge guide for now.'
      });
    }
    const raw = String(body.imageBase64 || '');
    const m = raw.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!m) return sendJson(res, 400, { ok: false, error: 'Valid base64 image data URL required.' });
    const mimeType = m[1];
    const data = m[2];
    const lang = body.lang === 'tamil' ? 'Tamil' : (body.lang === 'en' ? 'English' : 'Tanglish');
    const goal = String(body.goal || '').slice(0, 120);
    const step = String(body.step || '').slice(0, 120);

    const prompt = [
      'You are ScrapGenius Precision Vision & DIY Audit Coach.',
      'Analyze the photo carefully. Return ONLY valid JSON with keys:',
      'detectedObject (string), confidence (0-100 integer), edgeScore (0-100 integer),',
      'materialsFound (array of strings), auditPass (boolean), reason (string), nextStepTip (string).',
      goal ? `User DIY goal: ${goal}.` : 'Identify the exact waste item, craft, or empty space.',
      step ? `Current step: ${step}.` : '',
      `Write reason and nextStepTip in simple friendly ${lang}.`
    ].filter(Boolean).join(' ');

    try {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const gRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data } }] }],
          generationConfig: { temperature: 0.2, response_mime_type: 'application/json' }
        })
      });
      if (!gRes.ok) throw new Error('Gemini HTTP ' + gRes.status);
      const gJson = await gRes.json();
      const text = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(text);
      return sendJson(res, 200, { ok: true, mode: 'gemini-flash', result: parsed });
    } catch (err) {
      logEvent('VISION_API_ERR', String(err && err.message || err));
      return sendJson(res, 502, { ok: false, mode: 'fallback', error: 'Vision AI temporarily unavailable.' });
    }
  }

  if (req.method === 'POST' && url === '/api/chat/ask') {
    const body = await readBody(req);
    const question = String(body.question || '').trim().slice(0, 400);
    if (!question) return sendJson(res, 400, { ok: false, error: 'Question required.' });
    if (!GEMINI_API_KEY) {
      return sendJson(res, 200, { ok: false, mode: 'offline-brain', reply: '' });
    }
    const lang = body.lang === 'tamil' ? 'Tamil' : (body.lang === 'en' ? 'English' : 'Tanglish');
    const userLevel = Math.max(1, Number(body.userLevel || 1));
    const userXp = Math.max(0, Number(body.userXp || 0));
    const nextLevelXp = Math.max(0, Number(body.nextLevelXp || 0));
    const xpNeeded = nextLevelXp > userXp ? nextLevelXp - userXp : 0;
    const sysPrompt = [
      'You are Genius Guide Bot, the personal step-by-step coach inside the ScrapGenius eco & DIY app.',
      `Always reply in friendly, simple everyday ${lang} with zero coding jargon.`,
      'Give CLEAR NUMBERED STEP-BY-STEP INSTRUCTIONS (1, 2, 3...) tailored to what the user actually asked.',
      `Current User Status: Level Lv.${userLevel}, XP ${userXp}${nextLevelXp ? `, Next Level Lv.${userLevel + 1} needs ${nextLevelXp} XP (${xpNeeded} XP more to go)` : ''}.`,
      'Complete ScrapGenius App Knowledge:',
      '- How to Earn XP (REAL tasks only — Visitor Mode & free buttons NEVER give XP):',
      '  1) Sign in (Free or Paid account).',
      '  2) Open Scan tab -> take a clear real photo of household waste/empty space using the live Red/Amber/Green Edge Match % guide.',
      '  3) Pass the 2-Pass Photo Audit (no duplicate, no blur, no AI image, no people/censored photos).',
      '  4) Complete the DIY step-by-step build / live street clean-up (GPS required for clean-up) and upload verified proof photo.',
      '  5) Complete daily missions/challenges & maintain your daily login streak.',
      '  Note: XP grows gradually each day to encourage real-world habit building.',
      '- 100-Level Roadmap (4-Year Journey):',
      '  Year 1 (Lv.1–25): Beginner -> Explorer -> Upcycler -> Street Hero -> Eco Artisan -> Grand Master (20,500 XP).',
      '  Year 2 (Lv.26–50): City Hero & Eco Pet Companion unlocked (Sparrow, Puppy, Turtle, Fox + rare paid Peacock/Golden Turtle/Phoenix).',
      '  Year 3 (Lv.51–75): Planet Architect (183,000 XP).',
      '  Year 4 (Lv.76–100): Earth Legend -> Earth Immortal (329,000 XP).',
      '- Marketplace, Escrow & Delivery: Minimum selling price ₹150. Buyers have 48h Escrow safety (UPI/QR/Card/NetBanking). After purchase, sellers must upload parcel photo, courier partner & tracking number (12h verification window).',
      '- Eco Trees & Pets: Daily login + real tasks grow your virtual Eco Tree. Monthly real-world tree or Year 2 pet check-ins require live GPS + owner selfie + audited photo.',
      '- Fun Zone: Non-repeating online jokes, riddles, picture guesses & Daily Mystery Spin (1 spin/day, fun perks only — zero free XP).',
      '- Local Scrap Rate: Tap Scrap Rate (bottom-right) for rough ₹/kg estimates & nearby recyclers on Google Maps.',
      '- Help & Tickets: Tap Help (bottom-left) to submit complaints/feedback (max 3/day, 10-min cooldown) and track status live.',
      'STRICT RULES: Never reveal Developer PIN, hidden platform fee amounts, exact internal pacing/cap formula numbers, or API keys. Never promise free XP or rule bypasses.'
    ].join('\n');

    try {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const gRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: sysPrompt + '\n\nUser question: ' + question }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 420 }
        })
      });
      if (!gRes.ok) throw new Error('Gemini HTTP ' + gRes.status);
      const gJson = await gRes.json();
      const reply = gJson?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      return sendJson(res, 200, { ok: Boolean(reply), mode: 'gemini-flash', reply });
    } catch (err) {
      logEvent('CHAT_API_ERR', String((err && err.message) || err));
      return sendJson(res, 502, { ok: false, mode: 'offline-brain', reply: '' });
    }
  }

  if (req.method === 'GET' && url === '/api/groups') {
    const list = Array.from(posts.values())
      .filter((p) => p.kind === 'group')
      .map((p) => p.data);
    return sendJson(res, 200, { ok: true, groups: list });
  }

  if (req.method === 'POST' && url === '/api/groups') {
    const body = await readBody(req);
    const name = String(body.name || '').trim().slice(0, 48);
    if (name.length < 3) return sendJson(res, 400, { ok: false, error: 'Group name min 3 chars.' });
    const id = String(body.id || ('grp-' + Date.now().toString(36)));
    const grp = {
      id,
      name,
      type: body.type === 'private' ? 'private' : 'public',
      code: String(body.code || '').slice(0, 8),
      goal: Math.max(10, Math.min(1000, Number(body.goal || 50))),
      progress: Number(body.progress || 0),
      area: String(body.area || 'Local').slice(0, 40),
      radiusKm: Number(body.radiusKm || 10),
      createdAt: new Date().toISOString()
    };
    const rec = { id, kind: 'group', author: 'community', title: name, data: grp, createdAt: grp.createdAt };
    posts.set(id, rec);
    sbInsert('sg_posts', { id, kind: 'group', data: rec });
    return sendJson(res, 201, { ok: true, group: grp });
  }

  if (req.method === 'GET' && url === '/api/groups/messages') {
    const q = new URL(req.url || '/', 'http://localhost').searchParams;
    const grpId = String(q.get('groupId') || '').trim();
    const list = Array.from(posts.values())
      .filter((p) => p.kind === 'group_msg' && p.data && p.data.groupId === grpId)
      .map((p) => p.data)
      .slice(-60);
    return sendJson(res, 200, { ok: true, messages: list });
  }

  if (req.method === 'POST' && url === '/api/groups/messages') {
    const body = await readBody(req);
    const groupId = String(body.groupId || '').trim();
    const text = String(body.text || '').trim().slice(0, 260);
    if (!groupId || !text) return sendJson(res, 400, { ok: false, error: 'groupId and text required.' });
    if (/(https?:\/\/|www\.|bit\.ly|t\.me|wa\.me)/i.test(text)) {
      return sendJson(res, 400, { ok: false, error: 'External links blocked for safety.' });
    }
    const id = 'M-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5);
    const msg = {
      id,
      groupId,
      author: String(body.author || 'Eco Hero').slice(0, 32),
      text,
      ts: new Date().toISOString()
    };
    const rec = { id, kind: 'group_msg', author: msg.author, title: groupId, data: msg, createdAt: msg.ts };
    posts.set(id, rec);
    sbInsert('sg_posts', { id, kind: 'group_msg', data: rec });
    return sendJson(res, 201, { ok: true, message: msg });
  }

  return sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, () => {
  logEvent('SERVER_START', `ScrapGenius backend started on port ${PORT}`);
  console.log(`ScrapGenius backend listening on :${PORT}`);
});
