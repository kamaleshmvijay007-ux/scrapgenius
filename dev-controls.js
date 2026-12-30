// ScrapGenius — Whole-App Developer Control Center (v36)
// Provides Emergency Feature Toggles, Maintenance Mode, Broadcast Announcement Bar,
// AI Rules & Threshold Tuning, Backup Snapshot Export, and Immutable Control Action Log.
window.SG_DEV_CTRL = (function () {
  const CTRL_KEY = 'scrapgenius_dev_controls_v1';
  const LOG_KEY = 'scrapgenius_dev_action_log_v1';

  const DEFAULT_CONTROLS = {
    maintenanceMode: false,
    features: {
      marketplace: true,
      auction: true,
      signups: true,
      funTree: true,
      aiCamera: true
    },
    broadcast: {
      enabled: false,
      text: ''
    },
    thresholds: {
      selfieMatchPct: 80,
      blurThreshold: 40,
      maxDailyXp: 280
    }
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getControls() {
    const saved = safeParse(localStorage.getItem(CTRL_KEY), null);
    if (!saved || typeof saved !== 'object') {
      return JSON.parse(JSON.stringify(DEFAULT_CONTROLS));
    }
    return {
      ...DEFAULT_CONTROLS,
      ...saved,
      features: { ...DEFAULT_CONTROLS.features, ...(saved.features || {}) },
      broadcast: { ...DEFAULT_CONTROLS.broadcast, ...(saved.broadcast || {}) },
      thresholds: { ...DEFAULT_CONTROLS.thresholds, ...(saved.thresholds || {}) }
    };
  }

  function logAction(action, detail) {
    const list = safeParse(localStorage.getItem(LOG_KEY), []);
    list.unshift({
      id: 'DACT-' + Date.now().toString(36).toUpperCase(),
      ts: new Date().toISOString(),
      action,
      detail
    });
    if (list.length > 200) list.length = 200;
    try { localStorage.setItem(LOG_KEY, JSON.stringify(list)); } catch (_) {}
    return list[0];
  }

  function getActionLog() {
    return safeParse(localStorage.getItem(LOG_KEY), []);
  }

  function saveControls(patch, reason = 'Updated by Developer') {
    const curr = getControls();
    const next = {
      ...curr,
      ...patch,
      features: { ...curr.features, ...((patch && patch.features) || {}) },
      broadcast: { ...curr.broadcast, ...((patch && patch.broadcast) || {}) },
      thresholds: { ...curr.thresholds, ...((patch && patch.thresholds) || {}) }
    };
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(next)); } catch (_) {}
    logAction('CONTROLS_SAVED', reason);
    return next;
  }

  function setFeature(name, enabled) {
    const curr = getControls();
    curr.features[name] = Boolean(enabled);
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(curr)); } catch (_) {}
    logAction('FEATURE_TOGGLE', `${name} → ${enabled ? 'ON' : 'OFF'}`);
    return curr;
  }

  function exportBackupSnapshot() {
    const snapshot = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('scrapgenius_')) {
        snapshot[k] = safeParse(localStorage.getItem(k), localStorage.getItem(k));
      }
    }
    return JSON.stringify({ exportedAt: new Date().toISOString(), app: 'ScrapGenius', snapshot }, null, 2);
  }

  // Render live Broadcast Announcement Bar inside User App if enabled
  function renderUserBroadcast() {
    if (typeof document === 'undefined') return;
    const ctrl = getControls();
    let bar = document.getElementById('sgDevBroadcastBar');
    const shouldShow = (ctrl.maintenanceMode || (ctrl.broadcast && ctrl.broadcast.enabled && ctrl.broadcast.text));
    if (!shouldShow) {
      if (bar) bar.hidden = true;
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'sgDevBroadcastBar';
      bar.style.cssText = 'position:sticky;top:0;z-index:999;padding:8px 14px;text-align:center;font-size:0.82rem;font-weight:800;color:#fff;background:#145a32;border-bottom:2px solid #2ecc71;';
      document.body.prepend(bar);
    }
    if (ctrl.maintenanceMode) {
      bar.style.background = '#922b21';
      bar.textContent = '🚧 Maintenance Mode Active — App features are temporarily paused by Developer.';
    } else {
      bar.style.background = '#145a32';
      bar.textContent = `📢 ${ctrl.broadcast.text}`;
    }
    bar.hidden = false;
  }

  const APPLIED_CMD_KEY = 'scrapgenius_last_dev_cmd_v1';

  function issueGlobalCommand(type, delta = 0, note = '') {
    const curr = getControls();
    const cmd = {
      id: 'GCMD-' + Date.now().toString(36).toUpperCase(),
      type, // 'RESET_ALL' | 'LEVEL_DELTA'
      delta: Number(delta || 0),
      note: note || type,
      at: new Date().toISOString()
    };
    curr.globalCmd = cmd;
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(curr)); } catch (_) {}
    logAction('GLOBAL_CMD_' + type, `Applied to ALL customers: ${note || type} (delta: ${cmd.delta})`);
    return cmd;
  }

  const USER_CMD_KEY = 'scrapgenius_user_cmds_v1';

  function issueUserCommand(userKey, type, value = 0, note = '') {
    const key = String(userKey || '').trim().toLowerCase();
    if (!key) return null;
    const map = safeParse(localStorage.getItem(USER_CMD_KEY), {});
    const cmd = {
      id: 'UCMD-' + Date.now().toString(36).toUpperCase(),
      userKey: key,
      type, // 'RESET_USER' | 'LEVEL_DELTA' | 'SET_PLAN'
      value,
      note: note || type,
      at: new Date().toISOString()
    };
    map[key] = cmd;
    try { localStorage.setItem(USER_CMD_KEY, JSON.stringify(map)); } catch (_) {}
    logAction('USER_CMD_' + type, `Target ${key}: ${note || type} (${value})`);
    return cmd;
  }

  function applyCommandPayload(cmd) {
    if (cmd.type === 'RESET_ALL' || cmd.type === 'RESET_USER') {
      const keepKeys = new Set([CTRL_KEY, LOG_KEY, APPLIED_CMD_KEY, USER_CMD_KEY]);
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('scrapgenius_') && !keepKeys.has(k)) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } else if (cmd.type === 'LEVEL_DELTA') {
      const game = safeParse(localStorage.getItem('scrapgenius_game_v2'), null);
      if (game && typeof game === 'object') {
        const currXp = Number(game.xp || 0);
        const currLv = Math.min(100, Math.max(1, Math.floor(Math.sqrt(currXp / 40)) + 1));
        const targetLv = Math.max(1, Math.min(100, currLv + Number(cmd.delta !== undefined ? cmd.delta : cmd.value || 0)));
        const targetXp = targetLv <= 1 ? 0 : Math.pow(targetLv - 1, 2) * 40;
        game.xp = targetXp;
        game.score = Math.min(Number(game.score || 0), targetXp * 2);
        try { localStorage.setItem('scrapgenius_game_v2', JSON.stringify(game)); } catch (_) {}
      }
    } else if (cmd.type === 'SET_PLAN') {
      const billing = safeParse(localStorage.getItem('scrapgenius_billing_v1'), { plan: 'free', history: [] });
      billing.plan = String(cmd.value || 'free').toLowerCase();
      try { localStorage.setItem('scrapgenius_billing_v1', JSON.stringify(billing)); } catch (_) {}
    }
  }

  function applyGlobalCommandIfPending() {
    if (typeof localStorage === 'undefined') return null;
    const ctrl = getControls();
    const cmd = ctrl.globalCmd;
    if (cmd && cmd.id && localStorage.getItem(APPLIED_CMD_KEY) !== cmd.id) {
      applyCommandPayload(cmd);
      try { localStorage.setItem(APPLIED_CMD_KEY, cmd.id); } catch (_) {}
    }
    // Check per-user command for currently signed-in user
    const auth = safeParse(localStorage.getItem('scrapgenius_auth_v1'), {});
    const activeKey = String(auth.currentEmail || 'local').trim().toLowerCase();
    const userCmds = safeParse(localStorage.getItem(USER_CMD_KEY), {});
    const uCmd = userCmds[activeKey];
    if (uCmd && uCmd.id && localStorage.getItem(APPLIED_CMD_KEY + '_' + activeKey) !== uCmd.id) {
      applyCommandPayload(uCmd);
      try { localStorage.setItem(APPLIED_CMD_KEY + '_' + activeKey, uCmd.id); } catch (_) {}
      return uCmd;
    }
    return cmd || null;
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      applyGlobalCommandIfPending();
      renderUserBroadcast();
    });
  }

  return {
    DEFAULT_CONTROLS,
    getControls,
    saveControls,
    setFeature,
    issueGlobalCommand,
    issueUserCommand,
    applyGlobalCommandIfPending,
    logAction,
    getActionLog,
    exportBackupSnapshot,
    renderUserBroadcast
  };
})();
