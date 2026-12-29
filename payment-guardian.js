// ScrapGenius — AI Payment Guardian & Tamper-Evident Ledger (v33)
// Protects Buyer, Seller, and Developer with:
//   1. Idempotency Keys (blocks double-charges on retries/double-taps)
//   2. Exact-Paisa Checksum verification (blocks tampered totals)
//   3. Developer Freeze gate check
//   4. AI Error Detection & Safe Retry Queue (max 2 retries -> SAFE_HOLD + Developer approval)
//   5. Hash-chained Payment Audit Log (tamper-evident integrity verification)
window.SG_PAY_GUARD = (function () {
  const AUDIT_KEY = 'scrapgenius_pay_audit_v1';
  const IDEMP_KEY = 'scrapgenius_pay_idemp_v1';
  const MAX_RETRIES = 2;

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  // Fast deterministic hex digest for hash-chaining payment audit records
  function chainHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function loadAudit() {
    return safeParse(localStorage.getItem(AUDIT_KEY), []);
  }

  function saveAudit(list) {
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function loadIdemp() {
    return safeParse(localStorage.getItem(IDEMP_KEY), {});
  }

  function saveIdemp(map) {
    try { localStorage.setItem(IDEMP_KEY, JSON.stringify(map)); } catch (_) {}
  }

  function appendLog(type, message, orderId = '', meta = null) {
    const list = loadAudit();
    const prevHash = list.length ? list[0].hash : 'GENESIS00000000';
    const ts = new Date().toISOString();
    const payload = `${prevHash}|${ts}|${type}|${orderId}|${message}`;
    const entry = {
      id: 'PGL-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(10 + Math.random() * 89),
      ts,
      type, // INIT | CHECKSUM_OK | BLOCKED_TAMPER | DOUBLE_CHARGE_BLOCK | ERROR_DETECTED | AUTO_RETRY | SAFE_HOLD | ESCROW_HOLD | RELEASED | REFUND_HOLD
      orderId,
      message,
      meta,
      prevHash,
      hash: chainHash(payload)
    };
    list.unshift(entry);
    if (list.length > 250) list.length = 250;
    saveAudit(list);
    return entry;
  }

  function verifyIntegrity() {
    const list = loadAudit();
    if (!list.length) return { ok: true, count: 0, brokenAt: null };
    // Audit list is newest-first; walk oldest-first
    let prev = 'GENESIS00000000';
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i];
      const expected = chainHash(`${prev}|${e.ts}|${e.type}|${e.orderId}|${e.message}`);
      if (e.prevHash !== prev || e.hash !== expected) {
        return { ok: false, count: list.length, brokenAt: e.id };
      }
      prev = e.hash;
    }
    return { ok: true, count: list.length, brokenAt: null };
  }

  function makeIdempotencyKey(buyer, seller, itemPriceInr, title = '') {
    return 'PAY-IDEMP-' + chainHash(`${buyer}|${seller}|${itemPriceInr}|${title}|${new Date().toISOString().slice(0, 13)}`);
  }

  // Run full pre-payment AI Guardian shield checks before charging
  function guardPayment({ idempotencyKey, buyer, seller, itemPriceInr, settlement }) {
    const PR = window.SG_PRICING;
    const MON = window.SG_MONITOR;
    const key = idempotencyKey || makeIdempotencyKey(buyer, seller, itemPriceInr);
    const idemp = loadIdemp();

    // 1. Double-charge / duplicate idempotency block
    if (idemp[key] && idemp[key].status === 'COMPLETED') {
      appendLog('DOUBLE_CHARGE_BLOCK', `Blocked duplicate payment attempt for ${key} (${buyer} -> ${seller}).`, idemp[key].orderId || key);
      return { ok: false, code: 'DUPLICATE', error: 'Payment already completed for this order — double-charge blocked!' };
    }

    // 2. Developer freeze gate check
    if (MON && (MON.isUserFrozen(buyer) || MON.isUserFrozen(seller))) {
      appendLog('BLOCKED_TAMPER', `Payment paused: buyer or seller account is under Developer hold (${key}).`, key);
      return { ok: false, code: 'FROZEN', error: 'Account is under Developer review — payment safely paused.' };
    }

    // 3. Exact-paisa settlement checksum check
    if (!settlement || !PR) {
      appendLog('BLOCKED_TAMPER', `Missing settlement data for ${key}.`, key);
      return { ok: false, code: 'INVALID', error: 'Invalid payment breakdown — blocked for safety.' };
    }
    const recomputed = PR.toPaisa(settlement.sellerPayoutInr)
      + PR.toPaisa(settlement.devProfitInr)
      + PR.toPaisa(settlement.taxInr)
      + PR.toPaisa(settlement.courierBaseInr)
      + PR.toPaisa(settlement.gatewayFeeInr);
    if (PR.toPaisa(settlement.buyerTotalInr) !== recomputed || settlement.minViolation) {
      appendLog('BLOCKED_TAMPER', `Checksum mismatch or below minimum ₹150.00 detected on ${key}.`, key);
      return { ok: false, code: 'TAMPER', error: 'Price integrity check failed — payment blocked!' };
    }

    idemp[key] = { status: 'GUARDED', retries: (idemp[key] && idemp[key].retries) || 0, buyer, seller, at: new Date().toISOString() };
    saveIdemp(idemp);
    appendLog('CHECKSUM_OK', `Verified exact-paisa split (${PR.formatInr(settlement.buyerTotalInr)} total, Dev ${PR.formatInr(settlement.devProfitInr)}).`, key);
    return { ok: true, idempotencyKey: key };
  }

  // Mark payment safely completed in Escrow Hold
  function markEscrowHeld(idempotencyKey, orderId, amountInr) {
    const idemp = loadIdemp();
    if (idemp[idempotencyKey]) {
      idemp[idempotencyKey].status = 'COMPLETED';
      idemp[idempotencyKey].orderId = orderId;
      saveIdemp(idemp);
    }
    appendLog('ESCROW_HOLD', `Payment held safely in 48h Escrow (${amountInr}).`, orderId);
  }

  // AI Error Detection & Safe Auto-Recovery (max 2 retries -> SAFE_HOLD + Developer Alert)
  function handlePaymentError(idempotencyKey, errorReason = 'Network timeout') {
    const idemp = loadIdemp();
    const rec = idemp[idempotencyKey] || { status: 'ERROR', retries: 0 };
    rec.retries = Number(rec.retries || 0) + 1;
    rec.lastError = errorReason;
    rec.lastErrorAt = new Date().toISOString();

    if (rec.retries <= MAX_RETRIES) {
      rec.status = 'RETRY_QUEUED';
      idemp[idempotencyKey] = rec;
      saveIdemp(idemp);
      appendLog('AUTO_RETRY', `AI detected "${errorReason}". Safe retry ${rec.retries}/${MAX_RETRIES} queued on same key (no double-charge).`, idempotencyKey);
      return { action: 'RETRY', attempt: rec.retries, maxRetries: MAX_RETRIES };
    }

    rec.status = 'SAFE_HOLD';
    idemp[idempotencyKey] = rec;
    saveIdemp(idemp);
    appendLog('SAFE_HOLD', `Payment moved to SAFE_HOLD after ${MAX_RETRIES} failed retries (${errorReason}). Waiting for Developer approval.`, idempotencyKey);

    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent('PAY_SAFE_HOLD', `Payment ${idempotencyKey} placed in SAFE_HOLD (${errorReason}) — Developer approval needed for refund/retry.`);
    }
    return { action: 'SAFE_HOLD', attempt: rec.retries, maxRetries: MAX_RETRIES };
  }

  function getStats() {
    const list = loadAudit();
    return {
      totalEvents: list.length,
      guardedOk: list.filter((e) => e.type === 'CHECKSUM_OK').length,
      blockedTamper: list.filter((e) => e.type === 'BLOCKED_TAMPER' || e.type === 'DOUBLE_CHARGE_BLOCK').length,
      autoRetried: list.filter((e) => e.type === 'AUTO_RETRY').length,
      safeHold: list.filter((e) => e.type === 'SAFE_HOLD').length,
      integrity: verifyIntegrity()
    };
  }

  return {
    makeIdempotencyKey,
    guardPayment,
    markEscrowHeld,
    handlePaymentError,
    appendLog,
    verifyIntegrity,
    loadAudit,
    getStats
  };
})();
