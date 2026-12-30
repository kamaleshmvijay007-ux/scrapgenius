/* ScrapGenius — Secured Community Leadership Board, Teams & Experience Hub (v83)
 * Security Guards:
 *   1. Zero PII Leak (no email, phone, or exact address ever shown)
 *   2. Cloud-verified leaderboard via Render + Supabase (/api/sync/profiles)
 *   3. Rate limit: max 3 Experience/Help posts per day
 *   4. Link/scam filter (blocks external URLs & phishing shortcuts)
 *   5. 1-tap Report + Auto-Hide at 3+ reports (logs to SG_PAY_GUARD / audit)
 */
(function () {
  'use strict';

  const POSTS_KEY = 'sg_community_posts_v1';
  const TEAMS_KEY = 'sg_community_teams_v1';
  const MAX_POSTS_PER_DAY = 3;
  const AUTO_HIDE_REPORTS = 3;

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

  function hasBlockedLink(text) {
    return /(https?:\/\/|www\.|bit\.ly|tinyurl\.|t\.me|wa\.me|telegram\.me)/i.test(String(text || ''));
  }

  function getRareEarthRank(lv) {
    if (lv >= 76) return { label: 'Diamond', color: '#0284C7' };
    if (lv >= 51) return { label: 'Platinum', color: '#475569' };
    if (lv >= 26) return { label: 'Ruby', color: '#DC2626' };
    if (lv >= 10) return { label: 'Emerald', color: '#059669' };
    return { label: 'Silver', color: '#64748B' };
  }

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function checkPostLimit() {
    const posts = loadJson(POSTS_KEY, []);
    const today = new Date().toISOString().slice(0, 10);
    const cnt = posts.filter((p) => String(p.createdAt || '').slice(0, 10) === today).length;
    if (cnt >= MAX_POSTS_PER_DAY) {
      return { ok: false, error: `Daily limit reached (${MAX_POSTS_PER_DAY}/${MAX_POSTS_PER_DAY} posts today).` };
    }
    return { ok: true, remaining: MAX_POSTS_PER_DAY - cnt };
  }

  function addExperiencePost({ author, tag, text }) {
    const lim = checkPostLimit();
    if (!lim.ok) return lim;
    const clean = String(text || '').trim();
    if (clean.length < 10) return { ok: false, error: 'Write at least 10 characters to share your tip.' };
    if (hasBlockedLink(clean)) {
      return { ok: false, error: 'External links are blocked for community safety.' };
    }
    const post = {
      id: 'CM-' + Date.now().toString(36).toUpperCase().slice(-6),
      author: String(author || 'Eco Maker').slice(0, 32),
      tag: String(tag || '# Eco Maker').slice(0, 28),
      text: clean.slice(0, 350),
      helpful: 0,
      reports: 0,
      hidden: false,
      createdAt: new Date().toISOString()
    };
    const posts = loadJson(POSTS_KEY, []);
    posts.unshift(post);
    saveJson(POSTS_KEY, posts.slice(0, 60));
    return { ok: true, post };
  }

  function reportPost(postId) {
    const posts = loadJson(POSTS_KEY, []);
    const p = posts.find((x) => x.id === postId);
    if (!p) return { ok: false };
    p.reports = (p.reports || 0) + 1;
    if (p.reports >= AUTO_HIDE_REPORTS) p.hidden = true;
    saveJson(POSTS_KEY, posts);
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog('COMMUNITY_REPORT', `${postId} reported (${p.reports}/${AUTO_HIDE_REPORTS})`, postId);
      }
    } catch (_) {}
    return { ok: true, hidden: p.hidden, reports: p.reports };
  }

  function voteHelpful(postId) {
    const posts = loadJson(POSTS_KEY, []);
    const p = posts.find((x) => x.id === postId);
    if (!p) return { ok: false };
    p.helpful = (p.helpful || 0) + 1;
    saveJson(POSTS_KEY, posts);
    return { ok: true, helpful: p.helpful };
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function checkDailyTaskGate() {
    try {
      if (localStorage.getItem('sg_daily_task_done_date') === todayStr()) return true;
      if (window.SG_GAME && typeof window.SG_GAME.getChallenge === 'function') {
        const ch = window.SG_GAME.getChallenge();
        if (ch && ch.claimed) return true;
      }
    } catch (_) {}
    return false;
  }

  function markDailyTaskDone() {
    try { localStorage.setItem('sg_daily_task_done_date', todayStr()); } catch (_) {}
  }

  function getCommunityStatus(t) {
    const wkPct = Math.round(((t.weeklyDone || 0) / Math.max(1, t.weeklyGoal || 10)) * 100);
    if (wkPct >= 60) return { label: '🟢 ACTIVE', color: '#059669', bg: '#ECFDF5', locked: false };
    if (wkPct >= 25) return { label: '🟡 AT RISK', color: '#B45309', bg: '#FFFBEB', locked: false };
    return { label: '🔴 PAUSED', color: '#DC2626', bg: '#FEF2F2', locked: true };
  }

  function getDefaultTeams() {
    return [
      { id: 'team-chennai', name: 'Chennai Green Squad', area: 'Chennai', lat: 13.0827, lng: 80.2707, radiusKm: 10, goal: 100, progress: 64, weeklyGoal: 10, weeklyDone: 7, monthlyGoal: 40, monthlyDone: 28, unit: 'bottles recycled' },
      { id: 'team-coimbatore', name: 'Coimbatore Eco Club', area: 'Coimbatore', lat: 11.0168, lng: 76.9558, radiusKm: 10, goal: 50, progress: 38, weeklyGoal: 8, weeklyDone: 3, monthlyGoal: 30, monthlyDone: 18, unit: 'clean-up drops' }
    ];
  }

  function mountCommunityHub() {
    const host = document.querySelector('main') || document.getElementById('view-live') || document.body;
    if (!host || document.getElementById('sgCommunityHub')) return;

    const teams = loadJson(TEAMS_KEY, getDefaultTeams());
    const sec = document.createElement('section');
    sec.id = 'sgCommunityHub';
    sec.style.cssText = 'display:none;margin:8px auto 96px;padding:16px;border-radius:18px;background:#FFFDF8;border:1px solid rgba(27,107,74,0.22);color:#1F2421;box-sizing:border-box;width:100%;max-width:720px;';
    sec.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1.05rem;color:#1B6B4A">🛡️ Eco Community Hub</strong>
      </div>
      <div id="sgChTabsBar" style="display:flex;gap:6px;margin-bottom:12px;overflow-x:auto;-webkit-overflow-scrolling:touch">
        <button data-ch-tab="board" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:none;background:#1B6B4A;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">🏆 Leaderboard</button>
        <button data-ch-tab="teams" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.78rem;font-weight:700;cursor:pointer">👥 Group Teams</button>
        <button data-ch-tab="share" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.78rem;font-weight:700;cursor:pointer">💬 Share Tips</button>
      </div>

      <div id="sgChSwipeArea" style="min-height:180px;touch-action:pan-y">
        <div id="sgChBoard" style="font-size:0.82rem;color:#334155">Loading top eco heroes…</div>

        <div id="sgChTeams" style="display:none;flex-direction:column;gap:10px">
          <div style="padding:10px 12px;border-radius:12px;background:#ECFDF5;border:1px solid rgba(27,107,74,0.22)">
            <strong style="display:block;font-size:0.84rem;color:#065F46;margin-bottom:6px">➕ Create New Eco Group</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
              <input id="sgGrpName" type="text" placeholder="Group name (e.g. Madurai Eco Club)" style="flex:1 1 160px;padding:7px 9px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.8rem" />
              <select id="sgGrpType" style="padding:7px;border-radius:8px;border:1px solid #A7F3D0;background:#fff;font-size:0.78rem">
                <option value="public">Public</option>
                <option value="private">Private (Code)</option>
              </select>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="sgGrpGoal" type="number" min="10" max="1000" value="50" style="width:90px;padding:7px 9px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.8rem" />
              <button id="sgGrpCreateBtn" type="button" style="flex:1;padding:7px 12px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">Create Group</button>
            </div>
            <div id="sgGrpMsg" style="font-size:0.74rem;color:#065F46;margin-top:5px"></div>
          </div>
          <div id="sgGrpList" style="display:flex;flex-direction:column;gap:8px"></div>
          <div id="sgGrpChatBox" style="display:none;position:fixed;inset:0;z-index:9990;flex-direction:column;background:#ECE5DD;box-sizing:border-box">
            <!-- WhatsApp-style Green Header -->
            <div style="background:#075E54;color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-shrink:0">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;cursor:pointer" id="sgGrpHeaderInfoBtn" title="Tap for Group Info & Members">
                <button id="sgGrpChatClose" type="button" style="border:none;background:transparent;color:#fff;font-size:1.25rem;cursor:pointer;padding:2px 6px">←</button>
                <div style="width:32px;height:32px;border-radius:999px;background:#128C7E;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0">🏛️</div>
                <div style="min-width:0">
                  <strong id="sgGrpChatTitle" style="display:block;font-size:0.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Group Center</strong>
                  <span id="sgGrpMembersStat" style="font-size:0.68rem;color:#D9FDD3">Tap for members &amp; info</span>
                </div>
              </div>
              <button id="sgGrpJoinLeave" type="button" style="flex-shrink:0;padding:4px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.45);background:rgba(255,255,255,0.15);color:#fff;font-size:0.72rem;font-weight:700;cursor:pointer">Leave</button>
            </div>
            <!-- Room Mode Tabs: Chat / Tasks / Calls -->
            <div style="display:flex;background:#064E46;color:#D9FDD3;flex-shrink:0">
              <button data-room-tab="chat" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid #25D366;background:transparent;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">💬 Chat</button>
              <button data-room-tab="tasks" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid transparent;background:transparent;color:#D9FDD3;font-size:0.78rem;font-weight:700;cursor:pointer">⏰ Tasks</button>
              <button data-room-tab="calls" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid transparent;background:transparent;color:#D9FDD3;font-size:0.78rem;font-weight:700;cursor:pointer">📞 Calls</button>
            </div>
            <!-- Compact Task Progress & Pinned Rules -->
            <div id="sgGrpMetaBar" style="background:#DCF8C6;padding:6px 12px;border-bottom:1px solid rgba(7,94,84,0.12);flex-shrink:0">
              <div style="display:flex;justify-content:space-between;font-size:0.68rem;color:#075E54;font-weight:700;margin-bottom:3px">
                <span>🎯 Task Progress</span><span id="sgGrpTaskLabel">0/50</span>
              </div>
              <div style="height:5px;border-radius:999px;background:rgba(7,94,84,0.18);overflow:hidden">
                <div id="sgGrpTaskBar" style="height:100%;width:0%;background:#128C7E"></div>
              </div>
              <div id="sgGrpMembersList" style="font-size:0.66rem;color:#115E59;margin-top:4px"></div>
            </div>
            <div style="background:#FFF8C5;color:#78350F;padding:5px 12px;font-size:0.66rem;border-bottom:1px solid rgba(217,119,6,0.2);font-weight:600;flex-shrink:0">
              📌 Rules: 1 Task/Day to chat • No links/spam • 3 Reports = Auto-Hide
            </div>

            <!-- PANE 1: CHAT -->
            <div id="sgRoomChatPane" style="display:flex;flex-direction:column;flex:1;min-height:0">
              <div id="sgGrpChatMsgs" style="display:flex;flex-direction:column;gap:8px;flex:1;overflow-y:auto;padding:12px 10px;background:#ECE5DD"></div>
              <div style="display:flex;gap:5px;align-items:center;padding:8px 10px;background:#F0F2F5;flex-shrink:0">
                <label for="sgGrpPhotoInput" title="Share Photo" style="width:36px;height:36px;border-radius:999px;background:#fff;border:1px solid #CBD5E1;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.95rem;flex-shrink:0">📷</label>
                <input id="sgGrpPhotoInput" type="file" accept="image/*" style="display:none" />
                <button id="sgGrpJokeBtn" type="button" title="Drop a Fun Joke" style="width:36px;height:36px;border-radius:999px;background:#FFFBEB;border:1px solid #FCD34D;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.95rem;flex-shrink:0">🤣</button>
                <input id="sgGrpChatInput" type="text" placeholder="Message (safe • no links)..." style="flex:1;padding:10px 14px;border-radius:999px;border:none;background:#fff;font-size:0.86rem;outline:none;box-shadow:0 1px 2px rgba(0,0,0,0.08)" />
                <button id="sgGrpChatSend" type="button" aria-label="Send" style="width:38px;height:38px;border-radius:999px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:1rem;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center">➤</button>
              </div>
              <div id="sgGrpChatErr" style="font-size:0.72rem;color:#DC2626;padding:0 12px 6px;background:#F0F2F5;flex-shrink:0"></div>
            </div>

            <!-- PANE 2: TASK REMINDERS & ASSIGNMENTS -->
            <div id="sgRoomTasksPane" style="display:none;flex-direction:column;gap:10px;flex:1;overflow-y:auto;padding:12px;background:#F8FAFC">
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px">
                <strong style="display:block;font-size:0.84rem;color:#075E54;margin-bottom:6px">⏰ Set Task Reminder &amp; Assignment</strong>
                <input id="sgTaskTitle" type="text" placeholder="Task (e.g. Bring 5 bags / Clean park)" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.82rem" />
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                  <input id="sgTaskAssignee" type="text" placeholder="Assign to (member)" style="flex:1;min-width:120px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
                  <input id="sgTaskDue" type="datetime-local" style="flex:1;min-width:140px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.78rem" />
                </div>
                <button id="sgTaskAddBtn" type="button" style="width:100%;padding:8px;border-radius:8px;border:none;background:#075E54;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">➕ Add Task &amp; Reminder</button>
              </div>
              <div id="sgTaskListBox" style="display:flex;flex-direction:column;gap:7px"></div>
            </div>

            <!-- PANE 3: CONFERENCE CALL PLANNER -->
            <div id="sgRoomCallsPane" style="display:none;flex-direction:column;gap:10px;flex:1;overflow-y:auto;padding:12px;background:#F8FAFC">
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px">
                <strong style="display:block;font-size:0.84rem;color:#075E54;margin-bottom:6px">📞 Plan Group Conference Call (Free)</strong>
                <input id="sgCallTopic" type="text" placeholder="Topic (e.g. Sunday Clean-Up Plan)" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.82rem" />
                <input id="sgCallTime" type="datetime-local" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.8rem" />
                <input id="sgCallMeetLink" type="url" placeholder="Google Meet link (https://meet.google.com/...)" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.78rem" />
                <button id="sgCallAddBtn" type="button" style="width:100%;padding:8px;border-radius:8px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">📅 Schedule Call</button>
              </div>
              <div id="sgCallListBox" style="display:flex;flex-direction:column;gap:8px"></div>
            </div>
          </div>
        </div>

        <div id="sgChShare" style="display:none;flex-direction:column;gap:8px">
          <div style="font-size:0.74rem;color:#475569">Max 3 posts/day • No external links • Auto-hide after 3 reports.</div>
          <textarea id="sgChText" rows="2" placeholder="Share a DIY tip or eco experience..." style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #C9D3CE;font-size:0.84rem"></textarea>
          <button id="sgChPostBtn" type="button" style="align-self:flex-start;padding:8px 14px;border-radius:10px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">Post Tip</button>
          <div id="sgChMsg" style="font-size:0.76rem;color:#0F766E"></div>
          <div id="sgChPostsList" style="display:flex;flex-direction:column;gap:7px"></div>
        </div>
      </div>
    `;
    host.prepend(sec);

    const pBoard = document.getElementById('sgChBoard');
    const pTeams = document.getElementById('sgChTeams');
    const pShare = document.getElementById('sgChShare');
    const tabOrder = ['board', 'teams', 'share'];
    let currentTab = 'board';

    const renderPosts = () => {
      const box = document.getElementById('sgChPostsList');
      if (!box) return;
      const visible = loadJson(POSTS_KEY, []).filter((p) => !p.hidden).slice(0, 10);
      box.innerHTML = visible.length ? visible.map((p) => `
        <div style="padding:9px 10px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;font-size:0.78rem">
          <div style="font-weight:700;color:#0F172A">${esc(p.author)} <span style="font-size:0.68rem;color:#64748B">• ${esc(p.tag)}</span></div>
          <div style="margin:4px 0;color:#334155">${esc(p.text)}</div>
          <div style="display:flex;gap:8px">
            <button data-help="${esc(p.id)}" type="button" style="padding:3px 8px;border-radius:6px;border:1px solid #CBD5E1;background:#fff;font-size:0.72rem;cursor:pointer">👏 Helpful (${p.helpful || 0})</button>
            <button data-rep="${esc(p.id)}" type="button" style="padding:3px 8px;border-radius:6px;border:1px solid #FECACA;background:#FEF2F2;color:#DC2626;font-size:0.72rem;cursor:pointer">🚩 Report</button>
          </div>
        </div>
      `).join('') : '<div style="font-size:0.78rem;color:#64748B">No tips shared yet — be the first!</div>';
      box.querySelectorAll('button[data-help]').forEach((b) => b.addEventListener('click', () => { voteHelpful(b.getAttribute('data-help')); renderPosts(); }));
      box.querySelectorAll('button[data-rep]').forEach((b) => b.addEventListener('click', () => {
        const r = reportPost(b.getAttribute('data-rep'));
        document.getElementById('sgChMsg').textContent = r.hidden ? '🛡️ Post hidden for review.' : '🚩 Reported for safety review.';
        renderPosts();
      }));
    };

    const loadLeaderboard = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/sync/profiles`);
        const json = await res.json();
        const list = (json && json.profiles) || [];
        if (list.length) {
          pBoard.innerHTML = list.slice(0, 10).map((u, idx) => {
            const rk = getRareEarthRank(u.level || 1);
            return `<div style="display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;background:#F4F7F4;margin-bottom:6px"><span><strong>#${idx + 1}</strong> ${esc(u.name)} • Lv.${u.level}</span><span style="font-weight:700;color:${rk.color}">${rk.label} • ${u.score} pts</span></div>`;
          }).join('');
          return;
        }
      } catch (_) {}
      pBoard.innerHTML = '<div style="padding:12px;border-radius:12px;background:#F4F7F4;font-size:0.82rem;color:#475569">Complete real tasks to earn points and appear in the Top Eco Heroes list here! 🏆</div>';
    };

    const switchChTab = (t) => {
      currentTab = t;
      pBoard.style.display = t === 'board' ? 'block' : 'none';
      pTeams.style.display = t === 'teams' ? 'flex' : 'none';
      pShare.style.display = t === 'share' ? 'flex' : 'none';
      sec.querySelectorAll('button[data-ch-tab]').forEach((b) => {
        const on = b.getAttribute('data-ch-tab') === t;
        b.style.background = on ? '#1B6B4A' : '#fff';
        b.style.color = on ? '#fff' : '#334155';
        b.style.border = on ? 'none' : '1px solid #C9D3CE';
      });
      if (t === 'share') renderPosts();
    };

    sec.querySelectorAll('button[data-ch-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchChTab(btn.getAttribute('data-ch-tab')));
    });

    // Left/Right touch swipe between Leaderboard <-> Teams <-> Share Tips
    const swipeArea = document.getElementById('sgChSwipeArea');
    let touchStartX = 0;
    let touchStartY = 0;
    swipeArea.addEventListener('touchstart', (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      touchStartX = t.screenX;
      touchStartY = t.screenY;
    }, { passive: true });
    swipeArea.addEventListener('touchend', (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.screenX - touchStartX;
      const dy = t.screenY - touchStartY;
      if (Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx)) return;
      const idx = tabOrder.indexOf(currentTab);
      if (dx < 0 && idx < tabOrder.length - 1) switchChTab(tabOrder[idx + 1]);
      if (dx > 0 && idx > 0) switchChTab(tabOrder[idx - 1]);
    }, { passive: true });

    document.getElementById('sgChPostBtn').addEventListener('click', () => {
      const text = document.getElementById('sgChText').value;
      const r = addExperiencePost({ author: 'Eco Maker', tag: '# Eco Hero', text });
      const msg = document.getElementById('sgChMsg');
      if (!r.ok) { msg.style.color = '#DC2626'; msg.textContent = r.error; return; }
      msg.style.color = '#059669';
      msg.textContent = '✅ Tip shared safely!';
      document.getElementById('sgChText').value = '';
      renderPosts();
    });

    const renderGroups = () => {
      const box = document.getElementById('sgGrpList');
      if (!box) return;
      const list = loadJson(TEAMS_KEY, getDefaultTeams());
      const unlockedToday = checkDailyTaskGate();
      const gateHtml = unlockedToday
        ? `<div style="padding:8px 11px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:0.78rem;font-weight:700">🔓 Today’s Task Done — Group Chat Unlocked!</div>`
        : `<div style="padding:8px 11px;border-radius:10px;background:#FFFBEB;border:1px solid #FCD34D;color:#92400E;font-size:0.78rem;font-weight:700">🔒 Complete 1 task today to unlock chat (View Only mode)</div>`;
      box.innerHTML = gateHtml + list.map((t) => {
        const pct = Math.min(100, Math.round(((t.progress || 0) / Math.max(1, t.goal || 50)) * 100));
        const st = getCommunityStatus(t);
        const canChat = unlockedToday && !st.locked;
        return `
          <div style="padding:11px 12px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:0.86rem;font-weight:700;color:#1B4D36">
              <span>👥 ${esc(t.name)} ${t.type === 'private' ? '🔒' : ''}</span>
              <span style="font-size:0.68rem;padding:2px 7px;border-radius:999px;background:${st.bg};color:${st.color}">${st.label}</span>
            </div>
            <div style="height:7px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:6px 0">
              <div style="height:100%;width:${pct}%;background:#1B6B4A"></div>
            </div>
            <div style="font-size:0.71rem;color:#475569;margin-bottom:6px">
              Weekly: <strong>${t.weeklyDone || 0}/${t.weeklyGoal || 10}</strong> • Monthly: <strong>${t.monthlyDone || 0}/${t.monthlyGoal || 40}</strong> • 📍 ${esc(t.area || 'Local')} (${t.radiusKm || 10}km)
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span style="font-size:0.72rem;color:#475569">${pct}% • ${esc(t.unit || 'eco tasks')}${t.code ? ' • Code: ' + esc(t.code) : ''}</span>
              <button data-open-grp="${esc(t.id)}" type="button" style="padding:4px 10px;border-radius:8px;border:none;background:${canChat ? '#0F766E' : '#64748B'};color:#fff;font-size:0.74rem;font-weight:700;cursor:pointer">${canChat ? '💬 Open Chat' : '👁️ View Only'}</button>
            </div>
          </div>
        `;
      }).join('');
      box.querySelectorAll('button[data-open-grp]').forEach((b) => {
        b.addEventListener('click', () => openGroupChat(b.getAttribute('data-open-grp')));
      });
    };

    let activeGrpId = null;
    const addSystemMsg = (grpId, text) => {
      if (!grpId) return;
      const all = loadJson('sg_grp_msgs_' + grpId, []);
      all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text, ts: new Date().toISOString() });
      saveJson('sg_grp_msgs_' + grpId, all.slice(-60));
    };

    const renderChatMsgs = () => {
      const box = document.getElementById('sgGrpChatMsgs');
      if (!box || !activeGrpId) return;
      const msgs = loadJson('sg_grp_msgs_' + activeGrpId, []).filter((m) => !m.hidden);
      box.innerHTML = msgs.length ? msgs.map((m) => {
        if (m.system) {
          return `<div style="align-self:center;background:#E2F0EB;color:#075E54;padding:4px 10px;border-radius:999px;font-size:0.68rem;font-weight:600;text-align:center">${esc(m.text)}</div>`;
        }
        const isMe = m.author === 'Eco Hero' || m.author === 'You (Leader)';
        const tLabel = m.ts ? new Date(m.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        const reacts = m.reacts || {};
        return `
        <div style="align-self:${isMe ? 'flex-end' : 'flex-start'};max-width:84%;padding:7px 10px 6px;border-radius:${isMe ? '12px 2px 12px 12px' : '2px 12px 12px 12px'};background:${isMe ? '#DCF8C6' : '#FFFFFF'};box-shadow:0 1px 2px rgba(0,0,0,0.12);font-size:0.82rem;color:#111827">
          ${!isMe ? `<div style="font-size:0.68rem;font-weight:700;color:#075E54;margin-bottom:2px">${esc(m.author)}</div>` : ''}
          <div>${esc(m.text || '')}</div>
          ${m.img ? `<img src="${m.img}" alt="Shared eco photo" style="display:block;max-width:100%;max-height:170px;border-radius:8px;margin-top:5px" />` : ''}
          <div style="margin-top:4px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
            <div style="display:flex;gap:4px">
              ${['👍', '♻️', '🤣'].map((em) => `<button data-react="${esc(m.id)}|${em}" type="button" style="border:1px solid rgba(0,0,0,0.08);background:rgba(255,255,255,0.7);border-radius:999px;padding:1px 5px;font-size:0.65rem;cursor:pointer">${em}${reacts[em] ? ' ' + reacts[em] : ''}</button>`).join('')}
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-size:0.63rem;color:#667781">
              <span>${esc(tLabel)}${isMe ? ' ✓✓' : ''}</span>
              ${isMe ? `<button data-mdel="${esc(m.id)}" type="button" style="border:none;background:transparent;color:#64748B;font-size:0.64rem;cursor:pointer;padding:0">🗑️</button>` : ''}
              <button data-mrep="${esc(m.id)}" type="button" style="border:none;background:transparent;color:#DC2626;font-size:0.64rem;cursor:pointer;padding:0">🚩</button>
            </div>
          </div>
        </div>
      `;
      }).join('') : '<div style="align-self:center;background:rgba(255,255,255,0.85);padding:5px 12px;border-radius:999px;font-size:0.74rem;color:#475569">No messages yet — say hi or drop a joke 🤣!</div>';
      box.querySelectorAll('button[data-react]').forEach((b) => {
        b.addEventListener('click', () => {
          const [id, em] = b.getAttribute('data-react').split('|');
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
          const hit = all.find((x) => x.id === id);
          if (hit) {
            hit.reacts = hit.reacts || {};
            hit.reacts[em] = (hit.reacts[em] || 0) + 1;
            saveJson('sg_grp_msgs_' + activeGrpId, all);
            renderChatMsgs();
          }
        });
      });
      box.querySelectorAll('button[data-mdel]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []).filter((x) => x.id !== b.getAttribute('data-mdel'));
          saveJson('sg_grp_msgs_' + activeGrpId, all);
          renderChatMsgs();
        });
      });
      box.querySelectorAll('button[data-mrep]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-mrep'));
          if (hit) {
            hit.reports = (hit.reports || 0) + 1;
            if (hit.reports >= AUTO_HIDE_REPORTS) {
              hit.hidden = true;
              all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text: '🛡️ Message auto-hidden after 3 reports', ts: new Date().toISOString() });
            } else {
              all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text: `🚩 Message reported (${hit.reports}/${AUTO_HIDE_REPORTS})`, ts: new Date().toISOString() });
            }
            saveJson('sg_grp_msgs_' + activeGrpId, all);
            renderChatMsgs();
          }
        });
      });
      box.scrollTop = box.scrollHeight;
    };

    const getMemberState = (grpId) => loadJson('sg_grp_members_' + grpId, { active: ['You (Leader)'], left: [] });

    const renderGroupMeta = () => {
      if (!activeGrpId) return;
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === activeGrpId);
      if (!grp) return;
      const mem = getMemberState(activeGrpId);
      const isIn = mem.active.includes('You (Leader)');
      const pct = Math.min(100, Math.round(((grp.progress || 0) / Math.max(1, grp.goal || 50)) * 100));
      document.getElementById('sgGrpMembersStat').textContent = `🟢 Active: ${mem.active.length} • 🚪 Left: ${mem.left.length}`;
      const jb = document.getElementById('sgGrpJoinLeave');
      jb.textContent = isIn ? 'Leave' : 'Join';
      jb.style.background = isIn ? 'rgba(220,38,38,0.85)' : '#10B981';
      document.getElementById('sgGrpTaskLabel').textContent = `${grp.progress || 0}/${grp.goal || 50} (${pct}%)`;
      document.getElementById('sgGrpTaskBar').style.width = `${pct}%`;
      document.getElementById('sgGrpMembersList').innerHTML = `<strong>Members:</strong> ${mem.active.map((n) => esc(n)).join(', ') || 'None'}${mem.left.length ? ` <span style="color:#64748B">• Left: ${mem.left.map((n) => esc(n)).join(', ')}</span>` : ''}`;
    };

    const switchRoomTab = (t) => {
      const c = document.getElementById('sgRoomChatPane');
      const k = document.getElementById('sgRoomTasksPane');
      const p = document.getElementById('sgRoomCallsPane');
      if (c) c.style.display = t === 'chat' ? 'flex' : 'none';
      if (k) k.style.display = t === 'tasks' ? 'flex' : 'none';
      if (p) p.style.display = t === 'calls' ? 'flex' : 'none';
      document.querySelectorAll('button[data-room-tab]').forEach((b) => {
        const on = b.getAttribute('data-room-tab') === t;
        b.style.borderBottomColor = on ? '#25D366' : 'transparent';
        b.style.color = on ? '#fff' : '#D9FDD3';
      });
    };
    document.querySelectorAll('button[data-room-tab]').forEach((b) => {
      b.addEventListener('click', () => switchRoomTab(b.getAttribute('data-room-tab')));
    });

    const renderGroupTasks = () => {
      const box = document.getElementById('sgTaskListBox');
      if (!box || !activeGrpId) return;
      const items = loadJson('sg_grp_tasks_' + activeGrpId, []);
      box.innerHTML = items.length ? items.map((it) => `
        <div style="background:#fff;border:1px solid ${it.done ? '#A7F3D0' : '#CBD5E1'};border-radius:10px;padding:9px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div style="min-width:0">
            <div style="font-size:0.82rem;font-weight:700;color:${it.done ? '#059669' : '#0F172A'};text-decoration:${it.done ? 'line-through' : 'none'}">${esc(it.title)}</div>
            <div style="font-size:0.7rem;color:#64748B">👤 ${esc(it.assignee || 'Everyone')}${it.due ? ' • ⏰ ' + esc(it.due.replace('T', ' ')) : ''}</div>
          </div>
          <button data-tdone="${esc(it.id)}" type="button" style="flex-shrink:0;padding:4px 9px;border-radius:8px;border:none;background:${it.done ? '#10B981' : '#075E54'};color:#fff;font-size:0.72rem;font-weight:700;cursor:pointer">${it.done ? '✅ Done' : 'Mark Done'}</button>
        </div>
      `).join('') : '<div style="font-size:0.78rem;color:#64748B;text-align:center;padding:10px">No tasks assigned yet — add one above!</div>';
      box.querySelectorAll('button[data-tdone]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-tdone');
          const all = loadJson('sg_grp_tasks_' + activeGrpId, []);
          const hit = all.find((x) => x.id === id);
          if (hit) {
            hit.done = !hit.done;
            saveJson('sg_grp_tasks_' + activeGrpId, all);
            if (hit.done) addSystemMsg(activeGrpId, `📋 Task done: ${hit.title} (${hit.assignee || 'Team'})`);
            renderGroupTasks();
            renderChatMsgs();
          }
        });
      });
    };

    const renderGroupCalls = () => {
      const box = document.getElementById('sgCallListBox');
      if (!box || !activeGrpId) return;
      const items = loadJson('sg_grp_calls_' + activeGrpId, []);
      box.innerHTML = items.length ? items.map((c) => {
        const safeMeet = (c.meetLink && /^https:\/\/meet\.google\.com\//i.test(c.meetLink))
          ? c.meetLink
          : 'https://meet.google.com/new';
        return `
        <div style="background:#fff;border:1px solid #CBD5E1;border-radius:10px;padding:10px">
          <div style="font-size:0.84rem;font-weight:700;color:#0F172A">📞 ${esc(c.topic)}</div>
          <div style="font-size:0.72rem;color:#64748B;margin:3px 0 7px">🗓️ ${esc(c.time ? c.time.replace('T', ' ') : 'TBD')} • ✅ Going: ${c.going || 1}${c.meetLink ? ' • 🔗 Link Ready' : ''}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button data-crsvp="${esc(c.id)}" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #0F766E;background:#ECFDF5;color:#065F46;font-size:0.74rem;font-weight:700;cursor:pointer">✅ Going</button>
            <a href="${esc(safeMeet)}" target="_blank" rel="noopener noreferrer" style="padding:5px 12px;border-radius:8px;background:#128C7E;color:#fff;font-size:0.74rem;font-weight:700;text-decoration:none">🎥 ${c.meetLink ? 'Join Google Meet' : 'Google Meet'}</a>
            <button data-cedit="${esc(c.id)}" type="button" style="padding:5px 9px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#334155;font-size:0.72rem;font-weight:600;cursor:pointer">✏️ Edit Link</button>
          </div>
        </div>
      `;
      }).join('') : '<div style="font-size:0.78rem;color:#64748B;text-align:center;padding:10px">No calls scheduled yet.</div>';
      box.querySelectorAll('button[data-crsvp]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_calls_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-crsvp'));
          if (hit) { hit.going = (hit.going || 1) + 1; saveJson('sg_grp_calls_' + activeGrpId, all); renderGroupCalls(); }
        });
      });
      box.querySelectorAll('button[data-cedit]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_calls_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-cedit'));
          if (!hit) return;
          const next = prompt('Paste Google Meet link (https://meet.google.com/...):', hit.meetLink || '');
          if (next === null) return;
          const trimmed = next.trim();
          if (trimmed && !/^https:\/\/meet\.google\.com\//i.test(trimmed)) {
            alert('Only https://meet.google.com/... links are allowed.');
            return;
          }
          hit.meetLink = trimmed;
          saveJson('sg_grp_calls_' + activeGrpId, all);
          addSystemMsg(activeGrpId, `🔗 Meeting link updated for: ${hit.topic}`);
          renderGroupCalls();
          renderChatMsgs();
        });
      });
    };

    document.getElementById('sgTaskAddBtn').addEventListener('click', () => {
      if (!activeGrpId) return;
      const title = String(document.getElementById('sgTaskTitle').value || '').trim();
      if (!title) return;
      const assignee = String(document.getElementById('sgTaskAssignee').value || '').trim() || 'Everyone';
      const due = document.getElementById('sgTaskDue').value || '';
      const all = loadJson('sg_grp_tasks_' + activeGrpId, []);
      all.unshift({ id: 'T-' + Date.now().toString(36), title: title.slice(0, 80), assignee: assignee.slice(0, 30), due, done: false });
      saveJson('sg_grp_tasks_' + activeGrpId, all.slice(0, 40));
      addSystemMsg(activeGrpId, `⏰ New Task: ${title.slice(0, 40)} → ${assignee}`);
      document.getElementById('sgTaskTitle').value = '';
      renderGroupTasks();
      renderChatMsgs();
    });

    document.getElementById('sgCallAddBtn').addEventListener('click', () => {
      if (!activeGrpId) return;
      const topic = String(document.getElementById('sgCallTopic').value || '').trim();
      if (!topic) return;
      const time = document.getElementById('sgCallTime').value || '';
      const rawLink = String((document.getElementById('sgCallMeetLink')?.value) || '').trim();
      const meetLink = /^https:\/\/meet\.google\.com\//i.test(rawLink) ? rawLink : '';
      const all = loadJson('sg_grp_calls_' + activeGrpId, []);
      all.unshift({ id: 'C-' + Date.now().toString(36), topic: topic.slice(0, 60), time, meetLink, room: activeGrpId + '-' + Date.now().toString(36).slice(-4), going: 1 });
      saveJson('sg_grp_calls_' + activeGrpId, all.slice(0, 20));
      addSystemMsg(activeGrpId, `📞 Call Planned: ${topic.slice(0, 40)}${meetLink ? ' (Meet link attached)' : ''}`);
      document.getElementById('sgCallTopic').value = '';
      if (document.getElementById('sgCallMeetLink')) document.getElementById('sgCallMeetLink').value = '';
      renderGroupCalls();
      renderChatMsgs();
    });

    const getCallHost = (grpId) => loadJson('sg_grp_call_host_' + grpId, { host: 'You (Leader)' });
    const setCallHost = (grpId, hostName) => {
      saveJson('sg_grp_call_host_' + grpId, { host: hostName, updatedAt: new Date().toISOString() });
      addSystemMsg(grpId, `👑 Admin assigned ${hostName} as Call Host`);
    };

    const openGroupInfoModal = () => {
      if (!activeGrpId) return;
      const old = document.getElementById('sgGrpInfoModal');
      if (old) old.remove();
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === activeGrpId);
      if (!grp) return;
      const mem = getMemberState(activeGrpId);
      const ch = getCallHost(activeGrpId);
      const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const avatars = ['🙂', '😊', '🧑', '👩', '🌱', '♻️'];
      const wrap = document.createElement('div');
      wrap.id = 'sgGrpInfoModal';
      wrap.style.cssText = 'position:fixed;inset:0;z-index:9995;background:rgba(0,0,0,0.65);display:flex;align-items:flex-end;justify-content:center;';
      wrap.innerHTML = `
        <div style="width:100%;max-width:520px;max-height:84vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <strong style="font-size:1.05rem;color:#075E54">🏛️ ${esc(grp.name)} — Info</strong>
            <button id="sgGrpInfoClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
          </div>
          <div style="padding:10px 12px;border-radius:12px;background:#ECFDF5;border:1px solid #A7F3D0;margin-bottom:10px;font-size:0.8rem">
            <div><strong>👑 Group Admin:</strong> You (Leader)</div>
            <div style="margin-top:4px"><strong>📞 Assigned Call Host (1 person):</strong> <span id="sgInfoHostLabel" style="color:#075E54;font-weight:700">${esc(ch.host)}</span></div>
            <div style="display:flex;gap:6px;margin-top:8px;align-items:center">
              <select id="sgInfoHostSelect" style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #A7F3D0;background:#fff;font-size:0.78rem">
                ${mem.active.map((n) => `<option value="${esc(n)}" ${n === ch.host ? 'selected' : ''}>${esc(n)}</option>`).join('')}
              </select>
              <button id="sgInfoHostSave" type="button" style="padding:6px 11px;border-radius:8px;border:none;background:#075E54;color:#fff;font-size:0.76rem;font-weight:700;cursor:pointer">Assign Host</button>
            </div>
          </div>
          <strong style="display:block;font-size:0.84rem;color:#059669;margin-bottom:6px">🟢 Active Members (${mem.active.length})</strong>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
            ${mem.active.map((n, i) => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#F4F7F4">
                <div style="width:34px;height:34px;border-radius:999px;background:#DCF8C6;display:flex;align-items:center;justify-content:center;font-size:1.1rem">${avatars[i % avatars.length]}</div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:0.84rem;font-weight:700">${esc(n)} ${n === 'You (Leader)' ? '<span style="font-size:0.65rem;color:#075E54">👑 Admin</span>' : ''} ${n === ch.host ? '<span style="font-size:0.65rem;color:#0284C7">📞 Call Host</span>' : ''}</div>
                  <div style="font-size:0.7rem;color:#64748B">Active • ${nowLabel}</div>
                </div>
              </div>
            `).join('') || '<div style="font-size:0.78rem;color:#64748B">No active members.</div>'}
          </div>
          <strong style="display:block;font-size:0.84rem;color:#DC2626;margin-bottom:6px">🚪 Left Members (${mem.left.length})</strong>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${mem.left.map((n) => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#FEF2F2">
                <div style="width:34px;height:34px;border-radius:999px;background:#FEE2E2;display:flex;align-items:center;justify-content:center;font-size:1.1rem">🫥</div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:0.84rem;font-weight:600;color:#475569">${esc(n)}</div>
                  <div style="font-size:0.7rem;color:#94A3B8">Left • ${nowLabel}</div>
                </div>
              </div>
            `).join('') || '<div style="font-size:0.76rem;color:#94A3B8">No one has left yet.</div>'}
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      document.getElementById('sgGrpInfoClose').addEventListener('click', () => wrap.remove());
      wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
      document.getElementById('sgInfoHostSave').addEventListener('click', () => {
        const chosen = document.getElementById('sgInfoHostSelect').value;
        if (!chosen) return;
        setCallHost(activeGrpId, chosen);
        document.getElementById('sgInfoHostLabel').textContent = chosen;
        renderChatMsgs();
        openGroupInfoModal();
      });
    };

    const hdrInfoBtn = document.getElementById('sgGrpHeaderInfoBtn');
    if (hdrInfoBtn) {
      hdrInfoBtn.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'sgGrpChatClose') return;
        openGroupInfoModal();
      });
    }

    const openGroupChat = (grpId) => {
      activeGrpId = grpId;
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === grpId);
      const box = document.getElementById('sgGrpChatBox');
      if (!box || !grp) return;
      document.getElementById('sgGrpChatTitle').textContent = `🏛️ ${grp.name}`;
      box.style.display = 'flex';
      switchRoomTab('chat');
      renderGroupMeta();
      renderChatMsgs();
      renderGroupTasks();
      renderGroupCalls();
      // Pull any messages sent from other phones
      fetch(`${apiBase()}/api/groups/messages?groupId=${encodeURIComponent(grpId)}`)
        .then((r) => r.json())
        .then((json) => {
          const remote = (json && json.messages) || [];
          if (!remote.length || activeGrpId !== grpId) return;
          const local = loadJson('sg_grp_msgs_' + grpId, []);
          const ids = new Set(local.map((m) => m.id));
          let changed = false;
          for (const rm of remote) {
            if (rm && rm.id && !ids.has(rm.id)) {
              local.push(Object.assign({ reports: 0, hidden: false }, rm));
              ids.add(rm.id);
              changed = true;
            }
          }
          if (changed) { saveJson('sg_grp_msgs_' + grpId, local.slice(-60)); renderChatMsgs(); }
        })
        .catch(() => {});
    };

    document.getElementById('sgGrpJoinLeave').addEventListener('click', () => {
      if (!activeGrpId) return;
      const mem = getMemberState(activeGrpId);
      const me = 'You (Leader)';
      const idx = mem.active.indexOf(me);
      if (idx >= 0) {
        mem.active.splice(idx, 1);
        if (!mem.left.includes(me)) mem.left.push(me);
        addSystemMsg(activeGrpId, '🚪 You left the group');
      } else {
        mem.active.push(me);
        mem.left = mem.left.filter((x) => x !== me);
        addSystemMsg(activeGrpId, '🟢 You joined the group');
      }
      saveJson('sg_grp_members_' + activeGrpId, mem);
      renderGroupMeta();
      renderChatMsgs();
    });

    document.getElementById('sgGrpJokeBtn').addEventListener('click', async () => {
      if (!activeGrpId) return;
      const err = document.getElementById('sgGrpChatErr');
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to drop jokes.'; return; }
      err.textContent = '';
      let text = '🤣 Why did the plastic bottle go to school? To become a bright planter!';
      try {
        if (window.SG_FUN_ONLINE && typeof window.SG_FUN_ONLINE.fetchFreshJoke === 'function') {
          const j = await window.SG_FUN_ONLINE.fetchFreshJoke();
          if (j && j.setup && j.punchline) text = `🤣 ${j.setup} — ${j.punchline}`;
        }
      } catch (_) {}
      const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
      all.push({ id: 'J-' + Date.now().toString(36), author: 'Eco Hero', text, reacts: {}, reports: 0, hidden: false, ts: new Date().toISOString() });
      saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-60));
      renderChatMsgs();
    });

    document.getElementById('sgGrpPhotoInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const err = document.getElementById('sgGrpChatErr');
      if (!file || !activeGrpId) return;
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to share photos.'; e.target.value = ''; return; }
      const reader = new FileReader();
      reader.onload = () => {
        const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
        all.push({ id: 'P-' + Date.now().toString(36), author: 'Eco Hero', text: '📸 Shared photo', img: String(reader.result || ''), reports: 0, hidden: false, ts: new Date().toISOString() });
        saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-30));
        e.target.value = '';
        err.textContent = '';
        renderChatMsgs();
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('sgGrpChatClose').addEventListener('click', () => {
      document.getElementById('sgGrpChatBox').style.display = 'none';
      activeGrpId = null;
    });

    document.getElementById('sgGrpChatSend').addEventListener('click', () => {
      const inp = document.getElementById('sgGrpChatInput');
      const err = document.getElementById('sgGrpChatErr');
      const text = String(inp.value || '').trim();
      err.textContent = '';
      if (!activeGrpId || !text) return;
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to unlock sending messages.'; return; }
      if (hasBlockedLink(text)) { err.textContent = 'External links are blocked for safety.'; return; }
      const newMsg = { id: 'M-' + Date.now().toString(36), author: 'Eco Hero', text: text.slice(0, 220), reports: 0, hidden: false, ts: new Date().toISOString() };
      const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
      all.push(newMsg);
      saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-50));
      inp.value = '';
      renderChatMsgs();
      fetch(`${apiBase()}/api/groups/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId: activeGrpId, author: newMsg.author, text: newMsg.text })
      }).catch(() => {});
    });

    document.getElementById('sgGrpCreateBtn').addEventListener('click', () => {
      const name = String(document.getElementById('sgGrpName').value || '').trim();
      const type = document.getElementById('sgGrpType').value;
      const goal = Math.max(10, Math.min(1000, Number(document.getElementById('sgGrpGoal').value || 50)));
      const msg = document.getElementById('sgGrpMsg');
      if (name.length < 3) { msg.textContent = 'Enter a group name (min 3 letters).'; return; }
      if (hasBlockedLink(name)) { msg.textContent = 'Links are not allowed in group names.'; return; }
      const list = loadJson(TEAMS_KEY, getDefaultTeams());
      const code = type === 'private' ? Math.random().toString(36).slice(2, 8).toUpperCase() : '';
      const newGrp = { id: 'grp-' + Date.now().toString(36), name: name.slice(0, 40), type, code, goal, progress: 0, unit: 'eco tasks' };
      list.unshift(newGrp);
      saveJson(TEAMS_KEY, list);
      document.getElementById('sgGrpName').value = '';
      msg.textContent = code ? `✅ Private group created! Invite Code: ${code}` : '✅ Public group created!';
      renderGroups();
      fetch(`${apiBase()}/api/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGrp)
      }).catch(() => {});
    });

    const syncRemoteGroups = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/groups`);
        const json = await res.json();
        const remote = (json && json.groups) || [];
        if (!remote.length) return;
        const local = loadJson(TEAMS_KEY, getDefaultTeams());
        const ids = new Set(local.map((g) => g.id));
        let changed = false;
        for (const rg of remote) {
          if (rg && rg.id && !ids.has(rg.id)) {
            local.unshift(rg);
            ids.add(rg.id);
            changed = true;
          }
        }
        if (changed) { saveJson(TEAMS_KEY, local); renderGroups(); }
      } catch (_) {}
    };

    renderGroups();
    syncRemoteGroups();
    loadLeaderboard();
  }

  let hiddenSiblings = [];

  function openCommunityTab() {
    window.SG_EVENTS?.closeEventsTab?.();
    let sec = document.getElementById('sgCommunityHub');
    if (!sec) {
      mountCommunityHub();
      sec = document.getElementById('sgCommunityHub');
    }
    if (!sec) return;
    // Hide other main sections so Hub opens cleanly at the VERY TOP with zero scrolling
    const parent = sec.parentElement;
    if (parent && !hiddenSiblings.length) {
      Array.from(parent.children).forEach((el) => {
        if (el !== sec && el.tagName === 'SECTION') {
          hiddenSiblings.push({ el, prev: el.style.display });
          el.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-community-tab') === '1');
    });
    sec.style.display = 'block';
    try { window.SG_ECO_CUP?.renderEcoCup?.(); } catch (_) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeCommunityTab() {
    const sec = document.getElementById('sgCommunityHub');
    if (sec) sec.style.display = 'none';
    if (hiddenSiblings.length) {
      hiddenSiblings.forEach(({ el, prev }) => { el.style.display = prev; });
      hiddenSiblings = [];
    }
    document.querySelectorAll('[data-community-tab="1"]').forEach((b) => b.classList.remove('active'));
  }

  function injectNavTabs() {
    const dNav = document.querySelector('.desktop-nav');
    if (dNav && !dNav.querySelector('[data-community-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tab';
      btn.setAttribute('data-community-tab', '1');
      btn.innerHTML = '<span aria-hidden="true">🛡️</span> <span>Community</span>';
      btn.addEventListener('click', openCommunityTab);
      dNav.appendChild(btn);
    }
    const bNav = document.querySelector('.bottom-nav');
    if (bNav && !bNav.querySelector('[data-community-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bnav-btn';
      btn.setAttribute('data-community-tab', '1');
      btn.innerHTML = '<span class="bnav-ico" aria-hidden="true">🛡️</span><span>Hub</span>';
      btn.addEventListener('click', openCommunityTab);
      bNav.appendChild(btn);
    }
    document.querySelectorAll('.nav-tab:not([data-community-tab]), .bnav-btn:not([data-community-tab])').forEach((b) => {
      b.addEventListener('click', closeCommunityTab);
    });
  }

  window.SG_COMMUNITY = {
    MAX_POSTS_PER_DAY,
    AUTO_HIDE_REPORTS,
    hasBlockedLink,
    checkPostLimit,
    addExperiencePost,
    reportPost,
    voteHelpful,
    getRareEarthRank,
    haversineKm,
    checkDailyTaskGate,
    markDailyTaskDone,
    getCommunityStatus,
    mountCommunityHub,
    openCommunityTab,
    closeCommunityTab
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(() => { mountCommunityHub(); injectNavTabs(); }, 450));
  } else {
    setTimeout(() => { mountCommunityHub(); injectNavTabs(); }, 450);
  }
})();
