// ScrapGenius — Profit-Protected Exact-Paisa Pricing & Settlement Engine (v32)
// All money math uses integer PAISA (1 INR = 100 paisa) to eliminate floating-point drift.
// Platform fees are auto-cut at payment time (hidden as separate line items in user UI)
// and every parameter is live-editable by the Developer in developer.html.
window.SG_PRICING = (function () {
  const RULES_KEY = 'scrapgenius_pricing_rules_v1';
  const LEDGER_KEY = 'scrapgenius_payment_ledger_v1';

  const DEFAULT_RULES = {
    minPriceInr: 150.00,
    buyerFeePct: 5.0,
    sellerFeePct: 5.0,
    buyerPlatformFeeInr: 4.50,
    sellerPlatformFeeInr: 4.50,
    maxAiDiscountPct: 10.0,
    overpriceWarnPct: 20.0,
    courierBase: {
      small: 50.00,   // < 500g
      medium: 90.00,  // 500g - 2kg
      large: 160.00   // > 2kg
    },
    courierBufferInr: 10.00,
    gatewayFeePct: 2.0, // Card / NetBanking; UPI/QR = 0%
    greenTaxPct: 0.0,
    nonGreenDefaultTaxPct: 12.0,
    escrowHours: 48
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function toPaisa(inr) {
    return Math.round(Number(inr || 0) * 100);
  }

  function fromPaisa(paisa) {
    return Math.round(Number(paisa || 0)) / 100;
  }

  function formatInr(inr) {
    const val = fromPaisa(toPaisa(inr));
    return '₹' + val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function getRules() {
    const saved = safeParse(localStorage.getItem(RULES_KEY), null);
    if (!saved || typeof saved !== 'object') {
      return JSON.parse(JSON.stringify(DEFAULT_RULES));
    }
    return {
      ...DEFAULT_RULES,
      ...saved,
      courierBase: {
        ...DEFAULT_RULES.courierBase,
        ...(saved.courierBase || {})
      }
    };
  }

  function saveRules(patch) {
    const curr = getRules();
    const next = {
      ...curr,
      ...patch,
      minPriceInr: Math.max(150, Number((patch && patch.minPriceInr !== undefined) ? patch.minPriceInr : curr.minPriceInr) || 150),
      buyerFeePct: Math.max(0, Number((patch && patch.buyerFeePct !== undefined) ? patch.buyerFeePct : curr.buyerFeePct) || 0),
      sellerFeePct: Math.max(0, Number((patch && patch.sellerFeePct !== undefined) ? patch.sellerFeePct : curr.sellerFeePct) || 0),
      buyerPlatformFeeInr: Math.max(0, Number((patch && patch.buyerPlatformFeeInr !== undefined) ? patch.buyerPlatformFeeInr : curr.buyerPlatformFeeInr) || 0),
      sellerPlatformFeeInr: Math.max(0, Number((patch && patch.sellerPlatformFeeInr !== undefined) ? patch.sellerPlatformFeeInr : curr.sellerPlatformFeeInr) || 0),
      maxAiDiscountPct: Math.max(0, Math.min(40, Number((patch && patch.maxAiDiscountPct !== undefined) ? patch.maxAiDiscountPct : curr.maxAiDiscountPct) || 10)),
      courierBufferInr: Math.max(0, Number((patch && patch.courierBufferInr !== undefined) ? patch.courierBufferInr : curr.courierBufferInr) || 0),
      greenTaxPct: Math.max(0, Number((patch && patch.greenTaxPct !== undefined) ? patch.greenTaxPct : curr.greenTaxPct) || 0),
      nonGreenDefaultTaxPct: Math.max(0, Number((patch && patch.nonGreenDefaultTaxPct !== undefined) ? patch.nonGreenDefaultTaxPct : curr.nonGreenDefaultTaxPct) || 0),
      courierBase: {
        ...curr.courierBase,
        ...((patch && patch.courierBase) || {})
      }
    };
    try { localStorage.setItem(RULES_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  function resetRules() {
    try { localStorage.setItem(RULES_KEY, JSON.stringify(DEFAULT_RULES)); } catch (_) {}
    return getRules();
  }

  // Seller-ONLY AI Real-World Price Suggestion (never shown to buyers!)
  function suggestRealWorldPrice(title = '') {
    const rules = getRules();
    const t = String(title || '').toLowerCase();
    let est = 320;
    if (/cycle|bike|table|shelf|desk|chair|furniture|pallet|garden/.test(t)) est = 1250;
    else if (/lamp|bulb|terrarium|light|clock|mirror|decor|wall art/.test(t)) est = 480;
    else if (/tote|bag|jeans|denim|shoe|backpack|basket|organizer/.test(t)) est = 390;
    else if (/planter|pot|bottle|vase|jar|caddy|holder|pen/.test(t)) est = 260;
    else if (/paper|card|craft|gift|frame/.test(t)) est = 210;

    const minAllowed = Math.max(
      rules.minPriceInr,
      Math.ceil(est * (1 - rules.maxAiDiscountPct / 100))
    );
    const maxRecommended = Math.round(est * (1 + rules.overpriceWarnPct / 100));
    return {
      estimatedInr: fromPaisa(toPaisa(est)),
      minAllowedInr: fromPaisa(toPaisa(minAllowed)),
      maxRecommendedInr: fromPaisa(toPaisa(maxRecommended)),
      floorInr: fromPaisa(toPaisa(rules.minPriceInr)),
      maxDiscountPct: rules.maxAiDiscountPct
    };
  }

  // Tax decision helper: Green/eco items = 0% default, other items = category-based Govt GST %
  function suggestTaxPct(title = '', isGreen = true) {
    const rules = getRules();
    if (isGreen) return rules.greenTaxPct;
    const t = String(title || '').toLowerCase();
    if (/electronic|gadget|motor|battery|wire|charger|keyboard/.test(t)) return 18.0;
    if (/metal|iron|steel|aluminium|plastic|furniture/.test(t)) return 12.0;
    if (/cloth|textile|cotton|paper|jute/.test(t)) return 5.0;
    return rules.nonGreenDefaultTaxPct;
  }

  // Core Exact-Paisa Settlement Calculator
  function calculateSettlement({ itemPriceInr, isGreen = true, title = '', courierSize = 'small', paymentMethod = 'upi' }) {
    const rules = getRules();
    const itemP = Math.max(toPaisa(rules.minPriceInr), toPaisa(itemPriceInr));
    const minViolation = toPaisa(itemPriceInr) < toPaisa(rules.minPriceInr);

    const buyerFeeP = Math.round(itemP * (rules.buyerFeePct / 100));
    const sellerFeeP = Math.round(itemP * (rules.sellerFeePct / 100));
    const buyerPlatP = toPaisa(rules.buyerPlatformFeeInr);
    const sellerPlatP = toPaisa(rules.sellerPlatformFeeInr);

    const taxPct = suggestTaxPct(title, isGreen);
    const taxP = Math.round(itemP * (taxPct / 100));

    const baseCourierInr = rules.courierBase[courierSize] !== undefined ? rules.courierBase[courierSize] : rules.courierBase.small;
    const courierBaseP = toPaisa(baseCourierInr);
    const courierBufferP = toPaisa(rules.courierBufferInr);
    const courierTotalP = courierBaseP + courierBufferP;

    const method = String(paymentMethod || 'upi').toLowerCase();
    const preGwTotalP = itemP + buyerFeeP + buyerPlatP + taxP + courierTotalP;
    const gatewayFeeP = (method === 'card' || method === 'netbanking')
      ? Math.round(preGwTotalP * (rules.gatewayFeePct / 100))
      : 0;

    // Exact totals
    const buyerTotalP = preGwTotalP + gatewayFeeP;
    const sellerPayoutP = Math.max(0, itemP - sellerFeeP - sellerPlatP);
    const devProfitP = buyerFeeP + sellerFeeP + buyerPlatP + sellerPlatP + courierBufferP;

    return {
      minViolation,
      minRequiredInr: fromPaisa(toPaisa(rules.minPriceInr)),
      itemPriceInr: fromPaisa(itemP),
      buyerFeeInr: fromPaisa(buyerFeeP),
      sellerFeeInr: fromPaisa(sellerFeeP),
      buyerPlatformFeeInr: fromPaisa(buyerPlatP),
      sellerPlatformFeeInr: fromPaisa(sellerPlatP),
      taxPct,
      taxInr: fromPaisa(taxP),
      courierSize,
      courierBaseInr: fromPaisa(courierBaseP),
      courierBufferInr: fromPaisa(courierBufferP),
      courierTotalInr: fromPaisa(courierTotalP),
      paymentMethod: method,
      gatewayFeeInr: fromPaisa(gatewayFeeP),
      // User-facing checkout total (platform fee is hidden inside total & auto-cut at payment time)
      buyerTotalInr: fromPaisa(buyerTotalP),
      sellerPayoutInr: fromPaisa(sellerPayoutP),
      devProfitInr: fromPaisa(devProfitP),
      // Verify exact accounting balance: buyerTotal == sellerPayout + devProfit + tax + courierBase + gatewayFee
      balanced: buyerTotalP === (sellerPayoutP + devProfitP + taxP + courierBaseP + gatewayFeeP),
      escrowHours: rules.escrowHours
    };
  }

  function loadLedger() {
    return safeParse(localStorage.getItem(LEDGER_KEY), []);
  }

  function saveLedger(list) {
    try { localStorage.setItem(LEDGER_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function recordOrder({ title, buyer, seller, itemPriceInr, isGreen = true, courierSize = 'small', paymentMethod = 'upi' }) {
    const s = calculateSettlement({ itemPriceInr, isGreen, title, courierSize, paymentMethod });
    if (s.minViolation) {
      return { ok: false, error: `Minimum selling price is ${formatInr(s.minRequiredInr)}!` };
    }
    const order = {
      id: 'PAY-' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      title: title || 'ScrapGenius Item',
      buyer: buyer || 'Buyer',
      seller: seller || 'Seller',
      settlement: s,
      status: 'ESCROW_HOLD' // ESCROW_HOLD | RELEASED | CANCELLED
    };
    const list = loadLedger();
    list.unshift(order);
    saveLedger(list);
    return { ok: true, order };
  }

  function releaseEscrow(orderId) {
    const list = loadLedger();
    const o = list.find((x) => x.id === orderId);
    if (!o || o.status !== 'ESCROW_HOLD') return { ok: false };
    o.status = 'RELEASED';
    o.releasedAt = new Date().toISOString();
    saveLedger(list);
    return { ok: true, order: o };
  }

  function cancelOrder(orderId) {
    const list = loadLedger();
    const o = list.find((x) => x.id === orderId);
    if (!o || o.status !== 'ESCROW_HOLD') return { ok: false };
    o.status = 'CANCELLED';
    o.cancelledAt = new Date().toISOString();
    // Retain gateway fee on cancellation so Developer takes ₹0.00 loss
    o.refundInr = fromPaisa(toPaisa(o.settlement.buyerTotalInr) - toPaisa(o.settlement.gatewayFeeInr));
    saveLedger(list);
    return { ok: true, order: o };
  }

  function getProfitSummary() {
    const list = loadLedger();
    let grossDevP = 0;
    let escrowHoldP = 0;
    let releasedP = 0;
    let cancelledCount = 0;
    list.forEach((o) => {
      if (o.status === 'CANCELLED') {
        cancelledCount += 1;
        return;
      }
      const p = toPaisa(o.settlement && o.settlement.devProfitInr);
      grossDevP += p;
      if (o.status === 'ESCROW_HOLD') escrowHoldP += p;
      if (o.status === 'RELEASED') releasedP += p;
    });
    return {
      totalOrders: list.length,
      cancelledCount,
      grossDevProfitInr: fromPaisa(grossDevP),
      escrowHoldProfitInr: fromPaisa(escrowHoldP),
      releasedProfitInr: fromPaisa(releasedP)
    };
  }

  return {
    DEFAULT_RULES,
    toPaisa,
    fromPaisa,
    formatInr,
    getRules,
    saveRules,
    resetRules,
    suggestRealWorldPrice,
    suggestTaxPct,
    calculateSettlement,
    loadLedger,
    recordOrder,
    releaseEscrow,
    cancelOrder,
    getProfitSummary
  };
})();
