/* ScrapGenius — Events, Banner Boards, Achievements & Safe Eco Donation Hub (v104)
 * Works seamlessly across ALL 3 surfaces:
 *   - User App (index.html): Dedicated Read-Only "🎪 Events" tab + RSVP Eco Pass + Safe Donation Pledges
 *   - Public Website (welcome.html): 100% Read-Only Events Showcase, Banner Carousel & Live Donation Progress
 *   - Developer Console (developer.html): "🎪 Events" Studio (Banner Upload, Event CRUD, Donation Controls, Pledge Verification)
 */
(function () {
  'use strict';

  const STATE_KEY = 'sg_events_state_v1';
  const PLEDGES_KEY = 'sg_donation_pledges_v1';
  const RSVP_KEY = 'sg_events_rsvp_v1';

  const THEME_GRAD = {
    emerald: 'linear-gradient(135deg,#064E3B,#10B981)',
    cleanup: 'linear-gradient(135deg,#065F46,#1B6B4A)',
    tree: 'linear-gradient(135deg,#14532D,#16A34A)',
    workshop: 'linear-gradient(135deg,#92400E,#D97706)',
    ecocup: 'linear-gradient(135deg,#1E3A8A,#2563EB)'
  };

  const DONATION_CATS = [
    { id: 'seeds', icon: '🌱', label: 'Seeds', unit: 'packets', desc: 'Native tree, flower & veggie seed packets (drop at event booth)' },
    { id: 'nursery', icon: '🌳', label: 'Nursery / Saplings', unit: 'saplings', desc: 'Healthy plants, pots, compost or watering cans' },
    { id: 'pet_care', icon: '🐾', label: 'Pet Care & Kindness', unit: 'kits', desc: 'Bird water bowls, stray food packs, blankets & shelter supplies (no live pet trading)' },
    { id: 'cash', icon: '💰', label: 'Eco Support Fund', unit: '₹', desc: 'Community Eco Support Fund for gloves, bags & event tools (not 80G tax-exempt)' }
  ];

  const DEFAULT_STATE = {
    banners: [
      {
        id: 'bnr-welcome',
        title: 'Sunday Marina Clean-Up Drive',
        sponsor: 'ScrapGenius Community',
        theme: 'emerald',
        imageUrl: '',
        active: true
      },
      {
        id: 'bnr-ecocup',
        title: 'Monthly Campus & Apartment Eco Cup',
        sponsor: 'Open to Schools & Colleges',
        theme: 'ecocup',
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
      cashEnabled: false,
      seedsEnabled: true,
      nurseryEnabled: true,
      petCareEnabled: true,
      goals: { seeds: 200, nursery: 150, pet_care: 100, cash: 25000 },
      presetsInr: [50, 100, 250, 500]
    },
    verifiedTotals: { seeds: 45, nursery: 28, pet_care: 16, cash: 0 }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function safeUrl(u) {
    const s = String(u || '').trim();
    return /^https:\/\//i.test(s) ? s : '';
  }

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function getState() {
    const s = loadJson(STATE_KEY, null);
    if (s && Array.isArray(s.events) && Array.isArray(s.banners)) {
      return Object.assign({}, DEFAULT_STATE, s, {
        donationConfig: Object.assign({}, DEFAULT_STATE.donationConfig, s.donationConfig || {}, {
          goals: Object.assign({}, DEFAULT_STATE.donationConfig.goals, (s.donationConfig && s.donationConfig.goals) || {})
        }),
        verifiedTotals: Object.assign({}, DEFAULT_STATE.verifiedTotals, s.verifiedTotals || {})
      });
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState(next) {
    saveJson(STATE_KEY, next);
    return next;
  }

  function getRsvps() {
    return new Set(loadJson(RSVP_KEY, []));
  }

  function toggleRsvp(eventId) {
    const set = getRsvps();
    let joined = false;
    if (set.has(eventId)) set.delete(eventId);
    else { set.add(eventId); joined = true; }
    saveJson(RSVP_KEY, Array.from(set));
    return { joined, count: set.size };
  }

  function formatCountdown(iso) {
    if (!iso) return '';
    const diff = new Date(iso).getTime() - Date.now();
    if (!Number.isFinite(diff)) return '';
    if (diff <= 0) return 'Starting soon!';
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return d > 0 ? `Starts in ${d}d ${h}h ${m}m` : `Starts in ${h}h ${m}m`;
  }

  function calendarUrl(ev) {
    const start = ev.dateTime ? new Date(ev.dateTime) : new Date(Date.now() + 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const fmt = (dt) => `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00Z`;
    const end = new Date(start.getTime() + 2 * 3600000);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(ev.story || 'ScrapGenius Eco Event')}&location=${encodeURIComponent(ev.city || 'India')}`;
  }

  function validateText(txt) {
    if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanText === 'function') {
      return window.SG_SENTINEL.scanText(txt);
    }
    if (/(<\s*script|javascript:|onerror\s*=|https?:\/\/|www\.|bit\.ly|t\.me|wa\.me)/i.test(String(txt || ''))) {
      return { safe: false, reason: 'Links or scripts are not allowed.' };
    }
    return { safe: true };
  }

  function submitPledge({ category, amount, city, donorName, note }) {
    const st = getState();
    const cfg = st.donationConfig;
    const allowed = ['seeds', 'nursery', 'pet_care', 'cash'];
    if (!allowed.includes(category)) return { ok: false, error: 'Please pick a valid category.' };
    if (category === 'cash' && !cfg.cashEnabled) {
      return { ok: false, error: 'Eco Support Fund (Cash) is currently paused.' };
    }
    if (category === 'seeds' && !cfg.seedsEnabled) return { ok: false, error: 'Seeds pledges are paused.' };
    if (category === 'nursery' && !cfg.nurseryEnabled) return { ok: false, error: 'Nursery pledges are paused.' };
    if (category === 'pet_care' && !cfg.petCareEnabled) return { ok: false, error: 'Pet Care pledges are paused.' };

    const maxAmt = category === 'cash' ? 50000 : 500;
    const qty = Math.max(1, Math.min(maxAmt, Math.round(Number(amount || 0))));
    if (!Number.isFinite(qty) || qty < 1) return { ok: false, error: 'Enter a valid quantity / amount.' };

    const cleanName = String(donorName || 'Eco Supporter').trim().slice(0, 40);
    const cleanCity = String(city || 'India').trim().slice(0, 40);
    const cleanNote = String(note || '').trim().slice(0, 180);
    const chk = validateText(`${cleanName} ${cleanCity} ${cleanNote}`);
    if (!chk.safe) return { ok: false, error: chk.reason };

    const id = 'PLG-' + Date.now().toString(36).toUpperCase().slice(-6);
    const pledge = {
      id,
      category,
      amount: qty,
      city: cleanCity,
      donorName: cleanName,
      note: cleanNote,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };
    const list = loadJson(PLEDGES_KEY, []);
    list.unshift(pledge);
    saveJson(PLEDGES_KEY, list.slice(0, 100));

    // Non-blocking sync to backend
    fetch(`${apiBase()}/api/donations/pledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pledge)
    }).catch(() => {});

    return { ok: true, pledge };
  }

  function verifyPledgeLocal(pledgeId, action) {
    const list = loadJson(PLEDGES_KEY, []);
    const hit = list.find((p) => p.id === pledgeId);
    if (!hit) return { ok: false, error: 'Pledge not found.' };
    const status = action === 'VERIFY' ? 'VERIFIED' : 'REJECTED';
    if (hit.status === 'PENDING' && status === 'VERIFIED') {
      const st = getState();
      st.verifiedTotals[hit.category] = (st.verifiedTotals[hit.category] || 0) + Number(hit.amount || 0);
      saveState(st);
    }
    hit.status = status;
    hit.verifiedAt = new Date().toISOString();
    saveJson(PLEDGES_KEY, list);
    try {
      window.SG_PAY_GUARD?.appendLog?.('DONATION_' + status, `${pledgeId} (${hit.category}: ${hit.amount})`, pledgeId);
    } catch (_) {}
    return { ok: true, pledge: hit };
  }

  async function syncFromBackend() {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch(`${apiBase()}/api/events`, { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.ok && Array.isArray(json.events)) {
        return saveState({
          banners: Array.isArray(json.banners) && json.banners.length ? json.banners : getState().banners,
          events: json.events,
          donationConfig: json.donationConfig || getState().donationConfig,
          verifiedTotals: json.verifiedTotals || getState().verifiedTotals
        });
      }
    } catch (_) {}
    return null;
  }

  function openBackdropModal(ev, readOnlyWebsite) {
    const old = document.getElementById('sgEventBackdropModal');
    if (old) old.remove();
    const joined = getRsvps().has(ev.id);
    const bg = THEME_GRAD[ev.theme] || THEME_GRAD.emerald;
    const isUpcoming = ev.status === 'UPCOMING';
    const isAchieved = ev.status === 'ACHIEVED';
    const badge = isAchieved ? '🏆 ACHIEVED' : ev.status === 'LIVE' ? '🔴 LIVE NOW' : '🟢 UPCOMING';

    const wrap = document.createElement('div');
    wrap.id = 'sgEventBackdropModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.72);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:430px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.35)">
        <div style="padding:18px;background:${bg};color:#fff;position:relative">
          <button id="sgEvClose" type="button" style="position:absolute;top:12px;right:12px;border:none;background:rgba(0,0,0,0.28);color:#fff;border-radius:999px;width:30px;height:30px;cursor:pointer;font-weight:700">✕</button>
          <span style="display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.2);font-size:0.7rem;font-weight:700;margin-bottom:8px">${badge}</span>
          <h3 style="margin:0 0 6px;font-size:1.2rem;line-height:1.25">${esc(ev.title)}</h3>
          <div style="font-size:0.78rem;opacity:0.92">📍 ${esc(ev.city)} • 👥 ${esc(ev.organizer)}</div>
          ${isUpcoming && ev.dateTime ? `<div style="margin-top:6px;font-size:0.76rem;font-weight:700;color:#FEF08A">⏳ ${esc(formatCountdown(ev.dateTime))}</div>` : ''}
        </div>
        <div style="padding:16px">
          <p style="margin:0 0 12px;font-size:0.86rem;color:#334155;line-height:1.45">${esc(ev.story || 'Community Eco Event powered by ScrapGenius.')}</p>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;margin-bottom:14px">
            <div style="padding:9px 6px;border-radius:12px;background:#ECFDF5"><strong style="display:block;font-size:1rem;color:#065F46">${ev.bottles || 0}</strong><span style="font-size:0.68rem;color:#475569">♻️ Bottles</span></div>
            <div style="padding:9px 6px;border-radius:12px;background:#EFF6FF"><strong style="display:block;font-size:1rem;color:#1D4ED8">${ev.volunteers || 0}</strong><span style="font-size:0.68rem;color:#475569">👥 Volunteers</span></div>
            <div style="padding:9px 6px;border-radius:12px;background:#F0FDF4"><strong style="display:block;font-size:1rem;color:#15803D">${ev.trees || 0}</strong><span style="font-size:0.68rem;color:#475569">🌳 Trees</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${!readOnlyWebsite ? `<button id="sgEvRsvpBtn" type="button" style="flex:1;padding:10px;border-radius:10px;border:none;background:${joined ? '#059669' : '#1B6B4A'};color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">${joined ? '🎟️ Eco Pass Saved' : '🎟️ I’m Interested'}</button>` : ''}
            <a href="${calendarUrl(ev)}" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;padding:10px;border-radius:10px;border:1px solid #1B6B4A;color:#1B6B4A;font-weight:700;font-size:0.82rem;text-decoration:none">📅 Calendar</a>
            <a href="https://wa.me/?text=${encodeURIComponent(`🎪 ${ev.title} (${ev.city}) by ${ev.organizer}! View on ScrapGenius: https://kamaleshmvijay007-ux.github.io/scrapgenius/welcome.html`)}" target="_blank" rel="noopener noreferrer" style="width:100%;text-align:center;padding:9px;border-radius:10px;background:#128C7E;color:#fff;font-weight:700;font-size:0.82rem;text-decoration:none">📲 Share Event Poster</a>
          </div>
          <div id="sgEvPassBox" style="margin-top:10px;display:${joined && !readOnlyWebsite ? 'block' : 'none'};padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,#FFFBEB,#ECFDF5);border:1px dashed #0F766E;font-size:0.78rem;color:#065F46">
            <strong>🎟️ Digital Eco Pass:</strong> PASS-${esc(ev.id.slice(-4).toUpperCase())} • Confirmed for <em>${esc(ev.title)}</em>!
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgEvClose')?.addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgEvRsvpBtn')?.addEventListener('click', (e) => {
      const r = toggleRsvp(ev.id);
      e.target.textContent = r.joined ? '🎟️ Eco Pass Saved' : '🎟️ I’m Interested';
      e.target.style.background = r.joined ? '#059669' : '#1B6B4A';
      const pb = document.getElementById('sgEvPassBox');
      if (pb) pb.style.display = r.joined ? 'block' : 'none';
    });
  }

  function openDonateModal(preCat) {
    const old = document.getElementById('sgDonateModal');
    if (old) old.remove();
    const st = getState();
    const cfg = st.donationConfig;
    const enabledCats = DONATION_CATS.filter((c) => {
      if (c.id === 'cash') return cfg.cashEnabled;
      if (c.id === 'seeds') return cfg.seedsEnabled;
      if (c.id === 'nursery') return cfg.nurseryEnabled;
      if (c.id === 'pet_care') return cfg.petCareEnabled;
      return false;
    });
    if (!enabledCats.length) return;
    const startCat = enabledCats.some((c) => c.id === preCat) ? preCat : enabledCats[0].id;

    const wrap = document.createElement('div');
    wrap.id = 'sgDonateModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.72);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px;padding:16px;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <strong style="font-size:1.05rem;color:#1B6B4A">🎁 Eco Support &amp; Donation Pledge</strong>
          <button id="sgDonClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 6px;font-size:0.76rem;color:#475569;line-height:1.35">Every pledge is reviewed &amp; verified by ScrapGenius before going live on the Impact Wall. <strong>No random UPI IDs allowed.</strong></p>
        ${(window.SG_COMPANY && window.SG_COMPANY.getPaymentWarningHtml) ? window.SG_COMPANY.getPaymentWarningHtml(undefined, { compact: true }) : ''}
        <select id="sgDonCat" style="width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;background:#fff;font-size:0.86rem">
          ${enabledCats.map((c) => `<option value="${c.id}" ${c.id === startCat ? 'selected' : ''}>${c.icon} ${c.label}</option>`).join('')}
        </select>
        <div id="sgDonCatDesc" style="font-size:0.74rem;color:#065F46;background:#ECFDF5;padding:7px 9px;border-radius:8px;margin-bottom:8px"></div>
        <input id="sgDonAmount" type="number" min="1" max="50000" value="5" placeholder="Quantity / Amount" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem" />
        <div id="sgDonPresets" style="display:none;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          ${(cfg.presetsInr || [50, 100, 250, 500]).map((p) => `<button data-preset="${p}" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-size:0.76rem;font-weight:700;cursor:pointer">₹${p}</button>`).join('')}
        </div>
        <input id="sgDonName" type="text" maxlength="40" placeholder="Your name (or Anonymous)" style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.84rem" />
        <input id="sgDonCity" type="text" maxlength="40" placeholder="City / Area (e.g. Chennai)" style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.84rem" />
        <textarea id="sgDonNote" rows="2" maxlength="180" placeholder="Short note (no links)..." style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.82rem"></textarea>
        <button id="sgDonSubmit" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.88rem;cursor:pointer">Submit Safe Pledge</button>
        <div id="sgDonMsg" style="font-size:0.78rem;margin-top:8px;font-weight:600"></div>
        <button id="sgDonReceiptBtn" type="button" hidden style="margin-top:8px;width:100%;padding:8px;border-radius:10px;border:1px solid #1B6B4A;background:#ECFDF5;color:#065F46;font-weight:800;font-size:0.8rem;cursor:pointer">🧾 Download Official Receipt (PNG)</button>
      </div>
    `;
    document.body.appendChild(wrap);

    const catEl = document.getElementById('sgDonCat');
    const syncDesc = () => {
      const cat = DONATION_CATS.find((x) => x.id === catEl.value) || DONATION_CATS[0];
      document.getElementById('sgDonCatDesc').textContent = `${cat.icon} ${cat.desc}`;
      document.getElementById('sgDonPresets').style.display = cat.id === 'cash' ? 'flex' : 'none';
      if (cat.id === 'cash') document.getElementById('sgDonAmount').value = 100;
    };
    catEl.addEventListener('change', syncDesc);
    syncDesc();

    wrap.querySelectorAll('button[data-preset]').forEach((b) => {
      b.addEventListener('click', () => { document.getElementById('sgDonAmount').value = b.getAttribute('data-preset'); });
    });
    document.getElementById('sgDonClose')?.addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgDonSubmit')?.addEventListener('click', () => {
      const amtVal = document.getElementById('sgDonAmount').value;
      const cityVal = document.getElementById('sgDonCity').value;
      const r = submitPledge({
        category: catEl.value,
        amount: amtVal,
        donorName: document.getElementById('sgDonName').value,
        city: cityVal,
        note: document.getElementById('sgDonNote').value
      });
      const msg = document.getElementById('sgDonMsg');
      if (!r.ok) { msg.style.color = '#DC2626'; msg.textContent = r.error; return; }
      msg.style.color = '#059669';
      msg.textContent = `✅ Pledge ${r.pledge.id} submitted! Status: PENDING verification.`;
      document.getElementById('sgDonSubmit').disabled = true;
      const rBtn = document.getElementById('sgDonReceiptBtn');
      if (rBtn && window.SG_COMPANY && window.SG_COMPANY.downloadReceiptPng) {
        rBtn.hidden = false;
        rBtn.onclick = () => window.SG_COMPANY.downloadReceiptPng({
          id: r.pledge.id,
          kind: 'DONATION_PLEDGE',
          title: `Eco Pledge: ${catEl.value.toUpperCase()}`,
          amount: catEl.value === 'cash' ? `₹${amtVal}` : `${amtVal} units`,
          city: cityVal || 'India'
        });
      }
    });
  }

  function renderPublicBoard(container, { readOnlyWebsite = false, cityFilter = 'ALL' } = {}) {
    if (!container) return;
    const st = getState();
    const banners = (st.banners || []).filter((b) => b.active !== false);
    const events = (st.events || []).filter((e) => e.active !== false && e.status !== 'HIDDEN');
    const cities = Array.from(new Set(events.map((e) => e.city).filter(Boolean)));
    const shownEvents = cityFilter === 'ALL' ? events : events.filter((e) => e.city === cityFilter);
    const totals = events.reduce((acc, e) => ({
      bottles: acc.bottles + Number(e.bottles || 0),
      volunteers: acc.volunteers + Number(e.volunteers || 0),
      trees: acc.trees + Number(e.trees || 0)
    }), { bottles: 0, volunteers: 0, trees: 0 });
    const cfg = st.donationConfig;
    const vt = st.verifiedTotals;

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1.12rem;color:#1B6B4A">🎪 Events, Banners &amp; Eco Impact</strong>
        <span style="font-size:0.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#ECFDF5;color:#065F46">Public Read-Only</span>
      </div>

      <!-- Sliding Banner Boards -->
      ${banners.length ? `
        <div style="${readOnlyWebsite
          ? 'display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-bottom:16px'
          : 'display:flex;gap:10px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px;margin-bottom:12px'}">
          ${banners.map((b) => {
            const img = safeUrl(b.imageUrl);
            return `
              <div style="${readOnlyWebsite ? 'min-width:0;' : 'flex:0 0 88%;max-width:420px;'}min-height:124px;border-radius:16px;padding:16px;box-sizing:border-box;color:#fff;position:relative;overflow:hidden;background:${img ? `linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.6)),url('${esc(img)}') center/cover` : (THEME_GRAD[b.theme] || THEME_GRAD.emerald)}">
                <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.4px;opacity:0.9">📌 FEATURED BANNER</span>
                <div style="font-size:1.05rem;font-weight:800;margin:6px 0">${esc(b.title)}</div>
                ${b.sponsor ? `<div style="font-size:0.72rem;color:#FEF08A;font-weight:600">Powered by ${esc(b.sponsor)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <!-- Hall of Achievements Trophy Wall -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0 8px">
        <strong style="font-size:0.94rem;color:#0F5132">🏆 Hall of Achievements</strong>
        <span style="font-size:0.7rem;color:#64748B;font-weight:600">Live Community Impact</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:12px;text-align:center">
        <div style="padding:8px 4px;border-radius:12px;background:#ECFDF5"><strong style="display:block;font-size:0.98rem;color:#065F46">${totals.bottles}</strong><span style="font-size:0.64rem;color:#475569">♻️ Bottles</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#EFF6FF"><strong style="display:block;font-size:0.98rem;color:#1D4ED8">${totals.volunteers}</strong><span style="font-size:0.64rem;color:#475569">👥 Heroes</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#F0FDF4"><strong style="display:block;font-size:0.98rem;color:#15803D">${totals.trees}</strong><span style="font-size:0.64rem;color:#475569">🌳 Trees</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#FFFBEB"><strong style="display:block;font-size:0.98rem;color:#B45309">${cities.length}</strong><span style="font-size:0.64rem;color:#475569">🏙️ Cities</span></div>
      </div>

      <!-- City Filter Chips -->
      <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px">
        <button data-ev-city="ALL" type="button" style="flex-shrink:0;padding:5px 11px;border-radius:999px;border:none;background:${cityFilter === 'ALL' ? '#1B6B4A' : '#E2E8F0'};color:${cityFilter === 'ALL' ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">All Cities</button>
        ${cities.map((c) => `<button data-ev-city="${esc(c)}" type="button" style="flex-shrink:0;padding:5px 11px;border-radius:999px;border:none;background:${cityFilter === c ? '#1B6B4A' : '#E2E8F0'};color:${cityFilter === c ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">${esc(c)}</button>`).join('')}
      </div>

      <!-- Events List -->
      <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:16px">
        ${shownEvents.map((ev) => {
          const isAch = ev.status === 'ACHIEVED';
          const bg = THEME_GRAD[ev.theme] || THEME_GRAD.emerald;
          return `
            <div data-open-ev="${esc(ev.id)}" style="cursor:pointer;border-radius:14px;overflow:hidden;border:1px solid #CBD5E1;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,0.05)">
              <div style="padding:10px 12px;background:${bg};color:#fff;display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:0.9rem">${esc(ev.title)}</strong>
                <span style="flex-shrink:0;font-size:0.65rem;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,0.22)">${isAch ? '🏆 ACHIEVED' : ev.status === 'LIVE' ? '🔴 LIVE' : '🟢 UPCOMING'}</span>
              </div>
              <div style="padding:10px 12px;font-size:0.78rem;color:#334155">
                <div>📍 ${esc(ev.city)} • 👥 ${esc(ev.organizer)} ${ev.status === 'UPCOMING' && ev.dateTime ? `• <strong style="color:#B45309">⏳ ${esc(formatCountdown(ev.dateTime))}</strong>` : ''}</div>
                <div style="margin-top:4px;color:#475569">${esc(String(ev.story || '').slice(0, 100))}…</div>
              </div>
            </div>
          `;
        }).join('') || '<div style="font-size:0.82rem;color:#64748B">No events in this city yet.</div>'}
      </div>

      <!-- Eco Donation Hub (Safe & Transparent) -->
      <div style="padding:14px;border-radius:16px;background:linear-gradient(135deg,#F0FDF4,#FFFBEB);border:1px solid rgba(27,107,74,0.22)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          <strong style="font-size:0.96rem;color:#065F46">🎁 Eco Donation Hub (Verified Only)</strong>
          ${!readOnlyWebsite ? `<button id="sgOpenDonateBtn" type="button" style="padding:5px 11px;border-radius:999px;border:none;background:#1B6B4A;color:#fff;font-size:0.74rem;font-weight:700;cursor:pointer">Pledge / Donate</button>` : ''}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">
          ${DONATION_CATS.map((cat) => {
            const on = cat.id === 'cash' ? cfg.cashEnabled : cat.id === 'seeds' ? cfg.seedsEnabled : cat.id === 'nursery' ? cfg.nurseryEnabled : cfg.petCareEnabled;
            const goal = Number((cfg.goals && cfg.goals[cat.id]) || 100);
            const cur = Number(vt[cat.id] || 0);
            const pct = Math.min(100, Math.round((cur / Math.max(1, goal)) * 100));
            return `
              <div style="padding:9px 10px;border-radius:12px;background:#fff;border:1px solid #D1E2D8;opacity:${on ? '1' : '0.58'}">
                <div style="font-size:0.78rem;font-weight:700;color:#0F172A">${cat.icon} ${cat.label}</div>
                <div style="font-size:0.7rem;color:#475569;margin:2px 0 4px">${on ? `${cur} / ${goal} ${cat.unit}` : 'Paused by Admin'}</div>
                <div style="height:5px;border-radius:999px;background:#E2E8F0;overflow:hidden"><div style="height:100%;width:${pct}%;background:#10B981"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('button[data-ev-city]').forEach((b) => {
      b.addEventListener('click', () => renderPublicBoard(container, { readOnlyWebsite, cityFilter: b.getAttribute('data-ev-city') }));
    });
    container.querySelectorAll('[data-open-ev]').forEach((card) => {
      card.addEventListener('click', () => {
        const hit = events.find((x) => x.id === card.getAttribute('data-open-ev'));
        if (hit) openBackdropModal(hit, readOnlyWebsite);
      });
    });
    document.getElementById('sgOpenDonateBtn')?.addEventListener('click', () => openDonateModal('seeds'));
  }

  // ---------- USER APP TAB (index.html) ----------
  let hiddenSibs = [];
  function openEventsTab() {
    window.SG_COMMUNITY?.closeCommunityTab?.();
    let sec = document.getElementById('sgEventsHub');
    if (!sec) {
      const host = document.querySelector('main') || document.body;
      sec = document.createElement('section');
      sec.id = 'sgEventsHub';
      sec.style.cssText = 'display:none;margin:8px auto 96px;padding:14px;border-radius:18px;background:#FFFDF8;border:1px solid rgba(27,107,74,0.2);color:#1F2421;box-sizing:border-box;width:100%;max-width:720px;';
      host.prepend(sec);
    }
    const parent = sec.parentElement;
    if (parent && !hiddenSibs.length) {
      Array.from(parent.children).forEach((el) => {
        if (el !== sec && el.tagName === 'SECTION') {
          hiddenSibs.push({ el, prev: el.style.display });
          el.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-events-tab') === '1');
    });
    sec.style.display = 'block';
    renderPublicBoard(sec, { readOnlyWebsite: false, cityFilter: 'ALL' });
    syncFromBackend().then((res) => { if (res && sec.style.display === 'block') renderPublicBoard(sec, { readOnlyWebsite: false, cityFilter: 'ALL' }); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeEventsTab() {
    const sec = document.getElementById('sgEventsHub');
    if (sec) sec.style.display = 'none';
    if (hiddenSibs.length) {
      hiddenSibs.forEach(({ el, prev }) => { el.style.display = prev; });
      hiddenSibs = [];
    }
    document.querySelectorAll('[data-events-tab="1"]').forEach((b) => b.classList.remove('active'));
  }

  function injectUserNavTabs() {
    const dNav = document.querySelector('.desktop-nav');
    if (dNav && !dNav.querySelector('[data-events-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tab';
      btn.setAttribute('data-events-tab', '1');
      btn.innerHTML = '<span aria-hidden="true">🎪</span> <span>Events</span>';
      btn.addEventListener('click', openEventsTab);
      dNav.appendChild(btn);
    }
    const bNav = document.querySelector('.bottom-nav');
    if (bNav && !bNav.querySelector('[data-events-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bnav-btn';
      btn.setAttribute('data-events-tab', '1');
      btn.innerHTML = '<span class="bnav-ico" aria-hidden="true">🎪</span><span>Events</span>';
      btn.addEventListener('click', openEventsTab);
      bNav.appendChild(btn);
    }
    document.querySelectorAll('.nav-tab:not([data-events-tab]), .bnav-btn:not([data-events-tab])').forEach((b) => {
      b.addEventListener('click', closeEventsTab);
    });
  }

  // ---------- PUBLIC WEBSITE (welcome.html) ----------
  function mountWebsiteSection() {
    const box = document.getElementById('sgWebsiteEventsSection');
    if (!box) return;
    renderPublicBoard(box, { readOnlyWebsite: true, cityFilter: 'ALL' });
    syncFromBackend().then((res) => { if (res) renderPublicBoard(box, { readOnlyWebsite: true, cityFilter: 'ALL' }); });
  }

  // ---------- DEVELOPER STUDIO (developer.html) ----------
  function mountDevStudio() {
    const host = document.getElementById('panel-events');
    if (!host || document.getElementById('sgDevEventsStudio')) return;
    const st = getState();
    const pledges = loadJson(PLEDGES_KEY, []);

    const wrap = document.createElement('div');
    wrap.id = 'sgDevEventsStudio';
    wrap.innerHTML = `
      <div class="section-card">
        <div class="section-head">
          <div>
            <h2>🎪 Event &amp; Banner Board Studio (Developer Only)</h2>
            <p>Upload sponsor/event banners (HTTPS URL or validated JPG/PNG/WEBP ≤ 5 MB) &amp; publish events to Website + User App.</p>
          </div>
        </div>
        <h3 style="margin:0 0 8px;font-size:0.9rem">🖼️ Add Banner Board</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px">
          <input id="evBnrTitle" class="dev-input" placeholder="Banner title" />
          <input id="evBnrSponsor" class="dev-input" placeholder="Sponsor / Partner ribbon" />
          <input id="evBnrUrl" class="dev-input" placeholder="https:// image URL (optional)" />
          <select id="evBnrTheme" class="dev-input">
            <option value="emerald">Emerald Theme</option>
            <option value="ecocup">Royal Blue Theme</option>
            <option value="workshop">Amber Theme</option>
            <option value="tree">Forest Theme</option>
          </select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
          <button id="evBnrAddBtn" class="btn btn-primary btn-sm" type="button">➕ Add Banner</button>
          <span style="font-size:0.75rem;color:var(--muted)">Active banners: <strong>${st.banners.length}</strong></span>
        </div>

        <h3 style="margin:0 0 8px;font-size:0.9rem">📅 Add Community Event</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:8px">
          <input id="evTitle" class="dev-input" placeholder="Event title" />
          <input id="evCity" class="dev-input" placeholder="City (e.g. Chennai)" />
          <input id="evOrg" class="dev-input" placeholder="Organizer Group" />
          <input id="evTime" class="dev-input" type="datetime-local" />
          <select id="evStatus" class="dev-input">
            <option value="UPCOMING">🟢 UPCOMING</option>
            <option value="LIVE">🔴 LIVE NOW</option>
            <option value="ACHIEVED">🏆 ACHIEVED</option>
          </select>
          <input id="evBottles" class="dev-input" type="number" min="0" placeholder="Bottles (achieved)" />
          <input id="evVols" class="dev-input" type="number" min="0" placeholder="Volunteers" />
          <input id="evTrees" class="dev-input" type="number" min="0" placeholder="Trees planted" />
        </div>
        <input id="evStory" class="dev-input" placeholder="Event backdrop story & fun highlights..." style="margin-bottom:8px" />
        <button id="evAddBtn" class="btn btn-primary btn-sm" type="button">➕ Publish Event</button>
      </div>

      <div class="section-card">
        <h2 style="margin:0 0 8px;font-size:1rem">🎁 Eco Donation Controls &amp; Pledge Verification</h2>
        <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;margin-bottom:10px">
          <label><input id="donCashOn" type="checkbox" ${st.donationConfig.cashEnabled ? 'checked' : ''} /> Cash Fund ON</label>
          <label><input id="donSeedsOn" type="checkbox" ${st.donationConfig.seedsEnabled ? 'checked' : ''} /> Seeds ON</label>
          <label><input id="donNurseryOn" type="checkbox" ${st.donationConfig.nurseryEnabled ? 'checked' : ''} /> Nursery ON</label>
          <label><input id="donPetOn" type="checkbox" ${st.donationConfig.petCareEnabled ? 'checked' : ''} /> Pet Care ON</label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
          <input id="evDevPin" class="dev-input" type="password" inputmode="numeric" placeholder="Server PIN (live sync)" style="max-width:190px;margin:0" />
          <button id="evSaveSyncBtn" class="btn btn-primary btn-sm" type="button">💾 Save &amp; Sync All Live</button>
          <span id="evDevMsg" style="font-size:0.78rem;color:#9ff0bf;font-weight:700"></span>
        </div>
        <div id="evPledgeList" style="display:flex;flex-direction:column;gap:6px">
          ${pledges.length ? pledges.slice(0, 12).map((p) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface-2);font-size:0.78rem;flex-wrap:wrap">
              <span><strong>${esc(p.id)}</strong> • ${esc(p.category)} (${p.amount}) • ${esc(p.donorName)} (${esc(p.city)}) — <strong>${esc(p.status)}</strong></span>
              ${p.status === 'PENDING' ? `
                <div style="display:flex;gap:6px">
                  <button data-pv="${esc(p.id)}|VERIFY" class="btn btn-primary btn-sm" type="button">✅ Verify</button>
                  <button data-pv="${esc(p.id)}|REJECT" class="btn btn-danger btn-sm" type="button">✕</button>
                </div>
              ` : ''}
            </div>
          `).join('') : '<div style="font-size:0.78rem;color:var(--muted)">No donation pledges waiting review.</div>'}
        </div>
      </div>
    `;
    host.appendChild(wrap);

    const msg = (t, warn) => {
      const el = document.getElementById('evDevMsg');
      if (!el) return;
      el.style.color = warn ? '#FCD34D' : '#9ff0bf';
      el.textContent = t;
    };

    document.getElementById('evBnrAddBtn')?.addEventListener('click', () => {
      const title = String(document.getElementById('evBnrTitle')?.value || '').trim();
      if (!title) { msg('Enter banner title first.', true); return; }
      const s = getState();
      s.banners.unshift({
        id: 'bnr-' + Date.now().toString(36),
        title: title.slice(0, 80),
        sponsor: String(document.getElementById('evBnrSponsor')?.value || '').trim().slice(0, 60),
        imageUrl: safeUrl(document.getElementById('evBnrUrl')?.value || ''),
        theme: document.getElementById('evBnrTheme')?.value || 'emerald',
        active: true
      });
      saveState(s);
      document.getElementById('evBnrTitle').value = '';
      msg('✅ Banner added locally! Click Save & Sync All Live.');
    });

    document.getElementById('evAddBtn')?.addEventListener('click', () => {
      const title = String(document.getElementById('evTitle')?.value || '').trim();
      if (!title) { msg('Enter event title first.', true); return; }
      const s = getState();
      s.events.unshift({
        id: 'evt-' + Date.now().toString(36),
        title: title.slice(0, 90),
        city: String(document.getElementById('evCity')?.value || 'Chennai').trim().slice(0, 40),
        organizer: String(document.getElementById('evOrg')?.value || 'Eco Group').trim().slice(0, 60),
        dateTime: document.getElementById('evTime')?.value || '',
        status: document.getElementById('evStatus')?.value || 'UPCOMING',
        story: String(document.getElementById('evStory')?.value || '').trim().slice(0, 320),
        bottles: Math.max(0, Number(document.getElementById('evBottles')?.value || 0)),
        volunteers: Math.max(0, Number(document.getElementById('evVols')?.value || 0)),
        trees: Math.max(0, Number(document.getElementById('evTrees')?.value || 0)),
        theme: document.getElementById('evStatus')?.value === 'ACHIEVED' ? 'tree' : 'cleanup',
        active: true
      });
      saveState(s);
      document.getElementById('evTitle').value = '';
      msg('✅ Event added locally! Click Save & Sync All Live.');
    });

    document.getElementById('evSaveSyncBtn')?.addEventListener('click', async () => {
      const s = getState();
      s.donationConfig.cashEnabled = Boolean(document.getElementById('donCashOn')?.checked);
      s.donationConfig.seedsEnabled = Boolean(document.getElementById('donSeedsOn')?.checked);
      s.donationConfig.nurseryEnabled = Boolean(document.getElementById('donNurseryOn')?.checked);
      s.donationConfig.petCareEnabled = Boolean(document.getElementById('donPetOn')?.checked);
      saveState(s);
      const pin = (document.getElementById('evDevPin')?.value || '').trim();
      if (!pin) { msg('✅ Saved locally! Enter Server PIN to sync live.'); return; }
      try {
        const res = await fetch(`${apiBase()}/api/dev/events`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
          body: JSON.stringify(s)
        });
        if (res.ok) msg('✅ Events, Banners & Donation rules synced LIVE to all users!');
        else msg(`⚠️ Saved locally. Backend sync failed (HTTP ${res.status}).`, true);
      } catch (_) {
        msg('⚠️ Saved locally. Could not reach backend.', true);
      }
    });

    wrap.querySelectorAll('button[data-pv]').forEach((b) => {
      b.addEventListener('click', () => {
        const [pid, act] = b.getAttribute('data-pv').split('|');
        verifyPledgeLocal(pid, act);
        wrap.remove();
        mountDevStudio();
      });
    });
  }

  window.SG_EVENTS = {
    DONATION_CATS,
    getState,
    saveState,
    toggleRsvp,
    submitPledge,
    verifyPledgeLocal,
    syncFromBackend,
    renderPublicBoard,
    openBackdropModal,
    openDonateModal,
    openEventsTab,
    closeEventsTab,
    mountDevStudio
  };

  const path = String(window.location.pathname || '');
  const init = () => {
    if (/developer\.html/i.test(path)) mountDevStudio();
    else if (/welcome\.html/i.test(path)) mountWebsiteSection();
    else injectUserNavTabs();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 420));
  } else {
    setTimeout(init, 420);
  }
})();
