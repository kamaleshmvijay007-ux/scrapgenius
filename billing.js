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

  const RZP_SDK_URL = 'https://checkout.razorpay.com/v1/checkout.js';
  let cachedLiveMode = null;

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }

  function ensureRazorpaySdk() {
    if (window.Razorpay) return Promise.resolve(true);
    return new Promise((resolve) => {
      const existing = document.querySelector(`script[src^="${RZP_SDK_URL}"]`);
      if (existing) {
        let tries = 0;
        const t = setInterval(() => {
          tries += 1;
          if (window.Razorpay) { clearInterval(t); resolve(true); }
          else if (tries > 60) { clearInterval(t); resolve(false); }
        }, 120);
        return;
      }
      const s = document.createElement('script');
      s.src = RZP_SDK_URL;
      s.async = true;
      const timer = setTimeout(() => resolve(Boolean(window.Razorpay)), 8000);
      s.onload = () => { clearTimeout(timer); resolve(Boolean(window.Razorpay)); };
      s.onerror = () => { clearTimeout(timer); resolve(false); };
      document.head.appendChild(s);
    });
  }

  async function refreshPaymentMode() {
    try {
      const hRes = await fetch(`${apiBase()}/health`);
      const h = await hRes.json();
      cachedLiveMode = Boolean(hRes.ok && h.paymentMode === 'live-razorpay' && h.razorpayKeyConfigured !== false);
      return cachedLiveMode;
    } catch (_) {
      return Boolean(cachedLiveMode);
    }
  }

  function isLiveMode() {
    return Boolean(cachedLiveMode);
  }

  function activateVerifiedPlan(planId, cycle = 'monthly', pricing = {}, payInfo = {}) {
    const plan = getPlan(planId);
    const durMs = cycle === 'yearly' ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
    const sub = {
      planId: plan.id,
      cycle,
      paidInr: Number(pricing.finalInr || 0),
      discountPct: Number(pricing.discountPct || 0),
      status: 'active',
      demoMode: false,
      razorpayOrderId: payInfo.razorpay_order_id || '',
      razorpayPaymentId: payInfo.razorpay_payment_id || '',
      sgOrderId: payInfo.sgOrderId || '',
      startedAt: Date.now(),
      expiresAt: plan.id === 'beginner_free' ? null : Date.now() + durMs,
      updatedAt: Date.now()
    };
    saveSub(sub);
    return { ok: true, sub: { ...sub, plan }, pricing };
  }

  // Real Razorpay Checkout integration (opens popup automatically when Render RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET are set)
  async function startRealCheckout(planId, cycle, pricing, callbacks = {}) {
    if (planId === 'beginner_free' || !pricing || Number(pricing.finalInr) <= 0) return null;
    const base = apiBase();
    const plan = getPlan(planId);
    const amountInr = Math.max(1, Number(pricing.finalInr));
    try {
      const res = await fetch(`${base}/api/razorpay/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          purpose: 'subscription',
          planId,
          cycle,
          amountInr,
          title: `ScrapGenius ${plan.name} (${cycle})`,
          buyer: 'subscriber',
          idempotencyKey: `PLAN-${planId}-${cycle}-${Date.now().toString(36)}`
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (callbacks.onError) callbacks.onError(data.error || 'Could not start Razorpay checkout. Please try again.');
        return { handled: true, ok: false, error: data.error || 'order-failed' };
      }
      if (data.mode !== 'live-razorpay' || !data.keyId || !data.razorpayOrderId) {
        cachedLiveMode = false;
        return null;
      }
      cachedLiveMode = true;
      const sdkReady = await ensureRazorpaySdk();
      if (!sdkReady || !window.Razorpay) {
        if (callbacks.onError) callbacks.onError('Razorpay SDK blocked or offline. Please disable ad-blockers and retry.');
        return { handled: true, ok: false, error: 'sdk-unavailable' };
      }
      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amountPaise,
        currency: data.currency || 'INR',
        name: 'ScrapGenius',
        description: data.description || `${plan.name} (${cycle})`,
        order_id: data.razorpayOrderId,
        theme: { color: '#1F7A54' },
        notes: { sgOrderId: data.sgOrderId, planId, cycle },
        handler: async (resp) => {
          try {
            const vRes = await fetch(`${base}/api/payments/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sgOrderId: data.sgOrderId,
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                razorpay_signature: resp.razorpay_signature
              })
            });
            const vData = await vRes.json().catch(() => ({}));
            if (!vRes.ok || !vData.ok) {
              if (callbacks.onError) callbacks.onError(vData.error || 'Payment signature verification failed!');
              return;
            }
            const activated = activateVerifiedPlan(planId, cycle, pricing, {
              ...resp,
              sgOrderId: data.sgOrderId
            });
            if (callbacks.onSuccess) callbacks.onSuccess(activated);
          } catch (_) {
            if (callbacks.onError) callbacks.onError('Payment verification network error. Contact support with your Payment ID.');
          }
        },
        modal: {
          ondismiss: () => {
            if (callbacks.onCancel) callbacks.onCancel();
          }
        }
      });
      rzp.on('payment.failed', (resp) => {
        const msg = (resp && resp.error && resp.error.description) || 'Payment failed. Please try another method.';
        if (callbacks.onError) callbacks.onError(msg);
      });
      rzp.open();
      return { handled: true, ok: true, mode: 'live-razorpay', razorpayOrderId: data.razorpayOrderId, sgOrderId: data.sgOrderId };
    } catch (_) {
      if (callbacks.onError) callbacks.onError('Could not reach payment server. Please check your internet connection.');
      return { handled: true, ok: false, error: 'network-error' };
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
    MODE: 'live-razorpay-ready',
    PLANS,
    getPlan,
    getCurrentSub,
    computePrice,
    canAccessTier,
    canListForSale,
    canUseVoiceCoach,
    canBidAuction,
    ensureRazorpaySdk,
    refreshPaymentMode,
    isLiveMode,
    startRealCheckout,
    activateVerifiedPlan,
    activateDemoPlan
  };
})();
