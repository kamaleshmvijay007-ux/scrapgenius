/* ScrapGenius — Dedicated Master Pricing Control Center (v106)
 * Single source of truth for EVERY cash price, fee, rate & custom charge in ScrapGenius:
 *   1) Subscription Plans (Beginner Free, Pro Maker, Master & Seller)
 *   2) Marketplace Fees, Min Price, Courier Sizes, GST & Escrow
 *   3) Scrap Rates (₹/kg)
 *   4) Referral Reward Coupon & Seeds
 *   5) Year-2 Rare Eco Pets
 *   6) Kids Eco Zone Trial Days & Price
 *   7) Event Cash Donation Presets & Goal
 *   8) Unlimited Custom New Rates (+ Add / Edit / Toggle / Delete)
 * Syncs with Render backend (/api/config/pricing-hub public read, /api/dev/pricing-hub PIN-protected write).
 */
window.SG_PRICE_HUB = (function () {
  'use strict';

  const HUB_KEY = 'sg_master_prices_v1';

  const DEFAULTS = {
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
    updatedAt: null
  };

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function num(v, min, max, fb) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 100) / 100)) : fb;
  }

  function normalize(src) {
    const d = clone(DEFAULTS);
    if (!src || typeof src !== 'object') return d;
    if (src.plans && typeof src.plans === 'object') {
      ['beginner_free', 'pro', 'master'].forEach((id) => {
        if (src.plans[id]) {
          d.plans[id] = {
            monthlyInr: num(src.plans[id].monthlyInr, 0, 99999, d.plans[id].monthlyInr),
            yearlyInr: num(src.plans[id].yearlyInr, 0, 999999, d.plans[id].yearlyInr)
          };
        }
      });
    }
    if (src.marketplace && typeof src.marketplace === 'object') {
      const m = src.marketplace;
      d.marketplace = {
        minPriceInr: num(m.minPriceInr, 1, 999999, d.marketplace.minPriceInr),
        buyerFeePct: num(m.buyerFeePct, 0, 50, d.marketplace.buyerFeePct),
        sellerFeePct: num(m.sellerFeePct, 0, 50, d.marketplace.sellerFeePct),
        buyerPlatformFeeInr: num(m.buyerPlatformFeeInr, 0, 5000, d.marketplace.buyerPlatformFeeInr),
        sellerPlatformFeeInr: num(m.sellerPlatformFeeInr, 0, 5000, d.marketplace.sellerPlatformFeeInr),
        maxAiDiscountPct: num(m.maxAiDiscountPct, 0, 50, d.marketplace.maxAiDiscountPct),
        overpriceWarnPct: num(m.overpriceWarnPct, 0, 200, d.marketplace.overpriceWarnPct),
        courierSmallInr: num(m.courierSmallInr, 0, 5000, d.marketplace.courierSmallInr),
        courierMediumInr: num(m.courierMediumInr, 0, 10000, d.marketplace.courierMediumInr),
        courierLargeInr: num(m.courierLargeInr, 0, 25000, d.marketplace.courierLargeInr),
        courierBufferInr: num(m.courierBufferInr, 0, 5000, d.marketplace.courierBufferInr),
        gatewayFeePct: num(m.gatewayFeePct, 0, 15, d.marketplace.gatewayFeePct),
        greenTaxPct: num(m.greenTaxPct, 0, 28, d.marketplace.greenTaxPct),
        nonGreenDefaultTaxPct: num(m.nonGreenDefaultTaxPct, 0, 28, d.marketplace.nonGreenDefaultTaxPct),
        escrowHours: Math.round(num(m.escrowHours, 1, 720, d.marketplace.escrowHours))
      };
    }
    if (src.scrapRates && typeof src.scrapRates === 'object') {
      ['paper', 'plastic', 'metal', 'glass', 'ewaste'].forEach((k) => {
        d.scrapRates[k] = num(src.scrapRates[k], 0, 5000, d.scrapRates[k]);
      });
    }
    if (src.referral && typeof src.referral === 'object') {
      d.referral = {
        enabled: typeof src.referral.enabled === 'boolean' ? src.referral.enabled : d.referral.enabled,
        couponInr: num(src.referral.couponInr, 0, 10000, d.referral.couponInr),
        rareSeeds: Math.round(num(src.referral.rareSeeds, 0, 50, d.referral.rareSeeds)),
        minTasksRequired: Math.round(num(src.referral.minTasksRequired, 1, 20, d.referral.minTasksRequired))
      };
    }
    if (src.pets && typeof src.pets === 'object') {
      ['peacock', 'golden_turtle', 'phoenix'].forEach((k) => {
        d.pets[k] = num(src.pets[k], 0, 99999, d.pets[k]);
      });
    }
    if (src.kids && typeof src.kids === 'object') {
      d.kids = {
        enabled: typeof src.kids.enabled === 'boolean' ? src.kids.enabled : d.kids.enabled,
        trialDays: Math.round(num(src.kids.trialDays, 1, 365, d.kids.trialDays)),
        planAmountInr: num(src.kids.planAmountInr, 1, 99999, d.kids.planAmountInr),
        billingCycle: ['monthly', 'yearly', 'onetime'].includes(src.kids.billingCycle) ? src.kids.billingCycle : d.kids.billingCycle,
        planLabel: String(src.kids.planLabel || d.kids.planLabel).replace(/[<>"'`]/g, '').trim().slice(0, 60) || d.kids.planLabel
      };
    }
    if (src.featureGate && typeof src.featureGate === 'object') {
      const fg = src.featureGate;
      d.featureGate = {
        userFreeAdvLv: Math.round(num(fg.userFreeAdvLv, 1, 25, d.featureGate.userFreeAdvLv)),
        kidsFreeAdvLv: Math.round(num(fg.kidsFreeAdvLv, 1, 10, d.featureGate.kidsFreeAdvLv)),
        kidsLockMode: ['both', 'level', 'days'].includes(fg.kidsLockMode) ? fg.kidsLockMode : d.featureGate.kidsLockMode
      };
    }
    if (src.donations && typeof src.donations === 'object') {
      const pr = Array.isArray(src.donations.presetsInr)
        ? src.donations.presetsInr.map((x) => Math.max(1, Math.round(Number(x) || 0))).filter((x) => x > 0 && x <= 100000).slice(0, 8)
        : d.donations.presetsInr;
      d.donations = {
        cashEnabled: typeof src.donations.cashEnabled === 'boolean' ? src.donations.cashEnabled : d.donations.cashEnabled,
        presetsInr: pr.length ? pr : d.donations.presetsInr,
        cashGoalInr: Math.round(num(src.donations.cashGoalInr, 100, 10000000, d.donations.cashGoalInr))
      };
    }
    if (Array.isArray(src.customRates)) {
      d.customRates = src.customRates.slice(0, 50).map((r, i) => ({
        id: String((r && r.id) || ('cr-' + Date.now().toString(36) + '-' + i)).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32),
        label: String((r && r.label) || 'Custom Rate').replace(/[<>"'`]/g, '').trim().slice(0, 60),
        category: String((r && r.category) || 'General').replace(/[<>"'`]/g, '').trim().slice(0, 24),
        amountInr: num(r && r.amountInr, 0, 999999, 0),
        unit: String((r && r.unit) || '₹/item').replace(/[<>"'`]/g, '').trim().slice(0, 20),
        active: !(r && r.active === false)
      }));
    }
    d.audit = Array.isArray(src.audit) ? src.audit.slice(0, 50) : [];
    d.updatedAt = src.updatedAt || null;
    return d;
  }

  function getHub() {
    try {
      const raw = localStorage.getItem(HUB_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (_) {}
    return normalize(DEFAULTS);
  }

  // Push mirrors into module-specific storage keys so every existing module stays 100% in sync!
  function mirrorToModules(hub) {
    try {
      localStorage.setItem('scrapgenius_pricing_rules_v1', JSON.stringify({
        minPriceInr: hub.marketplace.minPriceInr,
        buyerFeePct: hub.marketplace.buyerFeePct,
        sellerFeePct: hub.marketplace.sellerFeePct,
        buyerPlatformFeeInr: hub.marketplace.buyerPlatformFeeInr,
        sellerPlatformFeeInr: hub.marketplace.sellerPlatformFeeInr,
        maxAiDiscountPct: hub.marketplace.maxAiDiscountPct,
        overpriceWarnPct: hub.marketplace.overpriceWarnPct,
        courierBase: {
          small: hub.marketplace.courierSmallInr,
          medium: hub.marketplace.courierMediumInr,
          large: hub.marketplace.courierLargeInr
        },
        courierBufferInr: hub.marketplace.courierBufferInr,
        gatewayFeePct: hub.marketplace.gatewayFeePct,
        greenTaxPct: hub.marketplace.greenTaxPct,
        nonGreenDefaultTaxPct: hub.marketplace.nonGreenDefaultTaxPct,
        escrowHours: hub.marketplace.escrowHours
      }));
    } catch (_) {}
    try {
      localStorage.setItem('sg_dev_rates_v1', JSON.stringify({
        scrapRates: hub.scrapRates,
        referral: hub.referral,
        updatedAt: hub.updatedAt || new Date().toISOString()
      }));
    } catch (_) {}
    try {
      localStorage.setItem('sg_kids_config_v1', JSON.stringify(hub.kids));
    } catch (_) {}
    try {
      localStorage.setItem('sg_feature_gate_v1', JSON.stringify(hub.featureGate));
    } catch (_) {}
    try {
      const evRaw = localStorage.getItem('sg_events_state_v1');
      if (evRaw) {
        const ev = JSON.parse(evRaw);
        if (ev && ev.donationConfig) {
          ev.donationConfig.cashEnabled = hub.donations.cashEnabled;
          ev.donationConfig.presetsInr = hub.donations.presetsInr;
          if (ev.donationConfig.goals) ev.donationConfig.goals.cash = hub.donations.cashGoalInr;
          localStorage.setItem('sg_events_state_v1', JSON.stringify(ev));
        }
      }
    } catch (_) {}
  }

  function saveHub(next, note) {
    const merged = normalize(next);
    merged.updatedAt = new Date().toISOString();
    merged.audit = [{
      id: 'PH-' + Date.now().toString(36).toUpperCase(),
      ts: merged.updatedAt,
      note: String(note || 'Saved in Master Pricing Hub').slice(0, 140)
    }, ...(getHub().audit || [])].slice(0, 50);
    try { localStorage.setItem(HUB_KEY, JSON.stringify(merged)); } catch (_) {}
    mirrorToModules(merged);
    if (window.SG_DEV_CTRL && typeof window.SG_DEV_CTRL.logAction === 'function') {
      window.SG_DEV_CTRL.logAction('MASTER_PRICING_SAVED', note || 'Updated Master Pricing Hub');
    }
    return merged;
  }

  function addCustomRate(rate) {
    const hub = getHub();
    const clean = {
      id: 'cr-' + Date.now().toString(36),
      label: String(rate && rate.label || '').replace(/[<>"'`]/g, '').trim().slice(0, 60),
      category: String(rate && rate.category || 'General').replace(/[<>"'`]/g, '').trim().slice(0, 24),
      amountInr: num(rate && rate.amountInr, 0, 999999, 0),
      unit: String(rate && rate.unit || '₹/item').replace(/[<>"'`]/g, '').trim().slice(0, 20),
      active: true
    };
    if (!clean.label) return { ok: false, error: 'Rate name is required.' };
    hub.customRates.unshift(clean);
    const saved = saveHub(hub, `Added custom rate: ${clean.label} (₹${clean.amountInr} ${clean.unit})`);
    return { ok: true, rate: clean, hub: saved };
  }

  function removeCustomRate(id) {
    const hub = getHub();
    hub.customRates = hub.customRates.filter((r) => r.id !== id);
    return saveHub(hub, `Removed custom rate ${id}`);
  }

  function toggleCustomRate(id) {
    const hub = getHub();
    const hit = hub.customRates.find((r) => r.id === id);
    if (hit) hit.active = !hit.active;
    return saveHub(hub, `Toggled custom rate ${id} -> ${hit && hit.active ? 'ON' : 'OFF'}`);
  }

  function getPlanPrice(planId) {
    const hub = getHub();
    return hub.plans[planId] || null;
  }

  function getPetPrice(petId, fallback) {
    const hub = getHub();
    return (hub.pets && hub.pets[petId] !== undefined) ? hub.pets[petId] : fallback;
  }

  function getDonationOverrides() {
    return getHub().donations;
  }

  function getCustomRates(onlyActive = true) {
    const list = getHub().customRates || [];
    return onlyActive ? list.filter((r) => r.active !== false) : list;
  }

  async function pullFromServer() {
    try {
      const res = await fetch(`${apiBase()}/api/config/pricing-hub`);
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.hub) {
        const merged = normalize(data.hub);
        try { localStorage.setItem(HUB_KEY, JSON.stringify(merged)); } catch (_) {}
        mirrorToModules(merged);
        return merged;
      }
    } catch (_) {}
    return null;
  }

  // ---------- Dedicated Developer Console Tab (#panel-pricinghub) ----------
  function mountDevTab() {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('panel-pricinghub');
    if (!panel) return;

    function inp(id, label, val, opts = {}) {
      return `<label style="font-size:.75rem;color:var(--muted);display:block">${label}
        <input id="${id}" class="dev-input" style="margin:4px 0 0" type="${opts.type || 'number'}" ${opts.step ? `step="${opts.step}"` : ''} ${opts.min !== undefined ? `min="${opts.min}"` : ''} value="${esc(val)}" />
      </label>`;
    }

    function render() {
      const h = getHub();
      const presetsStr = (h.donations.presetsInr || [50, 100, 250, 500]).join(', ');
      panel.innerHTML = `
        <div class="section-card">
          <div class="section-head">
            <div>
              <h2>💰 Master Pricing Control Center (ALL Cash Rates)</h2>
              <p>Edit <strong>every single ₹ price, fee, reward, pet, plan, Kids rate &amp; donation preset</strong> in one private place — or add brand-new custom rates. Syncs live to Render backend with your Developer PIN.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button id="phPullBtn" class="btn btn-sm" type="button">🔄 Sync from Live</button>
              <button id="phExportBtn" class="btn btn-sm" type="button">⬇️ Export JSON</button>
              <button id="phResetBtn" class="btn btn-danger btn-sm" type="button">↺ Reset Defaults</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-bottom:14px">
            <div class="kpi-card"><span>Pro / Master Plan</span><strong>₹${h.plans.pro.monthlyInr} / ₹${h.plans.master.monthlyInr}</strong></div>
            <div class="kpi-card"><span>Min Listing Price</span><strong>₹${h.marketplace.minPriceInr}</strong></div>
            <div class="kpi-card"><span>Kids Pass (${h.kids.trialDays}d Free)</span><strong>₹${h.kids.planAmountInr}/${h.kids.billingCycle}</strong></div>
            <div class="kpi-card"><span>Custom Rates</span><strong>${h.customRates.length} active</strong></div>
          </div>

          <!-- 1. Subscriptions -->
          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">1️⃣ Subscription Plans (₹)</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px">
              ${inp('ph_beg_m', 'Beginner Monthly (₹)', h.plans.beginner_free.monthlyInr, { min: 0, step: '1' })}
              ${inp('ph_beg_y', 'Beginner Yearly (₹)', h.plans.beginner_free.yearlyInr, { min: 0, step: '1' })}
              ${inp('ph_pro_m', 'Pro Maker Monthly (₹)', h.plans.pro.monthlyInr, { min: 0, step: '1' })}
              ${inp('ph_pro_y', 'Pro Maker Yearly (₹)', h.plans.pro.yearlyInr, { min: 0, step: '1' })}
              ${inp('ph_mas_m', 'Master/Seller Monthly (₹)', h.plans.master.monthlyInr, { min: 0, step: '1' })}
              ${inp('ph_mas_y', 'Master/Seller Yearly (₹)', h.plans.master.yearlyInr, { min: 0, step: '1' })}
            </div>
          </div>

          <!-- 2. Marketplace, Courier & Taxes -->
          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">2️⃣ Marketplace Fees, Courier &amp; Taxes</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">
              ${inp('ph_min_price', 'Min Price (₹)', h.marketplace.minPriceInr, { min: 1, step: '0.01' })}
              ${inp('ph_buy_pct', 'Buyer Fee (%)', h.marketplace.buyerFeePct, { min: 0, step: '0.1' })}
              ${inp('ph_sel_pct', 'Seller Fee (%)', h.marketplace.sellerFeePct, { min: 0, step: '0.1' })}
              ${inp('ph_buy_plat', 'Buyer Plat Fee (₹)', h.marketplace.buyerPlatformFeeInr, { min: 0, step: '0.01' })}
              ${inp('ph_sel_plat', 'Seller Plat Fee (₹)', h.marketplace.sellerPlatformFeeInr, { min: 0, step: '0.01' })}
              ${inp('ph_max_disc', 'Max AI Disc (%)', h.marketplace.maxAiDiscountPct, { min: 0, step: '0.5' })}
              ${inp('ph_over_warn', 'Overprice Warn (%)', h.marketplace.overpriceWarnPct, { min: 0, step: '1' })}
              ${inp('ph_cour_s', 'Courier Small (₹)', h.marketplace.courierSmallInr, { min: 0, step: '1' })}
              ${inp('ph_cour_m', 'Courier Medium (₹)', h.marketplace.courierMediumInr, { min: 0, step: '1' })}
              ${inp('ph_cour_l', 'Courier Large (₹)', h.marketplace.courierLargeInr, { min: 0, step: '1' })}
              ${inp('ph_cour_buf', 'Courier Buffer (₹)', h.marketplace.courierBufferInr, { min: 0, step: '0.5' })}
              ${inp('ph_gw_pct', 'Gateway Fee (%)', h.marketplace.gatewayFeePct, { min: 0, step: '0.1' })}
              ${inp('ph_grn_tax', 'Green Tax (%)', h.marketplace.greenTaxPct, { min: 0, step: '0.5' })}
              ${inp('ph_gst_tax', 'Non-Green GST (%)', h.marketplace.nonGreenDefaultTaxPct, { min: 0, step: '0.5' })}
              ${inp('ph_escrow', 'Escrow Hours', h.marketplace.escrowHours, { min: 1, step: '1' })}
            </div>
          </div>

          <!-- 3. Scrap Rates + Referral Rewards -->
          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">3️⃣ Scrap Rates (₹/kg) &amp; Referral Cash Reward</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px">
              ${inp('ph_scr_paper', '📦 Paper (₹/kg)', h.scrapRates.paper, { min: 0, step: '0.5' })}
              ${inp('ph_scr_plastic', '🧴 Plastic (₹/kg)', h.scrapRates.plastic, { min: 0, step: '0.5' })}
              ${inp('ph_scr_metal', '🔩 Metal (₹/kg)', h.scrapRates.metal, { min: 0, step: '0.5' })}
              ${inp('ph_scr_glass', '🍾 Glass (₹/kg)', h.scrapRates.glass, { min: 0, step: '0.5' })}
              ${inp('ph_scr_ewaste', '🔌 E-Waste (₹/kg)', h.scrapRates.ewaste, { min: 0, step: '0.5' })}
              ${inp('ph_ref_coupon', '🎟️ Referral Coupon (₹)', h.referral.couponInr, { min: 0, step: '1' })}
              ${inp('ph_ref_seeds', '🌱 Rare Seeds Qty', h.referral.rareSeeds, { min: 0, step: '1' })}
              ${inp('ph_ref_tasks', '✅ Min Tasks Req', h.referral.minTasksRequired, { min: 1, step: '1' })}
            </div>
          </div>

          <!-- 4. Year-2 Rare Pets + Kids Zone + Donations -->
          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">4️⃣ Rare Eco Pets, Kids Eco Zone &amp; Donation Cash Fund</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:10px">
              ${inp('ph_pet_peacock', '🦚 Royal Peacock (₹)', h.pets.peacock, { min: 0, step: '1' })}
              ${inp('ph_pet_turtle', '✨ Golden Turtle (₹)', h.pets.golden_turtle, { min: 0, step: '1' })}
              ${inp('ph_pet_phoenix', '🔥 Solar Phoenix (₹)', h.pets.phoenix, { min: 0, step: '1' })}
              ${inp('ph_kids_days', '🧒 Kids Free Trial Days', h.kids.trialDays, { min: 1, step: '1' })}
              ${inp('ph_kids_amt', '🧒 Kids Plan Price (₹)', h.kids.planAmountInr, { min: 1, step: '0.01' })}
              <label style="font-size:.75rem;color:var(--muted);display:block">🧒 Kids Billing Cycle
                <select id="ph_kids_cycle" class="dev-input" style="margin:4px 0 0">
                  <option value="monthly" ${h.kids.billingCycle === 'monthly' ? 'selected' : ''}>Monthly</option>
                  <option value="yearly" ${h.kids.billingCycle === 'yearly' ? 'selected' : ''}>Yearly</option>
                  <option value="onetime" ${h.kids.billingCycle === 'onetime' ? 'selected' : ''}>One-Time</option>
                </select>
              </label>
              <label style="font-size:.75rem;color:var(--muted);display:block">💰 Cash Fund Status
                <select id="ph_don_on" class="dev-input" style="margin:4px 0 0">
                  <option value="false" ${!h.donations.cashEnabled ? 'selected' : ''}>OFF (Safe Default)</option>
                  <option value="true" ${h.donations.cashEnabled ? 'selected' : ''}>ON (Live)</option>
                </select>
              </label>
              ${inp('ph_don_goal', '💰 Cash Goal (₹)', h.donations.cashGoalInr, { min: 100, step: '100' })}
              <label style="font-size:.75rem;color:var(--muted);display:block">💰 Presets (₹ comma list)
                <input id="ph_don_presets" class="dev-input" style="margin:4px 0 0" type="text" value="${esc(presetsStr)}" />
              </label>
              ${inp('ph_fg_user_lv', '🧑 User Free Adv Lv (1–100)', h.featureGate.userFreeAdvLv, { min: 1, step: '1' })}
              ${inp('ph_fg_kids_lv', '🧒 Kids Free Adv Lv (1–10)', h.featureGate.kidsFreeAdvLv, { min: 1, step: '1' })}
              <label style="font-size:.75rem;color:var(--muted);display:block">🔒 Kids Lock Rule
                <select id="ph_fg_kids_mode" class="dev-input" style="margin:4px 0 0">
                  <option value="both" ${h.featureGate.kidsLockMode === 'both' ? 'selected' : ''}>30d OR Lv.5 (Both)</option>
                  <option value="level" ${h.featureGate.kidsLockMode === 'level' ? 'selected' : ''}>Level Only (Lv.5)</option>
                  <option value="days" ${h.featureGate.kidsLockMode === 'days' ? 'selected' : ''}>Days Only (30d)</option>
                </select>
              </label>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:14px 0">
            <button id="phSaveAllBtn" class="btn btn-primary" type="button">💾 Save ALL Prices &amp; Sync Live</button>
            <span id="phStatusMsg" style="font-size:.82rem;color:#9ff0bf;font-weight:700"></span>
          </div>

          <!-- Quick Live Profit Simulator -->
          <div style="margin:12px 0;padding:12px;border-radius:14px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.35)">
            <strong style="font-size:.86rem;color:#6EE7B7">🧮 Instant Profit Preview (Check before saving)</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px">
              <input id="phSimPrice" class="dev-input" type="number" min="1" value="250" style="max-width:140px;margin:0" />
              <button id="phSimBtn" class="btn btn-sm" type="button">Calculate</button>
              <span id="phSimOut" style="font-size:.8rem;color:#d1fae5"></span>
            </div>
          </div>
        </div>

        <!-- 5. Add New Custom Cash Rate -->
        <div class="section-card">
          <div class="section-head">
            <div>
              <h2>➕ Add New Custom Cash Rate</h2>
              <p>Create any brand-new rate anytime (e.g. Pickup Charge, Express Delivery, Workshop Pass, Eco Kit Fee, Banner Ad Slot).</p>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;align-items:end">
            ${inp('phNewLabel', 'Rate Name', '', { type: 'text' })}
            <label style="font-size:.75rem;color:var(--muted);display:block">Category
              <select id="phNewCat" class="dev-input" style="margin:4px 0 0">
                <option value="Delivery">Delivery</option>
                <option value="Scrap">Scrap</option>
                <option value="Subscription">Subscription</option>
                <option value="Workshop">Workshop</option>
                <option value="Banner/Ad">Banner/Ad</option>
                <option value="General">General</option>
              </select>
            </label>
            ${inp('phNewAmt', 'Amount (₹)', '49', { min: 0, step: '0.01' })}
            <label style="font-size:.75rem;color:var(--muted);display:block">Unit
              <select id="phNewUnit" class="dev-input" style="margin:4px 0 0">
                <option value="₹/item">₹/item</option>
                <option value="₹/kg">₹/kg</option>
                <option value="₹/month">₹/month</option>
                <option value="₹/year">₹/year</option>
                <option value="one-time">one-time</option>
              </select>
            </label>
            <button id="phAddRateBtn" class="btn btn-primary btn-sm" type="button" style="height:40px">➕ Add Rate</button>
          </div>
          <div class="table-wrap" style="margin-top:12px">
            <table>
              <thead><tr><th>Name</th><th>Category</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${h.customRates.length ? h.customRates.map((r) => `
                  <tr>
                    <td><strong>${esc(r.label)}</strong></td>
                    <td>${esc(r.category)}</td>
                    <td>₹${Number(r.amountInr).toFixed(2)} <small style="color:var(--muted)">${esc(r.unit)}</small></td>
                    <td>${r.active ? '✅ Active' : '⏸ Off'}</td>
                    <td style="display:flex;gap:4px">
                      <button class="btn btn-sm" data-ph-tog="${esc(r.id)}" type="button">${r.active ? 'Pause' : 'Enable'}</button>
                      <button class="btn btn-danger btn-sm" data-ph-del="${esc(r.id)}" type="button">Delete</button>
                    </td>
                  </tr>`).join('') : '<tr><td colspan="5" style="color:var(--muted);text-align:center">No custom rates added yet. Add your first new rate above!</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 6. Audit History -->
        <div class="section-card">
          <h3 style="margin:0 0 8px;font-size:.94rem">📜 Pricing Change History</h3>
          <div style="max-height:220px;overflow-y:auto;font-size:.78rem">
            ${h.audit.length ? h.audit.map((a) => `<div style="padding:6px 0;border-bottom:1px solid var(--border)"><strong>${esc(a.id)}</strong> • <span style="color:var(--muted)">${esc((a.ts || '').replace('T', ' ').slice(0, 19))}</span><br/>${esc(a.note)}</div>`).join('') : '<span style="color:var(--muted)">No edits recorded yet.</span>'}
          </div>
        </div>
      `;

      const v = (id) => panel.querySelector('#' + id)?.value;
      const msg = panel.querySelector('#phStatusMsg');

      function readForm() {
        const curr = getHub();
        const presets = String(v('ph_don_presets') || '50,100,250,500')
          .split(',').map((x) => Math.max(1, Math.round(Number(x.trim()) || 0))).filter((x) => x > 0).slice(0, 8);
        return {
          plans: {
            beginner_free: { monthlyInr: Number(v('ph_beg_m')), yearlyInr: Number(v('ph_beg_y')) },
            pro: { monthlyInr: Number(v('ph_pro_m')), yearlyInr: Number(v('ph_pro_y')) },
            master: { monthlyInr: Number(v('ph_mas_m')), yearlyInr: Number(v('ph_mas_y')) }
          },
          marketplace: {
            minPriceInr: Number(v('ph_min_price')),
            buyerFeePct: Number(v('ph_buy_pct')),
            sellerFeePct: Number(v('ph_sel_pct')),
            buyerPlatformFeeInr: Number(v('ph_buy_plat')),
            sellerPlatformFeeInr: Number(v('ph_sel_plat')),
            maxAiDiscountPct: Number(v('ph_max_disc')),
            overpriceWarnPct: Number(v('ph_over_warn')),
            courierSmallInr: Number(v('ph_cour_s')),
            courierMediumInr: Number(v('ph_cour_m')),
            courierLargeInr: Number(v('ph_cour_l')),
            courierBufferInr: Number(v('ph_cour_buf')),
            gatewayFeePct: Number(v('ph_gw_pct')),
            greenTaxPct: Number(v('ph_grn_tax')),
            nonGreenDefaultTaxPct: Number(v('ph_gst_tax')),
            escrowHours: Number(v('ph_escrow'))
          },
          scrapRates: {
            paper: Number(v('ph_scr_paper')),
            plastic: Number(v('ph_scr_plastic')),
            metal: Number(v('ph_scr_metal')),
            glass: Number(v('ph_scr_glass')),
            ewaste: Number(v('ph_scr_ewaste'))
          },
          referral: {
            enabled: curr.referral.enabled,
            couponInr: Number(v('ph_ref_coupon')),
            rareSeeds: Number(v('ph_ref_seeds')),
            minTasksRequired: Number(v('ph_ref_tasks'))
          },
          pets: {
            peacock: Number(v('ph_pet_peacock')),
            golden_turtle: Number(v('ph_pet_turtle')),
            phoenix: Number(v('ph_pet_phoenix'))
          },
          kids: {
            enabled: curr.kids.enabled,
            trialDays: Number(v('ph_kids_days')),
            planAmountInr: Number(v('ph_kids_amt')),
            billingCycle: v('ph_kids_cycle') || 'monthly',
            planLabel: curr.kids.planLabel
          },
          featureGate: {
            userFreeAdvLv: Number(v('ph_fg_user_lv')),
            kidsFreeAdvLv: Number(v('ph_fg_kids_lv')),
            kidsLockMode: v('ph_fg_kids_mode') || 'both'
          },
          donations: {
            cashEnabled: v('ph_don_on') === 'true',
            presetsInr: presets.length ? presets : [50, 100, 250, 500],
            cashGoalInr: Number(v('ph_don_goal'))
          },
          customRates: curr.customRates
        };
      }

      const simCalc = () => {
        const p = Number(v('phSimPrice') || 0);
        const f = readForm().marketplace;
        const bFee = p * (f.buyerFeePct / 100) + f.buyerPlatformFeeInr;
        const sFee = p * (f.sellerFeePct / 100) + f.sellerPlatformFeeInr;
        const buyerTotal = p + bFee + f.courierSmallInr + f.courierBufferInr;
        const sellerNet = Math.max(0, p - sFee);
        const devProfit = bFee + sFee + f.courierBufferInr;
        panel.querySelector('#phSimOut').textContent =
          `Buyer pays ₹${buyerTotal.toFixed(2)} • Seller gets ₹${sellerNet.toFixed(2)} • Dev profit ₹${devProfit.toFixed(2)} (incl. ₹${f.courierBufferInr.toFixed(2)} buffer)`;
      };
      panel.querySelector('#phSimBtn').addEventListener('click', simCalc);
      simCalc();

      async function pushToServer(payload, noteText) {
        const pin = prompt('Enter Developer PIN to sync ALL prices live:') || '';
        if (!pin) { msg.textContent = '✅ Saved locally (PIN skipped for live sync).'; return; }
        msg.textContent = 'Syncing ALL prices to Render backend...';
        try {
          const res = await fetch(`${apiBase()}/api/dev/pricing-hub`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
            body: JSON.stringify({ ...payload, note: noteText })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.ok) {
            msg.textContent = '✅ ALL prices saved & LIVE synced across app + backend!';
          } else {
            msg.textContent = `⚠️ Saved locally (server: ${data.error || res.status})`;
          }
        } catch (_) {
          msg.textContent = '⚠️ Saved locally (backend offline).';
        }
      }

      panel.querySelector('#phSaveAllBtn').addEventListener('click', async () => {
        const next = readForm();
        const saved = saveHub(next, `Plans ₹${next.plans.pro.monthlyInr}/₹${next.plans.master.monthlyInr} • Min ₹${next.marketplace.minPriceInr} • Kids ₹${next.kids.planAmountInr}`);
        render();
        await pushToServer(saved, 'Master Pricing Hub bulk save');
      });

      panel.querySelector('#phAddRateBtn').addEventListener('click', () => {
        const r = addCustomRate({
          label: v('phNewLabel'),
          category: v('phNewCat'),
          amountInr: v('phNewAmt'),
          unit: v('phNewUnit')
        });
        if (!r.ok) { msg.textContent = r.error; return; }
        render();
        const m = panel.querySelector('#phStatusMsg');
        if (m) m.textContent = `✅ Added "${r.rate.label}" (₹${r.rate.amountInr} ${r.rate.unit}) — tap Save ALL to sync live!`;
      });

      panel.querySelectorAll('[data-ph-tog]').forEach((b) => {
        b.addEventListener('click', () => { toggleCustomRate(b.dataset.phTog); render(); });
      });
      panel.querySelectorAll('[data-ph-del]').forEach((b) => {
        b.addEventListener('click', () => {
          if (!confirm('Delete this custom rate?')) return;
          removeCustomRate(b.dataset.phDel);
          render();
        });
      });

      panel.querySelector('#phPullBtn').addEventListener('click', async () => {
        const pulled = await pullFromServer();
        render();
        const m = panel.querySelector('#phStatusMsg');
        if (m) m.textContent = pulled ? '✅ Pulled latest live rates from server!' : '⚠️ Backend unreachable — showing local cache.';
      });

      panel.querySelector('#phExportBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(getHub(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'scrapgenius-master-prices.json';
        a.click();
      });

      panel.querySelector('#phResetBtn').addEventListener('click', () => {
        if (!confirm('Reset ALL cash rates back to defaults?')) return;
        saveHub(DEFAULTS, 'Reset all rates to defaults');
        render();
      });
    }

    render();
  }

  function init() {
    if (typeof document === 'undefined') return;
    mountDevTab();
    pullFromServer();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  return {
    DEFAULTS,
    getHub,
    saveHub,
    addCustomRate,
    removeCustomRate,
    toggleCustomRate,
    getPlanPrice,
    getPetPrice,
    getDonationOverrides,
    getCustomRates,
    pullFromServer,
    mountDevTab
  };
})();
