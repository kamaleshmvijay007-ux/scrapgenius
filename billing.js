// ScrapGenius — Step 2: Accountability-Based Subscription & Freemium Paywall Engine
// Beginner (Lv.1-Lv.2 / Tier 0) is ALWAYS FREE.
// Intermediate (Pro) & Master/Seller (Master) unlock via flexible subscriptions discounted
// by the user's real Eco Accountability Score (0-100).
// NOTE: Runs in Local Demo Billing Mode until a verified Razorpay/UPI backend webhook is connected.

window.SG_BILLING = (function () {
  const SUB_KEY = 'scrapgenius_subscription_v1';

  const PLANS = [
    {
      id: 'beginner_free',
      name: 'Beginner Free',
      badge: '🌱',
      color: '#1F7A54',
      monthlyInr: 0,
      yearlyInr: 0,
      maxTier: 0,
      maxLevelLabel: 'Basic Free • Adv Preview Lv.1–Lv.3',
      canSell: false,
      canVoiceCoach: false,
      canBidAuction: false,
      canExport: true,
      features: [
        'Quick Flip crafts (30+ items) — Login required',
        'Primary rear camera scan + real AI ID',
        'Live Step Audit (Lv.1–Lv.5 tasks)',
        'Browse 4-Angle Market, Like, Comment & Buy/Reserve',
        'Street Clean-Up Live + Weekly Auction Viewer'
      ]
    },
    {
      id: 'pro',
      name: 'Pro Maker',
      badge: '⚡',
      color: '#2B7BB9',
      monthlyInr: 99,
      yearlyInr: 949,
      maxTier: 1,
      maxLevelLabel: 'Lv.1 – Lv.12',
      canSell: false,
      canVoiceCoach: true,
      canBidAuction: true,
      canExport: true,
      features: [
        'Everything in Beginner Free (Login required)',
        '🎙️ Real-Time 2-Way Voice Coach (Hands-Free)',
        '🔨 Weekly Auction Bidding Access',
        'Unlocks Tier 2: Pro Maker tasks (Lv.6–Lv.12)',
        '1.5× XP & Skill Level multiplier'
      ]
    },
    {
      id: 'master',
      name: 'Master & Seller',
      badge: '👑',
      color: '#C87F0B',
      monthlyInr: 199,
      yearlyInr: 1899,
      maxTier: 2,
      maxLevelLabel: 'Lv.1 – Lv.100 (All)',
      canSell: true,
      canVoiceCoach: true,
      canBidAuction: true,
      canExport: true,
      features: [
        'Everything in Pro Maker (Login required)',
        '🏷️ Sell Items in 4-Angle Marketplace',
        '🔨 Weekly Auction Bidding & Priority',
        'Unlocks Tier 3: Master & Elite Lab (Lv.13–Lv.100)',
        '2.2× XP + 30-day home plan & savings guide'
      ]
    }
  ];

  function loadSub() {
    try {
      const raw = JSON.parse(localStorage.getItem(SUB_KEY) || 'null');
      if (raw && raw.planId) {
        if (raw.expiresAt && Date.now() > raw.expiresAt && raw.planId !== 'beginner_free') {
          const expired = { planId: 'beginner_free', cycle: 'monthly', status: 'expired', updatedAt: Date.now() };
          saveSub(expired);
          return expired;
        }
        return raw;
      }
    } catch (_) {}
    return { planId: 'beginner_free', cycle: 'monthly', status: 'active', updatedAt: Date.now(), demoMode: true };
  }

  function saveSub(sub) {
    try { localStorage.setItem(SUB_KEY, JSON.stringify(sub)); } catch (_) {}
  }

  function getPlan(planId) {
    const base = PLANS.find((p) => p.id === planId) || PLANS[0];
    if (window.SG_PRICE_HUB && typeof window.SG_PRICE_HUB.getPlanPrice === 'function') {
      const ov = window.SG_PRICE_HUB.getPlanPrice(base.id);
      if (ov) {
        return {
          ...base,
          monthlyInr: Number.isFinite(Number(ov.monthlyInr)) ? Number(ov.monthlyInr) : base.monthlyInr,
          yearlyInr: Number.isFinite(Number(ov.yearlyInr)) ? Number(ov.yearlyInr) : base.yearlyInr
        };
      }
    }
    return base;
  }

  function getCurrentSub() {
    const sub = loadSub();
    return { ...sub, plan: getPlan(sub.planId) };
  }

  function computePrice(planId, cycle = 'monthly', discountPct = 0) {
    const plan = getPlan(planId);
    const base = cycle === 'yearly' ? plan.yearlyInr : plan.monthlyInr;
    const clampedPct = Math.max(0, Math.min(60, Number(discountPct) || 0));
    const discountRs = Math.round((base * clampedPct) / 100);
    const finalRs = Math.max(0, base - discountRs);
    return {
      planId: plan.id,
      cycle,
      baseInr: base,
      discountPct: clampedPct,
      discountRs,
      finalInr: finalRs,
      periodLabel: cycle === 'yearly' ? '/yr' : '/mo'
    };
  }

  function canAccessTier(tierIdx) {
    const sub = getCurrentSub();
    return Number(tierIdx) <= sub.plan.maxTier;
  }

  function canListForSale() {
    return Boolean(getCurrentSub().plan.canSell);
  }

  function canUseVoiceCoach() {
    if (getCurrentSub().plan.canVoiceCoach) return true;
    return Boolean(window.SG_GATE && window.SG_GATE.canUseUserAdvanced('Voice Coach', 1).allowed);
  }

  function canBidAuction() {
    if (getCurrentSub().plan.canBidAuction) return true;
    return Boolean(window.SG_GATE && window.SG_GATE.canUseUserAdvanced('Auction Bidding', 1).allowed);
  }

  // Developer Payment Integration Hook (switches live automatically when Render RAZORPAY_KEY_SECRET is set!)
  async function startRealCheckout(planId, cycle, pricing) {
    const base = (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
    try {
      const hRes = await fetch(`${base}/health`);
      const h = await hRes.json();
      if (!hRes.ok || h.paymentMode !== 'live-razorpay') return null;
      const res = await fetch(`${base}/api/orders/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `ScrapGenius Plan: ${planId} (${cycle})`,
          buyer: 'subscriber',
          seller: 'scrapgenius_official',
          itemPriceInr: Math.max(150, Number((pricing && pricing.finalInr) || 199)),
          idempotencyKey: `PLAN-${planId}-${cycle}-${Date.now().toString(36)}`
        })
      });
      const data = await res.json();
      return (res.ok && data.ok) ? { mode: 'server-order-ready', order: data.order } : null;
    } catch (_) {
      return null;
    }
  }

  function activateDemoPlan(planId, cycle = 'monthly', discountPct = 0, isTrial = false) {
    const plan = getPlan(planId);
    const pricing = computePrice(planId, cycle, discountPct);
    const durMs = isTrial
      ? 7 * 24 * 60 * 60 * 1000
      : cycle === 'yearly'
      ? 365 * 24 * 60 * 60 * 1000
      : 30 * 24 * 60 * 60 * 1000;
    const sub = {
      planId: plan.id,
      cycle: isTrial ? 'trial-7d' : cycle,
      paidInr: isTrial ? 0 : pricing.finalInr,
      discountPct: pricing.discountPct,
      status: isTrial ? 'trial_active' : 'active_demo',
      demoMode: true,
      startedAt: Date.now(),
      expiresAt: plan.id === 'beginner_free' ? null : Date.now() + durMs,
      updatedAt: Date.now()
    };
    saveSub(sub);
    return { ok: true, sub: { ...sub, plan }, pricing };
  }

  return {
    MODE: 'demo-billing',
    PLANS,
    getPlan,
    getCurrentSub,
    computePrice,
    canAccessTier,
    canListForSale,
    canUseVoiceCoach,
    canBidAuction,
    startRealCheckout,
    activateDemoPlan
  };
})();
