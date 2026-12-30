/* ScrapGenius — AI-Monitored Automated Group Chat Gate & Personal Timer Bar (v95)
 * Works seamlessly in BOTH:
 *   - User App (index.html): Live countdown time bar inside #sgGrpChatBox + auto temp-lock/unlock
 *   - Developer Console (developer.html): Editable Task Interval, Long-Term Buy/Sell rule & Override
 */
(function () {
  'use strict';

  const CFG_KEY = 'sg_chat_gate_cfg_v1';
  const STATE_KEY = 'sg_chat_gate_state_v1';

  const DEFAULT_CFG = {
    intervalMins: 60,
    longTermDays: 14,
    requireBuySellForLongTerm: true,
    enabled: true
  };

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function getConfig() {
    return Object.assign({}, DEFAULT_CFG, loadJson(CFG_KEY, {}));
  }

  function saveConfig(next) {
    const merged = Object.assign(getConfig(), next || {});
    merged.intervalMins = Math.max(5, Math.min(10080, Number(merged.intervalMins || 60)));
    merged.longTermDays = Math.max(1, Math.min(365, Number(merged.longTermDays || 14)));
    saveJson(CFG_KEY, merged);
    return merged;
  }

  function getState() {
    const st = loadJson(STATE_KEY, null);
    if (st && st.lastTaskAt) return st;
    const init = {
      accountCreatedAt: Date.now(),
      lastTaskAt: Date.now(),
      hasBought: false,
      hasSold: false
    };
    saveJson(STATE_KEY, init);
    return init;
  }

  function logAiEvent(type, msg) {
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog(type, msg, 'CHAT_GATE');
      }
    } catch (_) {}
  }

  function markTaskDone() {
    const st = getState();
    st.lastTaskAt = Date.now();
    saveJson(STATE_KEY, st);
    logAiEvent('CHAT_GATE_RESET', 'User completed verified task — chat timer reset & unlocked.');
    renderUserTimerBar();
    return getStatus();
  }

  function markBuyDone() {
    const st = getState();
    st.hasBought = true;
    saveJson(STATE_KEY, st);
    return getStatus();
  }

  function markSellDone() {
    const st = getState();
    st.hasSold = true;
    saveJson(STATE_KEY, st);
    return getStatus();
  }

  function getStatus() {
    const cfg = getConfig();
    const st = getState();
    if (!cfg.enabled) {
      return { locked: false, reason: 'disabled', remainingMs: cfg.intervalMins * 60000, pct: 100, cfg, st };
    }
    const intervalMs = cfg.intervalMins * 60000;
    const elapsed = Math.max(0, Date.now() - st.lastTaskAt);
    const remainingMs = Math.max(0, intervalMs - elapsed);
    const pct = Math.max(0, Math.min(100, Math.round((remainingMs / intervalMs) * 100)));
    const ageDays = (Date.now() - (st.accountCreatedAt || Date.now())) / 86400000;
    const needsBuySell = cfg.requireBuySellForLongTerm && ageDays >= cfg.longTermDays && !(st.hasBought && st.hasSold);

    if (needsBuySell) {
      return { locked: true, reason: 'buy_sell', remainingMs, pct, cfg, st };
    }
    if (remainingMs <= 0) {
      return { locked: true, reason: 'time_up', remainingMs: 0, pct: 0, cfg, st };
    }
    return { locked: false, reason: 'ok', remainingMs, pct, cfg, st };
  }

  function fmtMs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) return `${h}h ${m}m`;
    return `${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }

  function applyLockToComposer(locked, reason) {
    const inp = document.getElementById('sgGrpChatInput');
    const send = document.getElementById('sgGrpChatSend');
    const joke = document.getElementById('sgGrpJokeBtn');
    const err = document.getElementById('sgGrpChatErr');
    if (inp) inp.disabled = locked;
    if (send) { send.disabled = locked; send.style.opacity = locked ? '0.45' : '1'; }
    if (joke) { joke.disabled = locked; joke.style.opacity = locked ? '0.45' : '1'; }
    if (err && locked) {
      err.textContent = reason === 'buy_sell'
        ? '🛒 Long-Term Rule: Complete 1 Buy & 1 Sell on Market to unlock chat!'
        : '🔒 Time Up! Complete 1 verified task to unlock Group Chat.';
    } else if (err && !locked && /Time Up|Long-Term Rule/i.test(err.textContent || '')) {
      err.textContent = '';
    }
  }

  function renderUserTimerBar() {
    const chatBox = document.getElementById('sgGrpChatBox');
    if (!chatBox) return;
    let bar = document.getElementById('sgChatGateTimerBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'sgChatGateTimerBar';
      bar.style.cssText = 'padding:5px 12px;background:#0F172A;color:#ECFDF5;font-size:0.68rem;flex-shrink:0;';
      const meta = document.getElementById('sgGrpMetaBar');
      if (meta && meta.parentElement === chatBox) chatBox.insertBefore(bar, meta);
      else chatBox.prepend(bar);
    }
    const status = getStatus();
    const color = status.locked ? '#EF4444' : status.pct < 20 ? '#F59E0B' : '#10B981';
    const label = status.locked
      ? (status.reason === 'buy_sell' ? '🔒 Long-Term Gate: 1 Buy + 1 Sell required' : '🔒 00m 00s — Chat Temp-Locked! Do 1 task')
      : `⏳ Task Timer: ${fmtMs(status.remainingMs)} left`;
    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;font-weight:700">
        <span>${label}</span><span>${status.pct}%</span>
      </div>
      <div style="height:4px;border-radius:999px;background:rgba(255,255,255,0.18);overflow:hidden">
        <div style="height:100%;width:${status.pct}%;background:${color};transition:width 0.4s"></div>
      </div>
    `;
    applyLockToComposer(status.locked, status.reason);
  }

  function mountDevPanel() {
    if (document.getElementById('sgDevChatGatePanel')) return;
    const host = document.getElementById('panel-controls') || document.querySelector('main') || document.body;
    const cfg = getConfig();
    const panel = document.createElement('section');
    panel.id = 'sgDevChatGatePanel';
    panel.className = 'section-card';
    panel.innerHTML = `
      <div class="section-head">
        <div>
          <h2>⏱️ AI Chat Gate &amp; Time-Bar Rules</h2>
          <p>Automatically temp-locks Group Chat when a user’s task timer expires or Long-Term Buy/Sell rule is unmet.</p>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:10px">
        <div>
          <label for="cgInterval" style="font-size:0.75rem;color:#94A3B8;display:block;margin-bottom:4px">Task Interval (minutes)</label>
          <input id="cgInterval" class="dev-input" type="number" min="5" max="10080" value="${cfg.intervalMins}" style="width:100%;box-sizing:border-box" />
        </div>
        <div>
          <label for="cgLongDays" style="font-size:0.75rem;color:#94A3B8;display:block;margin-bottom:4px">Long-Term Rule After (days)</label>
          <input id="cgLongDays" class="dev-input" type="number" min="1" max="365" value="${cfg.longTermDays}" style="width:100%;box-sizing:border-box" />
        </div>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;margin-bottom:10px">
        <input id="cgReqBuySell" type="checkbox" ${cfg.requireBuySellForLongTerm ? 'checked' : ''} />
        Require 1 Buy + 1 Sell for Long-Term Users
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button id="cgSaveBtn" class="btn btn-primary btn-sm" type="button">💾 Save Chat Gate Rules</button>
        <button id="cgResetTimerBtn" class="btn btn-sm" type="button">🔓 Unlock / Reset User Timer</button>
      </div>
      <div id="cgDevMsg" style="font-size:0.76rem;color:#6EE7B7;margin-top:6px"></div>
    `;
    host.prepend(panel);
    document.getElementById('cgSaveBtn').addEventListener('click', () => {
      saveConfig({
        intervalMins: Number(document.getElementById('cgInterval').value || 60),
        longTermDays: Number(document.getElementById('cgLongDays').value || 14),
        requireBuySellForLongTerm: document.getElementById('cgReqBuySell').checked
      });
      document.getElementById('cgDevMsg').textContent = '✅ Chat Gate rules saved!';
    });
    document.getElementById('cgResetTimerBtn').addEventListener('click', () => {
      markTaskDone();
      document.getElementById('cgDevMsg').textContent = '🔓 User chat timer reset & unlocked!';
    });
  }

  window.SG_CHAT_GATE = {
    getConfig,
    saveConfig,
    getState,
    getStatus,
    markTaskDone,
    markBuyDone,
    markSellDone,
    renderUserTimerBar,
    mountDevPanel
  };

  const isDev = /developer\.html/i.test(window.location.pathname || '');
  const start = () => {
    if (isDev) {
      mountDevPanel();
    } else {
      renderUserTimerBar();
      setInterval(renderUserTimerBar, 1000);
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(start, 600));
  } else {
    setTimeout(start, 600);
  }
})();
