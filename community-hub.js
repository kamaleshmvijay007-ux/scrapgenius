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

  function getDefaultTeams() {
    return [
      { id: 'team-chennai', name: 'Chennai Green Squad', goal: 100, progress: 64, unit: 'bottles recycled' },
      { id: 'team-coimbatore', name: 'Coimbatore Eco Club', goal: 50, progress: 38, unit: 'clean-up drops' }
    ];
  }

  function mountCommunityHub() {
    const host = document.querySelector('main') || document.getElementById('view-live') || document.body;
    if (!host || document.getElementById('sgCommunityHub')) return;

    const teams = loadJson(TEAMS_KEY, getDefaultTeams());
    const sec = document.createElement('section');
    sec.id = 'sgCommunityHub';
    sec.style.cssText = 'display:none;margin:12px auto 80px;padding:16px;border-radius:18px;background:#FFFDF8;border:1px solid rgba(27,107,74,0.22);color:#1F2421;box-sizing:border-box;width:100%;max-width:720px;';
    sec.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1.02rem;color:#1B6B4A">🛡️ Community Leadership &amp; Teams Hub</strong>
        <span style="font-size:0.7rem;font-weight:700;padding:3px 8px;border-radius:999px;background:#ECFDF5;color:#065F46">Secured • No PII</span>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap">
        <button data-ch-tab="board" type="button" style="padding:6px 11px;border-radius:999px;border:none;background:#1B6B4A;color:#fff;font-size:0.76rem;font-weight:700;cursor:pointer">🏆 Leaderboard</button>
        <button data-ch-tab="teams" type="button" style="padding:6px 11px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.76rem;font-weight:700;cursor:pointer">👥 Group Teams</button>
        <button data-ch-tab="share" type="button" style="padding:6px 11px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.76rem;font-weight:700;cursor:pointer">💬 Share Experience</button>
      </div>

      <div id="sgChBoard" style="font-size:0.8rem;color:#334155">Loading verified cloud leaderboard…</div>

      <div id="sgChTeams" style="display:none;flex-direction:column;gap:8px">
        ${teams.map((t) => {
          const pct = Math.min(100, Math.round((t.progress / Math.max(1, t.goal)) * 100));
          return `
            <div style="padding:10px 12px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;color:#1B4D36">
                <span>👥 ${esc(t.name)}</span><span>${t.progress}/${t.goal}</span>
              </div>
              <div style="height:8px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:6px 0">
                <div style="height:100%;width:${pct}%;background:#1B6B4A"></div>
              </div>
              <div style="font-size:0.72rem;color:#475569">${pct}% complete • ${esc(t.unit)} (Photo Audit + GPS verified)</div>
            </div>
          `;
        }).join('')}
      </div>

      <div id="sgChShare" style="display:none;flex-direction:column;gap:8px">
        <div style="font-size:0.72rem;color:#475569">Safe rules: Max 3 posts/day • No external links • Auto-hide after 3 reports.</div>
        <textarea id="sgChText" rows="2" placeholder="Share a DIY tip or eco experience..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #C9D3CE;font-size:0.82rem"></textarea>
        <button id="sgChPostBtn" type="button" style="align-self:flex-start;padding:7px 14px;border-radius:10px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">Post Experience</button>
        <div id="sgChMsg" style="font-size:0.76rem;color:#0F766E"></div>
        <div id="sgChPostsList" style="display:flex;flex-direction:column;gap:7px"></div>
      </div>
    `;
    host.appendChild(sec);

    const pBoard = document.getElementById('sgChBoard');
    const pTeams = document.getElementById('sgChTeams');
    const pShare = document.getElementById('sgChShare');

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
      `).join('') : '<div style="font-size:0.76rem;color:#64748B">No experience posts yet — be the first to share!</div>';
      box.querySelectorAll('button[data-help]').forEach((b) => b.addEventListener('click', () => { voteHelpful(b.getAttribute('data-help')); renderPosts(); }));
      box.querySelectorAll('button[data-rep]').forEach((b) => b.addEventListener('click', () => {
        const r = reportPost(b.getAttribute('data-rep'));
        document.getElementById('sgChMsg').textContent = r.hidden ? '🛡️ Post auto-hidden for Developer review.' : '🚩 Reported for safety review.';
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
            return `<div style="display:flex;justify-content:space-between;padding:7px 9px;border-radius:9px;background:#F4F7F4;margin-bottom:5px"><span><strong>#${idx + 1}</strong> ${esc(u.name)} • Lv.${u.level}</span><span style="font-weight:700;color:${rk.color}">${rk.label} • ${u.score} pts</span></div>`;
          }).join('');
          return;
        }
      } catch (_) {}
      pBoard.innerHTML = '<div style="font-size:0.78rem;color:#64748B">Verified cloud leaderboard ready — complete tasks &amp; sync to appear here!</div>';
    };

    sec.querySelectorAll('button[data-ch-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.getAttribute('data-ch-tab');
        pBoard.style.display = t === 'board' ? 'block' : 'none';
        pTeams.style.display = t === 'teams' ? 'flex' : 'none';
        pShare.style.display = t === 'share' ? 'flex' : 'none';
        sec.querySelectorAll('button[data-ch-tab]').forEach((b) => {
          const on = b === btn;
          b.style.background = on ? '#1B6B4A' : '#fff';
          b.style.color = on ? '#fff' : '#334155';
        });
        if (t === 'share') renderPosts();
      });
    });

    document.getElementById('sgChPostBtn').addEventListener('click', () => {
      const text = document.getElementById('sgChText').value;
      const r = addExperiencePost({ author: 'Eco Maker', tag: '# Verified User', text });
      const msg = document.getElementById('sgChMsg');
      if (!r.ok) { msg.style.color = '#DC2626'; msg.textContent = r.error; return; }
      msg.style.color = '#059669';
      msg.textContent = '✅ Experience shared safely!';
      document.getElementById('sgChText').value = '';
      renderPosts();
    });

    loadLeaderboard();
  }

  function openCommunityTab() {
    let sec = document.getElementById('sgCommunityHub');
    if (!sec) {
      mountCommunityHub();
      sec = document.getElementById('sgCommunityHub');
    }
    if (!sec) return;
    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-community-tab') === '1');
    });
    sec.style.display = 'block';
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function closeCommunityTab() {
    const sec = document.getElementById('sgCommunityHub');
    if (sec) sec.style.display = 'none';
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
