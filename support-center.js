/* ScrapGenius — Complaints & Feedback Centre with Audit & Rate Limits (v73)
 * Works seamlessly in BOTH:
 *   - User App (index.html): floating "💬 Help" button + Ticket form + Status tracker
 *   - Developer Console (developer.html): KPI Dashboard + Reply + Status controls + Audit trail
 * Anti-spam limits: max 3 tickets/day + 10-minute cooldown per user/device.
 */
(function () {
  'use strict';

  const KEY = 'sg_support_tickets_v1';
  const AUDIT_KEY = 'sg_support_audit_v1';
  const MAX_PER_DAY = 3;
  const COOLDOWN_MS = 10 * 60 * 1000;

  const CATEGORIES = [
    { id: 'payment', label: 'Payment / Escrow', urgent: true },
    { id: 'delivery', label: 'Delivery / Parcel', urgent: true },
    { id: 'audit', label: 'Photo Audit Issue', urgent: false },
    { id: 'bug', label: 'Bug / Error', urgent: false },
    { id: 'feedback', label: 'Idea / Feedback', urgent: false },
    { id: 'report', label: 'Report User', urgent: true }
  ];

  const STATUSES = ['OPEN', 'IN_REVIEW', 'RESOLVED', 'CLOSED'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadTickets() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (_) { return []; }
  }

  function saveTickets(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (_) {}
  }

  function appendAudit(event, ticketId, detail) {
    const logs = (() => { try { return JSON.parse(localStorage.getItem(AUDIT_KEY) || '[]'); } catch (_) { return []; } })();
    logs.unshift({ ts: new Date().toISOString(), event, ticketId, detail });
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(logs.slice(0, 200))); } catch (_) {}
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog('SUPPORT_' + event, `${ticketId}: ${detail}`, ticketId);
      }
    } catch (_) {}
  }

  function checkLimits() {
    const list = loadTickets();
    const today = new Date().toISOString().slice(0, 10);
    const todayCount = list.filter((t) => String(t.createdAt || '').slice(0, 10) === today).length;
    if (todayCount >= MAX_PER_DAY) {
      return { ok: false, error: `Daily limit reached (${MAX_PER_DAY}/${MAX_PER_DAY} tickets today). Please try tomorrow.` };
    }
    const latest = list[0];
    if (latest && latest.createdAt) {
      const elapsed = Date.now() - new Date(latest.createdAt).getTime();
      if (elapsed < COOLDOWN_MS) {
        const mins = Math.ceil((COOLDOWN_MS - elapsed) / 60000);
        return { ok: false, error: `Please wait ${mins} min before submitting another ticket.` };
      }
    }
    return { ok: true, remaining: MAX_PER_DAY - todayCount };
  }

  function submitTicket({ category, message, refId = '' }) {
    const lim = checkLimits();
    if (!lim.ok) return lim;
    const text = String(message || '').trim();
    if (text.length < 8) return { ok: false, error: 'Please write at least 8 characters describing your issue/idea.' };
    const cat = CATEGORIES.find((c) => c.id === category) || CATEGORIES[4];
    const id = 'TKT-' + Date.now().toString(36).toUpperCase().slice(-6);
    const ticket = {
      id,
      category: cat.id,
      categoryLabel: cat.label,
      urgent: cat.urgent,
      message: text.slice(0, 600),
      refId: String(refId || '').slice(0, 40),
      status: 'OPEN',
      devReply: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const list = loadTickets();
    list.unshift(ticket);
    saveTickets(list);
    appendAudit('CREATED', id, `${cat.label} ticket created`);
    return { ok: true, ticket };
  }

  function updateTicket(ticketId, { status, devReply }) {
    const list = loadTickets();
    const t = list.find((x) => x.id === ticketId);
    if (!t) return { ok: false, error: 'Ticket not found.' };
    if (status && STATUSES.includes(status)) t.status = status;
    if (typeof devReply === 'string') t.devReply = devReply.slice(0, 400);
    t.updatedAt = new Date().toISOString();
    saveTickets(list);
    appendAudit('UPDATED', ticketId, `Status=${t.status}${devReply ? ' (Reply sent)' : ''}`);
    return { ok: true, ticket: t };
  }

  // ---------- USER SIDE UI ----------
  function openUserModal() {
    const old = document.getElementById('sgSupportBackdrop');
    if (old) old.remove();
    const lim = checkLimits();
    const list = loadTickets();
    const wrap = document.createElement('div');
    wrap.id = 'sgSupportBackdrop';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.65);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:88vh;overflow:auto;background:#FFFDF8;color:#1F2421;border-radius:20px;padding:18px;box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="font-size:1.1rem;color:#1B6B4A">💬 Help, Complaints & Feedback</strong>
          <button id="sgSupClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 10px;font-size:0.78rem;color:#475569">
          Limits: <strong>Max ${MAX_PER_DAY}/day</strong> • 10 min cooldown • ${lim.ok ? `${lim.remaining} left today` : lim.error}
        </p>
        <select id="sgSupCat" style="width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;background:#fff;font-size:0.88rem">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select>
        <input id="sgSupRef" type="text" placeholder="Order / Item ID (optional)" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.85rem" />
        <textarea id="sgSupMsg" rows="3" placeholder="Explain your issue or feedback clearly..." style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem"></textarea>
        <button id="sgSupSubmit" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;cursor:pointer">Submit Ticket</button>
        <div id="sgSupOut" style="font-size:0.8rem;color:#1B6B4A;margin:8px 0;min-height:16px"></div>
        <hr style="border:none;border-top:1px solid #E2E8F0;margin:10px 0"/>
        <strong style="font-size:0.88rem;color:#1E293B">Your Recent Tickets (${list.length})</strong>
        <div id="sgSupList" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          ${list.length ? list.slice(0, 8).map((t) => `
            <div style="padding:9px 10px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8;font-size:0.78rem">
              <div style="display:flex;justify-content:space-between;gap:6px"><strong>${esc(t.id)} • ${esc(t.categoryLabel)}</strong><span style="font-weight:700;color:#0F766E">${esc(t.status)}</span></div>
              <div style="color:#334155;margin-top:4px">${esc(t.message)}</div>
              ${t.devReply ? `<div style="margin-top:5px;padding:6px 8px;border-radius:8px;background:#ECFDF5;color:#065F46"><strong>Reply:</strong> ${esc(t.devReply)}</div>` : ''}
            </div>
          `).join('') : '<div style="font-size:0.78rem;color:#64748B">No tickets yet.</div>'}
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgSupClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgSupSubmit').addEventListener('click', () => {
      const r = submitTicket({
        category: document.getElementById('sgSupCat').value,
        refId: document.getElementById('sgSupRef').value,
        message: document.getElementById('sgSupMsg').value
      });
      const out = document.getElementById('sgSupOut');
      if (!r.ok) {
        out.style.color = '#DC2626';
        out.textContent = r.error;
        return;
      }
      out.style.color = '#1B6B4A';
      out.textContent = `✅ Submitted! Ticket ID: ${r.ticket.id}`;
      setTimeout(() => openUserModal(), 700);
    });
  }

  function mountUserFab() {
    if (document.getElementById('sgSupportFab')) return;
    const btn = document.createElement('button');
    btn.id = 'sgSupportFab';
    btn.type = 'button';
    btn.textContent = '💬 Help';
    btn.style.cssText = 'position:fixed;left:10px;bottom:72px;z-index:40;padding:7px 11px;border-radius:999px;background:#0F172A;color:#fff;border:2px solid #FFFDF8;font-size:0.72rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(15,23,42,0.28);';
    btn.addEventListener('click', openUserModal);
    document.body.appendChild(btn);
  }

  // ---------- DEVELOPER SIDE DASHBOARD ----------
  function mountDevDashboard() {
    if (document.getElementById('sgDevSupportPanel')) return;
    const host = document.getElementById('panel-audit') || document.querySelector('main') || document.body;
    const list = loadTickets();
    const openCnt = list.filter((t) => t.status === 'OPEN').length;
    const revCnt = list.filter((t) => t.status === 'IN_REVIEW').length;
    const resCnt = list.filter((t) => t.status === 'RESOLVED' || t.status === 'CLOSED').length;
    const urgCnt = list.filter((t) => t.urgent && t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;

    const panel = document.createElement('section');
    panel.id = 'sgDevSupportPanel';
    panel.style.cssText = 'margin:16px 0;padding:16px;border-radius:16px;background:#0f1d18;border:1px solid rgba(52,211,153,0.28);color:#ECFDF5;box-sizing:border-box;';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1rem">💬 Complaints & Feedback Centre (Audited)</strong>
        <span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;background:#065F46;color:#A7F3D0;font-weight:700">v73 LIVE</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px;text-align:center">
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#60A5FA">${openCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Open</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#FBBF24">${revCnt}</div><div style="font-size:0.68rem;color:#94A3B8">In Review</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#34D399">${resCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Resolved</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#F87171">${urgCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Urgent</div></div>
      </div>
      <div id="sgDevTicketsBox" style="display:flex;flex-direction:column;gap:8px">
        ${list.length ? list.slice(0, 15).map((t) => `
          <div style="padding:10px;border-radius:12px;background:#12251e;border:1px solid ${t.urgent ? 'rgba(248,113,113,0.45)' : 'rgba(148,163,184,0.16)'};font-size:0.78rem">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px">
              <strong>${esc(t.id)} • ${esc(t.categoryLabel)} ${t.urgent ? '🚨' : ''}</strong>
              <select data-tkt-status="${esc(t.id)}" style="background:#09120e;color:#E2E8F0;border:1px solid #334155;border-radius:6px;padding:2px 6px;font-size:0.74rem">
                ${STATUSES.map((s) => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            <div style="color:#CBD5E1;margin-bottom:6px">${esc(t.message)}</div>
            <div style="display:flex;gap:6px">
              <input data-tkt-reply="${esc(t.id)}" type="text" value="${esc(t.devReply)}" placeholder="Write developer reply..." style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#09120e;color:#F8FAFC;font-size:0.76rem" />
              <button data-tkt-save="${esc(t.id)}" type="button" style="padding:6px 10px;border-radius:8px;border:none;background:#10B981;color:#052E16;font-weight:700;font-size:0.74rem;cursor:pointer">Save</button>
            </div>
          </div>
        `).join('') : '<div style="font-size:0.8rem;color:#94A3B8">No user complaints or feedback tickets yet.</div>'}
      </div>
    `;
    host.appendChild(panel);

    panel.querySelectorAll('button[data-tkt-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tkt-save');
        const st = panel.querySelector(`select[data-tkt-status="${id}"]`).value;
        const rep = panel.querySelector(`input[data-tkt-reply="${id}"]`).value;
        updateTicket(id, { status: st, devReply: rep });
        btn.textContent = 'Saved ✅';
        setTimeout(() => { btn.textContent = 'Save'; }, 1200);
      });
    });
  }

  window.SG_SUPPORT = {
    CATEGORIES,
    STATUSES,
    MAX_PER_DAY,
    checkLimits,
    submitTicket,
    updateTicket,
    loadTickets,
    openUserModal,
    mountDevDashboard
  };

  const isDevPage = /developer\.html/i.test(window.location.pathname || '');
  const init = () => (isDevPage ? mountDevDashboard() : mountUserFab());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 350));
  } else {
    setTimeout(init, 350);
  }
})();
