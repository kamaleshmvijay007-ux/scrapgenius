// ScrapGenius — Smart Auto-Reconnect & Connection Health Manager
// Handles offline->online recovery, AI model retry, Service Worker safe refresh,
// and live camera stream watchdog/reconnect with exponential backoff!

window.SG_NET = (function () {
  const MAX_RETRIES = 5;
  const BACKOFF_MS = [1000, 2000, 4000, 6000, 8000];

  let status = navigator.onLine === false ? 'offline' : 'online'; // online | offline | reconnecting
  let retryTimer = null;
  let retryCount = 0;
  let pendingSwReload = false;
  const listeners = new Set();
  const reconnectHooks = new Set();

  function emit() {
    listeners.forEach((fn) => {
      try { fn({ status, retryCount, pendingSwReload }); } catch (_) {}
    });
  }

  function onStatus(fn) {
    listeners.add(fn);
    try { fn({ status, retryCount, pendingSwReload }); } catch (_) {}
    return () => listeners.delete(fn);
  }

  function onReconnect(fn) {
    reconnectHooks.add(fn);
    return () => reconnectHooks.delete(fn);
  }

  function setStatus(next, count = 0) {
    status = next;
    retryCount = count;
    emit();
  }

  function clearRetry() {
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  }

  async function probeNetwork() {
    if (navigator.onLine === false) return false;
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const to = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
      const res = await fetch(`./manifest.json?ping=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      });
      if (to) clearTimeout(to);
      return Boolean(res && res.ok);
    } catch (_) {
      // On local file or blocked probe, trust navigator.onLine softly
      return false;
    }
  }

  function scheduleNetworkRetry() {
    if (retryTimer) return;
    if (retryCount >= MAX_RETRIES) {
      setStatus('offline', retryCount);
      return;
    }
    const wait = BACKOFF_MS[Math.min(retryCount, BACKOFF_MS.length - 1)];
    setStatus('reconnecting', retryCount + 1);
    retryTimer = setTimeout(async () => {
      retryTimer = null;
      const ok = await probeNetwork();
      if (ok) {
        retryCount = 0;
        setStatus('online', 0);
        runHooks();
      } else {
        scheduleNetworkRetry();
      }
    }, wait);
  }

  async function runHooks() {
    for (const fn of reconnectHooks) {
      try { await fn(); } catch (_) {}
    }
  }

  async function checkNow() {
    clearRetry();
    setStatus('reconnecting', Math.min(retryCount + 1, MAX_RETRIES));
    const ok = await probeNetwork();
    if (ok) {
      retryCount = 0;
      setStatus('online', 0);
      await runHooks();
      return true;
    }
    retryCount = 0;
    setStatus('offline', 0);
    return false;
  }

  // Real-time browser lifecycle listeners
  window.addEventListener('online', async () => {
    clearRetry();
    setStatus('reconnecting', 1);
    const ok = await probeNetwork();
    if (ok || navigator.onLine) {
      retryCount = 0;
      setStatus('online', 0);
      runHooks();
    } else {
      scheduleNetworkRetry();
    }
  });

  window.addEventListener('offline', () => {
    clearRetry();
    setStatus('offline', 0);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (status !== 'online') checkNow();
      else runHooks();
    }
  });

  window.addEventListener('pageshow', () => {
    if (status !== 'online') checkNow();
  });

  // Live Camera Stream Watchdog — detects track end, mute, or frozen video frame and auto-reconnects!
  function createCameraWatchdog({ getVideo, isActive, onReconnectStart, onReconnectFail, restartFn }) {
    let stallTimer = null;
    let reconnectTimer = null;
    let lastTime = -1;
    let stalledTicks = 0;
    let attempts = 0;
    let restarting = false;
    let attachedTrack = null;

    function cleanupTimers() {
      if (stallTimer) { clearInterval(stallTimer); stallTimer = null; }
      if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    }

    function detachTrack() {
      if (attachedTrack) {
        try {
          attachedTrack.removeEventListener('ended', handleTrackDrop);
          attachedTrack.removeEventListener('mute', handleTrackMute);
        } catch (_) {}
        attachedTrack = null;
      }
    }

    function triggerReconnect(reason) {
      if (!isActive() || restarting) return;
      if (attempts >= MAX_RETRIES) {
        if (onReconnectFail) onReconnectFail(reason, attempts);
        return;
      }
      restarting = true;
      attempts += 1;
      const wait = BACKOFF_MS[Math.min(attempts - 1, BACKOFF_MS.length - 1)];
      if (onReconnectStart) onReconnectStart(attempts, MAX_RETRIES, reason);
      reconnectTimer = setTimeout(async () => {
        reconnectTimer = null;
        if (!isActive()) { restarting = false; return; }
        try {
          await restartFn();
          attempts = 0;
          stalledTicks = 0;
        } catch (_) {
          restarting = false;
          triggerReconnect('retry_failed');
          return;
        }
        restarting = false;
      }, wait);
    }

    function handleTrackDrop() { triggerReconnect('track_ended'); }
    function handleTrackMute() {
      // Short grace period because phones briefly mute during autofocus/call banner
      setTimeout(() => {
        if (attachedTrack && attachedTrack.muted && isActive()) triggerReconnect('track_muted');
      }, 1800);
    }

    function attach(stream) {
      stop();
      attempts = 0;
      stalledTicks = 0;
      lastTime = -1;
      const track = stream && stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
      if (track) {
        attachedTrack = track;
        try {
          track.addEventListener('ended', handleTrackDrop);
          track.addEventListener('mute', handleTrackMute);
        } catch (_) {}
      }
      stallTimer = setInterval(() => {
        if (!isActive()) { stop(); return; }
        const vid = getVideo();
        if (!vid || !vid.srcObject) return;
        const currTrack = vid.srcObject.getVideoTracks ? vid.srcObject.getVideoTracks()[0] : null;
        if (!currTrack || currTrack.readyState === 'ended') {
          triggerReconnect('stream_ended');
          return;
        }
        if (vid.readyState >= 2) {
          if (vid.currentTime === lastTime) {
            stalledTicks += 1;
            if (stalledTicks >= 3) {
              stalledTicks = 0;
              triggerReconnect('frame_frozen');
            }
          } else {
            lastTime = vid.currentTime;
            stalledTicks = 0;
          }
        }
      }, 1200);
    }

    function stop() {
      cleanupTimers();
      detachTrack();
      restarting = false;
      stalledTicks = 0;
    }

    return { attach, stop, triggerNow: () => { attempts = 0; triggerReconnect('manual'); } };
  }

  return {
    getStatus: () => status,
    onStatus,
    onReconnect,
    checkNow,
    setPendingSwReload: (v) => { pendingSwReload = Boolean(v); emit(); },
    hasPendingSwReload: () => pendingSwReload,
    createCameraWatchdog
  };
})();
