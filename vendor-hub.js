/* ScrapGenius — Hyperlocal Eco Vendor Hub & Reverse Demand Board (v121)
 * Connects verified Local Scrap Shops & Nursery Vendors with users via:
 *   1) Browse Verified Vendors (Zero phone/UPI leak)
 *   2) "I Need This!" Blind-Quote Reverse Demand Board (2h expiry, banned-scrap shield)
 *   3) Low-Tech Tamil/Tanglish/EN Vendor Mode (+ Neural TTS voice alert + Open/Closed toggle + KYC apply)
 *   4) My Orders (4-digit Handover OTP, Weight-Adjust Notice, Damaged-Plant 24h Dispute, Separate Ledgers)
 *   5) Developer Console Tab (#panel-vendors) — KYC approve/suspend, live fee slabs & order monitor
 * Strictly isolated from Kids Mode (body.kids-mode-active).
 */
window.SG_VENDORS = (function () {
  'use strict';

  const LOCAL_ORDERS_KEY = 'sg_vendor_orders_local_v1';
  const OWNER_KEY = 'sg_vendor_owner_ref_v1';

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getLang() {
    try { return JSON.parse(localStorage.getItem('scrapgenius_game_v2') || '{}').lang || 'tanglish'; } catch (_) { return 'tanglish'; }
  }
  function getOwnerRef() {
    try {
      let ref = localStorage.getItem(OWNER_KEY);
      if (!ref) {
        ref = 'own-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(OWNER_KEY, ref);
      }
      return ref;
    } catch (_) { return 'own-local'; }
  }
  function loadLocalOrders() {
    try { return JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]'); } catch (_) { return []; }
  }
  function saveLocalOrder(ord) {
    const list = loadLocalOrders();
    list.unshift(ord);
    try { localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(list.slice(0, 30))); } catch (_) {}
  }

  function speakReq(text) {
    const l = getLang();
    if (window.SG_VOICE && typeof window.SG_VOICE.speakFriendly === 'function') {
      window.SG_VOICE.speakFriendly(text, l);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = l.includes('tam') && !l.includes('tang') ? 'ta-IN' : 'en-IN';
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  async function openRelayChat(orderId, role, title) {
    if (typeof document === 'undefined') return;
    const old = document.getElementById('sgRelayChatBackdrop');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'sgRelayChatBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(12,20,17,0.78);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:440px;max-height:85vh;display:flex;flex-direction:column;background:#F4FBF6;color:#0F172A;border-radius:18px;padding:12px;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
          <div>
            <strong style="font-size:.94rem;color:#0F5132;display:block">💬 ScrapGenius Relay Chat</strong>
            <span style="font-size:.69rem;color:#475569">${esc(title || orderId)} • ${role === 'vendor' ? 'Vendor' : 'Customer'}</span>
          </div>
          <button id="sgRcClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 9px;font-weight:800;cursor:pointer">✕</button>
        </div>
        <div style="font-size:.68rem;color:#991B1B;background:#FEF2F2;border:1px solid #FCA5A5;border-radius:9px;padding:5px 8px;margin-bottom:8px">
          🛡️ Phone, UPI, address &amp; Maps links blocked. Communicate ONLY through ScrapGenius!
        </div>
        <div id="sgRcList" style="flex:1;min-height:150px;max-height:300px;overflow-y:auto;background:#fff;border:1px solid #E2E8F0;border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px;margin-bottom:8px">Loading chat...</div>
        <form id="sgRcForm" style="display:flex;gap:6px">
          <input id="sgRcInp" type="text" required maxlength="240" placeholder="Type update (e.g. Ready for pickup)..." style="flex:1;padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:.8rem" />
          <button type="submit" style="border:none;background:#198754;color:#fff;border-radius:9px;padding:8px 12px;font-size:.78rem;font-weight:800;cursor:pointer">Send</button>
        </form>
        <div id="sgRcMsg" style="font-size:.72rem;font-weight:700;margin-top:4px"></div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector('#sgRcClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    const listEl = wrap.querySelector('#sgRcList');
    const msgEl = wrap.querySelector('#sgRcMsg');
    async function loadMsgs() {
      try {
        const res = await fetch(`${apiBase()}/api/vendors/messages?orderId=${encodeURIComponent(orderId)}`);
        const d = await res.json();
        const items = d.messages || [];
        listEl.innerHTML = items.length ? items.map((m) => {
          const mine = m.role === role;
          return `<div style="align-self:${mine ? 'flex-end' : 'flex-start'};max-width:85%;padding:6px 9px;border-radius:11px;font-size:.77rem;background:${mine ? '#DCFCE7' : '#F1F5F9'};color:#0F172A"><strong style="font-size:.63rem;color:#475569;display:block">${m.role === 'vendor' ? '🏪 Vendor' : '🧑 Customer'}</strong>${esc(m.text)}</div>`;
        }).join('') : '<div style="font-size:.76rem;color:#64748B;text-align:center;margin:auto">No messages yet. Say hello safely!</div>';
        listEl.scrollTop = listEl.scrollHeight;
      } catch (_) { listEl.textContent = 'Could not load messages.'; }
    }
    wrap.querySelector('#sgRcForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      msgEl.textContent = '';
      const inp = wrap.querySelector('#sgRcInp');
      const r = await fetch(`${apiBase()}/api/vendors/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, role, text: inp.value })
      });
      const d = await r.json();
      if (r.ok && d.ok) { inp.value = ''; loadMsgs(); }
      else { msgEl.style.color = '#DC2626'; msgEl.textContent = d.error || 'Blocked.'; }
    });
    loadMsgs();
  }

  async function openVendorHub(startTab = 'browse') {
    if (typeof document === 'undefined') return;
    if (document.body.classList.contains('kids-mode-active')) return;
    const old = document.getElementById('sgVendorHubBackdrop');
    if (old) old.remove();

    const wrap = document.createElement('div');
    wrap.id = 'sgVendorHubBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9996;background:rgba(12,20,17,0.76);display:flex;align-items:center;justify-content:center;padding:10px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:720px;max-height:92vh;overflow-y:auto;background:#F4FBF6;color:#0F172A;border-radius:20px;padding:14px;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
          <div>
            <strong style="font-size:1.08rem;color:#0F5132;display:block">🏪 Local Scrap Shops &amp; Nursery Vendors</strong>
            <span style="font-size:.71rem;color:#475569">48h Escrow • 4-Digit Handover OTP • Verified Only • Dual Fee Transparency</span>
          </div>
          <button id="sgVhClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer">✕</button>
        </div>
        ${(window.SG_COMPANY && window.SG_COMPANY.getPaymentWarningHtml) ? window.SG_COMPANY.getPaymentWarningHtml(getLang(), { compact: true }) : ''}
        <div id="sgVhTabs" style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px">
          <button data-vhtab="browse" type="button" class="sgvh-tab">🏪 Vendors</button>
          <button data-vhtab="demand" type="button" class="sgvh-tab">🙋 I Need This!</button>
          <button data-vhtab="vendor" type="button" class="sgvh-tab">🤝 Vendor Mode</button>
          <button data-vhtab="orders" type="button" class="sgvh-tab">📦 My Orders</button>
        </div>
        <div id="sgVhBody" style="min-height:180px">Loading local vendors...</div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector('#sgVhClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });

    let activeTab = startTab;
    const styleTabs = () => {
      wrap.querySelectorAll('.sgvh-tab').forEach((b) => {
        const on = b.dataset.vhtab === activeTab;
        b.style.cssText = `padding:6px 11px;border-radius:999px;border:1px solid ${on ? '#198754' : '#CBD5E1'};background:${on ? '#198754' : '#fff'};color:${on ? '#fff' : '#334155'};font-size:.76rem;font-weight:800;cursor:pointer;`;
      });
    };

    const body = wrap.querySelector('#sgVhBody');

    async function renderTab() {
      styleTabs();
      if (activeTab === 'browse') {
        body.innerHTML = '<div style="font-size:.82rem;color:#64748B">Loading verified local shops...</div>';
        try {
          const res = await fetch(`${apiBase()}/api/vendors`);
          const data = await res.json();
          const vendors = (data && data.vendors) || [];
          const p = (data && data.pricing) || { deliverySlabs: { nearKm3Inr: 30, midKm7Inr: 50, farKm15Inr: 85 } };
          body.innerHTML = `
            <div style="font-size:.74rem;color:#065F46;background:#ECFDF5;border:1px solid #86EFAC;border-radius:10px;padding:7px 10px;margin-bottom:10px">
              🚚 Delivery Slabs: 0–3 km <strong>₹${p.deliverySlabs.nearKm3Inr}</strong> • 3–7 km <strong>₹${p.deliverySlabs.midKm7Inr}</strong> • 7–15 km <strong>₹${p.deliverySlabs.farKm15Inr}</strong> • Live Plant Slots: Morning 8–11 AM / Evening 4–7 PM
            </div>
            <div style="display:grid;gap:10px">
              ${vendors.map((v) => `
                <div style="background:#fff;border:1px solid #CBD5E1;border-radius:14px;padding:12px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                    <strong style="font-size:.94rem;color:#0F5132">${v.category === 'scrap' ? '♻️' : '🌱'} ${esc(v.shopName)}</strong>
                    <span style="font-size:.67rem;font-weight:800;padding:2px 8px;border-radius:999px;background:${v.isOpen ? '#DCFCE7' : '#FEE2E2'};color:${v.isOpen ? '#166534' : '#991B1B'}">${v.isOpen ? '🟢 Open' : '🔴 Closed'} • ⭐ ${v.rating}</span>
                  </div>
                  <div style="font-size:.74rem;color:#475569;margin:3px 0 8px">📍 ${esc(v.area)}, ${esc(v.city)} • ✅ KYC Verified ${v.trustedTier ? '• ⚡ T+1 Fast Payout' : ''}</div>
                  <div style="display:grid;gap:6px">
                    ${(v.catalog || []).map((it) => `
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 9px;border-radius:9px;background:#F8FAFC;font-size:.78rem">
                        <span><strong>${esc(it.name)}</strong> <small style="color:#64748B">(${esc(it.unit)})</small></span>
                        <span style="display:flex;align-items:center;gap:6px">
                          <strong style="color:#065F46">₹${it.priceInr}</strong>
                          <button type="button" data-buy-vid="${esc(v.id)}" data-buy-price="${it.priceInr}" data-buy-title="${esc(it.name)}" style="border:none;background:#198754;color:#fff;border-radius:8px;padding:4px 9px;font-size:.72rem;font-weight:800;cursor:pointer">Order</button>
                        </span>
                      </div>`).join('') || '<span style="font-size:.74rem;color:#64748B">Catalog updating — send an "I Need This!" request.</span>'}
                  </div>
                </div>`).join('') || '<div style="color:#64748B;font-size:.82rem">No approved vendors in this city yet.</div>'}
            </div>
            <div id="sgVhBuyMsg" style="font-size:.78rem;margin-top:8px;font-weight:700"></div>
          `;
          body.querySelectorAll('[data-buy-vid]').forEach((btn) => {
            btn.addEventListener('click', async () => {
              const msg = body.querySelector('#sgVhBuyMsg');
              msg.style.color = '#475569'; msg.textContent = 'Placing Escrow Hold order...';
              const r = await fetch(`${apiBase()}/api/vendors/orders/accept`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  vendorId: btn.dataset.buyVid,
                  itemPriceInr: Number(btn.dataset.buyPrice),
                  title: btn.dataset.buyTitle,
                  distanceKm: 4
                })
              });
              const d = await r.json();
              if (r.ok && d.ok) {
                saveLocalOrder(d.order);
                msg.style.color = '#065F46';
                msg.textContent = `✅ Escrow Order ${d.order.id}! Total ₹${d.order.settlement.buyerTotalInr} • Handover OTP: ${d.order.handoverOtp}`;
              } else {
                msg.style.color = '#DC2626'; msg.textContent = d.error || 'Order failed.';
              }
            });
          });
        } catch (_) {
          body.innerHTML = '<div style="color:#DC2626;font-size:.82rem">Backend temporarily unreachable. Please retry.</div>';
        }
      } else if (activeTab === 'demand') {
        const res = await fetch(`${apiBase()}/api/vendors/requests?ownerRef=${encodeURIComponent(getOwnerRef())}`).catch(() => null);
        const data = res ? await res.json().catch(() => ({})) : {};
        const reqs = data.requests || [];
        body.innerHTML = `
          <form id="sgVhReqForm" style="background:#fff;border:1px solid #86EFAC;border-radius:14px;padding:12px;margin-bottom:12px;display:grid;gap:7px">
            <strong style="font-size:.88rem;color:#0F5132">🙋 Post "I Need This!" (Blind Quotes • 2h Expiry)</strong>
            <input id="sgVrItem" type="text" required maxlength="180" placeholder="e.g. 10 glass jars, 2 Neem saplings" style="padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:.82rem" />
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px">
              <select id="sgVrCat" style="padding:7px;border-radius:9px;border:1px solid #CBD5E1;font-size:.79rem;background:#fff">
                <option value="nursery">🌱 Nursery</option>
                <option value="scrap">♻️ Scrap Supply</option>
              </select>
              <input id="sgVrBudget" type="number" min="20" value="350" placeholder="Budget ₹" style="padding:7px;border-radius:9px;border:1px solid #CBD5E1;font-size:.79rem" />
              <input id="sgVrArea" type="text" maxlength="40" value="Anna Nagar" placeholder="Area" style="padding:7px;border-radius:9px;border:1px solid #CBD5E1;font-size:.79rem" />
              <select id="sgVrSlot" style="padding:7px;border-radius:9px;border:1px solid #CBD5E1;font-size:.79rem;background:#fff">
                <option value="Morning 8–11 AM">Morning 8–11 AM</option>
                <option value="Evening 4–7 PM">Evening 4–7 PM</option>
              </select>
            </div>
            <div style="font-size:.69rem;color:#B45309">🚫 Banned: Hazardous batteries, acids, medical waste, CFL, stolen cables. No phone/UPI inside text!</div>
            <button type="submit" style="padding:8px 12px;border-radius:10px;border:none;background:#198754;color:#fff;font-weight:800;font-size:.82rem;cursor:pointer">Post Need Request</button>
            <div id="sgVrMsg" style="font-size:.76rem;font-weight:700"></div>
          </form>
          <div style="display:grid;gap:8px">
            ${reqs.map((r) => `
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px">
                <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:.82rem">
                  <strong>${r.category === 'scrap' ? '♻️' : '🌱'} ${esc(r.itemSummary)}</strong>
                  <span style="font-size:.68rem;font-weight:800;color:#065F46">${esc(r.status)} • ${r.quoteCount} quote(s)</span>
                </div>
                <div style="font-size:.72rem;color:#64748B;margin:3px 0">📍 ${esc(r.area)}, ${esc(r.city)} • Budget ₹${r.budgetInr} • ${esc(r.deliverySlot)}</div>
                ${(r.quotes || []).map((q) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;border-radius:8px;background:#ECFDF5;margin-top:5px;font-size:.76rem">
                    <span><strong>${esc(q.vendorName)}</strong> — ₹${q.priceInr} (${esc(q.etaText)})</span>
                    ${q.status === 'SUBMITTED' ? `<button type="button" data-acc-qt="${esc(q.id)}" style="border:none;background:#0F5132;color:#fff;border-radius:7px;padding:3px 8px;font-size:.7rem;font-weight:800;cursor:pointer">Accept</button>` : `<span>${esc(q.status)}</span>`}
                  </div>`).join('')}
              </div>`).join('') || '<div style="font-size:.8rem;color:#64748B">No open requests yet — post the first one above!</div>'}
          </div>
        `;
        body.querySelector('#sgVhReqForm')?.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const msg = body.querySelector('#sgVrMsg');
          const r = await fetch(`${apiBase()}/api/vendors/requests`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              itemSummary: body.querySelector('#sgVrItem').value,
              category: body.querySelector('#sgVrCat').value,
              budgetInr: Number(body.querySelector('#sgVrBudget').value),
              area: body.querySelector('#sgVrArea').value,
              city: 'Chennai',
              deliverySlot: body.querySelector('#sgVrSlot').value,
              ownerRef: getOwnerRef()
            })
          });
          const d = await r.json();
          if (r.ok && d.ok) { msg.style.color = '#059669'; msg.textContent = `✅ Posted ${d.request.id}! Nearby vendors can quote blindly for 2h.`; setTimeout(renderTab, 500); }
          else { msg.style.color = '#DC2626'; msg.textContent = d.error || 'Could not post.'; }
        });
        body.querySelectorAll('[data-acc-qt]').forEach((b) => {
          b.addEventListener('click', async () => {
            const r = await fetch(`${apiBase()}/api/vendors/orders/accept`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ quoteId: b.dataset.accQt })
            });
            const d = await r.json();
            if (r.ok && d.ok) {
              saveLocalOrder(d.order);
              activeTab = 'orders';
              renderTab();
            } else {
              alert(d.error || 'Could not accept quote.');
            }
          });
        });
      } else if (activeTab === 'vendor') {
        const ACTIVE_V_KEY = 'sg_active_vendor_id_v1';
        let activeVid = '';
        try { activeVid = localStorage.getItem(ACTIVE_V_KEY) || ''; } catch (_) {}

        const vRes = await fetch(`${apiBase()}/api/vendors`).catch(() => null);
        const vData = vRes ? await vRes.json().catch(() => ({})) : {};
        const vendors = vData.vendors || [];
        const activeVendor = vendors.find((v) => v.id === activeVid) || null;

        if (!activeVendor) {
          body.innerHTML = `
            <div style="background:linear-gradient(135deg,#0F5132,#198754);color:#fff;border-radius:16px;padding:14px;margin-bottom:12px">
              <strong style="font-size:1rem;display:block;margin-bottom:3px">🏪 Dedicated Vendor Mode (கடைக்காரர் பக்கம்)</strong>
              <div style="font-size:.76rem;color:#D1FAE5">Sign in to your verified shop to toggle Open/Closed, send blind quotes, adjust weight &amp; verify 4-digit OTP.</div>
            </div>
            <div style="background:#fff;border:1px solid #CBD5E1;border-radius:14px;padding:12px;margin-bottom:12px">
              <strong style="font-size:.86rem;color:#0F5132;display:block;margin-bottom:8px">Demo / Verified Shop Sign-In</strong>
              <div style="display:grid;gap:7px">
                ${vendors.map((v) => `
                  <button type="button" data-vlogin="${esc(v.id)}" style="text-align:left;padding:10px 12px;border-radius:12px;border:1.5px solid #86EFAC;background:#F0FDF4;color:#0F5132;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px">
                    <span><strong style="font-size:.84rem;display:block">${v.category === 'scrap' ? '♻️' : '🌱'} ${esc(v.shopName)}</strong><small style="color:#475569">${esc(v.area)}, ${esc(v.city)} • ${v.isOpen ? '🟢 Open' : '🔴 Closed'}</small></span>
                    <span style="font-size:.74rem;font-weight:800;background:#198754;color:#fff;padding:5px 10px;border-radius:999px;white-space:nowrap;flex-shrink:0">Open →</span>
                  </button>`).join('') || '<div style="font-size:.8rem;color:#64748B">No approved vendors loaded yet.</div>'}
              </div>
              <div style="display:flex;gap:6px;margin-top:9px">
                <input id="sgCustomVid" type="text" maxlength="40" placeholder="Or enter approved Vendor ID (e.g. VND-...)" style="flex:1;padding:7px 9px;border-radius:9px;border:1px solid #CBD5E1;font-size:.78rem" />
                <button id="sgCustomVidBtn" type="button" style="border:none;background:#0F5132;color:#fff;border-radius:9px;padding:7px 12px;font-size:.76rem;font-weight:800;cursor:pointer">Enter</button>
              </div>
            </div>
            <details style="background:#fff;border:1px solid #CBD5E1;border-radius:14px;padding:11px">
              <summary style="cursor:pointer;font-size:.86rem;font-weight:800;color:#0F5132">📝 Register a New Scrap Shop / Nursery (KYC)</summary>
              <form id="sgVendorApplyForm" style="display:grid;gap:7px;margin-top:10px">
                <input id="sgVaName" type="text" required maxlength="80" placeholder="Shop / Nursery Name" style="padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:.82rem" />
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px">
                  <select id="sgVaCat" style="padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:.8rem;background:#fff;width:100%;box-sizing:border-box">
                    <option value="scrap">♻️ Local Scrap Shop</option>
                    <option value="nursery">🌱 Nursery Vendor</option>
                  </select>
                  <input id="sgVaCity" type="text" required maxlength="40" value="Chennai" placeholder="City" style="padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:.8rem" />
                  <input id="sgVaArea" type="text" maxlength="60" placeholder="Public Area / Zone (e.g. Anna Nagar)" style="padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:.8rem" />
                </div>
                <div style="background:#FEF2F2;border:1px solid #FCA5A5;border-radius:10px;padding:8px;display:grid;gap:6px">
                  <strong style="font-size:.73rem;color:#991B1B">🔒 Private Shop Location (Admin Only — Never Shown to Customers!)</strong>
                  <div style="font-size:.69rem;color:#7F1D1D">உங்கள் சரியான முகவரி &amp; GPS லொகேஷன் ScrapGenius நிர்வாகத்திற்கு மட்டுமே தெரியும்.</div>
                  <input id="sgVaPrivAddr" type="text" maxlength="200" placeholder="Exact door no / street / landmark (Admin only)" style="padding:7px 9px;border-radius:8px;border:1px solid #FCA5A5;font-size:.78rem;background:#fff" />
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <button id="sgVaGpsBtn" type="button" style="border:none;background:#991B1B;color:#fff;border-radius:8px;padding:6px 10px;font-size:.74rem;font-weight:800;cursor:pointer">📍 Capture Exact Shop GPS</button>
                    <span id="sgVaGpsMsg" style="font-size:.7rem;color:#7F1D1D;font-weight:700">GPS not captured yet</span>
                  </div>
                </div>
                <input id="sgVaContact" type="text" maxlength="60" placeholder="Private contact for KYC review (hidden from public)" style="padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:.8rem" />
                <label style="font-size:.75rem;color:#334155;display:flex;gap:6px;align-items:center">
                  <input id="sgVaEwaste" type="checkbox" /> Authorized E-Waste Recycler (license verified during KYC)
                </label>
                <button type="submit" style="padding:9px 12px;border-radius:10px;border:none;background:#198754;color:#fff;font-weight:800;font-size:.84rem;cursor:pointer">Submit Shop for KYC Review</button>
                <div id="sgVaMsg" style="font-size:.76rem;font-weight:700"></div>
              </form>
            </details>
          `;
          let capGps = { lat: null, lng: null, accuracyM: null };
          body.querySelector('#sgVaGpsBtn')?.addEventListener('click', () => {
            const gMsg = body.querySelector('#sgVaGpsMsg');
            if (!navigator.geolocation) { gMsg.textContent = 'Geolocation not supported on this device.'; return; }
            gMsg.textContent = 'Capturing GPS...';
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                capGps = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracyM: pos.coords.accuracy };
                gMsg.style.color = '#065F46';
                gMsg.textContent = `✅ GPS captured (±${Math.round(capGps.accuracyM || 0)}m, Admin-Only)`;
              },
              () => { gMsg.style.color = '#DC2626'; gMsg.textContent = 'GPS permission denied. Fill exact address above.'; },
              { enableHighAccuracy: true, timeout: 8000 }
            );
          });
          body.querySelectorAll('[data-vlogin]').forEach((btn) => {
            btn.addEventListener('click', () => {
              try { localStorage.setItem(ACTIVE_V_KEY, btn.dataset.vlogin); } catch (_) {}
              renderTab();
            });
          });
          body.querySelector('#sgCustomVidBtn')?.addEventListener('click', () => {
            const val = (body.querySelector('#sgCustomVid')?.value || '').trim().toUpperCase();
            if (!val) return;
            try { localStorage.setItem(ACTIVE_V_KEY, val); } catch (_) {}
            renderTab();
          });
          body.querySelector('#sgVendorApplyForm')?.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const msg = body.querySelector('#sgVaMsg');
            const r = await fetch(`${apiBase()}/api/vendors/apply`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                shopName: body.querySelector('#sgVaName').value,
                category: body.querySelector('#sgVaCat').value,
                city: body.querySelector('#sgVaCity').value,
                area: body.querySelector('#sgVaArea').value,
                privateAddress: body.querySelector('#sgVaPrivAddr').value,
                lat: capGps.lat,
                lng: capGps.lng,
                accuracyM: capGps.accuracyM,
                contactRef: body.querySelector('#sgVaContact').value,
                eWasteAuthorized: body.querySelector('#sgVaEwaste').checked
              })
            });
            const d = await r.json();
            if (r.ok && d.ok) { msg.style.color = '#059669'; msg.textContent = `✅ Shop submitted (${d.id}) — Private GPS ${d.gpsCaptured ? 'saved' : 'pending'} • Status: PENDING KYC!`; ev.target.reset(); }
            else { msg.style.color = '#DC2626'; msg.textContent = d.error || 'Submission failed.'; }
          });
        } else {
          // Signed-in Dedicated Vendor Dashboard!
          const [reqRes, ordRes] = await Promise.all([
            fetch(`${apiBase()}/api/vendors/requests?vendorId=${encodeURIComponent(activeVendor.id)}`).catch(() => null),
            fetch(`${apiBase()}/api/vendors/orders?vendorId=${encodeURIComponent(activeVendor.id)}`).catch(() => null)
          ]);
          const openReqs = ((reqRes ? await reqRes.json().catch(() => ({})) : {}).requests || []).filter((r) => r.status === 'OPEN');
          const vOrders = ((ordRes ? await ordRes.json().catch(() => ({})) : {}).orders || []);
          let shopOpen = Boolean(activeVendor.isOpen);

          body.innerHTML = `
            <div style="background:#FFFBEB;border:1.5px solid #FCD34D;border-radius:14px;padding:11px;margin-bottom:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                <div>
                  <strong style="font-size:.92rem;color:#78350F">${activeVendor.category === 'scrap' ? '♻️' : '🌱'} ${esc(activeVendor.shopName)}</strong>
                  <div style="font-size:.7rem;color:#92400E">${esc(activeVendor.area)}, ${esc(activeVendor.city)} • ${activeVendor.trustedTier ? '⚡ T+1 Payout' : '48h Escrow'} • ID: ${esc(activeVendor.id)}</div>
                </div>
                <button id="sgVmSwitchBtn" type="button" style="border:1px solid #D97706;background:#fff;color:#92400E;border-radius:999px;padding:4px 9px;font-size:.7rem;font-weight:800;cursor:pointer">Switch Shop</button>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">
                <button id="sgVmSpeakBtn" type="button" style="padding:9px 5px;border-radius:11px;border:none;background:#0F766E;color:#fff;font-weight:800;font-size:.73rem;cursor:pointer">🔊 புதிய ஆர்டர் கேள்</button>
                <button id="sgVmOpenToggle" type="button" style="padding:9px 5px;border-radius:11px;border:none;background:${shopOpen ? '#198754' : '#DC2626'};color:#fff;font-weight:800;font-size:.73rem;cursor:pointer">${shopOpen ? '🟢 கடை திறந்துள்ளது' : '🔴 கடை மூடப்பட்டுள்ளது'}</button>
                <button id="sgVmOtpHelp" type="button" style="padding:9px 5px;border-radius:11px;border:none;background:#B45309;color:#fff;font-weight:800;font-size:.73rem;cursor:pointer">🔐 OTP சரிபார்</button>
              </div>
            </div>

            <div style="background:#fff;border:1px solid #86EFAC;border-radius:14px;padding:11px;margin-bottom:10px">
              <strong style="font-size:.86rem;color:#0F5132;display:block;margin-bottom:6px">🙋 Incoming "I Need This!" Requests (${openReqs.length}) — Blind Quotes</strong>
              ${openReqs.map((r) => `
                <div style="border:1px solid #E2E8F0;border-radius:10px;padding:9px;margin-bottom:7px;background:#F8FAFC">
                  <div style="font-size:.8rem;font-weight:800;color:#0F5132">${r.category === 'scrap' ? '♻️' : '🌱'} ${esc(r.itemSummary)}</div>
                  <div style="font-size:.71rem;color:#475569;margin:2px 0 6px">📍 ${esc(r.area)}, ${esc(r.city)} • Budget ₹${r.budgetInr} • ${esc(r.deliverySlot)} • ${r.quoteCount} quote(s)</div>
                  ${r.quotes && r.quotes.length
                    ? `<div style="font-size:.74rem;color:#065F46;font-weight:700">✅ Your Quote: ₹${r.quotes[0].priceInr} (${esc(r.quotes[0].status)})</div>`
                    : `<div style="display:grid;grid-template-columns:90px 1fr auto;gap:5px;align-items:center">
                        <input id="qtP_${esc(r.id)}" type="number" min="20" value="${Math.max(20, Math.round(r.budgetInr * 0.9))}" placeholder="₹ Price" style="padding:6px;border-radius:8px;border:1px solid #CBD5E1;font-size:.78rem" />
                        <input id="qtN_${esc(r.id)}" type="text" maxlength="100" placeholder="Note (no phone/UPI!)" style="padding:6px;border-radius:8px;border:1px solid #CBD5E1;font-size:.76rem" />
                        <button type="button" data-send-qt="${esc(r.id)}" style="border:none;background:#198754;color:#fff;border-radius:8px;padding:7px 9px;font-size:.72rem;font-weight:800;cursor:pointer">Send</button>
                      </div>`}
                </div>`).join('') || '<div style="font-size:.78rem;color:#64748B">No open requests right now — ask a customer to post in "I Need This!"</div>'}
              <div id="sgVmQtMsg" style="font-size:.74rem;font-weight:700"></div>
            </div>

            <div style="background:#fff;border:1px solid #CBD5E1;border-radius:14px;padding:11px">
              <strong style="font-size:.86rem;color:#0F5132;display:block;margin-bottom:6px">📦 Active Shop Orders (${vOrders.length}) — Weigh &amp; OTP Handover</strong>
              ${vOrders.map((o) => `
                <div style="border:1px solid #E2E8F0;border-radius:10px;padding:9px;margin-bottom:7px;font-size:.76rem">
                  <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap">
                    <strong>${esc(o.title)} (${esc(o.id)})</strong>
                    <span style="font-weight:800;color:${o.status === 'DELIVERED' ? '#059669' : '#B45309'}">${esc(o.status)}</span>
                  </div>
                  <div style="color:#475569;margin:2px 0 6px">Your Payout: <strong>₹${o.settlement?.vendorPayoutInr}</strong> (${o.payoutHoldHours}h hold) ${o.weightAdjusted ? '• ⚖️ Revised' : ''}</div>
                  ${o.status === 'ESCROW_HOLD' ? `
                    <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:5px">
                      <input id="otpI_${esc(o.id)}" type="text" inputmode="numeric" maxlength="4" placeholder="4-digit OTP" style="width:105px;padding:6px;border-radius:8px;border:1px solid #CBD5E1;font-size:.78rem" />
                      <button type="button" data-verify-otp="${esc(o.id)}" style="border:none;background:#0F5132;color:#fff;border-radius:8px;padding:6px 10px;font-size:.72rem;font-weight:800;cursor:pointer">✅ Verify OTP &amp; Deliver</button>
                      <button type="button" data-v-rc="${esc(o.id)}" data-v-rc-title="${esc(o.title)}" style="border:1px solid #198754;background:#fff;color:#0F5132;border-radius:8px;padding:5px 9px;font-size:.72rem;font-weight:800;cursor:pointer">💬 Relay Chat</button>
                    </div>
                    <details style="font-size:.72rem;color:#475569">
                      <summary style="cursor:pointer;font-weight:700;color:#B45309">⚖️ Weight / Quality Mismatch? Adjust Price</summary>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-top:5px">
                        <input id="adjP_${esc(o.id)}" type="number" min="20" value="${o.settlement?.itemPriceInr}" style="width:90px;padding:5px;border-radius:7px;border:1px solid #CBD5E1;font-size:.74rem" />
                        <label style="display:flex;gap:4px;align-items:center"><input id="adjC_${esc(o.id)}" type="checkbox" /> Scale photo taken</label>
                        <button type="button" data-adj-ord="${esc(o.id)}" style="border:none;background:#B45309;color:#fff;border-radius:7px;padding:5px 8px;font-size:.7rem;font-weight:800;cursor:pointer">Revise</button>
                      </div>
                    </details>
                  ` : ''}
                </div>`).join('') || '<div style="font-size:.78rem;color:#64748B">No orders yet for this shop.</div>'}
              <div id="sgVmOrdMsg" style="font-size:.74rem;font-weight:700"></div>
            </div>
          `;

          body.querySelector('#sgVmSwitchBtn')?.addEventListener('click', () => {
            try { localStorage.removeItem(ACTIVE_V_KEY); } catch (_) {}
            renderTab();
          });
          body.querySelector('#sgVmSpeakBtn')?.addEventListener('click', () => {
            speakReq(`${openReqs.length} puthiya order irukku. ${vOrders.filter((o) => o.status === 'ESCROW_HOLD').length} order delivery OTP kaga wait pannudhu.`);
          });
          body.querySelector('#sgVmOtpHelp')?.addEventListener('click', () => {
            speakReq('Customer kitta irundhu 4 digit OTP vaangi podunga. Delivery mudinchadhum payout release aagum.');
          });
          body.querySelector('#sgVmOpenToggle')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            shopOpen = !shopOpen;
            btn.textContent = shopOpen ? '🟢 கடை திறந்துள்ளது' : '🔴 கடை மூடப்பட்டுள்ளது';
            btn.style.background = shopOpen ? '#198754' : '#DC2626';
            await fetch(`${apiBase()}/api/vendors/toggle-open`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ vendorId: activeVendor.id, isOpen: shopOpen })
            }).catch(() => {});
          });
          body.querySelectorAll('[data-send-qt]').forEach((b) => {
            b.addEventListener('click', async () => {
              const rid = b.dataset.sendQt;
              const msg = body.querySelector('#sgVmQtMsg');
              const r = await fetch(`${apiBase()}/api/vendors/quotes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  requestId: rid,
                  vendorId: activeVendor.id,
                  priceInr: Number(body.querySelector('#qtP_' + rid)?.value || 0),
                  note: body.querySelector('#qtN_' + rid)?.value || ''
                })
              });
              const d = await r.json();
              if (r.ok && d.ok) { msg.style.color = '#059669'; msg.textContent = `✅ Blind quote ₹${d.quote.priceInr} sent!`; setTimeout(renderTab, 450); }
              else { msg.style.color = '#DC2626'; msg.textContent = d.error || 'Quote failed.'; }
            });
          });
          body.querySelectorAll('[data-verify-otp]').forEach((b) => {
            b.addEventListener('click', async () => {
              const oid = b.dataset.verifyOtp;
              const msg = body.querySelector('#sgVmOrdMsg');
              const r = await fetch(`${apiBase()}/api/vendors/orders/complete`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId: oid, otp: (body.querySelector('#otpI_' + oid)?.value || '').trim() })
              });
              const d = await r.json();
              if (r.ok && d.ok) { msg.style.color = '#059669'; msg.textContent = `✅ ${oid} DELIVERED! Payout scheduled.`; setTimeout(renderTab, 500); }
              else { msg.style.color = '#DC2626'; msg.textContent = d.error || 'Wrong OTP.'; }
            });
          });
          body.querySelectorAll('[data-adj-ord]').forEach((b) => {
            b.addEventListener('click', async () => {
              const oid = b.dataset.adjOrd;
              const msg = body.querySelector('#sgVmOrdMsg');
              const r = await fetch(`${apiBase()}/api/vendors/orders/adjust`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  orderId: oid,
                  revisedItemPriceInr: Number(body.querySelector('#adjP_' + oid)?.value || 0),
                  scalePhotoConfirmed: Boolean(body.querySelector('#adjC_' + oid)?.checked)
                })
              });
              const d = await r.json();
              if (r.ok && d.ok) { msg.style.color = '#059669'; msg.textContent = `⚖️ Price revised to ₹${d.settlement.itemPriceInr}!`; setTimeout(renderTab, 500); }
              else { msg.style.color = '#DC2626'; msg.textContent = d.error || 'Adjustment failed.'; }
            });
          });
          body.querySelectorAll('[data-v-rc]').forEach((b) => {
            b.addEventListener('click', () => openRelayChat(b.dataset.vRc, 'vendor', b.dataset.vRcTitle));
          });
        }
      } else {
        const list = loadLocalOrders();
        body.innerHTML = `
          <div style="font-size:.72rem;color:#475569;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:7px 10px;margin-bottom:10px">
            🏦 Separate Ledger Buckets: <strong>VENDOR_ESCROW</strong>, <strong>PLATFORM_FEE</strong>, and <strong>DONATION_FUND</strong> never mix.
          </div>
          <div style="display:grid;gap:8px">
            ${list.map((o) => `
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px;font-size:.79rem">
                <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap">
                  <strong>${esc(o.title)} (${esc(o.id)})</strong>
                  <span style="font-weight:800;color:#065F46">${esc(o.status)}</span>
                </div>
                <div style="color:#475569;margin:3px 0">${esc(o.vendorName)} • Total: <strong>₹${o.settlement?.buyerTotalInr}</strong> (incl. delivery ₹${o.settlement?.deliveryFeeInr})</div>
                <div style="background:#ECFDF5;border-radius:8px;padding:6px 8px;margin-top:5px;font-weight:800;color:#065F46">🔐 Handover OTP: ${esc(o.handoverOtp || '----')} (share ONLY at delivery!)</div>
                <button type="button" data-open-rc="${esc(o.id)}" data-rc-title="${esc(o.title)}" style="margin-top:6px;border:1px solid #198754;background:#fff;color:#0F5132;border-radius:8px;padding:5px 10px;font-size:.74rem;font-weight:800;cursor:pointer">💬 Relay Chat via ScrapGenius</button>
              </div>`).join('') || '<div style="font-size:.82rem;color:#64748B">No local vendor orders yet. Browse Vendors or post an "I Need This!" request.</div>'}
          </div>
        `;
        body.querySelectorAll('[data-open-rc]').forEach((b) => {
          b.addEventListener('click', () => openRelayChat(b.dataset.openRc, 'customer', b.dataset.rcTitle));
        });
      }
    }

    wrap.querySelectorAll('.sgvh-tab').forEach((b) => {
      b.addEventListener('click', () => { activeTab = b.dataset.vhtab; renderTab(); });
    });
    renderTab();
  }

  // ---------- Developer Console Tab (#panel-vendors) ----------
  function mountDevTab() {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('panel-vendors');
    if (!panel) return;
    panel.innerHTML = `
      <div class="section-card">
        <div class="section-head">
          <div>
            <h2>🏪 Local Vendors, Reverse Demand &amp; Dual-Fee Control</h2>
            <p>Manual KYC approval, <strong>Private Shop GPS/Address (Admin-Only)</strong>, strike suspension, T+1 trusted tier &amp; separate ledger buckets.</p>
          </div>
          <button id="devVendLoadBtn" class="btn btn-primary btn-sm" type="button">🔄 Load Live Vendors</button>
        </div>
        <div id="devVendContent" style="font-size:.82rem;color:var(--muted)">Tap "Load Live Vendors" (uses your server-verified Developer PIN).</div>
      </div>
    `;
    panel.querySelector('#devVendLoadBtn')?.addEventListener('click', async () => {
      const box = panel.querySelector('#devVendContent');
      let pin = '';
      try { pin = sessionStorage.getItem('sg_dev_pin') || ''; } catch (_) {}
      if (!pin) pin = prompt('Enter Developer PIN:') || '';
      if (!pin) return;
      box.textContent = 'Loading from Render backend...';
      try {
        const res = await fetch(`${apiBase()}/api/dev/vendors`, { headers: { 'X-Dev-Pin': pin } });
        const d = await res.json();
        if (!res.ok || !d.ok) { box.textContent = `⚠️ ${d.error || res.status}`; return; }
        box.innerHTML = `
          <div class="kpi-grid" style="margin-bottom:10px">
            <div class="kpi-card"><span>Vendors</span><strong>${d.vendors.length}</strong></div>
            <div class="kpi-card"><span>Reverse Requests</span><strong>${d.requestsCount}</strong></div>
            <div class="kpi-card blue"><span>Escrow Bucket</span><strong>₹${d.ledgerBuckets.VENDOR_ESCROW}</strong></div>
            <div class="kpi-card amber"><span>Platform Fee Bucket</span><strong>₹${d.ledgerBuckets.PLATFORM_FEE}</strong></div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Shop</th><th>Type</th><th>Public Zone</th><th>🔒 Private Address / GPS (Admin Only)</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${d.vendors.map((v) => {
                  const pl = v.privateLocation || {};
                  const hasGps = Number.isFinite(Number(pl.lat)) && Number.isFinite(Number(pl.lng));
                  return `
                  <tr>
                    <td><strong>${esc(v.shopName)}</strong></td>
                    <td>${esc(v.category)}</td>
                    <td>${esc(v.area)}, ${esc(v.city)}</td>
                    <td style="font-size:.72rem;white-space:normal;min-width:170px">${esc(pl.address || v.address || '—')}${hasGps ? `<br/><a href="https://maps.google.com/?q=${pl.lat},${pl.lng}" target="_blank" rel="noopener noreferrer" style="color:#6EE7B7">📍 ${pl.lat}, ${pl.lng}</a>` : ''}</td>
                    <td>${esc(v.status)}${v.trustedTier ? ' • T+1' : ''} (${v.strikes || 0}⚠️)</td>
                    <td style="display:flex;gap:4px">
                      <button class="btn btn-primary btn-sm" data-vr-act="APPROVE" data-vr-id="${esc(v.id)}" type="button">Approve</button>
                      <button class="btn btn-danger btn-sm" data-vr-act="SUSPEND" data-vr-id="${esc(v.id)}" type="button">Suspend</button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
        box.querySelectorAll('[data-vr-act]').forEach((b) => {
          b.addEventListener('click', async () => {
            await fetch(`${apiBase()}/api/dev/vendors/review`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
              body: JSON.stringify({ vendorId: b.dataset.vrId, action: b.dataset.vrAct })
            });
            panel.querySelector('#devVendLoadBtn').click();
          });
        });
      } catch (_) {
        box.textContent = '⚠️ Backend unreachable.';
      }
    });
  }

  function injectMarketButton() {
    if (typeof document === 'undefined') return;
    if (/developer\.html|welcome\.html/i.test(window.location.pathname || '')) return;
    const market = document.getElementById('viewMarket');
    if (!market || document.getElementById('sgOpenVendorHubBtn')) return;
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 12px;';
    bar.innerHTML = `
      <button id="sgOpenVendorHubBtn" type="button" style="flex:1 1 200px;padding:10px 14px;border-radius:14px;border:1.5px solid #198754;background:linear-gradient(135deg,#0F5132,#198754);color:#fff;font-weight:800;font-size:.84rem;cursor:pointer;box-shadow:0 4px 12px rgba(25,135,84,.22)">🏪 Local Scrap Shops &amp; Nurseries • "I Need This!"</button>
    `;
    const grid = document.getElementById('marketGrid');
    if (grid && grid.parentNode) grid.parentNode.insertBefore(bar, grid);
    else market.prepend(bar);
    bar.querySelector('#sgOpenVendorHubBtn').addEventListener('click', () => openVendorHub('browse'));
  }

  if (typeof document !== 'undefined') {
    const boot = () => {
      if (/developer\.html/i.test(window.location.pathname || '')) mountDevTab();
      else injectMarketButton();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 260));
    else setTimeout(boot, 260);
  }

  return { openVendorHub, mountDevTab, injectMarketButton };
})();
