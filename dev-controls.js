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

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', renderUserBroadcast);
  }

  return {
    DEFAULT_CONTROLS,
    getControls,
    saveControls,
    setFeature,
    logAction,
    getActionLog,
    exportBackupSnapshot,
    renderUserBroadcast
  };
})();
