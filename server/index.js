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
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || '';
const ALERT_WEBHOOK_URL = process.env.ALERT_WEBHOOK_URL || '';
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const RESEND_FROM = process.env.RESEND_FROM || 'ScrapGenius <noreply@scrapgenius.in>';

async function sendFounderAlert(severity, type, message) {
  if (!ALERT_WEBHOOK_URL) return;
  try {
    const u = new URL(ALERT_WEBHOOK_URL);
    if (u.protocol !== 'https:') return;
    await fetch(ALERT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `[ScrapGenius ${severity}] ${type}: ${String(message || '').slice(0, 260)}`,
        content: `[ScrapGenius ${severity}] ${type}: ${String(message || '').slice(0, 260)}`,
        ts: new Date().toISOString()
      })
    });
  } catch (_) {
    // Non-fatal: never break API responses if alert webhook is down
  }
}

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

async function sbSelect(table, query = 'select=*&limit=2000') {
  if (!SUPABASE_ENABLED) return [];
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      method: 'GET',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (_) {
    return [];
  }
}

const hydrationState = {
  done: false,
  configEvents: null,
  configKids: null,
  configPriceHub: null,
  configCompany: null,
  vendorPricing: null,
  kidsFamilies: new Map(),
  pledges: new Map(),
  partnerApps: new Map(),
  vendors: new Map(),
  vendorRequests: new Map(),
  vendorQuotes: new Map(),
  vendorOrders: new Map(),
  vendorMessages: new Map()
};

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
  if (/^(BLOCKED_TAMPER|PARTNER_BLOCK|DEV_AUTH_FAIL|RAZORPAY_WEBHOOK_INVALID|DONATION_BLOCK)$/i.test(type)) {
    sendFounderAlert('HIGH', type, message).catch(() => {});
  }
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
  const hops = Math.max(1, Number(process.env.TRUST_PROXY_HOPS || 1));
  const raw = String(req.headers['x-forwarded-for'] || '').trim();
  if (raw) {
    const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length) return parts[Math.max(0, parts.length - hops)];
  }
  return (req.socket && req.socket.remoteAddress) || 'unknown';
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
    'Access-Control-Allow-Headers': 'Content-Type,X-Dev-Pin,Authorization,X-Razorpay-Signature',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  res.end(JSON.stringify(obj));
}

function readRawBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    let len = 0;
    req.on('data', (c) => {
      chunks.push(c);
      len += c.length;
      if (len > 1e6) req.destroy();
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
  });
}

function readBody(req) {
  return readRawBody(req).then((buf) => {
    try { return buf.length ? JSON.parse(buf.toString('utf8')) : {}; } catch (_) { return {}; }
  });
}

const server = http.createServer(async (req, res) => {
  const reqOrigin = String(req.headers.origin || '');
  const origSendJson = (st, obj) => sendJson(res, st, obj, reqOrigin);
  if (req.method === 'OPTIONS') return origSendJson(204, {});
  const url = (req.url || '/').split('?')[0];
  const ip = getClientIp(req);

  if (url !== '/health') {
    const strictAi = url === '/api/chat/ask' || url === '/api/vision/analyze' || url === '/api/diy/generate';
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
      razorpayKeyConfigured: Boolean(process.env.RAZORPAY_KEY_ID && RAZORPAY_SECRET),
      razorpayWebhookConfigured: Boolean(RAZORPAY_WEBHOOK_SECRET),
      otpDeliveryMode: RESEND_API_KEY ? 'resend-email' : 'sandbox-preview',
      alertWebhookConfigured: Boolean(ALERT_WEBHOOK_URL),
      dbMode: SUPABASE_ENABLED ? 'supabase' : 'memory',
      visionMode: GEMINI_API_KEY ? 'gemini-flash' : 'edge-fallback',
      ttsMode: (() => { try { require.resolve('msedge-tts'); return 'neural-edge-tts'; } catch (_) { return 'browser-fallback'; } })(),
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
    const orderId = 'ORD-' + Date.now().toString(36).toUpperCase() + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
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

  function safeCompareHex(a, b) {
    const aa = String(a || '');
    const bb = String(b || '');
    if (!aa || !bb || aa.length !== bb.length) return false;
    try {
      return crypto.timingSafeEqual(Buffer.from(aa, 'hex'), Buffer.from(bb, 'hex'));
    } catch (_) {
      return false;
    }
  }

  if (req.method === 'POST' && url === '/api/razorpay/order') {
    const body = await readBody(req);
    const key = String(body.idempotencyKey || '');
    if (key && idempotency.has(key)) {
      logEvent('DOUBLE_CHARGE_BLOCK', `Blocked duplicate Razorpay order for ${key}`, idempotency.get(key));
      return sendJson(res, 409, { ok: false, error: 'Duplicate payment request blocked (idempotent).' });
    }
    const rawInr = Number(body.amountInr);
    if (!Number.isFinite(rawInr) || rawInr < 1 || rawInr > 500000) {
      return sendJson(res, 400, { ok: false, error: 'Valid amountInr between ₹1 and ₹500000 is required.' });
    }
    const amountPaise = Math.max(100, Math.round(rawInr * 100));
    const purpose = String(body.purpose || 'subscription').slice(0, 40);
    const planId = String(body.planId || '').slice(0, 40);
    const cycle = String(body.cycle || 'monthly').slice(0, 20);
    const title = String(body.title || `ScrapGenius ${purpose}`).slice(0, 120);
    const sgOrderId = 'SGORD-' + Date.now().toString(36).toUpperCase() + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const rzpKeyId = process.env.RAZORPAY_KEY_ID || '';

    if (RAZORPAY_SECRET && rzpKeyId && typeof fetch === 'function') {
      try {
        const auth = Buffer.from(`${rzpKeyId}:${RAZORPAY_SECRET}`).toString('base64');
        const receipt = sgOrderId.slice(0, 40);
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
          body: JSON.stringify({
            amount: amountPaise,
            currency: 'INR',
            receipt,
            notes: { sgOrderId, purpose, planId, cycle }
          })
        });
        const rzpData = await rzpRes.json().catch(() => ({}));
        if (!rzpRes.ok || !rzpData.id) {
          logEvent('RZP_ORDER_FAIL', `Razorpay HTTP ${rzpRes.status}: ${rzpData?.error?.description || 'unknown'}`, sgOrderId);
          return sendJson(res, 502, { ok: false, error: rzpData?.error?.description || 'Razorpay order creation failed. Check Key ID/Secret.' });
        }
        const orderRecord = {
          id: sgOrderId,
          razorpayOrderId: rzpData.id,
          title,
          purpose,
          planId,
          cycle,
          buyer: String(body.buyer || 'user').slice(0, 60),
          seller: 'scrapgenius_official',
          amountPaise,
          amountInr: Number((amountPaise / 100).toFixed(2)),
          status: 'CREATED',
          createdAt: new Date().toISOString()
        };
        orders.set(sgOrderId, orderRecord);
        if (key) idempotency.set(key, sgOrderId);
        sbInsert('sg_orders', { id: sgOrderId, data: orderRecord });
        logEvent('RZP_ORDER_CREATED', `Live Razorpay order ${rzpData.id} (₹${orderRecord.amountInr})`, sgOrderId);
        return sendJson(res, 200, {
          ok: true,
          mode: 'live-razorpay',
          keyId: rzpKeyId,
          razorpayOrderId: rzpData.id,
          sgOrderId,
          amountPaise,
          currency: 'INR',
          description: title
        });
      } catch (err) {
        logEvent('RZP_ORDER_ERR', String(err && err.message || err), sgOrderId);
        return sendJson(res, 502, { ok: false, error: 'Razorpay gateway unreachable. Please try again.' });
      }
    }

    return sendJson(res, 200, {
      ok: true,
      mode: 'preview-mock',
      sgOrderId,
      amountPaise,
      currency: 'INR',
      description: title
    });
  }

  if (req.method === 'POST' && url === '/api/payments/verify') {
    const body = await readBody(req);
    const rzpOrderId = String(body.razorpay_order_id || '');
    const rzpPayId = String(body.razorpay_payment_id || '');
    const rzpSig = String(body.razorpay_signature || '');
    if (RAZORPAY_SECRET) {
      if (!rzpOrderId || !rzpPayId || !rzpSig) {
        logEvent('SIGNATURE_FAIL', 'Missing Razorpay verification fields!', body.sgOrderId || body.orderId || '');
        return sendJson(res, 400, { ok: false, error: 'Missing payment verification fields.' });
      }
      const expected = crypto.createHmac('sha256', RAZORPAY_SECRET)
        .update(`${rzpOrderId}|${rzpPayId}`)
        .digest('hex');
      if (!safeCompareHex(expected, rzpSig)) {
        logEvent('SIGNATURE_FAIL', 'Razorpay HMAC signature mismatch!', body.sgOrderId || body.orderId || rzpOrderId);
        return sendJson(res, 403, { ok: false, error: 'Payment signature verification failed!' });
      }
    }
    const targetId = String(body.sgOrderId || body.orderId || '');
    if (targetId && orders.has(targetId)) {
      const ord = orders.get(targetId);
      ord.status = 'PAID';
      ord.razorpayPaymentId = rzpPayId || ord.razorpayPaymentId || '';
      ord.paidAt = new Date().toISOString();
      sbInsert('sg_orders', { id: targetId, data: ord });
    }
    logEvent('PAYMENT_VERIFIED', `Payment verified (${RAZORPAY_SECRET ? 'razorpay' : 'sandbox'})`, targetId || rzpOrderId);
    return sendJson(res, 200, { ok: true, mode: RAZORPAY_SECRET ? 'live-razorpay' : 'sandbox', paymentId: rzpPayId });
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

    const isKids = Boolean(body.kidsMode);
    const prompt = isKids
      ? [
          'You are Kutti Eco, a super gentle, cute, encouraging kids craft & plant buddy.',
          'Analyze this table-top photo safely. Return ONLY valid JSON with keys:',
          'detectedObject (string), confidence (0-100 integer), edgeScore (0-100 integer),',
          'materialsFound (array of strings), auditPass (boolean),',
          'hasHumanFace (boolean), hasScissorsOrSharp (boolean),',
          'reason (string), nextStepTip (string).',
          goal ? `Kid project: ${goal}.` : 'Identify the craft item or plant on the table.',
          step ? `Current step: ${step}.` : '',
          'If any human face is visible, set hasHumanFace=true and auditPass=false.',
          'If scissors or blades are visible, set hasScissorsOrSharp=true.',
          `Write reason and nextStepTip in very sweet, short, simple kid-friendly ${lang} (1 short sentence each).`
        ].filter(Boolean).join(' ')
      : [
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

  if (req.method === 'POST' && url === '/api/diy/generate') {
    const body = await readBody(req);
    const item = String(body.item || '').trim().replace(/[<>]/g, '').slice(0, 120);
    if (!item) return sendJson(res, 400, { ok: false, error: 'Please type or say what item you want to make!' });
    const kidsMode = Boolean(body.kidsMode);
    const langKey = body.lang === 'tamil' ? 'tamil' : (body.lang === 'en' ? 'en' : 'tanglish');
    const langName = langKey === 'tamil' ? 'Tamil' : (langKey === 'en' ? 'English' : 'Tanglish');
    const level = Math.max(1, Math.min(kidsMode ? 10 : 100, Number(body.level || 1)));

    const KIDS_UNSAFE_RE = /\b(knife|blade|razor|cutter|fire|matchbox|lighter|candle|stove|cracker|firework|bomb|acid|bleach|chemical|toxic|poison|battery|electric|wire|plug|socket|solder|glass|mirror|ceramic|hot\s*glue|glue\s*gun|drill|hammer|nail|saw|syringe|needle|alcohol|petrol|diesel|weapon|gun|sword)\b/i;
    const KIDS_PARENT_STEP_RE = /\b(scissor|cut|hole|tape|staple|string|tie|sharp|fold tight|poke|trim|கத்தரி|வெட்டு|துளை)\b/i;

    function buildOfflineBlueprint(safeTitle, blockedMsg) {
      if (kidsMode) {
        return {
          title: safeTitle,
          icon: blockedMsg ? '🛡️' : '🎨',
          materials: ['Used paper or cardboard', 'Crayons or color pencils', 'Safe glue stick (with parent)'],
          safetyWarning: blockedMsg || 'Use only blunt/safe tools and keep your phone on a tripod/stand — table view only!',
          needsParent: Boolean(blockedMsg),
          steps: [
            { text: `Step 1: Collect clean scrap paper/cardboard for your "${safeTitle}" on a bright table.`, check: 'Clean table & scrap item visible (no face!).', needParent: false, visualCue: '📄' },
            { text: `Step 2: Draw the shape of your "${safeTitle}" neatly with a pencil or crayon.`, check: 'Simple shape drawn clearly.', needParent: false, visualCue: '✏️' },
            { text: `Step 3: Fold or stick the pieces together carefully. Ask Mom/Dad if any cutting is needed!`, check: 'Pieces joined safely with parent help if needed.', needParent: true, visualCue: '👨‍👩‍👧' },
            { text: `Step 4: Color and decorate your "${safeTitle}" with stars and smiles!`, check: 'Finished eco craft ready to show!', needParent: false, visualCue: '⭐' }
          ]
        };
      }
      return {
        title: safeTitle,
        icon: '🛠️',
        materials: ['Clean recycled scrap material', 'Ruler & marker', 'Scissors / cutter (with care)', 'Strong eco glue or tape'],
        safetyWarning: 'Wear eye/hand protection if cutting hard plastic, metal, or thick cardboard.',
        needsParent: false,
        steps: [
          { text: `Prep & clean your scrap materials for "${safeTitle}" on a well-lit flat workspace.`, check: 'Workspace clear and materials visible.', needParent: false, visualCue: '🧹' },
          { text: `Measure, align, and mark clean cutting/folding lines for "${safeTitle}".`, check: 'Clear markings visible before cutting.', needParent: false, visualCue: '📏' },
          { text: `Cut/fold safely and assemble the core structure of "${safeTitle}". Press joints firmly.`, check: 'Structure aligned and stable.', needParent: false, visualCue: '🔧' },
          { text: `Reinforce edges, decorate/finish neatly, and capture a crisp 4-angle showcase photo!`, check: 'Clean finished build ready for sharing/sale.', needParent: false, visualCue: '🏆' }
        ]
      };
    }

    if (kidsMode && KIDS_UNSAFE_RE.test(item)) {
      const safeTitle = langKey === 'tamil'
        ? 'சேஃப் பேப்பர் / கார்ட்போர்டு கிராஃப்ட்'
        : (langKey === 'en' ? 'Safe Paper & Cardboard Craft' : 'Safe Paper Craft Alternative');
      const warn = langKey === 'tamil'
        ? `அச்சச்சோ செல்லம்! "${item}"-ல கூர்மையான / ஆபத்தான பொருள் இருக்கலாம். அதுக்குப் பதிலா அம்மா-அப்பா கூட சேர்ந்து சேஃப் பேப்பர் கிராஃப்ட் பண்ணலாமா?`
        : (langKey === 'en'
          ? `Oops buddy! "${item}" may involve sharp, hot, or unsafe tools. Let's make a safe paper craft instead — or ask Mom/Dad!`
          : `Oops chellam! "${item}"-la sharp/hot/unsafe items irukkalam. Adhukku badhila Mom/Dad kooda safe paper craft pannalama?`);
      logEvent('KIDS_DIY_BLOCKED', `Safety-redirected Kids DIY request: ${item}`);
      return sendJson(res, 200, {
        ok: true,
        blocked: true,
        mode: 'safety-redirect',
        blueprint: buildOfflineBlueprint(safeTitle, warn)
      });
    }

    if (!GEMINI_API_KEY) {
      return sendJson(res, 200, {
        ok: true,
        blocked: false,
        mode: 'offline-guide',
        blueprint: buildOfflineBlueprint(item, '')
      });
    }

    const sysPrompt = kidsMode
      ? [
          `You are Kutti Eco, a super sweet, safe kids DIY craft coach (ages 5-12, Level ${level}/10).`,
          `The child wants to make: "${item}".`,
          'SAFETY RULES (STRICT): Never suggest fire, knives, blades, glass, hot glue, electricity, batteries, chemicals, or needles.',
          'If ANY cutting or tricky step is needed, set needParent=true on that step so Mom/Dad helps.',
          `Respond in ONLY valid JSON with keys: title (string), icon (1 emoji), materials (array of 3-5 safe strings), safetyWarning (string), needsParent (boolean), steps (array of exactly 4 objects with keys: text, check, needParent (boolean), visualCue (1 emoji)).`,
          `Write title, materials, safetyWarning, text, and check in simple, cute, short ${langName}.`
        ].join(' ')
      : [
          `You are ScrapGenius Master DIY Coach (Level ${level}/100).`,
          `The user wants to build/upcycle: "${item}" using recycled scrap materials.`,
          'Keep steps practical, eco-friendly, safe, and clear for a hands-free camera workspace.',
          `Respond in ONLY valid JSON with keys: title (string), icon (1 emoji), materials (array of 3-6 strings), safetyWarning (string), needsParent (boolean, always false for 13+), steps (array of 4-5 objects with keys: text, check, needParent (boolean), visualCue (1 emoji)).`,
          `Write title, materials, safetyWarning, text, and check in friendly fluent ${langName}.`
        ].join(' ');

    try {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const gRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: sysPrompt }] }],
          generationConfig: { temperature: 0.4, response_mime_type: 'application/json' }
        })
      });
      if (!gRes.ok) throw new Error('Gemini HTTP ' + gRes.status);
      const gJson = await gRes.json();
      const rawText = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawText);
      const cleanSteps = Array.isArray(parsed.steps) && parsed.steps.length
        ? parsed.steps.slice(0, 6).map((st, idx) => {
            const stTxt = String(st.text || st.instruction || `Step ${idx + 1}`).replace(/[<>]/g, '').slice(0, 260);
            const needP = kidsMode ? (Boolean(st.needParent) || KIDS_PARENT_STEP_RE.test(stTxt)) : false;
            return {
              text: stTxt,
              check: String(st.check || 'Show this step clearly on camera.').replace(/[<>]/g, '').slice(0, 140),
              needParent: needP,
              visualCue: String(st.visualCue || '✨').slice(0, 6)
            };
          })
        : buildOfflineBlueprint(item, '').steps;
      const bp = {
        title: String(parsed.title || item).replace(/[<>]/g, '').slice(0, 64),
        icon: String(parsed.icon || (kidsMode ? '🎨' : '🛠️')).slice(0, 6),
        materials: Array.isArray(parsed.materials) ? parsed.materials.slice(0, 6).map((m) => String(m).replace(/[<>]/g, '').slice(0, 80)) : [],
        safetyWarning: String(parsed.safetyWarning || '').replace(/[<>]/g, '').slice(0, 220),
        needsParent: kidsMode ? (Boolean(parsed.needsParent) || cleanSteps.some((s) => s.needParent)) : false,
        steps: cleanSteps
      };
      return sendJson(res, 200, { ok: true, blocked: false, mode: 'gemini-flash', blueprint: bp });
    } catch (err) {
      logEvent('DIY_GEN_ERR', String(err && err.message || err));
      return sendJson(res, 200, {
        ok: true,
        blocked: false,
        mode: 'offline-guide',
        blueprint: buildOfflineBlueprint(item, '')
      });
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

  // --- Events, Banner Boards & Safe Eco Donation Hub (v104) ---
  if (!server._sgEventsState) {
    server._sgEventsState = {
      banners: [
        {
          id: 'bnr-welcome',
          title: 'Sunday Marina Clean-Up Drive',
          sponsor: 'ScrapGenius Community',
          theme: 'emerald',
          imageUrl: '',
          active: true
        }
      ],
      events: [
        {
          id: 'evt-marina',
          title: 'Chennai Marina Clean-Up & DIY Day',
          theme: 'cleanup',
          city: 'Chennai',
          organizer: 'Chennai Green Squad',
          dateTime: '2027-01-10T07:00',
          status: 'UPCOMING',
          story: 'Join us for a joyful morning clean-up, kids riddle corner, and bottle-planter DIY showcase!',
          bottles: 0,
          volunteers: 42,
          trees: 0,
          active: true
        },
        {
          id: 'evt-coimbatore',
          title: 'Green Campus 100-Tree Drive',
          theme: 'tree',
          city: 'Coimbatore',
          organizer: 'Coimbatore Eco Club',
          dateTime: '2026-12-20T08:00',
          status: 'ACHIEVED',
          story: 'Planted native saplings with college volunteers and recycled 380 plastic bottles into drip feeders.',
          bottles: 380,
          volunteers: 68,
          trees: 100,
          active: true
        }
      ],
      donationConfig: {
        cashEnabled: false, // Developer enables when ready for live cash fund
        seedsEnabled: true,
        nurseryEnabled: true,
        petCareEnabled: true,
        goals: { seeds: 200, nursery: 150, pet_care: 100, cash: 25000 },
        presetsInr: [50, 100, 250, 500]
      },
      verifiedTotals: { seeds: 45, nursery: 28, pet_care: 16, cash: 0 }
    };
    server._sgPledges = new Map();
    if (hydrationState.configEvents && typeof hydrationState.configEvents === 'object') {
      const ce = hydrationState.configEvents;
      if (Array.isArray(ce.banners)) server._sgEventsState.banners = ce.banners;
      if (Array.isArray(ce.events)) server._sgEventsState.events = ce.events;
      if (ce.donationConfig && typeof ce.donationConfig === 'object') {
        server._sgEventsState.donationConfig = { ...server._sgEventsState.donationConfig, ...ce.donationConfig };
      }
      if (ce.verifiedTotals && typeof ce.verifiedTotals === 'object') {
        server._sgEventsState.verifiedTotals = { ...server._sgEventsState.verifiedTotals, ...ce.verifiedTotals };
      }
    }
    hydrationState.pledges.forEach((v, k) => { server._sgPledges.set(k, v); });
  }

  const evState = server._sgEventsState;
  const pledgeMap = server._sgPledges;

  if (req.method === 'GET' && url === '/api/events') {
    const publicBanners = (evState.banners || []).filter((b) => b && b.active !== false);
    const publicEvents = (evState.events || []).filter((e) => e && e.active !== false && e.status !== 'HIDDEN');
    return origSendJson(200, {
      ok: true,
      banners: publicBanners,
      events: publicEvents,
      donationConfig: evState.donationConfig,
      verifiedTotals: evState.verifiedTotals
    });
  }

  if (req.method === 'POST' && url === '/api/donations/pledge') {
    const body = await readBody(req);
    const cat = String(body.category || '').trim();
    const allowedCats = ['seeds', 'nursery', 'pet_care', 'cash'];
    if (!allowedCats.includes(cat)) {
      return origSendJson(400, { ok: false, error: 'Invalid donation category.' });
    }
    const cfg = evState.donationConfig;
    if (cat === 'cash' && !cfg.cashEnabled) {
      return origSendJson(403, { ok: false, error: 'Cash support fund is currently paused by Developer.' });
    }
    const qty = Math.max(1, Math.min(cat === 'cash' ? 50000 : 500, Math.round(Number(body.amount || 0))));
    const note = String(body.note || '').trim().slice(0, 180);
    const city = String(body.city || 'India').trim().slice(0, 40);
    const donorName = String(body.donorName || 'Eco Supporter').trim().slice(0, 40);
    if (/(<\s*script|javascript:|onerror\s*=|https?:\/\/|www\.|bit\.ly|t\.me|wa\.me)/i.test(note + ' ' + donorName + ' ' + city)) {
      logEvent('DONATION_BLOCK', `Blocked unsafe link/script in pledge from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Links or scripts are not allowed in pledges.' });
    }
    const id = 'PLG-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const pledge = {
      id,
      category: cat,
      amount: qty,
      city,
      donorName,
      note,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };
    pledgeMap.set(id, pledge);
    sbInsert('sg_posts', { id, kind: 'donation_pledge', data: pledge });
    logEvent('DONATION_PLEDGE', `New ${cat} pledge (${qty}) pending review`, id);
    return origSendJson(201, { ok: true, pledgeId: id, status: 'PENDING' });
  }

  if (url === '/api/dev/events' || url === '/api/dev/donations' || url === '/api/dev/donations/verify') {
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

    if (req.method === 'POST' && url === '/api/dev/events') {
      const body = await readBody(req);
      if (Array.isArray(body.banners)) {
        evState.banners = body.banners.slice(0, 12).map((b) => ({
          id: String(b.id || ('bnr-' + Date.now().toString(36))).slice(0, 40),
          title: String(b.title || 'Eco Banner').slice(0, 80),
          sponsor: String(b.sponsor || '').slice(0, 60),
          theme: String(b.theme || 'emerald').slice(0, 20),
          imageUrl: /^https:\/\//i.test(String(b.imageUrl || '')) ? String(b.imageUrl).slice(0, 400) : '',
          active: b.active !== false
        }));
      }
      if (Array.isArray(body.events)) {
        evState.events = body.events.slice(0, 30).map((e) => ({
          id: String(e.id || ('evt-' + Date.now().toString(36))).slice(0, 40),
          title: String(e.title || 'Eco Event').slice(0, 90),
          theme: String(e.theme || 'cleanup').slice(0, 20),
          city: String(e.city || 'Chennai').slice(0, 40),
          organizer: String(e.organizer || 'Eco Group').slice(0, 60),
          dateTime: String(e.dateTime || '').slice(0, 30),
          status: ['UPCOMING', 'LIVE', 'ACHIEVED', 'HIDDEN'].includes(e.status) ? e.status : 'UPCOMING',
          story: String(e.story || '').slice(0, 320),
          bottles: Math.max(0, Math.round(Number(e.bottles || 0))),
          volunteers: Math.max(0, Math.round(Number(e.volunteers || 0))),
          trees: Math.max(0, Math.round(Number(e.trees || 0))),
          active: e.active !== false
        }));
      }
      if (body.donationConfig && typeof body.donationConfig === 'object') {
        const dc = body.donationConfig;
        evState.donationConfig = {
          cashEnabled: Boolean(dc.cashEnabled),
          seedsEnabled: dc.seedsEnabled !== false,
          nurseryEnabled: dc.nurseryEnabled !== false,
          petCareEnabled: dc.petCareEnabled !== false,
          goals: {
            seeds: Math.max(10, Math.round(Number(dc.goals?.seeds || 200))),
            nursery: Math.max(10, Math.round(Number(dc.goals?.nursery || 150))),
            pet_care: Math.max(10, Math.round(Number(dc.goals?.pet_care || 100))),
            cash: Math.max(500, Math.round(Number(dc.goals?.cash || 25000)))
          },
          presetsInr: [50, 100, 250, 500]
        };
      }
      sbInsert('sg_posts', {
        id: 'cfg-events-' + Date.now().toString(36),
        kind: 'config_events',
        data: evState
      });
      logEvent('DEV_EVENTS_UPDATED', `Updated events(${evState.events.length}) & banners(${evState.banners.length})`);
      return origSendJson(200, { ok: true, state: evState });
    }

    if (req.method === 'GET' && url === '/api/dev/donations') {
      const list = Array.from(pledgeMap.values()).sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
      return origSendJson(200, { ok: true, pledges: list, verifiedTotals: evState.verifiedTotals });
    }

    if (req.method === 'POST' && url === '/api/dev/donations/verify') {
      const body = await readBody(req);
      const pid = String(body.pledgeId || '').trim();
      const action = body.action === 'VERIFY' ? 'VERIFIED' : 'REJECTED';
      const hit = pledgeMap.get(pid);
      if (!hit) return origSendJson(404, { ok: false, error: 'Pledge not found.' });
      if (hit.status === 'PENDING' && action === 'VERIFIED') {
        evState.verifiedTotals[hit.category] = (evState.verifiedTotals[hit.category] || 0) + Number(hit.amount || 0);
      }
      hit.status = action;
      hit.verifiedAt = new Date().toISOString();
      logEvent('DONATION_' + action, `${pid} (${hit.category}: ${hit.amount}) marked ${action}`, pid);
      return origSendJson(200, { ok: true, pledge: hit, verifiedTotals: evState.verifiedTotals });
    }
  }

  // ---- v105: Kids Eco Zone Config, 30-Day Anti-Bypass Trial & Paid Plan Routes ----
  if (!server._sgKidsState) {
    server._sgKidsState = {
      config: {
        enabled: true,
        trialDays: 30,
        planAmountInr: 49,
        billingCycle: 'monthly', // 'monthly' | 'yearly' | 'onetime'
        planLabel: 'Kids Eco Buddy Family Pass',
        updatedAt: new Date().toISOString()
      },
      families: new Map(), // familyId -> { familyId, nickname, trialStartedAt, paidUntil, status, lastOrderId, updatedAt }
      orders: new Map()    // orderId -> { orderId, familyId, amountPaise, billingCycle, createdAt, status }
    };
    if (hydrationState.configKids && typeof hydrationState.configKids === 'object') {
      server._sgKidsState.config = { ...server._sgKidsState.config, ...hydrationState.configKids };
    }
    hydrationState.kidsFamilies.forEach((v, k) => { server._sgKidsState.families.set(k, v); });
  }
  const kidsState = server._sgKidsState;

  function computeKidsStatus(fam) {
    const cfg = kidsState.config;
    if (!cfg.enabled) {
      return { status: 'DISABLED', daysUsed: 0, daysLeft: 0, trialDays: cfg.trialDays };
    }
    const now = Date.now();
    if (fam.forceExpiredUntil && now < fam.forceExpiredUntil) {
      return { status: 'EXPIRED', daysUsed: cfg.trialDays, daysLeft: 0, trialDays: cfg.trialDays };
    }
    if (fam.paidUntil === 'LIFETIME' || (fam.paidUntil && Number(fam.paidUntil) > now)) {
      return {
        status: 'ACTIVE_PAID',
        daysUsed: Math.max(0, Math.floor((now - Number(fam.trialStartedAt || now)) / 86400000)),
        daysLeft: fam.paidUntil === 'LIFETIME' ? 9999 : Math.max(1, Math.ceil((Number(fam.paidUntil) - now) / 86400000)),
        trialDays: cfg.trialDays,
        paidUntil: fam.paidUntil
      };
    }
    const startMs = Number(fam.trialStartedAt || now);
    const effectiveDays = Math.max(1, Number(cfg.trialDays || 30) + Number(fam.extraTrialDays || 0));
    const daysUsed = Math.max(0, Math.floor((now - startMs) / 86400000));
    const daysLeft = Math.max(0, effectiveDays - daysUsed);
    return {
      status: daysLeft > 0 ? 'TRIAL' : 'EXPIRED',
      daysUsed,
      daysLeft,
      trialDays: effectiveDays,
      trialStartedAt: new Date(startMs).toISOString()
    };
  }

  function sanitizeFamilyId(raw) {
    const clean = String(raw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    return clean.length >= 6 ? clean : '';
  }

  if (req.method === 'GET' && url === '/api/kids/config') {
    return origSendJson(200, {
      ok: true,
      config: kidsState.config,
      paymentMode: RAZORPAY_SECRET ? 'live-razorpay' : 'preview-mock'
    });
  }

  if (req.method === 'POST' && url === '/api/kids/trial/status') {
    const body = await readBody(req);
    const familyId = sanitizeFamilyId(body.familyId);
    if (!familyId) return origSendJson(400, { ok: false, error: 'Valid familyId required.' });
    const nickname = String(body.nickname || 'Eco Kid').replace(/[<>"'`]/g, '').trim().slice(0, 24) || 'Eco Kid';
    let fam = kidsState.families.get(familyId);
    if (!fam) {
      // Never trust client-supplied trialStartedAt to extend trials; always anchor on server clock.
      fam = {
        familyId,
        nickname,
        trialStartedAt: Date.now(),
        extraTrialDays: 0,
        paidUntil: null,
        forceExpiredUntil: 0,
        lastOrderId: null,
        updatedAt: new Date().toISOString()
      };
      kidsState.families.set(familyId, fam);
      sbInsert('sg_posts', { id: 'kid-' + familyId, kind: 'kids_family', data: fam });
      logEvent('KIDS_TRIAL_START', `Started ${kidsState.config.trialDays}d Kids trial for ${nickname}`, familyId);
    } else {
      fam.nickname = nickname;
      fam.updatedAt = new Date().toISOString();
    }
    return origSendJson(200, {
      ok: true,
      familyId,
      config: kidsState.config,
      paymentMode: RAZORPAY_SECRET ? 'live-razorpay' : 'preview-mock',
      trial: computeKidsStatus(fam)
    });
  }

  if (req.method === 'POST' && url === '/api/kids/plan/order') {
    const body = await readBody(req);
    const familyId = sanitizeFamilyId(body.familyId);
    if (!familyId) return origSendJson(400, { ok: false, error: 'Valid familyId required.' });
    const cfg = kidsState.config;
    const amountPaise = Math.max(100, Math.round(Number(cfg.planAmountInr || 49) * 100));
    const rzpKeyId = process.env.RAZORPAY_KEY_ID || '';
    const receipt = 'kids_' + familyId.slice(-8) + '_' + Date.now().toString(36);
    if (RAZORPAY_SECRET && rzpKeyId && typeof fetch === 'function') {
      try {
        const auth = Buffer.from(`${rzpKeyId}:${RAZORPAY_SECRET}`).toString('base64');
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
          body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt })
        });
        const rzpData = await rzpRes.json().catch(() => ({}));
        if (!rzpRes.ok || !rzpData.id) {
          return origSendJson(502, { ok: false, error: 'Razorpay order creation failed.' });
        }
        kidsState.orders.set(rzpData.id, {
          orderId: rzpData.id,
          familyId,
          amountPaise,
          billingCycle: cfg.billingCycle,
          status: 'CREATED',
          createdAt: new Date().toISOString()
        });
        return origSendJson(200, {
          ok: true,
          mode: 'live-razorpay',
          keyId: rzpKeyId,
          orderId: rzpData.id,
          amountPaise,
          currency: 'INR',
          planLabel: cfg.planLabel,
          billingCycle: cfg.billingCycle
        });
      } catch (_) {
        return origSendJson(502, { ok: false, error: 'Razorpay gateway unreachable.' });
      }
    }
    const mockOrderId = 'MOCK_KID_' + Date.now().toString(36).toUpperCase() + '_' + crypto.randomBytes(3).toString('hex').toUpperCase();
    kidsState.orders.set(mockOrderId, {
      orderId: mockOrderId,
      familyId,
      amountPaise,
      billingCycle: cfg.billingCycle,
      status: 'CREATED',
      createdAt: new Date().toISOString()
    });
    return origSendJson(200, {
      ok: true,
      mode: 'preview-mock',
      orderId: mockOrderId,
      amountPaise,
      currency: 'INR',
      planLabel: cfg.planLabel,
      billingCycle: cfg.billingCycle
    });
  }

  if (req.method === 'POST' && url === '/api/kids/plan/verify') {
    const body = await readBody(req);
    const familyId = sanitizeFamilyId(body.familyId);
    const orderId = String(body.orderId || '').trim();
    const ord = kidsState.orders.get(orderId);
    if (!familyId || !ord || ord.familyId !== familyId) {
      return origSendJson(400, { ok: false, error: 'Invalid Kids plan order.' });
    }
    if (RAZORPAY_SECRET && !orderId.startsWith('MOCK_KID_')) {
      const paymentId = String(body.razorpay_payment_id || '');
      const sig = String(body.razorpay_signature || '');
      const expected = crypto.createHmac('sha256', RAZORPAY_SECRET).update(`${orderId}|${paymentId}`).digest('hex');
      if (!paymentId || !sig || !safeCompareHex(expected, sig)) {
        logEvent('KIDS_PAY_FAIL', `Invalid signature on ${orderId}`, familyId);
        return origSendJson(400, { ok: false, error: 'Payment signature verification failed.' });
      }
    }
    let fam = kidsState.families.get(familyId);
    if (!fam) {
      fam = { familyId, nickname: 'Eco Kid', trialStartedAt: Date.now(), extraTrialDays: 0, paidUntil: null, forceExpiredUntil: 0 };
      kidsState.families.set(familyId, fam);
    }
    const cycle = ord.billingCycle || kidsState.config.billingCycle;
    fam.paidUntil = cycle === 'onetime'
      ? 'LIFETIME'
      : (Date.now() + (cycle === 'yearly' ? 365 : 30) * 86400000);
    fam.forceExpiredUntil = 0;
    fam.lastOrderId = orderId;
    fam.updatedAt = new Date().toISOString();
    ord.status = 'PAID';
    sbInsert('sg_orders', { id: orderId, kind: 'kids_plan', amount_paise: ord.amountPaise, status: 'PAID', data: { familyId, cycle } });
    logEvent('KIDS_PLAN_PAID', `Kids plan unlocked (${cycle}, ₹${(ord.amountPaise / 100).toFixed(2)})`, familyId);
    return origSendJson(200, { ok: true, trial: computeKidsStatus(fam) });
  }

  if (url === '/api/dev/kids/config' || url === '/api/dev/kids/families' || url === '/api/dev/kids/override') {
    // DEV_PIN & 5-attempt lockout already verified by the /api/dev/ guard above
    if (req.method === 'POST' && url === '/api/dev/kids/config') {
      const body = await readBody(req);
      const allowedCycles = ['monthly', 'yearly', 'onetime'];
      kidsState.config = {
        enabled: body.enabled !== false,
        trialDays: Math.max(1, Math.min(365, Math.round(Number(body.trialDays || 30)))),
        planAmountInr: Math.max(1, Math.min(9999, Math.round(Number(body.planAmountInr || 49) * 100) / 100)),
        billingCycle: allowedCycles.includes(body.billingCycle) ? body.billingCycle : 'monthly',
        planLabel: String(body.planLabel || 'Kids Eco Buddy Family Pass').replace(/[<>"'`]/g, '').trim().slice(0, 60) || 'Kids Eco Buddy Family Pass',
        updatedAt: new Date().toISOString()
      };
      sbInsert('sg_posts', { id: 'cfg-kids-' + Date.now().toString(36), kind: 'config_kids', data: kidsState.config });
      logEvent('DEV_KIDS_CONFIG', `Kids config: enabled=${kidsState.config.enabled}, trial=${kidsState.config.trialDays}d, ₹${kidsState.config.planAmountInr}/${kidsState.config.billingCycle}`);
      return origSendJson(200, { ok: true, config: kidsState.config });
    }

    if (req.method === 'GET' && url === '/api/dev/kids/families') {
      const list = Array.from(kidsState.families.values()).map((f) => ({
        familyId: f.familyId,
        nickname: f.nickname,
        trialStartedAt: new Date(Number(f.trialStartedAt || Date.now())).toISOString(),
        lastOrderId: f.lastOrderId || null,
        ...computeKidsStatus(f)
      }));
      return origSendJson(200, { ok: true, config: kidsState.config, families: list });
    }

    if (req.method === 'POST' && url === '/api/dev/kids/override') {
      const body = await readBody(req);
      const familyId = sanitizeFamilyId(body.familyId);
      const action = String(body.action || '').toUpperCase();
      if (!familyId) return origSendJson(400, { ok: false, error: 'Valid familyId required.' });
      let fam = kidsState.families.get(familyId);
      if (!fam) {
        fam = { familyId, nickname: 'Eco Kid', trialStartedAt: Date.now(), extraTrialDays: 0, paidUntil: null, forceExpiredUntil: 0, lastOrderId: null };
        kidsState.families.set(familyId, fam);
      }
      if (action === 'EXTEND_7') {
        fam.extraTrialDays = Number(fam.extraTrialDays || 0) + 7;
        fam.forceExpiredUntil = 0;
      } else if (action === 'EXTEND_30') {
        fam.extraTrialDays = Number(fam.extraTrialDays || 0) + 30;
        fam.forceExpiredUntil = 0;
      } else if (action === 'UNLOCK_PAID') {
        const cycle = kidsState.config.billingCycle;
        fam.paidUntil = cycle === 'onetime' ? 'LIFETIME' : (Date.now() + (cycle === 'yearly' ? 365 : 30) * 86400000);
        fam.forceExpiredUntil = 0;
      } else if (action === 'EXPIRE_NOW') {
        fam.paidUntil = null;
        fam.forceExpiredUntil = Date.now() + 365 * 86400000;
      } else if (action === 'RESET_TRIAL') {
        fam.trialStartedAt = Date.now();
        fam.extraTrialDays = 0;
        fam.paidUntil = null;
        fam.forceExpiredUntil = 0;
      } else {
        return origSendJson(400, { ok: false, error: 'Unknown override action.' });
      }
      fam.updatedAt = new Date().toISOString();
      logEvent('DEV_KIDS_OVERRIDE', `${action} applied to ${familyId}`, familyId);
      return origSendJson(200, { ok: true, family: { familyId, nickname: fam.nickname, ...computeKidsStatus(fam) } });
    }
  }

  // ---- v106: Unified Master Pricing Control Center Routes ----
  if (!server._sgPriceHub) {
    server._sgPriceHub = {
      plans: {
        beginner_free: { monthlyInr: 0, yearlyInr: 0 },
        pro: { monthlyInr: 99, yearlyInr: 949 },
        master: { monthlyInr: 199, yearlyInr: 1899 }
      },
      marketplace: {
        minPriceInr: 150,
        buyerFeePct: 5.0,
        sellerFeePct: 5.0,
        buyerPlatformFeeInr: 4.5,
        sellerPlatformFeeInr: 4.5,
        maxAiDiscountPct: 10.0,
        overpriceWarnPct: 20.0,
        courierSmallInr: 50,
        courierMediumInr: 90,
        courierLargeInr: 160,
        courierBufferInr: 10,
        gatewayFeePct: 2.0,
        greenTaxPct: 0.0,
        nonGreenDefaultTaxPct: 12.0,
        escrowHours: 48
      },
      scrapRates: { paper: 12, plastic: 18, metal: 32, glass: 6, ewaste: 45 },
      referral: { enabled: true, couponInr: 20, rareSeeds: 1, minTasksRequired: 1 },
      pets: { peacock: 199, golden_turtle: 299, phoenix: 499 },
      kids: { enabled: true, trialDays: 30, planAmountInr: 49, billingCycle: 'monthly', planLabel: 'Kids Eco Buddy Family Pass' },
      featureGate: { userFreeAdvLv: 3, kidsFreeAdvLv: 5, kidsLockMode: 'both' },
      donations: { cashEnabled: false, presetsInr: [50, 100, 250, 500], cashGoalInr: 25000 },
      customRates: [],
      audit: [],
      updatedAt: new Date().toISOString()
    };
    if (hydrationState.configPriceHub && typeof hydrationState.configPriceHub === 'object') {
      const ch = hydrationState.configPriceHub;
      if (ch.plans) server._sgPriceHub.plans = { ...server._sgPriceHub.plans, ...ch.plans };
      if (ch.marketplace) server._sgPriceHub.marketplace = { ...server._sgPriceHub.marketplace, ...ch.marketplace };
      if (ch.scrapRates) server._sgPriceHub.scrapRates = { ...server._sgPriceHub.scrapRates, ...ch.scrapRates };
      if (ch.referral) server._sgPriceHub.referral = { ...server._sgPriceHub.referral, ...ch.referral };
      if (ch.pets) server._sgPriceHub.pets = { ...server._sgPriceHub.pets, ...ch.pets };
      if (ch.kids) server._sgPriceHub.kids = { ...server._sgPriceHub.kids, ...ch.kids };
      if (ch.featureGate) server._sgPriceHub.featureGate = { ...server._sgPriceHub.featureGate, ...ch.featureGate };
      if (ch.donations) server._sgPriceHub.donations = { ...server._sgPriceHub.donations, ...ch.donations };
      if (Array.isArray(ch.customRates)) server._sgPriceHub.customRates = ch.customRates;
      if (Array.isArray(ch.audit)) server._sgPriceHub.audit = ch.audit;
      if (ch.updatedAt) server._sgPriceHub.updatedAt = ch.updatedAt;
    }
  }
  const priceHub = server._sgPriceHub;

  if (req.method === 'GET' && url === '/api/config/pricing-hub') {
    return origSendJson(200, { ok: true, hub: priceHub });
  }

  if (req.method === 'POST' && url === '/api/dev/pricing-hub') {
    // DEV_PIN & 5-attempt lockout already verified by /api/dev/ guard above
    const body = await readBody(req);
    const num = (v, min, max, fb) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 100) / 100)) : fb;
    };
    const cleanTxt = (s, maxLen, fb = '') => String(s || fb).replace(/[<>"'`]/g, '').trim().slice(0, maxLen);

    if (body.plans && typeof body.plans === 'object') {
      priceHub.plans = {
        beginner_free: {
          monthlyInr: num(body.plans.beginner_free?.monthlyInr, 0, 99999, priceHub.plans.beginner_free.monthlyInr),
          yearlyInr: num(body.plans.beginner_free?.yearlyInr, 0, 999999, priceHub.plans.beginner_free.yearlyInr)
        },
        pro: {
          monthlyInr: num(body.plans.pro?.monthlyInr, 0, 99999, priceHub.plans.pro.monthlyInr),
          yearlyInr: num(body.plans.pro?.yearlyInr, 0, 999999, priceHub.plans.pro.yearlyInr)
        },
        master: {
          monthlyInr: num(body.plans.master?.monthlyInr, 0, 99999, priceHub.plans.master.monthlyInr),
          yearlyInr: num(body.plans.master?.yearlyInr, 0, 999999, priceHub.plans.master.yearlyInr)
        }
      };
    }

    if (body.marketplace && typeof body.marketplace === 'object') {
      const m = body.marketplace;
      const cur = priceHub.marketplace;
      priceHub.marketplace = {
        minPriceInr: num(m.minPriceInr, 1, 999999, cur.minPriceInr),
        buyerFeePct: num(m.buyerFeePct, 0, 50, cur.buyerFeePct),
        sellerFeePct: num(m.sellerFeePct, 0, 50, cur.sellerFeePct),
        buyerPlatformFeeInr: num(m.buyerPlatformFeeInr, 0, 5000, cur.buyerPlatformFeeInr),
        sellerPlatformFeeInr: num(m.sellerPlatformFeeInr, 0, 5000, cur.sellerPlatformFeeInr),
        maxAiDiscountPct: num(m.maxAiDiscountPct, 0, 50, cur.maxAiDiscountPct),
        overpriceWarnPct: num(m.overpriceWarnPct, 0, 200, cur.overpriceWarnPct),
        courierSmallInr: num(m.courierSmallInr, 0, 5000, cur.courierSmallInr),
        courierMediumInr: num(m.courierMediumInr, 0, 10000, cur.courierMediumInr),
        courierLargeInr: num(m.courierLargeInr, 0, 25000, cur.courierLargeInr),
        courierBufferInr: num(m.courierBufferInr, 0, 5000, cur.courierBufferInr),
        gatewayFeePct: num(m.gatewayFeePct, 0, 15, cur.gatewayFeePct),
        greenTaxPct: num(m.greenTaxPct, 0, 28, cur.greenTaxPct),
        nonGreenDefaultTaxPct: num(m.nonGreenDefaultTaxPct, 0, 28, cur.nonGreenDefaultTaxPct),
        escrowHours: Math.round(num(m.escrowHours, 1, 720, cur.escrowHours))
      };
      // Mirror core rules into devControls so /api/pricing/calculate stays aligned
      devControls.rules = Object.assign({}, devControls.rules || {}, {
        minPriceInr: priceHub.marketplace.minPriceInr,
        buyerFeePct: priceHub.marketplace.buyerFeePct,
        sellerFeePct: priceHub.marketplace.sellerFeePct,
        buyerPlatformFeeInr: priceHub.marketplace.buyerPlatformFeeInr,
        sellerPlatformFeeInr: priceHub.marketplace.sellerPlatformFeeInr,
        maxAiDiscountPct: priceHub.marketplace.maxAiDiscountPct,
        courierBufferInr: priceHub.marketplace.courierBufferInr,
        nonGreenDefaultTaxPct: priceHub.marketplace.nonGreenDefaultTaxPct
      });
    }

    if (body.scrapRates && typeof body.scrapRates === 'object') {
      const sr = body.scrapRates;
      const cur = priceHub.scrapRates;
      priceHub.scrapRates = {
        paper: num(sr.paper, 0, 5000, cur.paper),
        plastic: num(sr.plastic, 0, 5000, cur.plastic),
        metal: num(sr.metal, 0, 5000, cur.metal),
        glass: num(sr.glass, 0, 5000, cur.glass),
        ewaste: num(sr.ewaste, 0, 5000, cur.ewaste)
      };
      devControls.scrapRates = Object.assign({}, priceHub.scrapRates);
    }

    if (body.referral && typeof body.referral === 'object') {
      const rf = body.referral;
      const cur = priceHub.referral;
      priceHub.referral = {
        enabled: typeof rf.enabled === 'boolean' ? rf.enabled : cur.enabled,
        couponInr: num(rf.couponInr, 0, 10000, cur.couponInr),
        rareSeeds: Math.round(num(rf.rareSeeds, 0, 50, cur.rareSeeds)),
        minTasksRequired: Math.round(num(rf.minTasksRequired, 1, 20, cur.minTasksRequired))
      };
      devControls.referral = Object.assign({}, priceHub.referral);
    }

    if (body.pets && typeof body.pets === 'object') {
      const p = body.pets;
      priceHub.pets = {
        peacock: num(p.peacock, 0, 99999, priceHub.pets.peacock),
        golden_turtle: num(p.golden_turtle, 0, 99999, priceHub.pets.golden_turtle),
        phoenix: num(p.phoenix, 0, 99999, priceHub.pets.phoenix)
      };
    }

    if (body.kids && typeof body.kids === 'object') {
      const k = body.kids;
      const allowedCycles = ['monthly', 'yearly', 'onetime'];
      priceHub.kids = {
        enabled: typeof k.enabled === 'boolean' ? k.enabled : priceHub.kids.enabled,
        trialDays: Math.round(num(k.trialDays, 1, 365, priceHub.kids.trialDays)),
        planAmountInr: num(k.planAmountInr, 1, 99999, priceHub.kids.planAmountInr),
        billingCycle: allowedCycles.includes(k.billingCycle) ? k.billingCycle : priceHub.kids.billingCycle,
        planLabel: cleanTxt(k.planLabel, 60, priceHub.kids.planLabel)
      };
      kidsState.config = Object.assign({}, kidsState.config, priceHub.kids, { updatedAt: new Date().toISOString() });
    }

    if (body.featureGate && typeof body.featureGate === 'object') {
      const fg = body.featureGate;
      priceHub.featureGate = {
        userFreeAdvLv: Math.round(num(fg.userFreeAdvLv, 1, 25, priceHub.featureGate.userFreeAdvLv)),
        kidsFreeAdvLv: Math.round(num(fg.kidsFreeAdvLv, 1, 10, priceHub.featureGate.kidsFreeAdvLv)),
        kidsLockMode: ['both', 'level', 'days'].includes(fg.kidsLockMode) ? fg.kidsLockMode : priceHub.featureGate.kidsLockMode
      };
    }

    if (body.donations && typeof body.donations === 'object') {
      const d = body.donations;
      const presets = Array.isArray(d.presetsInr)
        ? d.presetsInr.map((x) => Math.max(1, Math.round(Number(x) || 0))).filter((x) => x > 0 && x <= 100000).slice(0, 8)
        : priceHub.donations.presetsInr;
      priceHub.donations = {
        cashEnabled: typeof d.cashEnabled === 'boolean' ? d.cashEnabled : priceHub.donations.cashEnabled,
        presetsInr: presets.length ? presets : [50, 100, 250, 500],
        cashGoalInr: Math.round(num(d.cashGoalInr, 100, 10000000, priceHub.donations.cashGoalInr))
      };
      if (evState && evState.donationConfig) {
        evState.donationConfig.cashEnabled = priceHub.donations.cashEnabled;
        evState.donationConfig.presetsInr = priceHub.donations.presetsInr;
        if (evState.donationConfig.goals) evState.donationConfig.goals.cash = priceHub.donations.cashGoalInr;
      }
    }

    if (Array.isArray(body.customRates)) {
      priceHub.customRates = body.customRates.slice(0, 50).map((r, i) => ({
        id: cleanTxt(r && r.id, 32, 'cr-' + (Date.now().toString(36)) + '-' + i),
        label: cleanTxt(r && r.label, 60, 'Custom Rate'),
        category: cleanTxt(r && r.category, 24, 'General'),
        amountInr: num(r && r.amountInr, 0, 999999, 0),
        unit: cleanTxt(r && r.unit, 20, '₹/item'),
        active: !(r && r.active === false)
      }));
    }

    priceHub.updatedAt = new Date().toISOString();
    priceHub.audit.unshift({
      id: 'PH-' + Date.now().toString(36).toUpperCase(),
      ts: priceHub.updatedAt,
      note: cleanTxt(body.note, 140, 'Developer updated Master Pricing Hub')
    });
    if (priceHub.audit.length > 50) priceHub.audit.length = 50;

    sbInsert('sg_posts', { id: 'cfg-pricehub-' + Date.now().toString(36), kind: 'config_price_hub', data: priceHub });
    logEvent('DEV_PRICE_HUB_UPDATED', `Master Pricing Hub updated (${priceHub.customRates.length} custom rates)`);
    return origSendJson(200, { ok: true, hub: priceHub });
  }

  // ---- v109: Free Neural Open-Source TTS Endpoint (msedge-tts) ----
  // Voices: Tamil (ta-IN-PallaviNeural), Indian English/Tanglish (en-IN-NeerjaNeural)
  if (req.method === 'POST' && url === '/api/tts/speak') {
    const body = await readBody(req);
    const rawText = String(body.text || '').trim();
    const cleanText = rawText
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
      .replace(/[*#`~_]/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .slice(0, 320);
    if (!cleanText) return origSendJson(400, { ok: false, error: 'Text required.' });

    let msedge;
    try { msedge = require('msedge-tts'); } catch (_) {
      return origSendJson(503, { ok: false, fallback: true, error: 'Neural TTS package not installed on server yet.' });
    }

    const lang = String(body.lang || 'tanglish').toLowerCase();
    const mode = body.mode === 'kids' ? 'kids' : 'friend';
    const style = body.style === 'playful' ? 'playful' : 'soft';
    const hasTamil = /[\u0B80-\u0BFF]/.test(cleanText);
    const voice = (lang === 'tamil' || hasTamil)
      ? 'ta-IN-PallaviNeural'
      : 'en-IN-NeerjaNeural';
    const rate = mode === 'kids'
      ? (style === 'playful' ? 0.98 : 0.91)
      : 1.0;
    const pitch = mode === 'kids'
      ? (style === 'playful' ? '+14Hz' : '+8Hz')
      : '+0Hz';

    if (!server._sgTtsCache) server._sgTtsCache = new Map();
    const cacheKey = `${voice}|${rate}|${pitch}|${cleanText}`;
    let audioBuf = server._sgTtsCache.get(cacheKey) || null;
    if (!audioBuf) {
      let tts;
      try {
        tts = new msedge.MsEdgeTTS({ connectionTimeoutMs: 6000, synthesisTimeoutMs: 10000 });
        await tts.setMetadata(voice, msedge.OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        const { audioStream } = tts.toStream(cleanText, { rate, pitch });
        const chunks = [];
        for await (const c of audioStream) chunks.push(c);
        audioBuf = Buffer.concat(chunks);
        tts.close();
        if (audioBuf.length > 0 && audioBuf.length < 350000) {
          server._sgTtsCache.set(cacheKey, audioBuf);
          if (server._sgTtsCache.size > 40) {
            const oldestKey = server._sgTtsCache.keys().next().value;
            server._sgTtsCache.delete(oldestKey);
          }
        }
      } catch (err) {
        if (tts) try { tts.close(); } catch (_) {}
        return origSendJson(502, { ok: false, fallback: true, error: 'Neural TTS temporarily unavailable.' });
      }
    }

    const origin = (reqOrigin && ALLOWED_ORIGINS.has(reqOrigin))
      ? reqOrigin
      : 'https://kamaleshmvijay007-ux.github.io';
    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': audioBuf.length,
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': origin,
      'Vary': 'Origin',
      'X-Content-Type-Options': 'nosniff',
      'X-SG-Voice': voice
    });
    return res.end(audioBuf);
  }

  // ---- v119: Company Hub, Donor Trust, Official-Only Payment Warning, Partners & 24/7 Trust AI ----
  if (!server._sgCompanyState) {
    server._sgCompanyState = {
      profile: {
        appName: 'ScrapGenius',
        companyName: 'ScrapGenius Eco Innovation',
        tagline: 'Turn Waste into Wealth & Real Green Impact',
        story: 'ScrapGenius empowers families, students, makers, and communities to upcycle waste, verify street clean-ups, grow real-world trees, and trade safely with Escrow protection.',
        mission: 'Build a cleaner, zero-waste, scam-free eco economy for every home and school.',
        legalEntity: '',
        cinOrReg: '',
        gstOrPan: '',
        ngo80g: '',
        address: 'Tamil Nadu, India',
        supportEmail: '',
        supportPhone: '',
        businessHours: 'Mon–Sat, 9:30 AM – 6:30 PM IST',
        officialDomain: 'https://kamaleshmvijay007-ux.github.io/scrapgenius/',
        officialPaymentChannel: 'Official ScrapGenius In-App Razorpay Checkout',
        grievanceOfficer: '',
        grievanceEmail: '',
        grievanceSla: '48–72 hours',
        refundPolicy: 'Escrow marketplace orders are protected for 48 hours after delivery confirmation. Digital passes can be paused/cancelled anytime from account settings.',
        introVideoEmbed: '',
        updatedAt: new Date().toISOString()
      },
      socials: [
        { id: 'instagram', label: 'Instagram', icon: '📸', url: '', active: false },
        { id: 'youtube', label: 'YouTube', icon: '▶️', url: '', active: false },
        { id: 'x', label: 'X (Twitter)', icon: '𝕏', url: '', active: false },
        { id: 'facebook', label: 'Facebook', icon: '📘', url: '', active: false },
        { id: 'linkedin', label: 'LinkedIn', icon: '💼', url: '', active: false },
        { id: 'whatsapp', label: 'WhatsApp Channel', icon: '💬', url: '', active: false }
      ],
      partners: [
        {
          id: 'pt-community-schools',
          name: 'Tamil Nadu Eco Schools Network',
          icon: '🏫',
          category: 'School',
          city: 'Chennai',
          contribution: 'Weekend clean-up drives & student recycling education',
          website: '',
          verified: true,
          active: true
        }
      ],
      proofs: [
        {
          id: 'prf-seed-1',
          title: 'Initial Verified Seed Distribution',
          city: 'Chennai',
          category: 'seeds',
          qty: 45,
          date: '2026-12-20',
          summary: 'Verified native seed packs handed over to local green volunteers.',
          photoUrl: '',
          active: true
        }
      ],
      paymentWarning: {
        tanglish: 'Official ScrapGenius in-app checkout vazhiyaa mattum dhaan pay / donate pannanum. Personal UPI, WhatsApp/Telegram DM, third-party agents, or external links-ku endha kaasu-m anuppaadheenga. Veliyil yaarukkum panam anuppinaa adharkku company endha vithathilum poruppu illa.',
        tamil: 'அதிகாரப்பூர்வ ScrapGenius செயலிக்குள் உள்ள checkout வழியாக மட்டுமே பணம் / நன்கொடை செலுத்தவும். தனிநபர் UPI, WhatsApp/Telegram DM, முகவர்கள் அல்லது வெளிப்புற இணைப்புகளுக்குப் பணம் அனுப்ப வேண்டாம். வெளியே யாருக்கும் பணம் அனுப்பினால் அதற்கு நிறுவனம் எந்த விதத்திலும் பொறுப்பாகாது.',
        english: 'Pay or donate ONLY through the official ScrapGenius in-app checkout. Never send money to personal UPI numbers, WhatsApp/Telegram DMs, agents, or external links. The company is NOT responsible for any loss, dispute, or refund for payments sent outside official channels.'
      },
      scamAlert: { enabled: false, message: '' },
      updatedAt: new Date().toISOString()
    };
    if (hydrationState.configCompany && typeof hydrationState.configCompany === 'object') {
      const cc = hydrationState.configCompany;
      if (cc.profile) server._sgCompanyState.profile = { ...server._sgCompanyState.profile, ...cc.profile };
      if (Array.isArray(cc.socials)) server._sgCompanyState.socials = cc.socials;
      if (Array.isArray(cc.partners)) server._sgCompanyState.partners = cc.partners;
      if (Array.isArray(cc.proofs)) server._sgCompanyState.proofs = cc.proofs;
      if (cc.paymentWarning) server._sgCompanyState.paymentWarning = { ...server._sgCompanyState.paymentWarning, ...cc.paymentWarning };
      if (cc.scamAlert) server._sgCompanyState.scamAlert = { ...server._sgCompanyState.scamAlert, ...cc.scamAlert };
      if (cc.updatedAt) server._sgCompanyState.updatedAt = cc.updatedAt;
    }
  }
  if (!server._sgPartnerApps) {
    server._sgPartnerApps = new Map();
    hydrationState.partnerApps.forEach((v, k) => server._sgPartnerApps.set(k, v));
  }
  const companyState = server._sgCompanyState;
  const partnerApps = server._sgPartnerApps;

  const cleanStr = (s, max = 180) => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, max);
  const cleanHttpsUrl = (u) => {
    const raw = String(u || '').trim();
    if (!raw) return '';
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== 'https:') return '';
      if (/(bit\.ly|tinyurl\.|t\.me|wa\.me|shorturl)/i.test(parsed.hostname)) return '';
      return parsed.toString().slice(0, 300);
    } catch (_) {
      return '';
    }
  };
  const cleanYtEmbed = (u) => {
    const safe = cleanHttpsUrl(u);
    if (!safe) return '';
    try {
      const p = new URL(safe);
      if ((p.hostname === 'www.youtube-nocookie.com' || p.hostname === 'www.youtube.com') && p.pathname.startsWith('/embed/')) {
        return safe;
      }
      return '';
    } catch (_) { return ''; }
  };

  const buildTrustAiReport = () => {
    const findings = [];
    let score = 100;
    const add = (severity, area, message, fix) => {
      findings.push({ severity, area, message, fix, ts: new Date().toISOString() });
      score -= severity === 'CRITICAL' ? 20 : severity === 'HIGH' ? 12 : severity === 'MEDIUM' ? 6 : 0;
    };

    const p = companyState.profile || {};
    const w = companyState.paymentWarning || {};
    if (!w.english || !w.tanglish || !w.tamil) {
      add('CRITICAL', 'PAYMENT_WARNING', 'One or more languages missing Official-Only Payment Warning text.', 'Fill Tanglish, Tamil & English warnings in About & Trust.');
    }
    if (!p.supportEmail) add('MEDIUM', 'COMPANY_INFO', 'Official Support Email is blank.', 'Add verified company support email in About & Trust.');
    if (!p.grievanceOfficer || !p.grievanceEmail) add('MEDIUM', 'COMPLIANCE', 'Grievance Officer name/email not configured (India IT Rules best practice).', 'Add Grievance Officer & Email in About & Trust.');
    const cashOn = Boolean(server._sgEventsState && server._sgEventsState.donationConfig && server._sgEventsState.donationConfig.cashEnabled);
    if (cashOn && (!p.legalEntity || !p.supportEmail || !p.grievanceEmail)) {
      add('CRITICAL', 'DONOR_COMPLIANCE', 'Cash Donation Fund is ON while legal entity / support / grievance details are missing.', 'Complete legal & grievance details or pause Cash Fund.');
    }
    for (const s of (companyState.socials || [])) {
      if (s.active && (!s.url || !cleanHttpsUrl(s.url))) {
        add('HIGH', 'SOCIAL_URL', `Active social link "${s.label}" has missing or invalid non-HTTPS URL.`, 'Fix URL or turn toggle OFF.');
      }
    }
    for (const pt of (companyState.partners || [])) {
      if (pt.active && pt.website && !cleanHttpsUrl(pt.website)) {
        add('HIGH', 'PARTNER_URL', `Partner "${pt.name}" website failed HTTPS allowlist check.`, 'Use valid https:// domain.');
      }
    }
    if (p.introVideoEmbed && !cleanYtEmbed(p.introVideoEmbed)) {
      add('HIGH', 'VIDEO_EMBED', 'Intro video URL is not an allowed youtube-nocookie/youtube /embed/ URL.', 'Clear or fix embed URL.');
    }
    const pendingApps = Array.from(partnerApps.values()).filter((a) => a.status === 'PENDING');
    if (pendingApps.length) {
      add('INFO', 'PARTNERS_QUEUE', `${pendingApps.length} partner application(s) waiting for Developer review.`, 'Review in About & Trust tab.');
    }
    const pendingPledges = server._sgPledges ? Array.from(server._sgPledges.values()).filter((x) => x.status === 'PENDING') : [];
    if (pendingPledges.length) {
      add('INFO', 'DONOR_QUEUE', `${pendingPledges.length} donor pledge(s) waiting for verification.`, 'Verify in Events tab.');
    }
    const scamBlocks = auditLogs.filter((l) => /BLOCK|TAMPER|RATE_LIMIT|HIJACK/i.test(l.type)).length;
    if (scamBlocks > 0) {
      add('INFO', 'SECURITY_SHIELD', `Server shield blocked ${scamBlocks} suspicious/tamper/rate-limit events.`, 'No action needed — shield active.');
    }
    if (companyState.scamAlert && companyState.scamAlert.enabled) {
      add('INFO', 'SCAM_ALERT', 'Active Live Scam Alert Banner is broadcasting across all pages.', 'Disable once resolved.');
    }
    score = Math.max(0, Math.min(100, score));
    return {
      ok: true,
      trustScore: score,
      status: score >= 85 ? 'HEALTHY' : score >= 65 ? 'ATTENTION' : 'ACTION_REQUIRED',
      metrics: {
        ordersCount: orders.size,
        verifiedPledges: server._sgPledges ? Array.from(server._sgPledges.values()).filter((x) => x.status === 'VERIFIED').length : 0,
        pendingPledges: pendingPledges.length,
        activeSocials: (companyState.socials || []).filter((x) => x.active && x.url).length,
        activePartners: (companyState.partners || []).filter((x) => x.active).length,
        pendingPartnerApps: pendingApps.length,
        kidsFamilies: server._sgKidsState ? server._sgKidsState.families.size : 0,
        blockedThreats: scamBlocks,
        cashFundEnabled: cashOn,
        dbMode: SUPABASE_ENABLED ? 'supabase' : 'memory',
        paymentMode: RAZORPAY_SECRET ? 'live-razorpay' : 'sandbox'
      },
      findings,
      pendingPartnerApps: pendingApps.slice(0, 50),
      checkedAt: new Date().toISOString()
    };
  };

  // Public read: Company, Social, Partners, Payment Warning & Transparency counts
  if (req.method === 'GET' && url === '/api/config/company') {
    const blockedCount = auditLogs.filter((l) => /BLOCK|TAMPER|RATE_LIMIT|HIJACK/i.test(l.type)).length;
    const evVerified = (server._sgEventsState && server._sgEventsState.verifiedTotals) || { seeds: 0, nursery: 0, pet_care: 0, cash: 0 };
    return origSendJson(200, {
      ok: true,
      company: {
        profile: companyState.profile,
        socials: (companyState.socials || []).filter((s) => s.active && cleanHttpsUrl(s.url)),
        partners: (companyState.partners || []).filter((pt) => pt.active),
        proofs: (companyState.proofs || []).filter((pf) => pf.active),
        paymentWarning: companyState.paymentWarning,
        scamAlert: companyState.scamAlert,
        transparency: {
          verifiedSeeds: Number(evVerified.seeds || 0),
          verifiedNursery: Number(evVerified.nursery || 0),
          verifiedPetCare: Number(evVerified.pet_care || 0),
          verifiedCash: Number(evVerified.cash || 0),
          activePartners: (companyState.partners || []).filter((pt) => pt.active).length,
          scamsBlocked: blockedCount,
          grievanceSla: companyState.profile.grievanceSla || '48–72 hours'
        },
        updatedAt: companyState.updatedAt
      }
    });
  }

  // Public read: Verify official Order ID or Pledge ID (ZERO PII returned!)
  if (req.method === 'GET' && url === '/api/trust/verify') {
    const qUrl = new URL(req.url || '/api/trust/verify', 'http://localhost');
    const id = String(qUrl.searchParams.get('id') || '').trim().toUpperCase().slice(0, 64);
    if (!id || id.length < 4) return origSendJson(400, { ok: false, verified: false, error: 'Valid Order or Pledge ID required.' });
    const ord = orders.get(id);
    if (ord) {
      return origSendJson(200, {
        ok: true,
        verified: true,
        kind: 'MARKETPLACE_ORDER',
        id: ord.id,
        status: ord.status || 'ESCROW_HOLD',
        createdAt: ord.createdAt || null,
        officialChannel: companyState.profile.officialPaymentChannel
      });
    }
    const plg = server._sgPledges ? server._sgPledges.get(id) : null;
    if (plg) {
      return origSendJson(200, {
        ok: true,
        verified: true,
        kind: 'DONATION_PLEDGE',
        id: plg.id,
        category: plg.category,
        amount: plg.amount,
        city: plg.city,
        status: plg.status,
        createdAt: plg.createdAt || null,
        officialChannel: companyState.profile.officialPaymentChannel
      });
    }
    return origSendJson(404, {
      ok: true,
      verified: false,
      id,
      message: 'ID not found in official ScrapGenius records. Do NOT trust unverified screenshots or third-party payment claims.'
    });
  }

  // Public submit: Partner / Sponsor onboarding request (queued as PENDING — never auto-published!)
  if (req.method === 'POST' && url === '/api/partners/apply') {
    const body = await readBody(req);
    const rawCheck = String(body.name || '') + ' ' + String(body.message || '') + ' ' + String(body.city || '') + ' ' + String(body.email || '');
    if (/(<\s*script|javascript:|onerror\s*=|onload\s*=|<\s*iframe|bit\.ly|tinyurl\.|t\.me|wa\.me|send to my upi|dm me)/i.test(rawCheck)) {
      logEvent('PARTNER_BLOCK', `Blocked suspicious partner application from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Unsafe text or shortened links blocked.' });
    }
    const orgName = cleanStr(body.name, 80);
    const city = cleanStr(body.city, 40);
    const category = cleanStr(body.category || 'NGO', 30);
    const message = cleanStr(body.message, 240);
    const contactEmail = cleanStr(body.email, 80);
    const websiteRaw = String(body.website || '').trim();
    const website = websiteRaw ? cleanHttpsUrl(websiteRaw) : '';
    if (!orgName || orgName.length < 2) return origSendJson(400, { ok: false, error: 'Organization name required.' });
    if (websiteRaw && !website) {
      return origSendJson(400, { ok: false, error: 'Website must be a valid https:// URL.' });
    }
    const id = 'PTA-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const app = { id, name: orgName, category, city: city || 'India', email: contactEmail, website, message, status: 'PENDING', createdAt: new Date().toISOString() };
    partnerApps.set(id, app);
    sbInsert('sg_posts', { id, kind: 'partner_app', data: app });
    logEvent('PARTNER_APPLY', `New partner application: ${orgName} (${category}, ${app.city})`, id);
    return origSendJson(201, { ok: true, id, status: 'PENDING' });
  }

  // Developer PIN-protected routes: /api/dev/company, /api/dev/trust/report, /api/dev/partners/review
  if (url === '/api/dev/company' || url === '/api/dev/trust/report' || url === '/api/dev/partners/review') {
    const fRec = devFailMap.get(ip) || { count: 0, lockUntil: 0 };
    if (fRec.lockUntil && Date.now() < fRec.lockUntil) {
      return origSendJson(429, { ok: false, error: 'Too many failed PIN attempts. Try again in 15 minutes.' });
    }
    const pin = String(req.headers['x-dev-pin'] || '');
    const pinBuf = Buffer.from(pin);
    const devBuf = Buffer.from(String(DEV_PIN));
    const okPin = pinBuf.length === devBuf.length && crypto.timingSafeEqual(pinBuf, devBuf);
    if (!okPin) {
      fRec.count += 1;
      if (fRec.count >= 5) fRec.lockUntil = Date.now() + 15 * 60 * 1000;
      devFailMap.set(ip, fRec);
      logEvent('DEV_AUTH_FAIL', `Rejected ${url} from ${ip}`);
      return origSendJson(401, { ok: false, error: 'Unauthorized Developer PIN.' });
    }
    devFailMap.delete(ip);

    if (req.method === 'GET' && url === '/api/dev/trust/report') {
      return origSendJson(200, buildTrustAiReport());
    }

    if (req.method === 'POST' && url === '/api/dev/company') {
      const body = await readBody(req);
      if (body.profile && typeof body.profile === 'object') {
        const p = body.profile;
        companyState.profile = {
          appName: cleanStr(p.appName || 'ScrapGenius', 40),
          companyName: cleanStr(p.companyName || 'ScrapGenius Eco Innovation', 80),
          tagline: cleanStr(p.tagline, 120),
          story: cleanStr(p.story, 500),
          mission: cleanStr(p.mission, 240),
          legalEntity: cleanStr(p.legalEntity, 100),
          cinOrReg: cleanStr(p.cinOrReg, 60),
          gstOrPan: cleanStr(p.gstOrPan, 60),
          ngo80g: cleanStr(p.ngo80g, 60),
          address: cleanStr(p.address, 180),
          supportEmail: cleanStr(p.supportEmail, 80),
          supportPhone: cleanStr(p.supportPhone, 24),
          businessHours: cleanStr(p.businessHours, 80),
          officialDomain: cleanHttpsUrl(p.officialDomain) || companyState.profile.officialDomain,
          officialPaymentChannel: cleanStr(p.officialPaymentChannel || 'Official ScrapGenius In-App Razorpay Checkout', 100),
          grievanceOfficer: cleanStr(p.grievanceOfficer, 80),
          grievanceEmail: cleanStr(p.grievanceEmail, 80),
          grievanceSla: cleanStr(p.grievanceSla || '48–72 hours', 40),
          refundPolicy: cleanStr(p.refundPolicy, 400),
          introVideoEmbed: cleanYtEmbed(p.introVideoEmbed),
          updatedAt: new Date().toISOString()
        };
      }
      if (Array.isArray(body.socials)) {
        companyState.socials = body.socials.slice(0, 12).map((s, i) => ({
          id: cleanStr(s.id || ('soc-' + i), 32),
          label: cleanStr(s.label || 'Social', 40),
          icon: cleanStr(s.icon || '🔗', 8),
          url: cleanHttpsUrl(s.url),
          active: Boolean(s.active && cleanHttpsUrl(s.url))
        }));
      }
      if (Array.isArray(body.partners)) {
        companyState.partners = body.partners.slice(0, 30).map((pt, i) => ({
          id: cleanStr(pt.id || ('pt-' + Date.now().toString(36) + '-' + i), 40),
          name: cleanStr(pt.name, 80),
          icon: cleanStr(pt.icon || '🤝', 8),
          category: cleanStr(pt.category || 'Partner', 30),
          city: cleanStr(pt.city || 'India', 40),
          contribution: cleanStr(pt.contribution, 180),
          website: cleanHttpsUrl(pt.website),
          verified: pt.verified !== false,
          active: pt.active !== false
        })).filter((pt) => pt.name);
      }
      if (Array.isArray(body.proofs)) {
        companyState.proofs = body.proofs.slice(0, 40).map((pf, i) => ({
          id: cleanStr(pf.id || ('prf-' + Date.now().toString(36) + '-' + i), 40),
          title: cleanStr(pf.title, 90),
          city: cleanStr(pf.city || 'India', 40),
          category: cleanStr(pf.category || 'seeds', 24),
          qty: Math.max(0, Math.min(1000000, Number(pf.qty || 0))),
          date: cleanStr(pf.date, 20),
          summary: cleanStr(pf.summary, 220),
          photoUrl: cleanHttpsUrl(pf.photoUrl),
          active: pf.active !== false
        })).filter((pf) => pf.title);
      }
      if (body.paymentWarning && typeof body.paymentWarning === 'object') {
        const w = body.paymentWarning;
        companyState.paymentWarning = {
          tanglish: cleanStr(w.tanglish || companyState.paymentWarning.tanglish, 500),
          tamil: cleanStr(w.tamil || companyState.paymentWarning.tamil, 500),
          english: cleanStr(w.english || companyState.paymentWarning.english, 500)
        };
      }
      if (body.scamAlert && typeof body.scamAlert === 'object') {
        companyState.scamAlert = {
          enabled: Boolean(body.scamAlert.enabled),
          message: cleanStr(body.scamAlert.message, 220)
        };
      }
      companyState.updatedAt = new Date().toISOString();
      sbInsert('sg_posts', { id: 'cfg-company-' + Date.now().toString(36) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase(), kind: 'config_company', data: companyState });
      logEvent('COMPANY_UPDATED', `Updated About & Trust config (${companyState.socials.filter((x) => x.active).length} socials, ${companyState.partners.filter((x) => x.active).length} partners)`);
      return origSendJson(200, { ok: true, company: companyState, report: buildTrustAiReport() });
    }

    if (req.method === 'POST' && url === '/api/dev/partners/review') {
      const body = await readBody(req);
      const id = String(body.id || '').trim();
      const action = body.action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
      const app = partnerApps.get(id);
      if (!app) return origSendJson(404, { ok: false, error: 'Application not found.' });
      app.status = action;
      app.reviewedAt = new Date().toISOString();
      if (action === 'APPROVED') {
        companyState.partners.unshift({
          id: 'pt-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
          name: app.name,
          icon: '🤝',
          category: app.category || 'Partner',
          city: app.city || 'India',
          contribution: app.message || 'Verified ScrapGenius eco partner',
          website: cleanHttpsUrl(app.website),
          verified: true,
          active: true
        });
        sbInsert('sg_posts', { id: 'cfg-company-' + Date.now().toString(36) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase(), kind: 'config_company', data: companyState });
      }
      logEvent('PARTNER_' + action, `${app.name} marked ${action}`, id);
      return origSendJson(200, { ok: true, application: app, partnersCount: companyState.partners.length });
    }
  }

  // ---- v120: Razorpay Webhook (Raw-Body HMAC), Server OTP Auth, DPDP Delete Account & Seller Payouts ----
  if (!server._sgWebhookSeen) server._sgWebhookSeen = new Set();
  if (!server._sgOtpStore) server._sgOtpStore = new Map();
  if (!server._sgPayouts) server._sgPayouts = new Map();

  // 1) Razorpay Server Webhook (payment.captured, payment.failed, refund.processed)
  if (req.method === 'POST' && url === '/api/webhooks/razorpay') {
    if (!RAZORPAY_WEBHOOK_SECRET) {
      return origSendJson(503, { ok: false, error: 'Razorpay webhook secret not configured on server.' });
    }
    const rawBuf = await readRawBody(req);
    const sig = String(req.headers['x-razorpay-signature'] || '').trim();
    const expected = crypto.createHmac('sha256', RAZORPAY_WEBHOOK_SECRET).update(rawBuf).digest('hex');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (!sig || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      logEvent('RAZORPAY_WEBHOOK_INVALID', `Rejected invalid webhook signature from ${ip}`);
      return origSendJson(401, { ok: false, error: 'Invalid webhook signature.' });
    }
    let payload = {};
    try { payload = JSON.parse(rawBuf.toString('utf8')); } catch (_) { return origSendJson(400, { ok: false, error: 'Invalid JSON.' }); }
    const evtType = String(payload.event || '');
    const evtId = String(req.headers['x-razorpay-event-id'] || (evtType + ':' + ((payload.payload && payload.payload.payment && payload.payload.payment.entity && payload.payload.payment.entity.id) || '') + ':' + (payload.created_at || '')));
    if (evtId && server._sgWebhookSeen.has(evtId)) {
      return origSendJson(200, { ok: true, duplicate: true });
    }
    if (evtId) server._sgWebhookSeen.add(evtId);
    const payEntity = payload.payload && payload.payload.payment && payload.payload.payment.entity;
    const refEntity = payload.payload && payload.payload.refund && payload.payload.refund.entity;
    const notesOrderId = payEntity && payEntity.notes && String(payEntity.notes.sgOrderId || '');
    const ord = notesOrderId ? orders.get(notesOrderId) : null;
    if (evtType === 'payment.captured' && ord) {
      ord.status = 'ESCROW_HOLD';
      ord.razorpayPaymentId = String(payEntity.id || '');
      ord.capturedAt = new Date().toISOString();
      sbInsert('sg_orders', { id: ord.id, data: ord });
      logEvent('WEBHOOK_CAPTURED', `Razorpay payment captured for ${ord.id}`, ord.id);
    } else if (evtType === 'payment.failed' && ord) {
      ord.status = 'PAYMENT_FAILED';
      logEvent('WEBHOOK_FAILED', `Razorpay payment failed for ${ord.id}`, ord.id);
    } else if (evtType === 'refund.processed' && refEntity) {
      const refOrderId = refEntity.notes && String(refEntity.notes.sgOrderId || '');
      const rOrd = refOrderId ? orders.get(refOrderId) : null;
      if (rOrd) {
        rOrd.status = 'REFUNDED';
        rOrd.refundedAt = new Date().toISOString();
        sbInsert('sg_orders', { id: rOrd.id, data: rOrd });
        logEvent('WEBHOOK_REFUNDED', `Refund processed for ${rOrd.id}`, rOrd.id);
      }
    }
    return origSendJson(200, { ok: true, event: evtType });
  }

  // 2) Real Server-Side Email OTP Auth Foundation (hashed salted 6-digit OTP + HMAC session token)
  const signToken = (email) => {
    const payload = Buffer.from(JSON.stringify({ email, iat: Date.now(), exp: Date.now() + 7 * 24 * 3600 * 1000 })).toString('base64url');
    const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
    return `${payload}.${sig}`;
  };
  const verifyToken = (token) => {
    if (!token || !token.includes('.')) return null;
    const [payload, sig] = token.split('.');
    const expSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
    const a = Buffer.from(sig || ''), b = Buffer.from(expSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    try {
      const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
      return data && data.exp > Date.now() ? data : null;
    } catch (_) { return null; }
  };

  if (req.method === 'POST' && url === '/api/auth/otp/request') {
    if (isRateLimited(ip, 'otp', 5)) return origSendJson(429, { ok: false, error: 'Too many OTP requests. Wait 1 minute.' });
    const body = await readBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 100) {
      return origSendJson(400, { ok: false, error: 'Valid email address required.' });
    }
    const otp = String(crypto.randomInt(100000, 1000000));
    const salt = crypto.randomBytes(12).toString('hex');
    const hash = crypto.createHash('sha256').update(`${salt}:${otp}`).digest('hex');
    server._sgOtpStore.set(email, { salt, hash, exp: Date.now() + 5 * 60 * 1000, fails: 0 });
    if (RESEND_API_KEY) {
      try {
        const er = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${RESEND_API_KEY}` },
          body: JSON.stringify({
            from: RESEND_FROM,
            to: [email],
            subject: 'Your ScrapGenius Verification Code',
            text: `Your ScrapGenius 6-digit OTP is ${otp}. Valid for 5 minutes. Never share this code with anyone.`
          })
        });
        if (!er.ok) return origSendJson(502, { ok: false, error: 'Email delivery failed.' });
        logEvent('OTP_SENT', `Email OTP sent (resend)`);
        return origSendJson(200, { ok: true, deliveryMode: 'resend-email', expiresInSec: 300 });
      } catch (_) {
        return origSendJson(502, { ok: false, error: 'Email service unreachable.' });
      }
    }
    logEvent('OTP_PREVIEW', 'Issued sandbox-preview OTP (configure RESEND_API_KEY for live email)');
    return origSendJson(200, { ok: true, deliveryMode: 'sandbox-preview', previewOtp: otp, expiresInSec: 300 });
  }

  if (req.method === 'POST' && url === '/api/auth/otp/verify') {
    const body = await readBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const otp = String(body.otp || '').trim();
    const rec = server._sgOtpStore.get(email);
    if (!rec || Date.now() > rec.exp) return origSendJson(400, { ok: false, error: 'OTP expired or not requested.' });
    if (rec.fails >= 5) return origSendJson(429, { ok: false, error: 'Too many wrong OTP attempts. Request a new code.' });
    const cand = crypto.createHash('sha256').update(`${rec.salt}:${otp}`).digest('hex');
    const a = Buffer.from(cand), b = Buffer.from(rec.hash);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      rec.fails += 1;
      return origSendJson(401, { ok: false, error: 'Incorrect OTP.' });
    }
    server._sgOtpStore.delete(email);
    const token = signToken(email);
    logEvent('OTP_VERIFIED', 'User session issued via OTP');
    return origSendJson(200, { ok: true, email, token, expiresInSec: 7 * 24 * 3600 });
  }

  if (req.method === 'GET' && url === '/api/auth/me') {
    const auth = String(req.headers.authorization || '');
    const tok = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    const data = verifyToken(tok);
    if (!data) return origSendJson(401, { ok: false, error: 'Invalid or expired session token.' });
    return origSendJson(200, { ok: true, email: data.email, exp: data.exp });
  }

  // 3) DPDP Act 2023 Self-Service Account & Child Profile Deletion
  if (req.method === 'POST' && url === '/api/account/delete') {
    const body = await readBody(req);
    if (String(body.confirm || '') !== 'DELETE') {
      return origSendJson(400, { ok: false, error: 'Confirmation string "DELETE" is required.' });
    }
    const email = String(body.email || '').trim().toLowerCase();
    const familyId = String(body.familyId || '').trim();
    let deletedProfiles = 0, deletedKids = 0;
    if (email) {
      for (const [k, v] of profiles.entries()) {
        if (k.toLowerCase() === email || String((v && v.email) || '').toLowerCase() === email) {
          profiles.delete(k);
          deletedProfiles++;
        }
      }
    }
    if (familyId && server._sgKidsState && server._sgKidsState.families.has(familyId)) {
      server._sgKidsState.families.delete(familyId);
      deletedKids++;
    }
    const reqId = 'DEL-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    logEvent('DPDP_DELETE_REQ', `Self-service deletion processed (profiles=${deletedProfiles}, kids=${deletedKids})`, reqId);
    return origSendJson(200, { ok: true, requestId: reqId, deletedProfiles, deletedKids, note: 'Server memory cleared. Local device storage clears immediately in-app.' });
  }

  // 4) Developer Seller Payout Ledger & Mark Paid (PIN-protected)
  if (url === '/api/dev/payouts' || url === '/api/dev/payouts/mark') {
    const fRec = devFailMap.get(ip) || { count: 0, lockUntil: 0 };
    if (fRec.lockUntil && Date.now() < fRec.lockUntil) {
      return origSendJson(429, { ok: false, error: 'Too many failed PIN attempts. Try again in 15 minutes.' });
    }
    const pin = String(req.headers['x-dev-pin'] || '');
    const pinBuf = Buffer.from(pin), devBuf = Buffer.from(String(DEV_PIN));
    if (pinBuf.length !== devBuf.length || !crypto.timingSafeEqual(pinBuf, devBuf)) {
      fRec.count += 1;
      if (fRec.count >= 5) fRec.lockUntil = Date.now() + 15 * 60 * 1000;
      devFailMap.set(ip, fRec);
      logEvent('DEV_AUTH_FAIL', `Rejected ${url} from ${ip}`);
      return origSendJson(401, { ok: false, error: 'Unauthorized Developer PIN.' });
    }
    devFailMap.delete(ip);
    if (req.method === 'GET' && url === '/api/dev/payouts') {
      const list = Array.from(orders.values()).map((o) => {
        const po = server._sgPayouts.get(o.id) || { status: 'PENDING', utr: '', paidAt: null };
        return {
          orderId: o.id,
          seller: o.seller,
          sellerPayoutInr: o.settlement ? o.settlement.sellerPayoutInr : 0,
          orderStatus: o.status,
          payoutStatus: po.status,
          utr: po.utr,
          paidAt: po.paidAt
        };
      });
      return origSendJson(200, { ok: true, payouts: list });
    }
    if (req.method === 'POST' && url === '/api/dev/payouts/mark') {
      const body = await readBody(req);
      const oid = String(body.orderId || '').trim();
      const utr = String(body.utr || '').replace(/[<>]/g, '').trim().slice(0, 40);
      if (!oid || !orders.has(oid)) return origSendJson(404, { ok: false, error: 'Order not found.' });
      const rec = { status: 'PAID_OUT', utr: utr || 'MANUAL', paidAt: new Date().toISOString() };
      server._sgPayouts.set(oid, rec);
      logEvent('PAYOUT_PAID', `Seller payout marked PAID_OUT (${rec.utr})`, oid);
      return origSendJson(200, { ok: true, orderId: oid, payout: rec });
    }
  }

  // ---- v121: Hyperlocal Eco Vendor Hub, Blind-Quote Reverse Demand & Dual User/Vendor Fee Engine ----
  if (!server._sgVendorState) {
    server._sgVendorState = {
      pricing: {
        userServiceFeePct: 5.0,
        scrapVendorCommPct: 5.0,
        nurseryVendorCommPct: 8.0,
        vendorFixedFeeInr: 4.5,
        deliverySlabs: { nearKm3Inr: 30, midKm7Inr: 50, farKm15Inr: 85 },
        courierBufferInr: 10,
        cancelAttemptFeeInr: 25,
        quoteExpiryMinutes: 120
      },
      vendors: new Map([
        ['VND-SEED-SCRAP', {
          id: 'VND-SEED-SCRAP',
          shopName: 'Kaveri Clean Scrap & Craft Supply',
          category: 'scrap',
          city: 'Chennai',
          area: 'Anna Nagar',
          address: 'Anna Nagar West (Admin Only)',
          privateLocation: { address: 'No. 14, 2nd Cross Street, Anna Nagar West, Chennai (ADMIN ONLY)', lat: 13.0850, lng: 80.2101, accuracyM: 12, capturedAt: '2026-12-20T08:00:00.000Z' },
          eWasteAuthorized: false,
          verified: true,
          trustedTier: true,
          isOpen: true,
          strikes: 0,
          status: 'APPROVED',
          catalog: [
            { id: 'c1', name: 'Clean Glass Jars (Pack of 10)', priceInr: 120, unit: 'pack', inStock: true },
            { id: 'c2', name: 'Sorted Kraft Cardboard Sheets (5 kg)', priceInr: 110, unit: '5 kg', inStock: true },
            { id: 'c3', name: 'Upcycled PVC Pipe Cut Pieces', priceInr: 95, unit: 'bundle', inStock: true }
          ],
          rating: 4.8,
          createdAt: '2026-12-20T08:00:00.000Z'
        }],
        ['VND-SEED-NURS', {
          id: 'VND-SEED-NURS',
          shopName: 'Pasumai Native Nursery',
          category: 'nursery',
          city: 'Chennai',
          area: 'Velachery',
          address: 'Velachery Eco Corner (Admin Only)',
          privateLocation: { address: 'Plot 8, 100 Feet Bypass Rd, Velachery, Chennai (ADMIN ONLY)', lat: 12.9815, lng: 80.2180, accuracyM: 15, capturedAt: '2026-12-21T08:00:00.000Z' },
          eWasteAuthorized: false,
          verified: true,
          trustedTier: true,
          isOpen: true,
          strikes: 0,
          status: 'APPROVED',
          catalog: [
            { id: 'n1', name: 'Native Neem Sapling (2 ft)', priceInr: 90, unit: 'sapling', inStock: true },
            { id: 'n2', name: 'Organic Cocopeat Block (5 kg)', priceInr: 160, unit: '5 kg', inStock: true },
            { id: 'n3', name: 'Clay Planter Pot + Seed Starter', priceInr: 140, unit: 'set', inStock: true }
          ],
          rating: 4.9,
          createdAt: '2026-12-21T08:00:00.000Z'
        }]
      ]),
      requests: new Map(),
      quotes: new Map(),
      vendorOrders: new Map(),
      vendorMessages: new Map(),
      ledgerBuckets: {
        VENDOR_ESCROW: 0,
        PLATFORM_FEE: 0,
        DONATION_FUND: 0
      }
    };
    if (hydrationState.vendorPricing && typeof hydrationState.vendorPricing === 'object') {
      server._sgVendorState.pricing = { ...server._sgVendorState.pricing, ...hydrationState.vendorPricing };
    }
    hydrationState.vendors.forEach((v, k) => server._sgVendorState.vendors.set(k, v));
    hydrationState.vendorRequests.forEach((v, k) => server._sgVendorState.requests.set(k, v));
    hydrationState.vendorQuotes.forEach((v, k) => server._sgVendorState.quotes.set(k, v));
    hydrationState.vendorOrders.forEach((v, k) => {
      server._sgVendorState.vendorOrders.set(k, v);
      if (v && v.settlement && v.status !== 'CANCELLED' && v.status !== 'CANCELLED_NOSHOW') {
        server._sgVendorState.ledgerBuckets.VENDOR_ESCROW = Math.round((server._sgVendorState.ledgerBuckets.VENDOR_ESCROW + Number(v.settlement.vendorPayoutInr || 0)) * 100) / 100;
        server._sgVendorState.ledgerBuckets.PLATFORM_FEE = Math.round((server._sgVendorState.ledgerBuckets.PLATFORM_FEE + Number(v.settlement.platformGrossInr || 0)) * 100) / 100;
      }
    });
    hydrationState.vendorMessages.forEach((v, k) => server._sgVendorState.vendorMessages.set(k, v));
  }
  const vState = server._sgVendorState;

  const haversineKmServer = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const hasBannedScrap = (txt) => /\b(acid|battery|batteries|medical\s*waste|syringe|hospital\s*waste|cfl|mercury|asbestos|toxic|explosive|radioactive|stolen|manhole|railway\s*cable|eb\s*wire)\b/i.test(String(txt || ''));
  const hasContactBypass = (txt) => /(?:\b\d{10}\b|\+91[\s-]?\d{10}|[a-z0-9._-]+@(?:ybl|okaxis|okicici|oksbi|okhdfcbank|paytm|ibl|axl|upi|icici|sbi|axisbank|hdfcbank|kotak)\b|wa\.me|t\.me|bit\.ly|tinyurl\.|maps\.app\.goo\.gl|goo\.gl\/maps|google\.com\/maps|https?:\/\/|call\s*me|whatsapp\s*me|dm\s*me|come\s*to\s*shop|direct\s*cash)/i.test(String(txt || ''));

  const calcVendorSettlement = ({ itemPriceInr, category = 'nursery', distanceKm = 4 }) => {
    const vp = vState.pricing;
    const rawP = toPaisa(itemPriceInr);
    if (rawP < toPaisa(20)) return { invalid: true, error: 'Minimum item price is ₹20.00.' };
    const dist = Math.max(0, Math.min(25, Number(distanceKm) || 3));
    const delivInr = dist <= 3 ? vp.deliverySlabs.nearKm3Inr : dist <= 7 ? vp.deliverySlabs.midKm7Inr : vp.deliverySlabs.farKm15Inr;
    const commPct = category === 'scrap' ? vp.scrapVendorCommPct : vp.nurseryVendorCommPct;
    const userSvcP = Math.round(rawP * (vp.userServiceFeePct / 100));
    const delivP = toPaisa(delivInr);
    const bufP = toPaisa(vp.courierBufferInr);
    const vendorCommP = Math.round(rawP * (commPct / 100));
    const vendorFixP = toPaisa(vp.vendorFixedFeeInr);
    const buyerTotalP = rawP + userSvcP + delivP + bufP;
    const vendorPayoutP = Math.max(0, rawP - vendorCommP - vendorFixP);
    const platformGrossP = userSvcP + vendorCommP + vendorFixP + bufP;
    return {
      invalid: false,
      itemPriceInr: fromPaisa(rawP),
      distanceKm: dist,
      deliveryFeeInr: fromPaisa(delivP),
      courierBufferInr: fromPaisa(bufP),
      userServiceFeeInr: fromPaisa(userSvcP),
      vendorCommPct: commPct,
      vendorCommInr: fromPaisa(vendorCommP),
      vendorFixedFeeInr: fromPaisa(vendorFixP),
      buyerTotalInr: fromPaisa(buyerTotalP),
      vendorPayoutInr: fromPaisa(vendorPayoutP),
      platformGrossInr: fromPaisa(platformGrossP),
      // Exact-paisa invariant: buyerTotal === vendorPayout + platformGross + deliveryBase
      balanced: buyerTotalP === (vendorPayoutP + platformGrossP + delivP)
    };
  };

  // Public: List verified & active vendors (STRICTLY ZERO exact address, GPS, phone, or PII leaked!)
  if (req.method === 'GET' && url === '/api/vendors') {
    const qUrl = new URL(req.url || '/api/vendors', 'http://localhost');
    const cat = String(qUrl.searchParams.get('category') || 'all').toLowerCase();
    const city = String(qUrl.searchParams.get('city') || '').trim().toLowerCase();
    const uLat = Number(qUrl.searchParams.get('lat'));
    const uLng = Number(qUrl.searchParams.get('lng'));
    const hasUserGps = Number.isFinite(uLat) && Number.isFinite(uLng) && Math.abs(uLat) <= 90 && Math.abs(uLng) <= 180 && (uLat !== 0 || uLng !== 0);
    const list = Array.from(vState.vendors.values())
      .filter((v) => v.status === 'APPROVED')
      .filter((v) => cat === 'all' || v.category === cat)
      .filter((v) => !city || String(v.city || '').toLowerCase().includes(city))
      .map((v) => {
        let approxDistanceKm = null;
        if (hasUserGps && v.privateLocation && Number.isFinite(Number(v.privateLocation.lat)) && Number.isFinite(Number(v.privateLocation.lng))) {
          // Round to 0.5 km fuzzy bucket so exact pin cannot be triangulated
          approxDistanceKm = Math.max(0.5, Math.round(haversineKmServer(uLat, uLng, Number(v.privateLocation.lat), Number(v.privateLocation.lng)) * 2) / 2);
        }
        return {
          id: v.id,
          shopName: v.shopName,
          category: v.category,
          city: v.city,
          area: v.area,
          approxDistanceKm,
          contactViaPlatformOnly: true,
          eWasteAuthorized: Boolean(v.eWasteAuthorized),
          verified: Boolean(v.verified),
          trustedTier: Boolean(v.trustedTier),
          isOpen: Boolean(v.isOpen),
          rating: v.rating || 4.7,
          catalog: v.catalog || []
        };
      });
    return origSendJson(200, {
      ok: true,
      vendors: list,
      pricing: vState.pricing,
      slots: ['Morning 8–11 AM', 'Evening 4–7 PM']
    });
  }

  // Public: Platform-Mediated Relay Chat (ZERO direct phone/UPI/address/Maps leak between Customer & Vendor!)
  if (req.method === 'GET' && url === '/api/vendors/messages') {
    const qUrl = new URL(req.url || '/api/vendors/messages', 'http://localhost');
    const orderId = String(qUrl.searchParams.get('orderId') || '').trim();
    if (!orderId) return origSendJson(400, { ok: false, error: 'orderId required.' });
    const list = Array.from(vState.vendorMessages.values())
      .filter((m) => m.orderId === orderId)
      .sort((a, b) => (a.tsMs || 0) - (b.tsMs || 0))
      .map((m) => ({ id: m.id, orderId: m.orderId, role: m.role, text: m.text, ts: m.ts }));
    return origSendJson(200, { ok: true, messages: list });
  }

  if (req.method === 'POST' && url === '/api/vendors/messages') {
    const body = await readBody(req);
    const orderId = cleanStr(body.orderId || '', 48);
    const role = body.role === 'vendor' ? 'vendor' : 'customer';
    const rawText = String(body.text || '').trim();
    if (!orderId) return origSendJson(400, { ok: false, error: 'orderId required.' });
    if (!rawText || rawText.length < 1) return origSendJson(400, { ok: false, error: 'Message text required.' });
    if (/(<\s*script|javascript:|onerror\s*=)/i.test(rawText) || hasContactBypass(rawText) || /\b(?:door\s*no|d\.?no|plot\s*no|flat\s*no|street\s*no)\b/i.test(rawText)) {
      logEvent('RELAY_BYPASS_BLOCK', `Blocked direct contact/address attempt in ${orderId} (${role})`);
      return origSendJson(400, { ok: false, error: 'Phone, UPI, address, Maps link & direct-visit details are blocked. Communicate only via ScrapGenius!' });
    }
    const id = 'VMSG-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
    const rec = { id, orderId, role, text: cleanStr(rawText, 240), ts: new Date().toISOString(), tsMs: Date.now() };
    vState.vendorMessages.set(id, rec);
    sbInsert('sg_posts', { id, kind: 'vendor_msg', data: rec });
    return origSendJson(201, { ok: true, message: rec });
  }

  // Public: Apply as Local Scrap Shop or Nursery Vendor (always PENDING — Private GPS stored Admin-only!)
  if (req.method === 'POST' && url === '/api/vendors/apply') {
    const body = await readBody(req);
    const rawCheck = `${body.shopName || ''} ${body.area || ''} ${body.privateAddress || ''} ${body.notes || ''}`;
    if (/(<\s*script|javascript:|onerror\s*=|bit\.ly|tinyurl\.|t\.me|wa\.me)/i.test(rawCheck)) {
      logEvent('VENDOR_BLOCK', `Blocked unsafe vendor application from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Unsafe script or shortened links blocked.' });
    }
    if (hasBannedScrap(rawCheck)) {
      logEvent('VENDOR_BANNED_BLOCK', `Blocked hazardous/banned item in vendor apply from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Hazardous or banned scrap items are not permitted.' });
    }
    const shopName = cleanStr(body.shopName, 80);
    const category = body.category === 'scrap' ? 'scrap' : 'nursery';
    const city = cleanStr(body.city || 'Chennai', 40);
    const area = cleanStr(body.area || '', 60);
    const contactRef = cleanStr(body.contactRef || '', 60); // Private — never exposed in GET /api/vendors
    const privateAddress = cleanStr(body.privateAddress || body.address || '', 200);
    const pLat = Number(body.lat);
    const pLng = Number(body.lng);
    const validGps = Number.isFinite(pLat) && Number.isFinite(pLng) && Math.abs(pLat) <= 90 && Math.abs(pLng) <= 180 && (pLat !== 0 || pLng !== 0);
    const privateLocation = {
      address: privateAddress,
      lat: validGps ? Math.round(pLat * 100000) / 100000 : null,
      lng: validGps ? Math.round(pLng * 100000) / 100000 : null,
      accuracyM: validGps && Number.isFinite(Number(body.accuracyM)) ? Math.round(Number(body.accuracyM)) : null,
      capturedAt: new Date().toISOString()
    };
    if (!shopName || shopName.length < 3) return origSendJson(400, { ok: false, error: 'Shop name is required (min 3 chars).' });
    const id = 'VND-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
    const rec = {
      id,
      shopName,
      category,
      city,
      area,
      contactRef,
      privateLocation, // Strictly Admin-Only — NEVER returned in public GET /api/vendors!
      eWasteAuthorized: Boolean(body.eWasteAuthorized),
      verified: false,
      trustedTier: false,
      isOpen: true,
      strikes: 0,
      status: 'PENDING',
      catalog: [],
      rating: 5.0,
      createdAt: new Date().toISOString()
    };
    vState.vendors.set(id, rec);
    sbInsert('sg_posts', { id, kind: 'vendor_kyc', data: rec });
    logEvent('VENDOR_APPLY', `New ${category} vendor KYC pending: ${shopName} (${city}, gps=${validGps})`, id);
    return origSendJson(201, { ok: true, id, status: 'PENDING', gpsCaptured: validGps });
  }

  // Public: Toggle Vendor Open/Closed status (low-tech vendor mode — persisted!)
  if (req.method === 'POST' && url === '/api/vendors/toggle-open') {
    const body = await readBody(req);
    const v = vState.vendors.get(String(body.vendorId || ''));
    if (!v || v.status !== 'APPROVED') return origSendJson(404, { ok: false, error: 'Approved vendor not found.' });
    v.isOpen = Boolean(body.isOpen);
    sbInsert('sg_posts', { id: v.id, kind: 'vendor_kyc', data: v });
    return origSendJson(200, { ok: true, vendorId: v.id, isOpen: v.isOpen });
  }

  // Public (Vendor-scoped): List active/delivered orders for a vendor (NEVER exposes handoverOtp/otpHash/otpSalt!)
  if (req.method === 'GET' && url === '/api/vendors/orders') {
    const qUrl = new URL(req.url || '/api/vendors/orders', 'http://localhost');
    const vendorId = String(qUrl.searchParams.get('vendorId') || '').trim();
    if (!vendorId) return origSendJson(400, { ok: false, error: 'vendorId required.' });
    const list = Array.from(vState.vendorOrders.values())
      .filter((o) => o.vendorId === vendorId)
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      .map((o) => ({
        id: o.id,
        title: o.title,
        category: o.category,
        status: o.status,
        payoutHoldHours: o.payoutHoldHours,
        payoutReleaseAt: o.payoutReleaseAt || null,
        weightAdjusted: Boolean(o.weightAdjusted),
        adjustReason: o.adjustReason || '',
        createdAt: o.createdAt,
        settlement: o.settlement
      }));
    return origSendJson(200, { ok: true, orders: list });
  }

  // Public: Reverse Demand Board — list open "I Need This!" requests (BLIND quotes!)
  if (req.method === 'GET' && url === '/api/vendors/requests') {
    const qUrl = new URL(req.url || '/api/vendors/requests', 'http://localhost');
    const viewerVendorId = String(qUrl.searchParams.get('vendorId') || '').trim();
    const ownerRef = String(qUrl.searchParams.get('ownerRef') || '').trim();
    const now = Date.now();
    const list = Array.from(vState.requests.values())
      .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0))
      .map((r) => {
        const expired = r.status === 'OPEN' && now > r.expiresAtMs;
        if (expired) r.status = 'EXPIRED';
        const qList = Array.from(vState.quotes.values()).filter((q) => q.requestId === r.id);
        const canSeeAllPrices = Boolean(ownerRef && r.ownerRef && ownerRef === r.ownerRef);
        return {
          id: r.id,
          itemSummary: r.itemSummary,
          category: r.category,
          city: r.city,
          area: r.area,
          budgetInr: r.budgetInr,
          deliverySlot: r.deliverySlot,
          distanceKm: r.distanceKm,
          status: r.status,
          expiresAt: r.expiresAt,
          quoteCount: qList.length,
          quotes: qList
            .filter((q) => canSeeAllPrices || (viewerVendorId && q.vendorId === viewerVendorId))
            .map((q) => ({
              id: q.id,
              vendorId: q.vendorId,
              vendorName: q.vendorName,
              priceInr: q.priceInr,
              etaText: q.etaText,
              note: q.note,
              status: q.status
            }))
        };
      });
    return origSendJson(200, { ok: true, requests: list });
  }

  // Public: Post a new "I Need This!" request (2h expiry + banned scrap + contact anti-bypass shield)
  if (req.method === 'POST' && url === '/api/vendors/requests') {
    const body = await readBody(req);
    const rawItem = String(body.itemSummary || '');
    if (hasBannedScrap(rawItem)) {
      logEvent('VENDOR_BANNED_BLOCK', `Blocked banned scrap request from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Hazardous, medical, battery, or stolen items are strictly banned.' });
    }
    if (hasContactBypass(rawItem)) {
      logEvent('VENDOR_BYPASS_BLOCK', `Blocked phone/UPI/link in need request from ${ip}`);
      return origSendJson(400, { ok: false, error: 'Phone numbers, UPI IDs, and external links are blocked for safety.' });
    }
    const itemSummary = cleanStr(rawItem, 180);
    if (!itemSummary || itemSummary.length < 4) return origSendJson(400, { ok: false, error: 'Describe what you need (min 4 chars).' });
    const category = body.category === 'scrap' ? 'scrap' : 'nursery';
    const budgetInr = Math.max(20, Math.min(50000, Math.round(Number(body.budgetInr || 300))));
    const distanceKm = Math.max(0.5, Math.min(15, Number(body.distanceKm || 4)));
    const deliverySlot = body.deliverySlot === 'Evening 4–7 PM' ? 'Evening 4–7 PM' : 'Morning 8–11 AM';
    const expiryMs = Date.now() + Number(vState.pricing.quoteExpiryMinutes || 120) * 60 * 1000;
    const id = 'REQ-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
    const rec = {
      id,
      itemSummary,
      category,
      city: cleanStr(body.city || 'Chennai', 40),
      area: cleanStr(body.area || 'Anna Nagar', 50),
      budgetInr,
      distanceKm,
      deliverySlot,
      ownerRef: cleanStr(body.ownerRef || ('anon-' + ip), 50),
      status: 'OPEN',
      createdAtMs: Date.now(),
      expiresAtMs: expiryMs,
      expiresAt: new Date(expiryMs).toISOString()
    };
    vState.requests.set(id, rec);
    sbInsert('sg_posts', { id, kind: 'vendor_req', data: rec });
    logEvent('DEMAND_POSTED', `Reverse demand ${category}: ${itemSummary.slice(0, 60)}`, id);
    return origSendJson(201, { ok: true, request: { ...rec, quoteCount: 0 } });
  }

  // Public: Submit a Blind Quote to an open request (anti-bypass phone/UPI shield!)
  if (req.method === 'POST' && url === '/api/vendors/quotes') {
    const body = await readBody(req);
    const reqRec = vState.requests.get(String(body.requestId || ''));
    if (!reqRec || reqRec.status !== 'OPEN' || Date.now() > reqRec.expiresAtMs) {
      return origSendJson(400, { ok: false, error: 'Request is closed or expired.' });
    }
    const vendor = vState.vendors.get(String(body.vendorId || ''));
    if (!vendor || vendor.status !== 'APPROVED') return origSendJson(403, { ok: false, error: 'Only approved verified vendors can quote.' });
    if (!vendor.isOpen) return origSendJson(400, { ok: false, error: 'Shop is currently marked Closed.' });
    const rawNote = String(body.note || '');
    if (hasContactBypass(rawNote)) {
      logEvent('VENDOR_BYPASS_BLOCK', `Blocked contact/UPI leak in vendor quote from ${vendor.id}`);
      return origSendJson(400, { ok: false, error: 'Do not share phone numbers, UPI IDs, or external links in quotes.' });
    }
    const priceInr = Math.max(20, Math.min(50000, Math.round(Number(body.priceInr || 0) * 100) / 100));
    if (!priceInr) return origSendJson(400, { ok: false, error: 'Valid quote price required.' });
    const id = 'QT-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
    const quote = {
      id,
      requestId: reqRec.id,
      vendorId: vendor.id,
      vendorName: vendor.shopName,
      priceInr,
      etaText: cleanStr(body.etaText || reqRec.deliverySlot, 40),
      note: cleanStr(rawNote, 140),
      status: 'SUBMITTED',
      createdAt: new Date().toISOString()
    };
    vState.quotes.set(id, quote);
    sbInsert('sg_posts', { id, kind: 'vendor_quote', data: quote });
    logEvent('VENDOR_QUOTE', `${vendor.shopName} quoted ₹${priceInr} for ${reqRec.id}`, id);
    return origSendJson(201, { ok: true, quote });
  }

  // Public: Accept quote (or direct catalog order) -> Dual Fee Escrow Hold + 4-digit Handover OTP!
  if (req.method === 'POST' && url === '/api/vendors/orders/accept') {
    const body = await readBody(req);
    let itemPriceInr = 0, category = 'nursery', distanceKm = Number(body.distanceKm || 4), vendorId = '', title = '', requestId = null, quoteId = null;
    if (body.quoteId) {
      const q = vState.quotes.get(String(body.quoteId));
      if (!q || q.status !== 'SUBMITTED') return origSendJson(404, { ok: false, error: 'Quote not available.' });
      const r = vState.requests.get(q.requestId);
      if (!r || r.status !== 'OPEN') return origSendJson(400, { ok: false, error: 'Request already closed.' });
      q.status = 'ACCEPTED';
      r.status = 'MATCHED';
      itemPriceInr = q.priceInr;
      category = r.category;
      distanceKm = r.distanceKm;
      vendorId = q.vendorId;
      title = r.itemSummary;
      requestId = r.id;
      quoteId = q.id;
    } else {
      const v = vState.vendors.get(String(body.vendorId || ''));
      if (!v || v.status !== 'APPROVED') return origSendJson(404, { ok: false, error: 'Approved vendor not found.' });
      category = v.category;
      vendorId = v.id;
      itemPriceInr = Number(body.itemPriceInr || 0);
      title = cleanStr(body.title || 'Vendor Order', 120);
    }
    const vendor = vState.vendors.get(vendorId);
    const settlement = calcVendorSettlement({ itemPriceInr, category, distanceKm });
    if (settlement.invalid || !settlement.balanced) {
      return origSendJson(400, { ok: false, error: settlement.error || 'Settlement imbalance rejected.' });
    }
    const otp = String(crypto.randomInt(1000, 10000));
    const otpSalt = crypto.randomBytes(8).toString('hex');
    const otpHash = crypto.createHash('sha256').update(`${otpSalt}:${otp}`).digest('hex');
    const orderId = 'VORD-' + Date.now().toString(36).toUpperCase().slice(-5) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
    const holdHours = vendor && vendor.trustedTier ? 24 : 48; // T+1 fast payout for trusted vendors, 48h for new!
    const vOrd = {
      id: orderId,
      requestId,
      quoteId,
      vendorId,
      vendorName: vendor ? vendor.shopName : 'Verified Vendor',
      category,
      title,
      settlement,
      ledgerBucket: 'VENDOR_ESCROW',
      otpSalt,
      otpHash,
      otpFails: 0,
      status: 'ESCROW_HOLD',
      payoutHoldHours: holdHours,
      weightAdjusted: false,
      scalePhotoVerified: false,
      createdAt: new Date().toISOString()
    };
    vState.vendorOrders.set(orderId, vOrd);
    vState.ledgerBuckets.VENDOR_ESCROW = Math.round((vState.ledgerBuckets.VENDOR_ESCROW + settlement.vendorPayoutInr) * 100) / 100;
    vState.ledgerBuckets.PLATFORM_FEE = Math.round((vState.ledgerBuckets.PLATFORM_FEE + settlement.platformGrossInr) * 100) / 100;
    sbInsert('sg_posts', { id: orderId, kind: 'vendor_order', data: vOrd });
    logEvent('VENDOR_ORDER_ESCROW', `Order ${orderId} ₹${settlement.buyerTotalInr} (Dev margin ₹${settlement.platformGrossInr})`, orderId);
    return origSendJson(201, {
      ok: true,
      order: {
        id: vOrd.id,
        vendorId: vOrd.vendorId,
        vendorName: vOrd.vendorName,
        title: vOrd.title,
        category: vOrd.category,
        status: vOrd.status,
        payoutHoldHours: holdHours,
        settlement: vOrd.settlement,
        handoverOtp: otp // Shown ONLY to buyer upon order creation!
      }
    });
  }

  // Public: Weight / Quality Mismatch Price Adjustment (scale photo + buyer confirmation!)
  if (req.method === 'POST' && url === '/api/vendors/orders/adjust') {
    const body = await readBody(req);
    const vOrd = vState.vendorOrders.get(String(body.orderId || ''));
    if (!vOrd || vOrd.status !== 'ESCROW_HOLD') return origSendJson(404, { ok: false, error: 'Active Escrow order not found.' });
    if (!body.scalePhotoConfirmed) return origSendJson(400, { ok: false, error: 'Digital weighing scale photo confirmation is required.' });
    const newPrice = Number(body.revisedItemPriceInr || 0);
    const newSettle = calcVendorSettlement({ itemPriceInr: newPrice, category: vOrd.category, distanceKm: vOrd.settlement.distanceKm });
    if (newSettle.invalid || !newSettle.balanced) return origSendJson(400, { ok: false, error: 'Invalid revised price.' });
    const oldEscrow = vOrd.settlement.vendorPayoutInr;
    const oldFee = vOrd.settlement.platformGrossInr;
    vOrd.settlement = newSettle;
    vOrd.weightAdjusted = true;
    vOrd.scalePhotoVerified = true;
    vOrd.adjustReason = cleanStr(body.reason || 'Weight/quality adjusted after weighing', 120);
    vState.ledgerBuckets.VENDOR_ESCROW = Math.max(0, Math.round((vState.ledgerBuckets.VENDOR_ESCROW - oldEscrow + newSettle.vendorPayoutInr) * 100) / 100);
    vState.ledgerBuckets.PLATFORM_FEE = Math.max(0, Math.round((vState.ledgerBuckets.PLATFORM_FEE - oldFee + newSettle.platformGrossInr) * 100) / 100);
    logEvent('VENDOR_WEIGHT_ADJUST', `Revised ${vOrd.id} to ₹${newSettle.itemPriceInr} (scale photo verified)`, vOrd.id);
    return origSendJson(200, { ok: true, orderId: vOrd.id, settlement: newSettle, adjustReason: vOrd.adjustReason });
  }

  // Public: Complete delivery / pickup by verifying 4-digit Handover OTP (5-strike lockout!)
  if (req.method === 'POST' && url === '/api/vendors/orders/complete') {
    const body = await readBody(req);
    const vOrd = vState.vendorOrders.get(String(body.orderId || ''));
    if (!vOrd || vOrd.status !== 'ESCROW_HOLD') return origSendJson(404, { ok: false, error: 'Active Escrow order not found.' });
    if (vOrd.otpFails >= 5) return origSendJson(429, { ok: false, error: 'Too many wrong OTP attempts. Order locked for Support review.' });
    const cand = crypto.createHash('sha256').update(`${vOrd.otpSalt}:${String(body.otp || '').trim()}`).digest('hex');
    const a = Buffer.from(cand), b = Buffer.from(vOrd.otpHash);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      vOrd.otpFails += 1;
      return origSendJson(401, { ok: false, error: 'Incorrect handover OTP.' });
    }
    vOrd.status = 'DELIVERED';
    vOrd.deliveredAt = new Date().toISOString();
    vOrd.payoutReleaseAt = new Date(Date.now() + vOrd.payoutHoldHours * 3600 * 1000).toISOString();
    logEvent('VENDOR_DELIVERED', `OTP verified handover complete for ${vOrd.id} (payout release +${vOrd.payoutHoldHours}h)`, vOrd.id);
    return origSendJson(200, { ok: true, orderId: vOrd.id, status: 'DELIVERED', payoutReleaseAt: vOrd.payoutReleaseAt });
  }

  // Public: Cancel / No-Show Strike / Damaged-Plant 24h Dispute
  if (req.method === 'POST' && url === '/api/vendors/orders/cancel') {
    const body = await readBody(req);
    const vOrd = vState.vendorOrders.get(String(body.orderId || ''));
    if (!vOrd) return origSendJson(404, { ok: false, error: 'Order not found.' });
    const reason = String(body.reason || 'buyer_cancel');
    if (reason === 'damaged_plant') {
      vOrd.status = 'DISPUTE_HOLD';
      vOrd.disputeNote = cleanStr(body.note || 'Plant damaged in transit — 24h photo review', 160);
      logEvent('VENDOR_DISPUTE', `Damaged plant dispute opened for ${vOrd.id}`, vOrd.id);
      return origSendJson(200, { ok: true, orderId: vOrd.id, status: vOrd.status, attemptFeeInr: 0 });
    }
    if (reason === 'vendor_noshow') {
      vOrd.status = 'CANCELLED_NOSHOW';
      const v = vState.vendors.get(vOrd.vendorId);
      if (v) {
        v.strikes = (v.strikes || 0) + 1;
        if (v.strikes >= 3) v.status = 'SUSPENDED';
      }
      logEvent('VENDOR_NOSHOW', `Vendor no-show on ${vOrd.id} (strike ${v ? v.strikes : 1})`, vOrd.id);
      return origSendJson(200, { ok: true, orderId: vOrd.id, status: vOrd.status, attemptFeeInr: 0, vendorSuspended: Boolean(v && v.status === 'SUSPENDED') });
    }
    vOrd.status = 'CANCELLED';
    const fee = body.vendorDispatched ? Number(vState.pricing.cancelAttemptFeeInr || 25) : 0;
    logEvent('VENDOR_CANCEL', `Order ${vOrd.id} cancelled (attempt fee ₹${fee})`, vOrd.id);
    return origSendJson(200, { ok: true, orderId: vOrd.id, status: 'CANCELLED', attemptFeeInr: fee });
  }

  // Developer PIN-protected Vendor Hub Control Routes
  if (url === '/api/dev/vendors' || url === '/api/dev/vendors/review' || url === '/api/dev/vendors/pricing') {
    const fRec = devFailMap.get(ip) || { count: 0, lockUntil: 0 };
    if (fRec.lockUntil && Date.now() < fRec.lockUntil) {
      return origSendJson(429, { ok: false, error: 'Too many failed PIN attempts. Try again in 15 minutes.' });
    }
    const pin = String(req.headers['x-dev-pin'] || '');
    const pinBuf = Buffer.from(pin), devBuf = Buffer.from(String(DEV_PIN));
    if (pinBuf.length !== devBuf.length || !crypto.timingSafeEqual(pinBuf, devBuf)) {
      fRec.count += 1;
      if (fRec.count >= 5) fRec.lockUntil = Date.now() + 15 * 60 * 1000;
      devFailMap.set(ip, fRec);
      logEvent('DEV_AUTH_FAIL', `Rejected ${url} from ${ip}`);
      return origSendJson(401, { ok: false, error: 'Unauthorized Developer PIN.' });
    }
    devFailMap.delete(ip);
    if (req.method === 'GET' && url === '/api/dev/vendors') {
      return origSendJson(200, {
        ok: true,
        pricing: vState.pricing,
        ledgerBuckets: vState.ledgerBuckets,
        vendors: Array.from(vState.vendors.values()),
        requestsCount: vState.requests.size,
        orders: Array.from(vState.vendorOrders.values()).map((o) => ({
          id: o.id, vendorName: o.vendorName, title: o.title, status: o.status,
          buyerTotalInr: o.settlement.buyerTotalInr, vendorPayoutInr: o.settlement.vendorPayoutInr,
          platformGrossInr: o.settlement.platformGrossInr, weightAdjusted: o.weightAdjusted, payoutHoldHours: o.payoutHoldHours
        }))
      });
    }
    if (req.method === 'POST' && url === '/api/dev/vendors/review') {
      const body = await readBody(req);
      const v = vState.vendors.get(String(body.vendorId || ''));
      if (!v) return origSendJson(404, { ok: false, error: 'Vendor not found.' });
      const act = String(body.action || 'APPROVE').toUpperCase();
      if (act === 'APPROVE') { v.status = 'APPROVED'; v.verified = true; v.strikes = 0; }
      else if (act === 'SUSPEND') { v.status = 'SUSPENDED'; }
      else if (act === 'TRUST') { v.trustedTier = true; }
      else { v.status = 'REJECTED'; }
      logEvent('VENDOR_REVIEW', `${v.shopName} marked ${v.status} (trusted=${v.trustedTier})`, v.id);
      return origSendJson(200, { ok: true, vendor: v });
    }
    if (req.method === 'POST' && url === '/api/dev/vendors/pricing') {
      const body = await readBody(req);
      const vp = vState.pricing;
      if (Number.isFinite(Number(body.userServiceFeePct))) vp.userServiceFeePct = Math.max(0, Math.min(25, Number(body.userServiceFeePct)));
      if (Number.isFinite(Number(body.scrapVendorCommPct))) vp.scrapVendorCommPct = Math.max(0, Math.min(25, Number(body.scrapVendorCommPct)));
      if (Number.isFinite(Number(body.nurseryVendorCommPct))) vp.nurseryVendorCommPct = Math.max(0, Math.min(25, Number(body.nurseryVendorCommPct)));
      if (Number.isFinite(Number(body.vendorFixedFeeInr))) vp.vendorFixedFeeInr = Math.max(0, Math.min(100, Number(body.vendorFixedFeeInr)));
      if (Number.isFinite(Number(body.courierBufferInr))) vp.courierBufferInr = Math.max(0, Math.min(100, Number(body.courierBufferInr)));
      sbInsert('sg_posts', { id: 'cfg-vp-' + Date.now().toString(36) + '-' + crypto.randomBytes(2).toString('hex').toUpperCase(), kind: 'config_vendor_pricing', data: vp });
      logEvent('VENDOR_PRICING_UPDATED', `Updated vendor dual-fee slabs (${vp.userServiceFeePct}% / ${vp.scrapVendorCommPct}% / ${vp.nurseryVendorCommPct}%)`);
      return origSendJson(200, { ok: true, pricing: vp });
    }
  }

  return origSendJson(404, { ok: false, error: 'Not found' });
});

async function hydrateFromSupabase() {
  if (!SUPABASE_ENABLED) {
    hydrationState.done = true;
    return;
  }
  try {
    const [ordRows, profRows, postRows] = await Promise.all([
      sbSelect('sg_orders', 'select=*&limit=2000'),
      sbSelect('sg_profiles', 'select=*&limit=2000'),
      sbSelect('sg_posts', 'select=*&limit=3000')
    ]);
    let nOrd = 0, nProf = 0, nKids = 0, nPlg = 0, nPosts = 0;
    for (const r of ordRows) {
      if (!r || !r.id || !r.data) continue;
      if (!orders.has(r.id)) { orders.set(r.id, r.data); nOrd++; }
    }
    for (const r of profRows) {
      if (!r || !r.id || !r.data) continue;
      if (!profiles.has(r.id)) { profiles.set(r.id, r.data); nProf++; }
    }
    // Sort by created timestamp / id ascending so latest config snapshot wins
    const sortedPosts = postRows.slice().sort((a, b) => {
      const ta = String((a && a.data && (a.data.updatedAt || a.data.createdAt)) || a.created_at || a.id || '');
      const tb = String((b && b.data && (b.data.updatedAt || b.data.createdAt)) || b.created_at || b.id || '');
      return ta.localeCompare(tb);
    });
    for (const r of sortedPosts) {
      if (!r || !r.id || !r.data) continue;
      const k = r.kind || (r.data && r.data.kind) || '';
      if (k === 'config_rates' && typeof r.data === 'object') {
        if (r.data.scrapRates) devControls.scrapRates = { ...devControls.scrapRates, ...r.data.scrapRates };
        if (r.data.referral) devControls.referral = { ...devControls.referral, ...r.data.referral };
      } else if (k === 'config_events') {
        hydrationState.configEvents = r.data;
        if (server._sgEventsState) {
          if (Array.isArray(r.data.banners)) server._sgEventsState.banners = r.data.banners;
          if (Array.isArray(r.data.events)) server._sgEventsState.events = r.data.events;
          if (r.data.donationConfig) server._sgEventsState.donationConfig = { ...server._sgEventsState.donationConfig, ...r.data.donationConfig };
          if (r.data.verifiedTotals) server._sgEventsState.verifiedTotals = { ...server._sgEventsState.verifiedTotals, ...r.data.verifiedTotals };
        }
      } else if (k === 'config_kids') {
        hydrationState.configKids = r.data;
        if (server._sgKidsState) server._sgKidsState.config = { ...server._sgKidsState.config, ...r.data };
      } else if (k === 'config_price_hub') {
        hydrationState.configPriceHub = r.data;
        if (server._sgPriceHub) Object.assign(server._sgPriceHub, r.data);
      } else if (k === 'config_company') {
        hydrationState.configCompany = r.data;
        if (server._sgCompanyState) {
          if (r.data.profile) server._sgCompanyState.profile = { ...server._sgCompanyState.profile, ...r.data.profile };
          if (Array.isArray(r.data.socials)) server._sgCompanyState.socials = r.data.socials;
          if (Array.isArray(r.data.partners)) server._sgCompanyState.partners = r.data.partners;
          if (Array.isArray(r.data.proofs)) server._sgCompanyState.proofs = r.data.proofs;
          if (r.data.paymentWarning) server._sgCompanyState.paymentWarning = { ...server._sgCompanyState.paymentWarning, ...r.data.paymentWarning };
          if (r.data.scamAlert) server._sgCompanyState.scamAlert = { ...server._sgCompanyState.scamAlert, ...r.data.scamAlert };
        }
      } else if (k === 'partner_app') {
        const aid = r.data.id || r.id;
        if (aid) {
          hydrationState.partnerApps.set(aid, r.data);
          if (server._sgPartnerApps && !server._sgPartnerApps.has(aid)) server._sgPartnerApps.set(aid, r.data);
        }
      } else if (k === 'config_vendor_pricing' && typeof r.data === 'object') {
        hydrationState.vendorPricing = r.data;
        if (server._sgVendorState) server._sgVendorState.pricing = { ...server._sgVendorState.pricing, ...r.data };
      } else if (k === 'vendor_kyc' && r.data.id) {
        hydrationState.vendors.set(r.data.id, r.data);
        if (server._sgVendorState) server._sgVendorState.vendors.set(r.data.id, r.data);
      } else if (k === 'vendor_req' && r.data.id) {
        hydrationState.vendorRequests.set(r.data.id, r.data);
        if (server._sgVendorState) server._sgVendorState.requests.set(r.data.id, r.data);
      } else if (k === 'vendor_quote' && r.data.id) {
        hydrationState.vendorQuotes.set(r.data.id, r.data);
        if (server._sgVendorState) server._sgVendorState.quotes.set(r.data.id, r.data);
      } else if (k === 'vendor_order' && r.data.id) {
        hydrationState.vendorOrders.set(r.data.id, r.data);
        if (server._sgVendorState && !server._sgVendorState.vendorOrders.has(r.data.id)) {
          server._sgVendorState.vendorOrders.set(r.data.id, r.data);
          if (r.data.settlement && r.data.status !== 'CANCELLED' && r.data.status !== 'CANCELLED_NOSHOW') {
            server._sgVendorState.ledgerBuckets.VENDOR_ESCROW = Math.round((server._sgVendorState.ledgerBuckets.VENDOR_ESCROW + Number(r.data.settlement.vendorPayoutInr || 0)) * 100) / 100;
            server._sgVendorState.ledgerBuckets.PLATFORM_FEE = Math.round((server._sgVendorState.ledgerBuckets.PLATFORM_FEE + Number(r.data.settlement.platformGrossInr || 0)) * 100) / 100;
          }
        }
      } else if (k === 'vendor_msg' && r.data.id) {
        hydrationState.vendorMessages.set(r.data.id, r.data);
        if (server._sgVendorState) server._sgVendorState.vendorMessages.set(r.data.id, r.data);
      } else if (k === 'kids_family' && r.data.familyId) {
        hydrationState.kidsFamilies.set(r.data.familyId, r.data);
        if (server._sgKidsState && !server._sgKidsState.families.has(r.data.familyId)) {
          server._sgKidsState.families.set(r.data.familyId, r.data);
        }
        nKids++;
      } else if (k === 'donation_pledge') {
        const pid = r.data.id || r.id;
        if (pid) {
          hydrationState.pledges.set(pid, r.data);
          if (server._sgPledges && !server._sgPledges.has(pid)) server._sgPledges.set(pid, r.data);
          nPlg++;
        }
      } else if (!posts.has(r.id)) {
        posts.set(r.id, r.data);
        nPosts++;
      }
    }
    hydrationState.done = true;
    logEvent('SUPABASE_HYDRATE', `Hydrated orders=${nOrd}, profiles=${nProf}, kids=${nKids}, pledges=${nPlg}, posts=${nPosts}`);
  } catch (err) {
    hydrationState.done = true;
    logEvent('SUPABASE_HYDRATE_ERR', String(err && err.message || err).slice(0, 120));
  }
}

server.listen(PORT, () => {
  logEvent('SERVER_START', `ScrapGenius backend started on port ${PORT}`);
  console.log(`ScrapGenius backend listening on :${PORT}`);
  hydrateFromSupabase().catch(() => {});
});
