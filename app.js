// ScrapGenius — Interactive App Logic (PWA Prototype)
(function () {
  const STORAGE_KEY = 'scrapgenius_saves_v1';
  const PREFS_KEY = 'scrapgenius_prefs_v1';

  const state = {
    lang: 'tanglish',
    mode: 'comedy',
    scaleFilter: 'all',
    view: 'home',
    currentItem: null,
    currentPhoto: null,
    roastIdx: 0,
    tierIdx: 0,
    checkedSteps: {},
    timerSec: 120,
    timerRunning: false,
    timerHandle: null,
    cameraStream: null,
    facingMode: 'environment',
    pendingPhoto: null,
    saved: [],
    deferredPrompt: null
  };

  // Load persisted prefs & saves
  try {
    const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    if (prefs.lang && window.SG_I18N[prefs.lang]) state.lang = prefs.lang;
    if (prefs.dark) document.body.classList.add('dark');
    state.saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(state.saved)) state.saved = [];
  } catch (_) {}

  const $ = (id) => document.getElementById(id);
  const t = () => window.SG_I18N[state.lang] || window.SG_I18N.tanglish;
  const pick = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.tanglish || obj.english || Object.values(obj)[0] || '';
  };

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        lang: state.lang,
        dark: document.body.classList.contains('dark')
      }));
    } catch (_) {}
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
    } catch (_) {}
  }

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // PWA install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    $('installBtn').hidden = false;
  });

  $('installBtn').addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    try { await state.deferredPrompt.userChoice; } catch (_) {}
    state.deferredPrompt = null;
    $('installBtn').hidden = true;
  });

  // Placeholder hook for Phase 2 Real AI Vision integration
  async function analyzeWithRealVisionAI(_imageDataUrl) {
    // Phase 2: POST { image: _imageDataUrl, lang: state.lang } to your secure backend
    // which calls Gemini Vision API and returns structured { itemName, roast, tiers, safety }.
    return null;
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2400);
  }

  function triggerConfetti() {
    const layer = $('confettiLayer');
    const colors = ['#1B6B4A', '#E89B2D', '#C85038', '#3DA678', '#F2C14E'];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.25 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function formatMoney(n) {
    if (n >= 100000) return '₹' + (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L+';
    if (n >= 10000) return '₹' + Math.round(n / 1000) + 'k';
    return '₹' + Number(n || 0).toLocaleString('en-IN');
  }

  function getScaleLabel(scale) {
    const d = t();
    if (scale === 'macro') return d.scaleMacro;
    if (scale === 'midi') return d.scaleMidi;
    return d.scaleMicro;
  }

  function getDiffLabel(diff) {
    const d = t();
    if (diff === 'pro') return d.difficultyPro;
    if (diff === 'med') return d.difficultyMed;
    return d.difficultyEasy;
  }

  function getTimeLabel(tier) {
    if (tier.timeLabel) return tier.timeLabel;
    return `${tier.minutes} ${t().minutesLabel}`;
  }

  function applyI18N() {
    const d = t();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (d[key]) el.textContent = d[key];
    });
    $('itemSearchInput').placeholder = d.orType;
    $('confirmItemInput').placeholder = d.customPlaceholder;
    $('headerTagline').textContent = state.lang === 'tamil' ? 'பேப்பர் முதல் பில்டிங் வரை' : 'Paper to Buildings';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    $('themeIcon').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    updateSavedBadge();
    renderCatalog();
    if (state.currentItem) renderResult();
    renderSavedView();
  }

  function switchView(name) {
    state.view = name;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const targetId = name === 'home' ? 'viewHome' : name === 'result' ? 'viewResult' : name === 'saved' ? 'viewSaved' : 'viewRoadmap';
    $(targetId).classList.add('active');

    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
      const match = btn.dataset.view === (name === 'result' ? 'home' : name);
      btn.classList.toggle('active', match);
    });

    if (name === 'saved') renderSavedView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateSavedBadge() {
    const badge = $('savedBadgeCount');
    badge.textContent = state.saved.length;
    badge.hidden = state.saved.length === 0;
  }

  function renderCatalog() {
    const grid = $('itemGrid');
    const items = window.SG_ITEMS.filter((it) => state.scaleFilter === 'all' || it.scale === state.scaleFilter);

    grid.innerHTML = items.map((item) => {
      const scClass = item.scale === 'macro' ? 'scale-macro' : item.scale === 'midi' ? 'scale-midi' : 'scale-micro';
      return `
        <button class="item-card" type="button" data-item-id="${item.id}">
          <div class="item-card-top">
            <span class="item-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="scale-chip ${scClass}">${getScaleLabel(item.scale)}</span>
          </div>
          <h3 class="item-name">${pick(item.name)}</h3>
          <div class="item-foot">
            <span>${item.category}</span>
            <span class="item-save">${item.savingsLabel || formatMoney(item.maxSavings)}</span>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.item-card').forEach((card) => {
      card.addEventListener('click', () => {
        const found = window.SG_ITEMS.find((x) => x.id === card.dataset.itemId);
        if (found) runScan(found, null);
      });
    });

    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.scale === state.scaleFilter);
    });
  }

  function matchItemFromQuery(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return null;

    // Exact or keyword substring match
    let best = null;
    let bestScore = 0;
    for (const item of window.SG_ITEMS) {
      let score = 0;
      const names = [item.name.english, item.name.tanglish, item.name.tamil].join(' ').toLowerCase();
      if (names.includes(q)) score += 10;
      for (const kw of item.keywords || []) {
        const k = kw.toLowerCase();
        if (q === k) score += 12;
        else if (q.includes(k) || k.includes(q)) score += Math.min(k.length, 6);
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    return bestScore >= 3 ? best : window.SG_buildCustomItem(query);
  }

  function runScan(item, photoDataUrl) {
    stopTimer();
    const overlay = $('scanOverlay');
    const media = $('scanPreviewMedia');
    const status = $('scanStatusText');
    const lines = t().loadingLines;

    media.innerHTML = photoDataUrl
      ? `<img src="${photoDataUrl}" alt="Scanning preview" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    let lineIdx = 0;
    status.textContent = lines[0];
    overlay.hidden = false;

    const interval = setInterval(() => {
      lineIdx = (lineIdx + 1) % lines.length;
      status.textContent = lines[lineIdx];
    }, 420);

    setTimeout(() => {
      clearInterval(interval);
      overlay.hidden = true;
      state.currentItem = item;
      state.currentPhoto = photoDataUrl;
      state.roastIdx = 0;
      state.tierIdx = 0;
      state.checkedSteps = {};
      resetTimerToTier();
      renderResult();
      switchView('result');
    }, 1350);
  }

  function renderResult() {
    const item = state.currentItem;
    if (!item) return;

    const media = $('resultMedia');
    media.innerHTML = state.currentPhoto
      ? `<img src="${state.currentPhoto}" alt="${pick(item.name)}" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    const sc = $('resultScaleTag');
    sc.textContent = getScaleLabel(item.scale);
    sc.className = `scale-chip ${item.scale === 'macro' ? 'scale-macro' : item.scale === 'midi' ? 'scale-midi' : 'scale-micro'}`;

    $('resultCategoryTag').textContent = item.category;
    $('resultName').textContent = pick(item.name);

    const quoteEl = $('resultQuote');
    const roasts = (item.roasts && item.roasts[state.lang]) || (item.roasts && item.roasts.tanglish) || ['Ready to reuse!'];
    if (state.mode === 'comedy') {
      quoteEl.textContent = `“${roasts[state.roastIdx % roasts.length]}”`;
      quoteEl.classList.remove('serious');
      $('roastAgainBtn').hidden = false;
    } else {
      quoteEl.textContent = t().seriousNote;
      quoteEl.classList.add('serious');
      $('roastAgainBtn').hidden = true;
    }

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });

    $('statKuppai').textContent = `${item.kuppaiScore}/10`;
    $('statPotential').textContent = `${item.potentialScore}%`;
    $('statSavings').textContent = item.savingsLabel || formatMoney(item.maxSavings);
    $('statImpact').textContent = item.impactText || (item.weightKg ? `${item.weightKg} kg` : 'High');

    if (item.safety) {
      $('safetyBanner').hidden = false;
      $('safetyText').textContent = pick(item.safety);
    } else {
      $('safetyBanner').hidden = true;
    }

    document.querySelectorAll('.tier-tab').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === state.tierIdx);
    });

    renderTier();
  }

  function renderTier() {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    if (!tier) return;

    $('tierTitle').textContent = pick(tier.title);
    $('tierTimePill').textContent = `⏱️ ${getTimeLabel(tier)}`;
    $('tierDiffPill').textContent = `⚡ ${getDiffLabel(tier.difficulty)}`;
    $('tierSavePill').textContent = `💰 ${formatMoney(tier.savings)}`;

    const mats = (tier.materials && tier.materials[state.lang]) || (tier.materials && tier.materials.english) || [];
    $('materialsList').innerHTML = mats.map((m) => `<li>${m}</li>`).join('');

    const steps = (tier.steps && tier.steps[state.lang]) || (tier.steps && tier.steps.english) || [];
    const tierKey = `${item.id}_${state.tierIdx}`;
    const checks = state.checkedSteps[tierKey] || {};

    $('stepsList').innerHTML = steps.map((step, i) => {
      const done = Boolean(checks[i]);
      return `
        <li class="step-item ${done ? 'done' : ''}" data-step="${i}">
          <input type="checkbox" ${done ? 'checked' : ''} aria-label="Step ${i + 1}" />
          <span><strong>${i + 1}.</strong> ${step}</span>
        </li>
      `;
    }).join('');

    $('stepsList').querySelectorAll('.step-item').forEach((li) => {
      li.addEventListener('click', (e) => {
        const idx = Number(li.dataset.step);
        const cb = li.querySelector('input');
        if (e.target !== cb) cb.checked = !cb.checked;
        if (!state.checkedSteps[tierKey]) state.checkedSteps[tierKey] = {};
        state.checkedSteps[tierKey][idx] = cb.checked;
        li.classList.toggle('done', cb.checked);
        updateChecklistProgress(steps.length, state.checkedSteps[tierKey]);
      });
    });

    updateChecklistProgress(steps.length, checks);
    updateTimerDisplay();
  }

  function updateChecklistProgress(total, checks) {
    const doneCount = Object.values(checks || {}).filter(Boolean).length;
    $('checklistProgressText').textContent = `${doneCount}/${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $('checklistProgressBar').style.width = `${pct}%`;
  }

  // Craft Timer
  function resetTimerToTier() {
    stopTimer();
    const tier = state.currentItem && state.currentItem.tiers[state.tierIdx];
    const mins = tier ? Math.max(1, tier.minutes || 5) : 5;
    state.timerSec = mins * 60;
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    const m = String(Math.floor(state.timerSec / 60)).padStart(2, '0');
    const s = String(state.timerSec % 60).padStart(2, '0');
    $('timerDisplay').textContent = `${m}:${s}`;
    $('timerToggleBtn').textContent = state.timerRunning ? t().pauseTimer : t().startTimer;
  }

  function stopTimer() {
    state.timerRunning = false;
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    updateTimerDisplay();
  }

  $('timerToggleBtn').addEventListener('click', () => {
    if (state.timerRunning) {
      stopTimer();
      return;
    }
    state.timerRunning = true;
    updateTimerDisplay();
    state.timerHandle = setInterval(() => {
      if (state.timerSec > 0) {
        state.timerSec -= 1;
        updateTimerDisplay();
      } else {
        stopTimer();
        triggerConfetti();
        showToast('⏰ Time up! Mass build check pannunga!');
      }
    }, 1000);
  });

  $('timerResetBtn').addEventListener('click', resetTimerToTier);

  // Save Build
  $('saveBuildBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    const entry = {
      uid: Date.now().toString(36),
      itemId: item.id,
      emoji: item.emoji,
      scale: item.scale,
      itemName: item.name,
      tierTitle: tier.title,
      savings: tier.savings || 0,
      weightKg: item.weightKg || 0,
      photo: state.currentPhoto ? state.currentPhoto.slice(0, 220000) : null,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    };
    state.saved.unshift(entry);
    persistSaved();
    updateSavedBadge();
    triggerConfetti();
    showToast(t().builtDone);
  });

  function renderSavedView() {
    const totalRs = state.saved.reduce((sum, x) => sum + Number(x.savings || 0), 0);
    const totalKg = state.saved.reduce((sum, x) => sum + Number(x.weightKg || 0), 0);
    const stats = { count: state.saved.length, savedRs: totalRs, weightKg: totalKg };

    $('sumCount').textContent = stats.count;
    $('sumSavings').textContent = formatMoney(totalRs);
    $('sumWeight').textContent = `${totalKg.toFixed(1)} kg`;

    $('badgesGrid').innerHTML = window.SG_BADGES.map((b) => {
      const unlocked = b.req(stats);
      return `
        <div class="badge-card ${unlocked ? 'unlocked' : ''}">
          <span class="badge-ico" aria-hidden="true">${b.icon}</span>
          <div>
            <strong>${pick(b.name)}</strong>
            <span>${pick(b.desc)}</span>
          </div>
        </div>
      `;
    }).join('');

    const list = $('savedList');
    if (state.saved.length === 0) {
      list.innerHTML = `<div class="saved-empty">${t().savedEmpty}</div>`;
      return;
    }

    list.innerHTML = state.saved.map((entry) => `
      <div class="saved-row">
        <div class="saved-thumb">
          ${entry.photo ? `<img src="${entry.photo}" alt="" />` : `<span aria-hidden="true">${entry.emoji || '✨'}</span>`}
        </div>
        <div class="saved-meta">
          <strong>${pick(entry.tierTitle)}</strong>
          <span>${pick(entry.itemName)} • ${formatMoney(entry.savings)} • ${entry.createdAt}</span>
        </div>
        <button class="btn btn-ghost btn-sm" data-del-uid="${entry.uid}" type="button">${t().deleteItem}</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-del-uid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.saved = state.saved.filter((x) => x.uid !== btn.dataset.delUid);
        persistSaved();
        updateSavedBadge();
        renderSavedView();
      });
    });
  }

  // Camera Handling
  async function startCamera() {
    stopCamera();
    $('cameraErrorBox').hidden = true;
    $('cameraWrap').hidden = false;
    $('cameraActions').hidden = false;
    $('cameraModal').hidden = false;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $('cameraWrap').hidden = true;
      $('cameraActions').hidden = true;
      $('cameraErrorBox').hidden = false;
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: state.facingMode },
        audio: false
      });
      state.cameraStream = stream;
      $('cameraVideo').srcObject = stream;
    } catch (_) {
      $('cameraWrap').hidden = true;
      $('cameraActions').hidden = true;
      $('cameraErrorBox').hidden = false;
    }
  }

  function stopCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((tr) => tr.stop());
      state.cameraStream = null;
    }
    $('cameraVideo').srcObject = null;
  }

  $('openCameraBtn').addEventListener('click', startCamera);
  $('closeCameraBtn').addEventListener('click', () => {
    stopCamera();
    $('cameraModal').hidden = true;
  });

  $('flipCameraBtn').addEventListener('click', () => {
    state.facingMode = state.facingMode === 'environment' ? 'user' : 'environment';
    startCamera();
  });

  $('capturePhotoBtn').addEventListener('click', () => {
    const video = $('cameraVideo');
    const canvas = $('captureCanvas');
    if (!video.videoWidth) return;
    const maxW = 720;
    const scale = Math.min(1, maxW / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    stopCamera();
    $('cameraModal').hidden = true;
    openPhotoConfirm(dataUrl);
  });

  // File Upload Handling
  $('photoUploadInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    stopCamera();
    $('cameraModal').hidden = true;
    const reader = new FileReader();
    reader.onload = () => {
      openPhotoConfirm(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  async function openPhotoConfirm(dataUrl) {
    // Check if Phase 2 real AI Vision backend is configured
    const aiMatch = await analyzeWithRealVisionAI(dataUrl);
    if (aiMatch) {
      runScan(aiMatch, dataUrl);
      return;
    }
    state.pendingPhoto = dataUrl;
    $('confirmPreviewImg').src = dataUrl;
    $('confirmItemInput').value = '';
    const chipsWrap = $('confirmQuickChips');
    chipsWrap.innerHTML = window.SG_ITEMS.map((item) => `
      <button class="quick-chip" type="button" data-pick-id="${item.id}">${item.emoji} ${pick(item.name)}</button>
    `).join('');
    chipsWrap.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const found = window.SG_ITEMS.find((x) => x.id === chip.dataset.pickId);
        $('confirmModal').hidden = true;
        if (found) runScan(found, state.pendingPhoto);
      });
    });
    $('confirmModal').hidden = false;
    setTimeout(() => $('confirmItemInput').focus(), 80);
  }

  $('closeConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('cancelConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('submitConfirmBtn').addEventListener('click', () => {
    const val = $('confirmItemInput').value.trim();
    const matched = matchItemFromQuery(val || 'scrap paper');
    $('confirmModal').hidden = true;
    runScan(matched, state.pendingPhoto);
  });

  // Shareable Meme Card Canvas Generator
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || '').split(/\s+/);
    let line = '';
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + lineCount * lineHeight);
        line = words[i];
        lineCount++;
        if (maxLines && lineCount >= maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, y + lineCount * lineHeight);
    return y + (lineCount + 1) * lineHeight;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function renderShareCard() {
    const item = state.currentItem;
    if (!item) return;
    const canvas = $('shareCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Background cream canvas
    ctx.fillStyle = '#F7F4EC';
    ctx.fillRect(0, 0, W, H);

    // Top forest green header band
    ctx.fillStyle = '#1B6B4A';
    ctx.fillRect(0, 0, W, 130);

    ctx.fillStyle = '#F7F4EC';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('ScrapGenius', 44, 68);
    ctx.fillStyle = '#CBE7D8';
    ctx.font = '600 22px system-ui, sans-serif';
    ctx.fillText('Paper to Buildings • Reimagined', 44, 102);

    // Item Title Badge
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E2DAC8';
    ctx.lineWidth = 3;
    drawRoundRect(ctx, 40, 165, W - 80, 180, 24);
    ctx.fill();
    ctx.stroke();

    ctx.font = '86px system-ui, sans-serif';
    ctx.fillText(item.emoji, 72, 282);

    ctx.fillStyle = '#1B6B4A';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(getScaleLabel(item.scale).toUpperCase(), 190, 222);

    ctx.fillStyle = '#1F2421';
    ctx.font = 'bold 34px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(item.name), 190, 268, 450, 40, 2);

    // Roast Callout
    const roasts = (item.roasts && item.roasts[state.lang]) || ['Ready to reuse!'];
    const quote = state.mode === 'comedy' ? `“${roasts[state.roastIdx % roasts.length]}”` : t().seriousNote;

    ctx.fillStyle = '#FDF2DF';
    drawRoundRect(ctx, 40, 378, W - 80, 175, 22);
    ctx.fill();
    ctx.fillStyle = '#E89B2D';
    ctx.fillRect(40, 378, 10, 175);

    ctx.fillStyle = '#1F2421';
    ctx.font = '600 26px system-ui, sans-serif';
    wrapCanvasText(ctx, quote, 74, 434, W - 140, 36, 4);

    // Metrics Strip
    const tier = item.tiers[state.tierIdx];
    const metrics = [
      { k: 'POTENTIAL', v: `${item.potentialScore}%` },
      { k: 'WASTE LEVEL', v: `${item.kuppaiScore}/10` },
      { k: 'EST. VALUE', v: item.savingsLabel || formatMoney(item.maxSavings) }
    ];
    metrics.forEach((m, i) => {
      const bx = 40 + i * 220;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E2DAC8';
      drawRoundRect(ctx, bx, 585, 200, 110, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#5A625C';
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.fillText(m.k, bx + 20, 624);

      ctx.fillStyle = i === 0 ? '#1B6B4A' : i === 2 ? '#C27B12' : '#1F2421';
      ctx.font = '800 34px system-ui, sans-serif';
      ctx.fillText(m.v, bx + 20, 672);
    });

    // Top Upgrade Box
    ctx.fillStyle = '#1B6B4A';
    drawRoundRect(ctx, 40, 725, W - 80, 115, 20);
    ctx.fill();

    ctx.fillStyle = '#CBE7D8';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText('TOP REIMAGINATION BLUEPRINT', 68, 766);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(tier.title), 68, 808, W - 140, 34, 1);

    ctx.fillStyle = '#5A625C';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Made with ScrapGenius • From tiny paper to abandoned buildings', 100, 876);

    $('nativeShareBtn').hidden = !navigator.share;
  }

  $('openShareBtn').addEventListener('click', () => {
    renderShareCard();
    $('shareModal').hidden = false;
  });

  $('closeShareBtn').addEventListener('click', () => { $('shareModal').hidden = true; });

  $('downloadShareBtn').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `scrapgenius-${state.currentItem ? state.currentItem.id : 'card'}.png`;
    link.href = $('shareCanvas').toDataURL('image/png');
    link.click();
    showToast('PNG downloaded!');
  });

  $('copyShareBtn').addEventListener('click', async () => {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    const roasts = (item.roasts && item.roasts[state.lang]) || [''];
    const txt = `ScrapGenius Verdict: ${pick(item.name)} (${getScaleLabel(item.scale)})\n${roasts[state.roastIdx % roasts.length]}\nTop Idea: ${pick(tier.title)} (${formatMoney(tier.savings)} value!)`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast(t().copied);
    } catch (_) {
      showToast(txt.slice(0, 60) + '...');
    }
  });

  $('nativeShareBtn').addEventListener('click', async () => {
    const item = state.currentItem;
    if (!item || !navigator.share) return;
    const tier = item.tiers[state.tierIdx];
    try {
      await navigator.share({
        title: `ScrapGenius — ${pick(item.name)}`,
        text: `${pick(item.name)} → ${pick(tier.title)} (${formatMoney(tier.savings)} value!)`
      });
    } catch (_) {}
  });

  // Event Wiring
  $('brandBtn').addEventListener('click', () => switchView('home'));
  $('backHomeBtn').addEventListener('click', () => switchView('home'));

  document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      savePrefs();
      applyI18N();
    });
  });

  $('themeBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    $('themeIcon').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    savePrefs();
  });

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.scaleFilter = pill.dataset.scale;
      renderCatalog();
    });
  });

  document.querySelectorAll('.spectrum-step').forEach((step) => {
    step.addEventListener('click', () => {
      state.scaleFilter = step.dataset.scaleJump;
      renderCatalog();
      $('quickPickHeading').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('itemSearchInput').value.trim();
    if (!val) {
      $('itemSearchInput').focus();
      return;
    }
    const found = matchItemFromQuery(val);
    if (found) runScan(found, null);
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      renderResult();
    });
  });

  $('roastAgainBtn').addEventListener('click', () => {
    state.roastIdx += 1;
    renderResult();
  });

  document.querySelectorAll('.tier-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tierIdx = Number(btn.dataset.tier);
      resetTimerToTier();
      renderResult();
    });
  });

  // Init
  applyI18N();
})();
