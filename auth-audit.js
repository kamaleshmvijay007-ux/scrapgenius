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
      name: u.name,
      email: u.email,
      role: u.role || 'member',
      plan: u.plan || 'beginner_free',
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

  async function signUp({ name, email, password }) {
    const cleanEmail = normalizeEmail(email);
    const cleanName = sanitizeName(name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (String(password || '').length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please Sign In!' };
    }

    const salt = randomHex(16);
    const pwHash = await derivePasswordHash(password, salt);
    const user = {
      id: 'usr_' + Date.now().toString(36) + randomHex(3),
      name: cleanName,
      email: cleanEmail,
      salt,
      pwHash,
      role: 'member',
      plan: 'beginner_free', // Beginner Lv.1-Lv.2 always Free!
      createdAt: new Date().toISOString()
    };
    users.push(user);
    saveJson(USERS_KEY, users);

    const session = {
      token: randomHex(24),
      userId: user.id,
      name: user.name,
      email: user.email,
      plan: user.plan,
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('SIGN_UP', 'AUTH', `New account created (${user.name}) — Beginner Free tier`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function signIn({ email, password }) {
    const lock = getLockState();
    if (lock.until && Date.now() < lock.until) {
      const secs = Math.ceil((lock.until - Date.now()) / 1000);
      return { ok: false, error: `Too many tries. Please wait ${secs}s before retrying.` };
    }

    const cleanEmail = normalizeEmail(email);
    const user = getUsers().find((u) => u.email === cleanEmail);
    if (!user) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Unknown account login attempt (${cleanEmail})`);
      return { ok: false, error: 'Account not found or wrong password.' };
    }

    const candidate = await derivePasswordHash(password, user.salt);
    if (!constantTimeEq(candidate, user.pwHash)) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Invalid password attempt (${cleanEmail}) [${fails}/${MAX_FAILS}]`);
      return { ok: false, error: fails >= MAX_FAILS ? 'Account locked for 30s for safety.' : 'Wrong password. Please try again.' };
    }

    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    const session = {
      token: randomHex(24),
      userId: user.id,
      name: user.name,
      email: user.email,
      plan: user.plan || 'beginner_free',
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('LOGIN', 'AUTH', `Signed in securely (24h session)`, session);
    return { ok: true, user: getCurrentUser(), session };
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

  return {
    MODE: 'local-demo',
    getSession,
    isLoggedIn,
    getCurrentUser,
    signUp,
    signIn,
    signOut,
    logEvent,
    getLogs,
    verifyChain,
    getAccountability,
    exportAuditCsv,
    exportAuditJson
  };
})();
