/* ScrapGenius — In-App Notification Center (v74)
 * Clean, calm 🔔 bell drawer uniting:
 *   - Developer Announcements (from SG_DEV_ADV)
 *   - Support Ticket Replies (from SG_SUPPORT)
 *   - Daily Eco Reminders
 * Unread count badge, Mark All Read, mobile-first.
 */
(function () {
  'use strict';

  const READ_KEY = 'sg_notify_read_v1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadRead() {
    try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch (_) { return new Set(); }
  }

  function saveRead(set) {
    try { localStorage.setItem(READ_KEY, JSON.stringify(Array.from(set).slice(-200))); } catch (_) {}
  }

  function collectItems() {
    const items = [];
    // 1. Support ticket replies
    try {
      const tickets = JSON.parse(localStorage.getItem('sg_support_tickets_v1') || '[]');
      for (const t of tickets) {
        if (t && t.devReply) {
          items.push({
            id: 'tkt-' + t.id + '-' + String(t.updatedAt || ''),
            icon: '💬',
            title: `Ticket ${t.id} Reply`,
            body: t.devReply,
            ts: t.updatedAt || t.createdAt
          });
        }
      }
    } catch (_) {}
    // 2. Developer announcements
    try {
      const anns = JSON.parse(localStorage.getItem('sg_dev_announcements_v1') || '[]');
      for (const a of anns.slice(0, 5)) {
        items.push({
          id: 'ann-' + String(a.ts || a.text),
          icon: '📣',
          title: `Announcement (${String(a.target || 'all').toUpperCase()})`,
          body: a.text || '',
          ts: a.ts
        });
      }
    } catch (_) {}
    // 3. Always-helpful eco welcome/reminder if empty
    if (!items.length) {
      items.push({
        id: 'welcome-tip-v74',
        icon: '🌱',
        title: 'ScrapGenius Tip',
        body: 'Snap 1 waste item today to unlock your DIY idea & daily Eco streak!',
        ts: new Date().toISOString()
      });
    }
    return items.slice(0, 20);
  }

  function getUnreadCount() {
    const read = loadRead();
    return collectItems().filter((i) => !read.has(i.id)).length;
  }

  function markAllRead() {
    const read = loadRead();
    collectItems().forEach((i) => read.add(i.id));
    saveRead(read);
    updateBadge();
  }

  function updateBadge() {
    const badge = document.getElementById('sgNotifyBadge');
    if (!badge) return;
    const n = getUnreadCount();
    badge.textContent = n > 9 ? '9+' : String(n);
    badge.hidden = n <= 0;
  }

  function openDrawer() {
    const old = document.getElementById('sgNotifyBackdrop');
    if (old) old.remove();
    const read = loadRead();
    const items = collectItems();
    const wrap = document.createElement('div');
    wrap.id = 'sgNotifyBackdrop';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.58);display:flex;align-items:flex-start;justify-content:center;padding:58px 14px 14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:400px;max-height:78vh;overflow:auto;background:#FFFDF8;color:#1F2421;border-radius:18px;padding:16px;box-sizing:border-box;box-shadow:0 18px 40px rgba(0,0,0,0.25)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">
          <strong style="font-size:1rem;color:#1B6B4A">🔔 Notifications</strong>
          <div style="display:flex;gap:6px">
            <button id="sgNotifyReadAll" type="button" style="border:1px solid #C9D3CE;background:#fff;color:#1B6B4A;border-radius:8px;padding:4px 9px;font-size:0.74rem;font-weight:700;cursor:pointer">Mark all read</button>
            <button id="sgNotifyClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${items.map((it) => `
            <div style="padding:10px 11px;border-radius:12px;background:${read.has(it.id) ? '#F8FAFC' : '#ECFDF5'};border:1px solid ${read.has(it.id) ? '#E2E8F0' : 'rgba(27,107,74,0.25)'}">
              <div style="font-size:0.86rem;font-weight:700;color:#0F172A">${it.icon} ${esc(it.title)}</div>
              <div style="font-size:0.8rem;color:#475569;margin-top:3px;line-height:1.35">${esc(it.body)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgNotifyClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgNotifyReadAll').addEventListener('click', () => {
      markAllRead();
      openDrawer();
    });
  }

  function mountBell() {
    if (document.getElementById('sgNotifyBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'sgNotifyBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Notifications');
    btn.style.cssText = 'position:fixed;left:10px;bottom:112px;z-index:45;width:36px;height:36px;border-radius:999px;background:#FFFDF8;color:#1B6B4A;border:1px solid rgba(27,107,74,0.28);font-size:0.95rem;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.16);display:flex;align-items:center;justify-content:center;';
    btn.innerHTML = `🔔<span id="sgNotifyBadge" hidden style="position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#EF4444;color:#fff;font-size:0.65rem;font-weight:800;display:flex;align-items:center;justify-content:center;">0</span>`;
    btn.addEventListener('click', openDrawer);
    document.body.appendChild(btn);
    updateBadge();
  }

  window.SG_NOTIFY = { openDrawer, markAllRead, getUnreadCount, updateBadge };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountBell, 300));
  } else {
    setTimeout(mountBell, 300);
  }
})();
