/* ScrapGenius Developer Console — Single-Screen Live Relay Command Dashboard (v75)
 * Unifies live backend health pulses, 6 KPI cards, color-coded activity stream,
 * and quick command shortcuts into one dark-themed command center at the top of developer.html.
 */
(function () {
  'use strict';

  const REFRESH_MS = 15000;
  let timerId = null;
  let paused = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function collectRelayFeed() {
    const events = [];
    // Payment & Guard audit logs
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.loadAudit === 'function') {
        for (const l of window.SG_PAY_GUARD.loadAudit().slice(0, 8)) {
          const isAlert = /BLOCK|FAIL|TAMPER|DUP|HOLD/i.test(l.type || '');
          events.push({
            tag: isAlert ? 'ALERT' : 'ORDER',
            color: isAlert ? '#EF4444' : '#10B981',
            ts: l.ts || new Date().toISOString(),
            text: `${l.type || 'EVENT'}: ${l.message || l.orderId || ''}`
          });
        }
      }
    } catch (_) {}
    // Support tickets
    try {
      const tickets = JSON.parse(localStorage.getItem('sg_support_tickets_v1') || '[]');
      for (const t of tickets.slice(0, 6)) {
        events.push({
          tag: t.urgent ? 'URGENT' : 'SUPPORT',
          color: t.urgent ? '#F97316' : '#FBBF24',
          ts: t.updatedAt || t.createdAt || new Date().toISOString(),
          text: `${t.id} (${t.status}): ${String(t.message || '').slice(0, 70)}`
        });
      }
    } catch (_) {}
    // AI monitor logs
    try {
      if (window.SG_MONITOR && typeof window.SG_MONITOR.getLogs === 'function') {
        for (const m of window.SG_MONITOR.getLogs().slice(0, 6)) {
          events.push({
            tag: 'AI',
            color: '#60A5FA',
            ts: m.ts || new Date().toISOString(),
            text: `${m.type || m.action || 'AI'}: ${m.detail || m.reason || ''}`
          });
        }
      }
    } catch (_) {}
    events.sort((a, b) => (b.ts > a.ts ? 1 : -1));
    return events.slice(0, 12);
  }

  function exportSnapshot(lastHealth) {
    const snap = {
      exportedAt: new Date().toISOString(),
      health: lastHealth || null,
      tickets: (() => { try { return JSON.parse(localStorage.getItem('sg_support_tickets_v1') || '[]'); } catch (_) { return []; } })(),
      relayFeed: collectRelayFeed()
    };
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scrapgenius-relay-snapshot-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function mountRelay() {
    if (document.getElementById('sgDevRelay')) return;
    const host = document.querySelector('main') || document.body;
    let lastHealth = null;

    const sec = document.createElement('section');
    sec.id = 'sgDevRelay';
    sec.style.cssText = 'margin:0 0 18px;padding:16px;border-radius:18px;background:linear-gradient(145deg,#08110e,#0e1f19);border:1px solid rgba(52,211,153,0.38);color:#ECFDF5;box-sizing:border-box;box-shadow:0 12px 30px rgba(0,0,0,0.28);';
    sec.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="width:10px;height:10px;border-radius:999px;background:#10B981;display:inline-block"></span>
          <strong style="font-size:1.05rem">Live Relay Command Center</strong>
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          <span id="sgRelayLatency" style="font-size:0.72rem;color:#94A3B8">Checking...</span>
          <button id="sgRelayPause" type="button" style="padding:4px 9px;border-radius:8px;border:1px solid #334155;background:#0b1511;color:#E2E8F0;font-size:0.72rem;cursor:pointer">Pause</button>
          <button id="sgRelaySync" type="button" style="padding:4px 10px;border-radius:8px;border:none;background:#10B981;color:#052E16;font-weight:700;font-size:0.72rem;cursor:pointer">↻ Sync</button>
        </div>
      </div>

      <div id="sgRelayPulses" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;font-size:0.72rem">
        <span style="padding:4px 9px;border-radius:999px;background:#11231c;color:#94A3B8">API: …</span>
        <span style="padding:4px 9px;border-radius:999px;background:#11231c;color:#94A3B8">DB: …</span>
        <span style="padding:4px 9px;border-radius:999px;background:#11231c;color:#94A3B8">Vision: …</span>
        <span style="padding:4px 9px;border-radius:999px;background:#11231c;color:#94A3B8">Pay: …</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px;text-align:center">
        <div style="background:#0a1612;padding:9px;border-radius:10px;border:1px solid rgba(148,163,184,0.12)"><div id="sgKpiOrders" style="font-size:1.15rem;font-weight:800;color:#34D399">0</div><div style="font-size:0.68rem;color:#94A3B8">Backend Orders</div></div>
        <div style="background:#0a1612;padding:9px;border-radius:10px;border:1px solid rgba(148,163,184,0.12)"><div id="sgKpiTickets" style="font-size:1.15rem;font-weight:800;color:#FBBF24">0</div><div style="font-size:0.68rem;color:#94A3B8">Open Tickets</div></div>
        <div style="background:#0a1612;padding:9px;border-radius:10px;border:1px solid rgba(148,163,184,0.12)"><div id="sgKpiAlerts" style="font-size:1.15rem;font-weight:800;color:#F87171">0</div><div style="font-size:0.68rem;color:#94A3B8">Live Alerts</div></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">
        <div style="background:#0a1612;border-radius:12px;padding:10px;border:1px solid rgba(148,163,184,0.14)">
          <strong style="display:block;font-size:0.82rem;margin-bottom:6px;color:#A7F3D0">Unified Live Stream</strong>
          <div id="sgRelayFeed" style="display:flex;flex-direction:column;gap:5px;max-height:190px;overflow:auto;font-size:0.74rem"></div>
        </div>
        <div style="background:#0a1612;border-radius:12px;padding:10px;border:1px solid rgba(148,163,184,0.14);display:flex;flex-direction:column;gap:7px">
          <strong style="font-size:0.82rem;color:#A7F3D0">Quick Command Shortcuts</strong>
          <button id="sgJumpUsers" type="button" style="padding:8px;border-radius:8px;border:1px solid #334155;background:#11231c;color:#ECFDF5;font-size:0.78rem;font-weight:600;cursor:pointer;text-align:left">🔍 Single User 360° Search</button>
          <button id="sgJumpTickets" type="button" style="padding:8px;border-radius:8px;border:1px solid #334155;background:#11231c;color:#ECFDF5;font-size:0.78rem;font-weight:600;cursor:pointer;text-align:left">💬 Complaints & Feedback Tickets</button>
          <button id="sgJumpSuite" type="button" style="padding:8px;border-radius:8px;border:1px solid #334155;background:#11231c;color:#ECFDF5;font-size:0.78rem;font-weight:600;cursor:pointer;text-align:left">⚡ Disputes, RBAC & CSV Report</button>
          <button id="sgRelayExport" type="button" style="padding:8px;border-radius:8px;border:none;background:#0F766E;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer;text-align:left">📦 Export Full Snapshot (JSON)</button>
        </div>
      </div>
    `;
    host.prepend(sec);

    const refresh = async () => {
      // Feed & local KPIs
      const feed = collectRelayFeed();
      const tickets = (() => { try { return JSON.parse(localStorage.getItem('sg_support_tickets_v1') || '[]'); } catch (_) { return []; } })();
      const openT = tickets.filter((t) => t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;
      const alertsN = feed.filter((e) => e.tag === 'ALERT' || e.tag === 'URGENT').length;
      document.getElementById('sgKpiTickets').textContent = String(openT);
      document.getElementById('sgKpiAlerts').textContent = String(alertsN);
      const feedBox = document.getElementById('sgRelayFeed');
      feedBox.innerHTML = feed.length
        ? feed.map((e) => `<div style="padding:4px 6px;border-radius:6px;background:#10221b;border-left:3px solid ${e.color}"><strong style="color:${e.color}">[${e.tag}]</strong> ${esc(e.text)}</div>`).join('')
        : '<div style="color:#64748B">No events yet — live stream is ready.</div>';

      // Backend /health pulse
      const t0 = Date.now();
      try {
        const res = await fetch(`${apiBase()}/health`, { cache: 'no-store' });
        const h = await res.json();
        lastHealth = h;
        const ms = Date.now() - t0;
        document.getElementById('sgRelayLatency').textContent = `Live • ${ms}ms`;
        document.getElementById('sgKpiOrders').textContent = String(h.ordersCount || 0);
        const pill = (label, ok) => `<span style="padding:4px 9px;border-radius:999px;background:${ok ? 'rgba(16,185,129,0.18)' : 'rgba(245,158,11,0.18)'};color:${ok ? '#6EE7B7' : '#FCD34D'};font-weight:700">${ok ? '🟢' : '🟡'} ${esc(label)}</span>`;
        document.getElementById('sgRelayPulses').innerHTML = [
          pill(`API: ${h.ok ? 'Online' : 'Err'}`, !!h.ok),
          pill(`DB: ${h.dbMode || 'memory'}`, h.dbMode === 'supabase'),
          pill(`Vision: ${h.visionMode || 'edge'}`, h.visionMode === 'gemini-flash'),
          pill(`Pay: ${h.paymentMode || 'sandbox'}`, h.paymentMode === 'live-razorpay')
        ].join('');
      } catch (_) {
        document.getElementById('sgRelayLatency').textContent = 'Offline / Sleeping';
      }
    };

    document.getElementById('sgRelaySync').addEventListener('click', refresh);
    document.getElementById('sgRelayPause').addEventListener('click', (e) => {
      paused = !paused;
      e.target.textContent = paused ? 'Resume' : 'Pause';
    });
    document.getElementById('sgRelayExport').addEventListener('click', () => exportSnapshot(lastHealth));
    const jumpToTab = (tabName, elId) => {
      document.querySelector(`.dev-tab[data-tab="${tabName}"]`)?.click();
      setTimeout(() => document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    };
    document.getElementById('sgJumpUsers').addEventListener('click', () => jumpToTab('users', 'sgDevUserMonitorPanel'));
    document.getElementById('sgJumpTickets').addEventListener('click', () => jumpToTab('audit', 'sgDevSupportPanel'));
    document.getElementById('sgJumpSuite').addEventListener('click', () => jumpToTab('controls', 'sgDevAdvSuite'));

    refresh();
    timerId = setInterval(() => { if (!paused) refresh(); }, REFRESH_MS);
  }

  window.SG_DEV_RELAY = { mountRelay };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountRelay, 450));
  } else {
    setTimeout(mountRelay, 450);
  }
})();
