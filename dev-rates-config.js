/* ScrapGenius — Developer-Editable Scrap Rates & Referral Reward Config (v103)
 * Single source of truth for:
 *   - Scrap rates (₹/kg): paper, plastic, metal, glass, ewaste
 *   - Referral reward config: couponInr, rareSeeds, minTasksRequired, enabled
 * Syncs with Render backend (/api/config/rates public read, /api/dev/rates PIN-protected write).
 */
(function () {
  'use strict';

  const KEY = 'sg_dev_rates_v1';

  const DEFAULTS = {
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
    },
    updatedAt: null
  };

  const SCRAP_META = [
    { key: 'paper', icon: '📦', label: 'Paper / Cardboard' },
    { key: 'plastic', icon: '🧴', label: 'Hard Plastic' },
    { key: 'metal', icon: '🔩', label: 'Iron / Metal' },
    { key: 'glass', icon: '🍾', label: 'Glass Bottles' },
    { key: 'ewaste', icon: '🔌', label: 'E-Waste / Cables' }
  ];

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function clampNum(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n * 100) / 100));
  }

  function normalize(input) {
    const src = input && typeof input === 'object' ? input : {};
    const sr = src.scrapRates && typeof src.scrapRates === 'object' ? src.scrapRates : {};
    const rf = src.referral && typeof src.referral === 'object' ? src.referral : {};
    return {
      scrapRates: {
        paper: clampNum(sr.paper, 0, 5000, DEFAULTS.scrapRates.paper),
        plastic: clampNum(sr.plastic, 0, 5000, DEFAULTS.scrapRates.plastic),
        metal: clampNum(sr.metal, 0, 5000, DEFAULTS.scrapRates.metal),
        glass: clampNum(sr.glass, 0, 5000, DEFAULTS.scrapRates.glass),
        ewaste: clampNum(sr.ewaste, 0, 5000, DEFAULTS.scrapRates.ewaste)
      },
      referral: {
        enabled: typeof rf.enabled === 'boolean' ? rf.enabled : DEFAULTS.referral.enabled,
        couponInr: clampNum(rf.couponInr, 0, 1000, DEFAULTS.referral.couponInr),
        rareSeeds: Math.round(clampNum(rf.rareSeeds, 0, 10, DEFAULTS.referral.rareSeeds)),
        minTasksRequired: Math.round(clampNum(rf.minTasksRequired, 1, 10, DEFAULTS.referral.minTasksRequired))
      },
      updatedAt: src.updatedAt || null
    };
  }

  function getConfig() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (_) {}
    return normalize(DEFAULTS);
  }

  function saveConfig(next) {
    const merged = normalize({
      scrapRates: Object.assign({}, getConfig().scrapRates, (next && next.scrapRates) || {}),
      referral: Object.assign({}, getConfig().referral, (next && next.referral) || {}),
      updatedAt: new Date().toISOString()
    });
    try { localStorage.setItem(KEY, JSON.stringify(merged)); } catch (_) {}
    return merged;
  }

  function resetDefaults() {
    const d = normalize(Object.assign({}, DEFAULTS, { updatedAt: new Date().toISOString() }));
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (_) {}
    return d;
  }

  function getScrapRates() {
    return getConfig().scrapRates;
  }

  function getReferralConfig() {
    return getConfig().referral;
  }

  async function syncFromBackend() {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch(`${apiBase()}/api/config/rates`, { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.ok && (json.scrapRates || json.referral)) {
        return saveConfig({ scrapRates: json.scrapRates, referral: json.referral });
      }
    } catch (_) {}
    return null;
  }

  async function pushToBackend(pin, cfg) {
    const res = await fetch(`${apiBase()}/api/dev/rates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Dev-Pin': String(pin || '')
      },
      body: JSON.stringify(cfg)
    });
    const json = await res.json().catch(() => ({}));
    return { ok: res.ok && json.ok, status: res.status, data: json };
  }

  function mountDevPanel() {
    if (document.getElementById('sgDevRatesPanel')) return;
    const payPanel = document.getElementById('panel-payments');
    if (!payPanel) return;
    const cfg = getConfig();

    const card = document.createElement('section');
    card.id = 'sgDevRatesPanel';
    card.className = 'section-card';
    card.innerHTML = `
      <div class="section-head">
        <div>
          <h2>♻️ Scrap Rates &amp; 🤝 Referral Reward Control</h2>
          <p>Developer sets all ₹/kg scrap estimates and referral coupon/seed rewards. Saved locally &amp; synced to live backend with PIN.</p>
        </div>
      </div>
      <h3 style="margin:0 0 8px;font-size:0.9rem">♻️ Scrap Rates (₹ / kg)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:14px">
        ${SCRAP_META.map((m) => `
          <label style="font-size:0.74rem;color:var(--muted)">
            ${m.icon} ${m.label} (₹/kg)
            <input id="drScrap_${m.key}" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="5000" step="0.5" value="${cfg.scrapRates[m.key]}" />
          </label>
        `).join('')}
      </div>
      <h3 style="margin:0 0 8px;font-size:0.9rem">🤝 Referral Reward Rules</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:10px">
        <label style="font-size:0.74rem;color:var(--muted)">
          🎟️ Coupon Reward (₹)
          <input id="drRefCoupon" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="1000" step="1" value="${cfg.referral.couponInr}" />
        </label>
        <label style="font-size:0.74rem;color:var(--muted)">
          🌱 Rare Seeds Bonus
          <input id="drRefSeeds" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="10" step="1" value="${cfg.referral.rareSeeds}" />
        </label>
        <label style="font-size:0.74rem;color:var(--muted)">
          ✅ Min Verified Tasks
          <input id="drRefMinTasks" class="dev-input" style="margin:4px 0 0" type="number" min="1" max="10" step="1" value="${cfg.referral.minTasksRequired}" />
        </label>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;margin-bottom:10px">
        <input id="drRefEnabled" type="checkbox" ${cfg.referral.enabled ? 'checked' : ''} />
        Referral Rewards System Active
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <input id="drDevPin" class="dev-input" type="password" inputmode="numeric" placeholder="Server PIN (to sync live)" style="max-width:190px;margin:0;padding:7px 10px;font-size:0.8rem" />
        <button id="drSaveBtn" class="btn btn-primary btn-sm" type="button">💾 Save &amp; Sync Rates</button>
        <button id="drResetBtn" class="btn btn-sm" type="button">↺ Reset Defaults</button>
      </div>
      <div id="drMsg" style="font-size:0.78rem;color:#9ff0bf;margin-top:8px;font-weight:700"></div>
    `;

    // Place right after first pricing card inside Payments tab
    const firstCard = payPanel.querySelector('.section-card');
    if (firstCard && firstCard.nextSibling) payPanel.insertBefore(card, firstCard.nextSibling);
    else payPanel.appendChild(card);

    const fillInputs = (c) => {
      SCRAP_META.forEach((m) => {
        const el = document.getElementById(`drScrap_${m.key}`);
        if (el) el.value = c.scrapRates[m.key];
      });
      const cp = document.getElementById('drRefCoupon');
      const sd = document.getElementById('drRefSeeds');
      const mt = document.getElementById('drRefMinTasks');
      const en = document.getElementById('drRefEnabled');
      if (cp) cp.value = c.referral.couponInr;
      if (sd) sd.value = c.referral.rareSeeds;
      if (mt) mt.value = c.referral.minTasksRequired;
      if (en) en.checked = c.referral.enabled;
    };

    const setMsg = (t, isWarn) => {
      const el = document.getElementById('drMsg');
      if (!el) return;
      el.style.color = isWarn ? '#FCD34D' : '#9ff0bf';
      el.textContent = t;
    };

    document.getElementById('drSaveBtn')?.addEventListener('click', async () => {
      const scrapRates = {};
      SCRAP_META.forEach((m) => {
        scrapRates[m.key] = Number(document.getElementById(`drScrap_${m.key}`)?.value || 0);
      });
      const referral = {
        enabled: Boolean(document.getElementById('drRefEnabled')?.checked),
        couponInr: Number(document.getElementById('drRefCoupon')?.value || 0),
        rareSeeds: Number(document.getElementById('drRefSeeds')?.value || 0),
        minTasksRequired: Number(document.getElementById('drRefMinTasks')?.value || 1)
      };
      const saved = saveConfig({ scrapRates, referral });
      fillInputs(saved);
      try {
        if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
          window.SG_PAY_GUARD.appendLog(
            'DEV_RATES_UPDATED',
            `Scrap(paper ₹${saved.scrapRates.paper}, metal ₹${saved.scrapRates.metal}, ewaste ₹${saved.scrapRates.ewaste}) | Ref(₹${saved.referral.couponInr}, seeds ${saved.referral.rareSeeds}, tasks ${saved.referral.minTasksRequired})`,
            'RATES_CFG'
          );
        }
      } catch (_) {}

      const pin = (document.getElementById('drDevPin')?.value || '').trim();
      if (pin) {
        try {
          const remote = await pushToBackend(pin, saved);
          if (remote.ok) {
            setMsg('✅ Saved locally & synced live to backend for all users!');
          } else {
            setMsg(`⚠️ Saved locally. Backend sync failed (${remote.status === 401 ? 'wrong PIN' : 'HTTP ' + remote.status}).`, true);
          }
        } catch (_) {
          setMsg('⚠️ Saved locally. Could not reach backend right now.', true);
        }
      } else {
        setMsg('✅ Saved locally! Enter Server PIN to sync live to all users.');
      }
    });

    document.getElementById('drResetBtn')?.addEventListener('click', () => {
      const d = resetDefaults();
      fillInputs(d);
      setMsg('↺ Restored default scrap & referral rates.');
    });

    // Pull latest from backend once when Developer opens Payments tab
    syncFromBackend().then((remote) => {
      if (remote) fillInputs(remote);
    });
  }

  window.SG_DEV_RATES = {
    DEFAULTS,
    SCRAP_META,
    getConfig,
    saveConfig,
    resetDefaults,
    getScrapRates,
    getReferralConfig,
    syncFromBackend,
    pushToBackend,
    mountDevPanel
  };

  if (/developer\.html/i.test(window.location.pathname || '')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(mountDevPanel, 400));
    } else {
      setTimeout(mountDevPanel, 400);
    }
  } else {
    // Non-blocking background sync for users so they always get latest Developer rates
    syncFromBackend();
  }
})();
