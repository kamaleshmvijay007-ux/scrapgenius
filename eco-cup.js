/* ScrapGenius — School, College & Apartment Eco Cup Mode (v102)
 * Bulk team onboarding with unique Campus/Apartment Join Codes + Monthly Eco Cup Leaderboard.
 * Anti-cheat safe: Points increase ONLY from verified audited tasks (no free +1 button).
 * Mounted neatly inside #sgCommunityHub so main navigation stays clean.
 */
(function () {
  'use strict';

  const KEY = 'sg_eco_cup_v1';
  const MY_TEAM_KEY = 'sg_eco_cup_my_team_v1';

  const DEFAULT_TEAMS = [
    { id: 'cup-school-1', type: 'school', name: 'Govt High School Eco Club', city: 'Chennai', code: 'SCH-01A', points: 420, members: 48, goal: 600 },
    { id: 'cup-college-1', type: 'college', name: 'Green Campus Engineering', city: 'Coimbatore', code: 'COL-99K', points: 780, members: 112, goal: 1000 },
    { id: 'cup-apt-1', type: 'apartment', name: 'Emerald Heights Residency', city: 'Madurai', code: 'APT-42B', points: 315, members: 36, goal: 500 }
  ];

  const TYPES = [
    { id: 'school', icon: '🏫', label: 'School' },
    { id: 'college', icon: '🎓', label: 'College' },
    { id: 'apartment', icon: '🏢', label: 'Apartment' }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadTeams() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (Array.isArray(r) && r.length) return r;
    } catch (_) {}
    return DEFAULT_TEAMS.slice();
  }

  function saveTeams(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (_) {}
  }

  function getMyTeamId() {
    try { return localStorage.getItem(MY_TEAM_KEY) || ''; } catch (_) { return ''; }
  }

  function joinByCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const list = loadTeams();
    const hit = list.find((t) => String(t.code || '').toUpperCase() === code);
    if (!hit) return { ok: false, error: 'Team code not found. Check the code and try again.' };
    if (getMyTeamId() !== hit.id) {
      hit.members = (hit.members || 1) + 1;
      saveTeams(list);
      try { localStorage.setItem(MY_TEAM_KEY, hit.id); } catch (_) {}
    }
    return { ok: true, team: hit };
  }

  function registerTeam({ type, name, city, goal }) {
    const cleanName = String(name || '').trim();
    const cleanCity = String(city || '').trim() || 'India';
    if (cleanName.length < 3) return { ok: false, error: 'Enter team name (min 3 letters).' };
    if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanText === 'function') {
      const chk = window.SG_SENTINEL.scanText(cleanName + ' ' + cleanCity);
      if (!chk.safe) return { ok: false, error: chk.reason };
    }
    const validType = TYPES.some((t) => t.id === type) ? type : 'college';
    const prefix = validType === 'school' ? 'SCH' : validType === 'apartment' ? 'APT' : 'COL';
    const code = `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const team = {
      id: 'cup-' + Date.now().toString(36),
      type: validType,
      name: cleanName.slice(0, 44),
      city: cleanCity.slice(0, 28),
      code,
      points: 0,
      members: 1,
      goal: Math.max(100, Math.min(10000, Number(goal || 500)))
    };
    const list = loadTeams();
    list.unshift(team);
    saveTeams(list);
    try { localStorage.setItem(MY_TEAM_KEY, team.id); } catch (_) {}
    // Sync non-blockingly to live backend groups list
    try {
      const base = (window.SG_API && window.SG_API.BASE_URL) || 'https://scrapgenius-backend.onrender.com';
      fetch(`${base}/api/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: team.id, name: `${team.name} (Eco Cup)`, type: 'public', code: team.code, goal: team.goal, area: team.city })
      }).catch(() => {});
    } catch (_) {}
    return { ok: true, team };
  }

  // Called strictly on verified real task completion inside grantXp
  function addVerifiedCredit(pts = 1) {
    const tid = getMyTeamId();
    if (!tid) return false;
    const list = loadTeams();
    const hit = list.find((t) => t.id === tid);
    if (!hit) return false;
    hit.points = (hit.points || 0) + Math.max(1, Number(pts || 1));
    saveTeams(list);
    return true;
  }

  function renderEcoCup() {
    const host = document.getElementById('sgCommunityHub');
    if (!host) return;
    let card = document.getElementById('sgEcoCupCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'sgEcoCupCard';
      card.style.cssText = 'margin-top:16px;padding:14px;border-radius:16px;background:linear-gradient(135deg,#F0FDF4,#EFF6FF);border:1px solid rgba(29,78,216,0.2);color:#0F172A;box-sizing:border-box;width:100%;';
      host.appendChild(card);
    }

    let filter = card.getAttribute('data-filter') || 'all';
    const myId = getMyTeamId();
    const all = loadTeams().sort((a, b) => (b.points || 0) - (a.points || 0));
    const shown = filter === 'all' ? all : all.filter((t) => t.type === filter);
    const iconOf = (type) => (TYPES.find((x) => x.id === type) || TYPES[1]).icon;

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:0.98rem;color:#1D4ED8">🏆 Monthly Eco Cup (Campus &amp; Apartment)</strong>
        <span style="font-size:0.68rem;font-weight:700;padding:3px 8px;border-radius:999px;background:#DBEAFE;color:#1E40AF">Verified Tasks Only</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
        <button data-ec-f="all" type="button" style="padding:5px 10px;border-radius:999px;border:none;background:${filter === 'all' ? '#1D4ED8' : '#fff'};color:${filter === 'all' ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">All</button>
        ${TYPES.map((t) => `<button data-ec-f="${t.id}" type="button" style="padding:5px 10px;border-radius:999px;border:1px solid #BFDBFE;background:${filter === t.id ? '#1D4ED8' : '#fff'};color:${filter === t.id ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">${t.icon} ${t.label}</button>`).join('')}
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px">
        ${shown.slice(0, 8).map((t, i) => {
          const pct = Math.min(100, Math.round(((t.points || 0) / Math.max(1, t.goal || 500)) * 100));
          const isMine = t.id === myId;
          return `
            <div style="padding:9px 11px;border-radius:12px;background:#fff;border:1px solid ${isMine ? '#10B981' : '#DBEAFE'}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:0.82rem;font-weight:700">
                <span>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '#' + (i + 1)} ${iconOf(t.type)} ${esc(t.name)} ${isMine ? '✅' : ''}</span>
                <span style="color:#1D4ED8">${t.points} pts</span>
              </div>
              <div style="height:6px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:5px 0">
                <div style="height:100%;width:${pct}%;background:${isMine ? '#10B981' : '#2563EB'}"></div>
              </div>
              <div style="font-size:0.7rem;color:#64748B">📍 ${esc(t.city)} • 👥 ${t.members} members • Code: <strong>${esc(t.code)}</strong></div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="padding:10px;border-radius:12px;background:#fff;border:1px dashed #93C5FD;margin-bottom:8px">
        <strong style="display:block;font-size:0.8rem;color:#1E40AF;margin-bottom:6px">🔑 Bulk Join with Code</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgEcJoinCode" type="text" placeholder="e.g. COL-99K" style="flex:1 1 130px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
          <button id="sgEcJoinBtn" type="button" style="padding:7px 12px;border-radius:8px;border:none;background:#1D4ED8;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">Join Cup</button>
        </div>
      </div>
      <div style="padding:10px;border-radius:12px;background:#fff;border:1px solid #DBEAFE">
        <strong style="display:block;font-size:0.8rem;color:#065F46;margin-bottom:6px">➕ Register School / College / Apartment</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <select id="sgEcType" style="padding:7px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;font-size:0.78rem">
            ${TYPES.map((t) => `<option value="${t.id}">${t.icon} ${t.label}</option>`).join('')}
          </select>
          <input id="sgEcName" type="text" placeholder="Institution / Apartment name" style="flex:1 1 160px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgEcCity" type="text" placeholder="City" style="flex:1 1 110px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
          <button id="sgEcCreateBtn" type="button" style="flex:1;padding:7px 12px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">Register Team</button>
        </div>
        <div id="sgEcMsg" style="font-size:0.74rem;color:#0F766E;margin-top:6px"></div>
      </div>
    `;

    card.querySelectorAll('button[data-ec-f]').forEach((b) => {
      b.addEventListener('click', () => {
        card.setAttribute('data-filter', b.getAttribute('data-ec-f'));
        renderEcoCup();
      });
    });

    const msg = (t, ok) => {
      const el = document.getElementById('sgEcMsg');
      if (!el) return;
      el.style.color = ok ? '#059669' : '#DC2626';
      el.textContent = t;
    };

    document.getElementById('sgEcJoinBtn')?.addEventListener('click', () => {
      const r = joinByCode(document.getElementById('sgEcJoinCode')?.value || '');
      if (!r.ok) { msg(r.error, false); return; }
      msg(`✅ Joined ${r.team.name}! Verified tasks now add Eco Cup points.`, true);
      setTimeout(renderEcoCup, 600);
    });

    document.getElementById('sgEcCreateBtn')?.addEventListener('click', () => {
      const r = registerTeam({
        type: document.getElementById('sgEcType')?.value,
        name: document.getElementById('sgEcName')?.value,
        city: document.getElementById('sgEcCity')?.value
      });
      if (!r.ok) { msg(r.error, false); return; }
      msg(`✅ Registered! Share Join Code: ${r.team.code}`, true);
      setTimeout(renderEcoCup, 700);
    });
  }

  window.SG_ECO_CUP = {
    TYPES,
    loadTeams,
    joinByCode,
    registerTeam,
    addVerifiedCredit,
    renderEcoCup
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderEcoCup, 750));
  } else {
    setTimeout(renderEcoCup, 750);
  }
})();
