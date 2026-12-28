// ScrapGenius — Secure-Structured Auth, Session, Eco Accountability & Hash-Chained Audit Log
// Step 1 of phased rollout ("Deploy one by one").
// NOTE: Uses real PBKDF2-SHA-256 salted password hashing + SHA-256 hash-chained audit logs
// locally in the browser (Demo Auth Mode). Production multi-user auth, tamper-proof server logs,
// and verified payment webhooks require a backend (Firebase Auth + Firestore / Node API).

window.SG_AUTH = (function () {
  const USERS_KEY = 'scrapgenius_users_v1';
  const SESSION_KEY = 'scrapgenius_session_v1';
  const AUDIT_KEY = 'scrapgenius_audit_log_v1';
  const LOCK_KEY = 'scrapgenius_lockout_v1';
  const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
  const MAX_FAILS = 5;
  const LOCK_MS = 30 * 1000;
  const MAX_LOGS = 300;
  const GENESIS = '0000000000000000';

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function bufToHex(buf) {
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function randomHex(bytes = 16) {
    const arr = new Uint8Array(bytes);
    if (window.crypto && crypto.getRandomValues) {
      crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return bufToHex(arr);
  }

  function fallbackHash(text) {
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  async function sha256Hex(text) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
        return bufToHex(buf).slice(0, 16);
      }
    } catch (_) {}
    return fallbackHash(String(text));
  }

  async function derivePasswordHash(password, saltHex) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const keyMat = await crypto.subtle.importKey(
          'raw',
          new TextEncoder().encode(String(password)),
          'PBKDF2',
          false,
          ['deriveBits']
        );
        const saltBytes = new Uint8Array(saltHex.match(/.{1,2}/g).map((h) => parseInt(h, 16)));
        const bits = await crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
          keyMat,
          256
        );
        return 'pbkdf2$' + bufToHex(bits);
      }
    } catch (_) {}
    return 'sha256fb$' + (await sha256Hex(saltHex + ':' + password));
  }

  function constantTimeEq(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function sanitizeName(name) {
    return String(name || '').trim().replace(/[<>]/g, '').slice(0, 40) || 'Eco Friend';
  }

  function getUsers() {
    const arr = loadJson(USERS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function getSession() {
    const s = loadJson(SESSION_KEY, null);
    if (!s || !s.token || !s.expiresAt) return null;
    if (Date.now() > s.expiresAt) {
      localStorage.removeItem(SESSION_KEY);
      logEvent('SESSION_EXPIRED', 'AUTH', `Session ended for ${s.email || 'user'}`);
      return null;
    }
    return s;
  }

  function isLoggedIn() {
    return Boolean(getSession());
  }

  function getCurrentUser() {
    const s = getSession();
    if (!s) return null;
    const u = getUsers().find((x) => x.id === s.userId);
    if (!u) return null;
    return {
      id: u.id,
      userCode: u.userCode || u.id.slice(0, 10).toUpperCase(),
      name: u.name,
      email: u.email,
      phone: u.phone || '',
      role: u.role || 'member',
      plan: u.plan || 'beginner_free',
      verifiedAt: u.verifiedAt || null,
      nextReverifyAt: u.nextReverifyAt || null,
      createdAt: u.createdAt
    };
  }

  function getLogs() {
    const arr = loadJson(AUDIT_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  async function logEvent(action, category = 'ECO', detail = '', overrideUser = null) {
    const logs = getLogs();
    const prevHash = logs.length ? logs[logs.length - 1].hash : GENESIS;
    const sess = overrideUser || getSession();
    const ts = Date.now();
    const entry = {
      id: ts.toString(36) + randomHex(2),
      ts,
      timeStr: new Date(ts).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      userId: sess ? (sess.userId || sess.id || 'guest') : 'guest',
      userEmail: sess ? (sess.email || 'guest') : 'guest',
      category: String(category || 'ECO').toUpperCase(),
      action: String(action || 'EVENT').toUpperCase(),
      detail: String(detail || '').slice(0, 180),
      prevHash
    };
    const payload = `${entry.prevHash}|${entry.id}|${entry.ts}|${entry.userId}|${entry.action}|${entry.detail}`;
    entry.hash = await sha256Hex(payload);
    logs.push(entry);
    const trimmed = logs.length > MAX_LOGS ? logs.slice(-MAX_LOGS) : logs;
    saveJson(AUDIT_KEY, trimmed);
    return entry;
  }

  async function verifyChain() {
    const logs = getLogs();
    if (!logs.length) return { ok: true, count: 0, brokenAt: -1 };
    for (let i = 0; i < logs.length; i++) {
      const e = logs[i];
      if (i > 0 && e.prevHash !== logs[i - 1].hash) {
        return { ok: false, count: logs.length, brokenAt: i };
      }
      const payload = `${e.prevHash}|${e.id}|${e.ts}|${e.userId}|${e.action}|${e.detail}`;
      const expect = await sha256Hex(payload);
      if (e.hash !== expect) {
        return { ok: false, count: logs.length, brokenAt: i };
      }
    }
    return { ok: true, count: logs.length, brokenAt: -1 };
  }

  function getLockState() {
    const l = loadJson(LOCK_KEY, { fails: 0, until: 0 });
    if (l.until && Date.now() >= l.until) return { fails: 0, until: 0 };
    return l;
  }

  const OTP_KEY = 'scrapgenius_otp_v1';
  const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
  const REVERIFY_DAYS = 60; // Every 2 months!
  const REVERIFY_MS = REVERIFY_DAYS * 24 * 60 * 60 * 1000;

  function normalizePhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
    return digits;
  }

  function isValidPhone(phone) {
    const d = normalizePhone(phone);
    return d.length >= 10 && d.length <= 15;
  }

  function maskEmail(email) {
    const [u, dom] = String(email || '').split('@');
    if (!dom) return '***';
    return (u.slice(0, 2) + '***@' + dom);
  }

  function maskPhone(phone) {
    const d = normalizePhone(phone);
    if (d.length < 4) return '****';
    return '******' + d.slice(-4);
  }

  function generateUserCode() {
    const arr = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else arr[0] = Math.floor(Math.random() * 900000) + 100000;
    const num = 100000 + (arr[0] % 900000);
    return `SG-${num}`;
  }

  function generateSixDigitOtp() {
    const arr = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else arr[0] = Math.floor(Math.random() * 900000) + 100000;
    return String(100000 + (arr[0] % 900000));
  }

  function findUserByIdentifier(identifier) {
    const raw = String(identifier || '').trim();
    const low = raw.toLowerCase();
    const phoneDigits = normalizePhone(raw);
    return getUsers().find((u) =>
      u.email === low ||
      (u.userCode && u.userCode.toLowerCase() === low) ||
      (phoneDigits.length >= 10 && normalizePhone(u.phone) === phoneDigits)
    ) || null;
  }

  async function requestOtp({ target, channel = 'email', purpose = 'signup' }) {
    const cleanTarget = channel === 'phone' ? normalizePhone(target) : normalizeEmail(target);
    if (channel === 'phone' && !isValidPhone(cleanTarget)) {
      return { ok: false, error: 'Please enter a valid 10-digit phone number.' };
    }
    if (channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTarget)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    const code = generateSixDigitOtp();
    const salt = randomHex(8);
    const hash = await sha256Hex(`${salt}:${purpose}:${cleanTarget}:${code}`);
    saveJson(OTP_KEY, {
      target: cleanTarget,
      channel,
      purpose,
      salt,
      hash,
      attempts: 0,
      expiresAt: Date.now() + OTP_TTL_MS
    });
    const masked = channel === 'phone' ? maskPhone(cleanTarget) : maskEmail(cleanTarget);
    await logEvent('OTP_SENT', 'SECURITY', `6-digit OTP issued via ${channel.toUpperCase()} (${masked}) for ${purpose} [Demo Mode]`);
    return {
      ok: true,
      channel,
      maskedTarget: masked,
      expiresInSec: Math.round(OTP_TTL_MS / 1000),
      demoCode: code, // Honest Demo Mode: no real SMS/SMTP gateway on static GitHub Pages
      note: `Demo Mode OTP (real SMS/Email sends in Backend Step 4): ${code}`
    };
  }

  async function verifyOtp({ target, channel = 'email', code, purpose = 'signup' }) {
    const rec = loadJson(OTP_KEY, null);
    const cleanTarget = channel === 'phone' ? normalizePhone(target) : normalizeEmail(target);
    const cleanCode = String(code || '').trim();
    if (!rec) return { ok: false, error: 'No OTP requested yet. Tap Send OTP first!' };
    if (Date.now() > rec.expiresAt) {
      localStorage.removeItem(OTP_KEY);
      return { ok: false, error: 'OTP expired (5 min limit). Please request a new OTP.' };
    }
    if (rec.purpose !== purpose || rec.target !== cleanTarget) {
      return { ok: false, error: 'OTP does not match this email/phone. Request a fresh OTP.' };
    }
    if ((rec.attempts || 0) >= 5) {
      localStorage.removeItem(OTP_KEY);
      return { ok: false, error: 'Too many wrong OTP tries. Please request a new OTP.' };
    }
    const candidate = await sha256Hex(`${rec.salt}:${purpose}:${cleanTarget}:${cleanCode}`);
    if (!constantTimeEq(candidate, rec.hash)) {
      rec.attempts = (rec.attempts || 0) + 1;
      saveJson(OTP_KEY, rec);
      await logEvent('OTP_FAIL', 'SECURITY', `Invalid OTP attempt for ${purpose} [${rec.attempts}/5]`);
      return { ok: false, error: `Wrong OTP code (${rec.attempts}/5). Please check and retry.` };
    }
    localStorage.removeItem(OTP_KEY);
    await logEvent('OTP_VERIFIED', 'SECURITY', `Verified ${channel.toUpperCase()} OTP for ${purpose}`);
    return { ok: true };
  }

  async function signUp({ name, email, phone, password, otpChannel = 'email', otpCode = '' }) {
    const cleanEmail = normalizeEmail(email);
    const cleanPhone = normalizePhone(phone);
    const cleanName = sanitizeName(name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!isValidPhone(cleanPhone)) {
      return { ok: false, error: 'Please enter a valid 10-digit mobile phone number.' };
    }
    if (String(password || '').length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please Sign In!' };
    }
    if (users.some((u) => u.phone && normalizePhone(u.phone) === cleanPhone)) {
      return { ok: false, error: 'An account with this phone number already exists. Please Sign In!' };
    }

    // Require one-time Email OR Phone OTP verification on registration
    const target = otpChannel === 'phone' ? cleanPhone : cleanEmail;
    const otpCheck = await verifyOtp({ target, channel: otpChannel, code: otpCode, purpose: 'signup' });
    if (!otpCheck.ok) {
      return { ok: false, error: otpCheck.error, needsOtp: true };
    }

    const salt = randomHex(16);
    const pwHash = await derivePasswordHash(password, salt);
    const userCode = generateUserCode();
    const nowMs = Date.now();
    const user = {
      id: 'usr_' + nowMs.toString(36) + randomHex(3),
      userCode,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      otpChannel,
      salt,
      pwHash,
      role: 'member',
      plan: 'beginner_free', // Free Lv.1–Lv.5 (Login Compulsory)
      verifiedAt: nowMs,
      nextReverifyAt: nowMs + REVERIFY_MS, // Re-verify once every 2 months (60 days)
      createdAt: new Date(nowMs).toISOString()
    };
    users.push(user);
    saveJson(USERS_KEY, users);

    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone,
      plan: user.plan,
      nextReverifyAt: user.nextReverifyAt,
      createdAt: nowMs,
      expiresAt: nowMs + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('SIGN_UP', 'AUTH', `One-time verified account ${user.userCode} (${user.name}) via ${otpChannel.toUpperCase()} OTP — next check in ${REVERIFY_DAYS}d`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function signIn({ email, password }) {
    const lock = getLockState();
    if (lock.until && Date.now() < lock.until) {
      const secs = Math.ceil((lock.until - Date.now()) / 1000);
      return { ok: false, error: `Too many tries. Please wait ${secs}s before retrying.` };
    }

    const rawId = String(email || '').trim();
    const user = findUserByIdentifier(rawId);
    if (!user) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Unknown account login attempt (${rawId})`);
      return { ok: false, error: 'Account not found or wrong password. Try Forgot User ID?' };
    }

    const candidate = await derivePasswordHash(password, user.salt);
    if (!constantTimeEq(candidate, user.pwHash)) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Invalid password attempt (${user.email}) [${fails}/${MAX_FAILS}]`);
      return { ok: false, error: fails >= MAX_FAILS ? 'Account locked for 30s for safety.' : 'Wrong password. Please try again.' };
    }

    // Backfill older demo accounts with User ID + 60-day re-verify timestamp
    if (!user.userCode || !user.nextReverifyAt) {
      const users = getUsers();
      const idx = users.findIndex((x) => x.id === user.id);
      if (idx >= 0) {
        if (!users[idx].userCode) { users[idx].userCode = generateUserCode(); user.userCode = users[idx].userCode; }
        if (!users[idx].nextReverifyAt) { users[idx].nextReverifyAt = Date.now() + REVERIFY_MS; user.nextReverifyAt = users[idx].nextReverifyAt; }
        saveJson(USERS_KEY, users);
      }
    }

    // Enforce 2-Month (60-day) periodic OTP ownership re-verification
    if (Date.now() > Number(user.nextReverifyAt || 0)) {
      await logEvent('REVERIFY_DUE', 'SECURITY', `2-month OTP ownership check required for ${user.userCode || user.email}`);
      return {
        ok: false,
        needsReverify: true,
        userId: user.id,
        name: user.name,
        userCode: user.userCode,
        email: user.email,
        phone: user.phone || '',
        error: '2-month security check! Please verify OTP via Email or Phone to continue.'
      };
    }

    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      plan: user.plan || 'beginner_free',
      nextReverifyAt: user.nextReverifyAt,
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('LOGIN', 'AUTH', `Signed in securely (${user.userCode || user.email}, 24h session)`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function completeReverifyLogin({ userId, channel, code }) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx < 0) return { ok: false, error: 'Account not found.' };
    const user = users[idx];
    const target = channel === 'phone' ? normalizePhone(user.phone) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'reverify' });
    if (!chk.ok) return { ok: false, error: chk.error };

    const nowMs = Date.now();
    users[idx].verifiedAt = nowMs;
    users[idx].nextReverifyAt = nowMs + REVERIFY_MS;
    saveJson(USERS_KEY, users);

    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      plan: user.plan || 'beginner_free',
      nextReverifyAt: users[idx].nextReverifyAt,
      createdAt: nowMs,
      expiresAt: nowMs + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('REVERIFY_OK', 'AUTH', `2-month ownership check completed via ${channel.toUpperCase()} OTP — valid for next ${REVERIFY_DAYS}d`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function requestForgotOtp(contact) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email or Phone number.' };
    const rawDigits = normalizePhone(contact);
    const channel = (rawDigits.length >= 10 && !String(contact).includes('@')) ? 'phone' : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const res = await requestOtp({ target, channel, purpose: 'forgot' });
    if (!res.ok) return res;
    return { ...res, userId: user.id, target };
  }

  async function verifyForgotAndReveal({ contact, code }) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'Account not found.' };
    const rawDigits = normalizePhone(contact);
    const channel = (rawDigits.length >= 10 && !String(contact).includes('@')) ? 'phone' : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'forgot' });
    if (!chk.ok) return { ok: false, error: chk.error };
    await logEvent('FORGOT_RECOVERY', 'SECURITY', `Recovered username & User ID (${user.userCode}) via ${channel.toUpperCase()} OTP`);
    return {
      ok: true,
      recovered: {
        name: user.name,
        userCode: user.userCode || user.id.slice(0, 10).toUpperCase(),
        maskedEmail: maskEmail(user.email),
        maskedPhone: user.phone ? maskPhone(user.phone) : 'Not added',
        email: user.email
      }
    };
  }

  async function signOut() {
    const s = getSession();
    localStorage.removeItem(SESSION_KEY);
    if (s) {
      await logEvent('LOGOUT', 'AUTH', `Signed out cleanly`, s);
    }
    return { ok: true };
  }

  // Flexible Eco Accountability Score (0-100) driving fair subscription options!
  function getAccountability(guardAnalytics, savedCount = 0) {
    const a = guardAnalytics || { totalVerified: 0, cleanupCount: 0, duplicatesBlocked: 0 };
    const logs = getLogs();
    const auditedSteps = logs.filter((l) => l.action === 'STEP_AUDIT').length;
    const uniqueScans = a.totalVerified || 0;
    const cleanups = a.cleanupCount || 0;
    const dupPenalties = (a.duplicatesBlocked || 0) * 6;

    const raw = uniqueScans * 6 + auditedSteps * 8 + cleanups * 15 + savedCount * 8 - dupPenalties;
    const score = Math.max(0, Math.min(100, raw));

    let tierName = 'Starter Member';
    let discountPct = 0;
    let badge = '🌱';
    let optionNote = 'Standard plan pricing applies after Beginner (Lv.1–Lv.2 Free)';
    if (score >= 85) {
      tierName = 'Verified Earth Hero';
      discountPct = 60;
      badge = '👑';
      optionNote = 'High accountability! Eligible for 60% Hero Discount / Free Trial credit';
    } else if (score >= 60) {
      tierName = 'Eco Champion';
      discountPct = 40;
      badge = '🏆';
      optionNote = 'Consistent eco actions! Eligible for 40% Accountability Discount';
    } else if (score >= 30) {
      tierName = 'Trusted Maker';
      discountPct = 20;
      badge = '⭐';
      optionNote = 'Active honest usage! Eligible for 20% Accountability Discount';
    }

    return {
      score,
      tierName,
      discountPct,
      badge,
      optionNote,
      breakdown: { uniqueScans, auditedSteps, cleanups, savedCount, dupBlocked: a.duplicatesBlocked || 0 }
    };
  }

  function exportAuditCsv() {
    const header = ['id', 'timestamp', 'user_email', 'category', 'action', 'detail', 'prev_hash', 'hash'];
    const rows = getLogs().map((e) => [
      e.id,
      `"${e.timeStr}"`,
      `"${String(e.userEmail).replace(/"/g, '""')}"`,
      e.category,
      e.action,
      `"${String(e.detail).replace(/"/g, '""')}"`,
      e.prevHash,
      e.hash
    ].join(','));
    return [header.join(','), ...rows].join('\n');
  }

  function exportAuditJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      mode: 'local-demo-auth (PBKDF2-SHA256 + SHA-256 hash chain)',
      note: 'Production multi-user sync requires backend Auth + Database + server audit log.',
      logs: getLogs()
    }, null, 2);
  }

  async function requestPasswordResetOtp(contact) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email, Phone, or User ID.' };
    const rawDigits = normalizePhone(contact);
    const usePhone = rawDigits.length >= 10 && !String(contact).includes('@') && Boolean(user.phone);
    const channel = usePhone ? 'phone' : 'email';
    const target = usePhone ? normalizePhone(user.phone) : user.email;
    const res = await requestOtp({ target, channel, purpose: 'pw_reset' });
    if (!res.ok) return res;
    return { ...res, userId: user.id, userCode: user.userCode, target, channel };
  }

  async function resetPasswordWithOtp({ contact, code, newPassword }) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email, Phone, or User ID.' };
    if (String(newPassword || '').length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    const rec = loadJson(OTP_KEY, null);
    const channel = (rec && rec.channel) ? rec.channel : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'pw_reset' });
    if (!chk.ok) return { ok: false, error: chk.error };

    const users = getUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx < 0) return { ok: false, error: 'Account not found.' };
    const salt = randomHex(16);
    const pwHash = await derivePasswordHash(newPassword, salt);
    users[idx].salt = salt;
    users[idx].pwHash = pwHash;
    saveJson(USERS_KEY, users);
    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    await logEvent('PASSWORD_RESET', 'SECURITY', `Password reset completed via ${channel.toUpperCase()} OTP for ${user.userCode || user.email}`);
    return { ok: true, userCode: user.userCode || user.email, email: user.email, name: user.name };
  }

  return {
    MODE: 'local-demo',
    REVERIFY_DAYS,
    getSession,
    isLoggedIn,
    getCurrentUser,
    requestOtp,
    verifyOtp,
    signUp,
    signIn,
    completeReverifyLogin,
    requestForgotOtp,
    verifyForgotAndReveal,
    requestPasswordResetOtp,
    resetPasswordWithOtp,
    signOut,
    logEvent,
    getLogs,
    verifyChain,
    getAccountability,
    exportAuditCsv,
    exportAuditJson
  };
})();
