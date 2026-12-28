// ScrapGenius — Web-Layer Screen Capture, Mirroring & Anti-Leak Shield
// Implements the strongest protections allowed by standard web browsers:
//  - Blocks right-click context menu, drag-save, text/media selection & Ctrl/Cmd+P printing
//  - Intercepts PrintScreen / Save / Print / DevTools shortcuts & drops blackout shield
//  - Triggers privacy shield on tab switch, window blur & external display/mirroring cues
//  - Renders a dynamic diagonal anti-leak watermark overlay across every page
//  - Disables Picture-in-Picture on media elements
// HONEST NOTE: Websites/PWAs cannot hard-block OS hardware screenshot buttons
// (Power+Volume, Cmd+Shift+4) or OS AirPlay/Miracast. True hard FLAG_SECURE requires
// wrapping this app in a native Android/iOS shell (Capacitor / Kotlin / Swift).
window.SG_SHIELD = (function () {
  let initialized = false;
  let shieldEl = null;
  let shieldReasonEl = null;
  let wmLayer = null;
  let wmTimer = null;
  let mirrorTimer = null;
  let getWmTextFn = () => 'SCRAPGENIUS • PROTECTED';
  let onEventFn = null;
  let isShielded = false;
  let isExtendedDisplay = false;
  let blockedEvents = 0;

  function emit(action, detail) {
    blockedEvents += 1;
    if (typeof onEventFn === 'function') {
      try { onEventFn(action, detail); } catch (_) {}
    }
  }

  function escapeXml(str) {
    return String(str || '').replace(/[<>&'"]/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
    }[c]));
  }

  function updateWatermark() {
    if (!wmLayer) return;
    const raw = String(getWmTextFn() || 'SCRAPGENIUS • PROTECTED').slice(0, 48);
    const stamp = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const label = escapeXml(`${raw} • ${stamp}`);
    const offset = (Date.now() % 7) * 8;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
      <text x="16" y="96" transform="rotate(-24 160 90)" fill="rgba(22, 62, 44, 0.085)" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="1">${label}</text>
    </svg>`;
    const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    wmLayer.style.backgroundImage = `url("${encoded}")`;
    wmLayer.style.backgroundPosition = `${offset}px ${offset}px`;
  }

  function triggerShield(reason, action = 'CAPTURE_ATTEMPT', autoHideMs = 0) {
    if (!shieldEl) return;
    isShielded = true;
    document.body.classList.add('sg-shield-active');
    shieldEl.hidden = false;
    if (shieldReasonEl) {
      shieldReasonEl.textContent = reason || 'Screen capture or mirroring is blocked to protect creators & buyers.';
    }
    emit(action, reason || 'Privacy shield triggered');
    if (autoHideMs > 0) {
      setTimeout(() => {
        if (!document.hidden && !isExtendedDisplay) dismiss();
      }, autoHideMs);
    }
  }

  function dismiss() {
    if (!shieldEl) return;
    isShielded = false;
    document.body.classList.remove('sg-shield-active');
    shieldEl.hidden = true;
    updateWatermark();
  }

  function attemptClipboardClear() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('Screenshot blocked by ScrapGenius Privacy Shield.').catch(() => {});
      }
    } catch (_) {}
  }

  function checkMirrorCues() {
    // 1. Chromium Multi-Screen / Extended Display API cue
    const ext = Boolean(window.screen && window.screen.isExtended === true);
    if (ext && !isExtendedDisplay) {
      isExtendedDisplay = true;
      triggerShield('External display / screen mirroring detected! Disconnect extra screen to continue.', 'MIRROR_WARNING');
    } else if (!ext && isExtendedDisplay) {
      isExtendedDisplay = false;
    }

    // 2. Keep Picture-in-Picture AND Remote Playback (Screen Cast) disabled on all videos
    document.querySelectorAll('video').forEach((v) => {
      try {
        v.disablePictureInPicture = true;
        v.disableRemotePlayback = true;
        v.setAttribute('disablepictureinpicture', '');
        v.setAttribute('disableremoteplayback', '');
        v.setAttribute('controlslist', 'nodownload nopictureinpicture noremoteplayback');
      } catch (_) {}
    });

    // 3. Detect screen-cast receiver / extended screen APIs when exposed
    try {
      if (navigator.presentation && navigator.presentation.receiver) {
        navigator.presentation.receiver.connectionList.then((list) => {
          if (list && list.connections && list.connections.length > 0) {
            triggerShield('Screen casting detected! Please disconnect casting to protect makers & buyers.', 'CAST_BLOCK');
          }
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function init({ getWatermarkText, onEvent } = {}) {
    if (typeof getWatermarkText === 'function') getWmTextFn = getWatermarkText;
    if (typeof onEvent === 'function') onEventFn = onEvent;
    shieldEl = document.getElementById('sgPrivacyShield');
    shieldReasonEl = document.getElementById('sgShieldReason');
    wmLayer = document.getElementById('sgWatermarkLayer');

    const resumeBtn = document.getElementById('sgShieldResumeBtn');
    if (resumeBtn && !resumeBtn.dataset.bound) {
      resumeBtn.dataset.bound = '1';
      resumeBtn.addEventListener('click', () => {
        if (window.screen && window.screen.isExtended === true) {
          if (shieldReasonEl) {
            shieldReasonEl.textContent = 'Extra screen or mirroring is still connected. Disconnect it to view safely, or continue with your owner tag visible.';
          }
          if (resumeBtn.dataset.confirmedOnce === '1') {
            resumeBtn.dataset.confirmedOnce = '';
            isExtendedDisplay = false;
            dismiss();
          } else {
            resumeBtn.dataset.confirmedOnce = '1';
            resumeBtn.textContent = '⚠️ Continue Safely (Tagged)';
          }
          return;
        }
        dismiss();
      });
    }

    if (initialized) {
      updateWatermark();
      return;
    }
    initialized = true;
    document.body.classList.add('sg-content-protected');

    // Block in-page screen capture / recording requests (getDisplayMedia)
    try {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === 'function') {
        navigator.mediaDevices.getDisplayMedia = async () => {
          triggerShield('Screen recording and casting are disabled to protect creators & buyers.', 'CAST_BLOCK');
          throw new DOMException('Screen capture is disabled by ScrapGenius Privacy Shield.', 'NotAllowedError');
        };
      }
    } catch (_) {}

    // Block right-click & drag-to-save on media
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      emit('CONTEXT_BLOCK', 'Right-click / save menu blocked');
    });
    document.addEventListener('dragstart', (e) => {
      if (e.target && (e.target.tagName === 'IMG' || e.target.tagName === 'SVG' || e.target.tagName === 'VIDEO')) {
        e.preventDefault();
      }
    });
    document.addEventListener('copy', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        emit('COPY_BLOCK', 'Copy blocked to protect listings');
      }
    });

    // Intercept screenshot / save / print / devtools hotkeys
    document.addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const isPrintScr = k === 'printscreen' || e.keyCode === 44;
      const isPrint = ctrl && k === 'p';
      const isSave = ctrl && k === 's';
      const isSnip = ctrl && e.shiftKey && (k === 's' || k === 'i' || k === 'j' || k === 'c');
      const isViewSrc = ctrl && k === 'u';
      const isF12 = k === 'f12';
      if (isPrintScr || isPrint || isSave || isSnip || isViewSrc || isF12) {
        e.preventDefault();
        e.stopPropagation();
        if (isPrintScr) attemptClipboardClear();
        triggerShield(
          isPrintScr
            ? 'Screenshot attempt blocked! Screen hidden & recorded.'
            : isPrint
              ? 'Printing / PDF save is disabled to protect creators.'
              : 'Quick-capture or inspection shortcut blocked for safety.',
          'CAPTURE_ATTEMPT',
          2400
        );
      }
    }, true);

    document.addEventListener('keyup', (e) => {
      if ((e.key || '').toLowerCase() === 'printscreen' || e.keyCode === 44) {
        attemptClipboardClear();
        triggerShield('Screenshot key detected! Content hidden for safety.', 'CAPTURE_ATTEMPT', 2400);
      }
    }, true);

    // Block Print events
    window.addEventListener('beforeprint', () => {
      triggerShield('Printing and PDF saving are turned off on ScrapGenius.', 'CAPTURE_ATTEMPT');
    });

    // Hide content immediately on app switch / capture sheet / page hide
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        triggerShield('App moved to background — screen hidden for safety.', 'BLUR_SHIELD');
      }
    });
    window.addEventListener('pagehide', () => {
      triggerShield('Screen hidden while leaving app.', 'BLUR_SHIELD');
    });

    // Blur shield (skip only while camera modal or file picker is open)
    window.addEventListener('blur', () => {
      const camModal = document.getElementById('cameraModal');
      const camOpen = camModal && !camModal.hidden;
      const filePicking = Boolean(document.body.dataset.filePickerOpen === '1');
      if (!camOpen && !filePicking) {
        triggerShield('Window lost focus — content veiled against screen capture & mirroring.', 'BLUR_SHIELD');
      }
    });

    // Mark transient file-picker opens so picking photos doesn't interrupt users
    document.addEventListener('click', (e) => {
      const lbl = e.target && e.target.closest ? e.target.closest('label[for], input[type="file"]') : null;
      if (lbl) {
        document.body.dataset.filePickerOpen = '1';
        setTimeout(() => { delete document.body.dataset.filePickerOpen; }, 4000);
      }
    });

    // Observe dynamic <video> tags to keep PiP & casting disabled
    if (window.MutationObserver) {
      new MutationObserver(() => checkMirrorCues()).observe(document.body, { childList: true, subtree: true });
    }

    // Monitor external display changes
    if (window.screen && typeof window.screen.addEventListener === 'function') {
      try { window.screen.addEventListener('change', checkMirrorCues); } catch (_) {}
    }

    // Block Chromium Presentation/Casting API if available
    if (navigator.presentation && navigator.presentation.defaultRequest) {
      try { navigator.presentation.defaultRequest = null; } catch (_) {}
    }

    updateWatermark();
    checkMirrorCues();
    wmTimer = setInterval(updateWatermark, 30000);
    mirrorTimer = setInterval(checkMirrorCues, 5000);
  }

  function getStatus() {
    return {
      protected: initialized,
      isShielded,
      isExtended: Boolean(window.screen && window.screen.isExtended === true),
      blockedEvents
    };
  }

  return {
    init,
    triggerShield,
    dismiss,
    updateWatermark,
    getStatus,
    honestNote: 'Strict browser shield active against quick screenshots, copy/save/print, in-app screen recording, video casting, background previews & extra screens, with live owner watermarking. Phone hardware buttons require the native mobile app version.'
  };
})();
