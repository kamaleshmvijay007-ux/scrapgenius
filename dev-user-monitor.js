/* ScrapGenius Developer Console — Single User 360° Monitor & Control Drawer (v71)
 * Adds:
 *   1. Live Search bar (Name / Email / Phone / ID)
 *   2. Single User 360° Drawer with 1-tap actions (Freeze/Unfreeze, -1 Lv, -5 Lv, Reset, Notice, JSON Export)
 *   3. Live Risk & AI Alert Strip (pulls from SG_PAY_GUARD / SG_MONITOR)
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadUsers() {
    const found = [];
    const seen = new Set();
    try {
      const raw = JSON.parse(localStorage.getItem('sg_auth_users_v1') || '[]');
      const arr = Array.isArray(raw) ? raw : Object.values(raw || {});
      for (const u of arr) {
        if (!u) continue;
        const id = u.id || u.email || u.phone || u.name || 'user';
        if (seen.has(id)) continue;
        seen.add(id);
        found.push({
          id,
          name: u.name || u.displayName || 'Eco User',
          email: u.email || '—',
          phone: u.phone || '—',
          plan: u.plan || 'free',
          level: Number(u.level || 1),
          xp: Number(u.xp || 0),
          frozen: !!u.frozen
        });
      }
    } catch (_) {}
    if (!found.length) {
      found.push({
        id: 'local-active-user',
        name: 'Active Local User',
        email: 'device@local',
        phone: '—',
        plan: 'free',
        level: 1,
        xp: 0,
        frozen: false
      });
    }
    return found;
  }

  function loadAlerts() {
    const alerts = [];
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.loadAudit === 'function') {
        const logs = window.SG_PAY_GUARD.loadAudit().slice(0, 5);
        for (const l of logs) {
          if (/BLOCK|FAIL|TAMPER|HOLD|DUP/i.test(l.type || '')) {
            alerts.push({ tag: 'PAYMENT', msg: `${l.type}: ${l.message || l.orderId || ''}` });
          }
        }
      }
    } catch (_) {}
    try {
      if (window.SG_MONITOR && typeof window.SG_MONITOR.getLogs === 'function') {
        const mlogs = window.SG_MONITOR.getLogs().slice(0, 5);
        for (const l of mlogs) {
          if (/BLOCK|FREEZE|CAP|LIMIT/i.test(String(l.type || l.action || ''))) {
            alerts.push({ tag: 'AI', msg: `${l.type || l.action}: ${l.detail || l.reason || ''}` });
          }
        }
      }
    } catch (_) {}
    return alerts;
  }

  function exportUserJson(u) {
    const blob = new Blob([JSON.stringify(u, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scrapgenius-user-${String(u.id).replace(/[^a-z0-9_-]/gi, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openUserDrawer(u) {
    const old = document.getElementById('sgDevUserDrawer');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'sgDevUserDrawer';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.68);display:flex;align-items:center;justify-content:center;padding:16px;';
    wrap.innerHTML = `
      <div style="width:100%;max-width:440px;background:#111d18;color:#ECFDF5;border:1px solid rgba(52,211,153,0.35);border-radius:18px;padding:18px;box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <strong style="font-size:1.05rem">🔍 ${esc(u.name)}</strong>
          <button id="sgDevDrawerClose" type="button" style="background:transparent;border:1px solid #334155;color:#E2E8F0;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button>
        </div>
        <div style="font-size:0.82rem;color:#94A3B8;margin-bottom:12px;line-height:1.5">
          <div>ID: <strong style="color:#E2E8F0">${esc(u.id)}</strong></div>
          <div>Email: ${esc(u.email)} • Phone: ${esc(u.phone)}</div>
          <div>Level: <strong style="color:#34D399">Lv.${u.level}</strong> • XP: <strong>${u.xp}</strong> • Plan: <strong style="text-transform:uppercase">${esc(u.plan)}</strong></div>
          <div>Status: <strong style="color:${u.frozen ? '#F87171' : '#34D399'}">${u.frozen ? 'FROZEN 🧊' : 'ACTIVE ✅'}</strong></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px">
          <button id="sgActFreeze" type="button" style="padding:9px;border-radius:10px;border:none;background:${u.frozen ? '#10B981' : '#EF4444'};color:#fff;font-weight:700;cursor:pointer">
            ${u.frozen ? 'Unfreeze Account' : 'Freeze Account'}
          </button>
          <button id="sgActNotice" type="button" style="padding:9px;border-radius:10px;border:none;background:#3B82F6;color:#fff;font-weight:700;cursor:pointer">
            Send Direct Notice
          </button>
          <button id="sgActLvDown1" type="button" style="padding:9px;border-radius:10px;border:1px solid #475569;background:#1E293B;color:#F8FAFC;font-weight:600;cursor:pointer">-1 Level</button>
          <button id="sgActLvDown5" type="button" style="padding:9px;border-radius:10px;border:1px solid #475569;background:#1E293B;color:#F8FAFC;font-weight:600;cursor:pointer">-5 Levels</button>
          <button id="sgActReset" type="button" style="padding:9px;border-radius:10px;border:1px solid #7F1D1D;background:#450A0A;color:#FCA5A5;font-weight:700;cursor:pointer">Reset Account</button>
          <button id="sgActExport" type="button" style="padding:9px;border-radius:10px;border:1px solid #0F766E;background:#134E4A;color:#CCFBF1;font-weight:700;cursor:pointer">Export JSON</button>
        </div>
        <div id="sgDevDrawerMsg" style="font-size:0.78rem;color:#FCD34D;min-height:16px"></div>
      </div>
    `;
    document.body.appendChild(wrap);

    const msg = (t) => { const el = document.getElementById('sgDevDrawerMsg'); if (el) el.textContent = t; };
    document.getElementById('sgDevDrawerClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgActExport').addEventListener('click', () => { exportUserJson(u); msg('✅ User JSON exported.'); });
    document.getElementById('sgActFreeze').addEventListener('click', () => {
      try {
        if (window.SG_DEV_CTRL && typeof window.SG_DEV_CTRL.setUserFrozen === 'function') {
          window.SG_DEV_CTRL.setUserFrozen(u.id, !u.frozen);
        }
      } catch (_) {}
      u.frozen = !u.frozen;
      msg(u.frozen ? '🧊 Account freeze command queued.' : '✅ Account unfrozen.');
    });
    document.getElementById('sgActLvDown1').addEventListener('click', () => {
      try {
        if (window.SG_DEV_CTRL && typeof window.SG_DEV_CTRL.adjustUserLevel === 'function') {
          window.SG_DEV_CTRL.adjustUserLevel(u.id, -1);
        }
      } catch (_) {}
      msg('⬇️ -1 Level command queued for ' + u.name);
    });
    document.getElementById('sgActLvDown5').addEventListener('click', () => {
      try {
        if (window.SG_DEV_CTRL && typeof window.SG_DEV_CTRL.adjustUserLevel === 'function') {
          window.SG_DEV_CTRL.adjustUserLevel(u.id, -5);
        }
      } catch (_) {}
      msg('⬇️ -5 Levels command queued for ' + u.name);
    });
    document.getElementById('sgActReset').addEventListener('click', () => {
      try {
        if (window.SG_DEV_CTRL && typeof window.SG_DEV_CTRL.resetUser === 'function') {
          window.SG_DEV_CTRL.resetUser(u.id);
        }
      } catch (_) {}
      msg('🔄 Reset command queued for ' + u.name);
    });
    document.getElementById('sgActNotice').addEventListener('click', () => {
      try {
        localStorage.setItem('sg_direct_notice_' + u.id, JSON.stringify({ ts: Date.now(), text: 'Developer Notice: Please follow Eco & Photo Audit rules.' }));
      } catch (_) {}
      msg('📨 Direct warning notice saved for ' + u.name);
    });
  }

  function mountPanel() {
    if (document.getElementById('sgDevUserMonitorPanel')) return;
    const host = document.getElementById('panel-users') || document.querySelector('main') || document.body;
    const alerts = loadAlerts();
    const panel = document.createElement('section');
    panel.id = 'sgDevUserMonitorPanel';
    panel.style.cssText = 'margin:16px 0;padding:16px;border-radius:16px;background:#0f1f19;border:1px solid rgba(52,211,153,0.28);color:#ECFDF5;box-sizing:border-box;';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1rem">🔍 Single User 360° Monitor & Search</strong>
        <span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;background:#065F46;color:#A7F3D0;font-weight:700">v71 LIVE</span>
      </div>
      ${alerts.length ? `
        <div style="margin-bottom:10px;padding:9px 11px;border-radius:10px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.4);font-size:0.78rem;color:#FECACA">
          <strong>🚨 Live Risk Alerts (${alerts.length}):</strong> ${esc(alerts[0].tag)} — ${esc(alerts[0].msg)}
        </div>
      ` : ''}
      <input id="sgDevUserSearch" type="search" placeholder="Search Name, Email, Phone or ID..." style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#0b1411;color:#F8FAFC;font-size:0.88rem;margin-bottom:10px" />
      <div id="sgDevUserResults" style="display:flex;flex-direction:column;gap:8px"></div>
    `;
    host.prepend(panel);

    const renderList = (q) => {
      const box = document.getElementById('sgDevUserResults');
      if (!box) return;
      const needle = String(q || '').toLowerCase().trim();
      const users = loadUsers().filter((u) => {
        if (!needle) return true;
        return [u.name, u.email, u.phone, u.id].some((v) => String(v || '').toLowerCase().includes(needle));
      }).slice(0, 12);
      if (!users.length) {
        box.innerHTML = `<div style="font-size:0.82rem;color:#94A3B8">No matching users found.</div>`;
        return;
      }
      box.innerHTML = users.map((u, i) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-radius:10px;background:#13261f;border:1px solid rgba(148,163,184,0.16)">
          <div style="min-width:0">
            <div style="font-weight:700;font-size:0.88rem">${esc(u.name)} <span style="color:#34D399;font-size:0.75rem">Lv.${u.level}</span></div>
            <div style="font-size:0.74rem;color:#94A3B8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(u.email)} • ${esc(u.plan.toUpperCase())}</div>
          </div>
          <button data-u-idx="${i}" type="button" style="flex-shrink:0;padding:6px 11px;border-radius:8px;border:none;background:#10B981;color:#052E16;font-weight:700;font-size:0.78rem;cursor:pointer">Manage</button>
        </div>
      `).join('');
      box.querySelectorAll('button[data-u-idx]').forEach((btn) => {
        btn.addEventListener('click', () => openUserDrawer(users[Number(btn.getAttribute('data-u-idx'))]));
      });
    };

    document.getElementById('sgDevUserSearch').addEventListener('input', (e) => renderList(e.target.value));
    renderList('');
  }

  window.SG_DEV_MONITOR = { mountPanel, openUserDrawer, loadUsers };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountPanel, 250));
  } else {
    setTimeout(mountPanel, 250);
  }
})();
