// ScrapGenius V2 — Jolly Interactive PWA Controller
// Integrates camera/upload, 30 paper-to-building items, XP Score Levels, 4 Skill Levels,
// Surprise Spin roulette, Scrapy mascot, emoji reactions, sounds & PNG share cards.
(function () {
  const STORAGE_KEY = 'scrapgenius_saves_v1';
  const PREFS_KEY = 'scrapgenius_prefs_v1';
  const G = window.SG_GAME;
  const V = window.SG_VISION;
  const S = window.SG_SOCIAL;
  const GN = window.SG_GENIUS;
  const AI = window.SG_AI;
  const GD = window.SG_GUARD;
  const SA = window.SG_AUDIT;
  const NET = window.SG_NET;
  const AU = window.SG_AUTH;
  const BL = window.SG_BILLING;
  const VC = window.SG_VOICE;
  const MK = window.SG_MARKET;
  const SC = window.SG_SHOWCASE;
  const SH = window.SG_SHIELD;
  const FN = window.SG_FUN;
  const TR = window.SG_TREE;
  const PA = window.SG_PHOTO_AUDIT;

  const state = {
    lang: 'tanglish',
    mode: 'comedy',
    scaleFilter: 'all',
    feedFilter: 'all',
    marketFilter: 'all',
    mktAngles: {},
    mktAngleMap: {},
    auctionAngle: 'front',
    auctionTimer: null,
    auditFilter: 'ALL',
    billingCycle: 'monthly',
    cleanupPhoto: null,
    cleanupLoc: null,
    cleanupDup: null,
    cleanupAudit: null,
    lastScanAudit: null,
    pendingFileName: '',
    rtPendingAudit: null,
    ciPendingAudit: null,
    view: 'home',
    currentItem: null,
    currentPhoto: null,
    currentGeo: null,
    refScale: 'auto',
    peekMax: false,
    selectedCond: 'empty',
    selectedGoal: 'useful',
    pendingCandidateId: null,
    pendingLoc: null,
    lastAi: null,
    lastAiBoxes: [],
    lastDup: null,
    isDupPreviewOnly: false,
    auditBaselineSig: null,
    auditPrevFrameSig: null,
    auditSteadyStreak: 0,
    auditLastEval: null,
    stepProofs: {},
    guideStepIdx: 0,
    guideStream: null,
    guideLoop: null,
    camHudLoop: null,
    camAiLoop: null,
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
    deferredPrompt: null,
    completedTiers: {}
  };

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
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved)); } catch (_) {}
  }

  // Register Service Worker safely — NEVER force-reload while camera/guide session is active!
  let swRegRef = null;
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        swRegRef = reg;
        if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
      }).catch(() => {});
    });
    let swRefreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const busyInCamera = ($('cameraModal') && !$('cameraModal').hidden) || ($('guideModal') && !$('guideModal').hidden);
      if (busyInCamera) {
        if (NET) NET.setPendingSwReload(true);
        if ($('updateReadyBtn')) $('updateReadyBtn').hidden = false;
        showToast('✨ Update ready — finish camera step then tap Refresh');
        return;
      }
      if (swRefreshing) return;
      swRefreshing = true;
      window.location.reload();
    });
  }

  if ($('updateReadyBtn')) {
    $('updateReadyBtn').addEventListener('click', () => window.location.reload());
  }

  if (NET) {
    NET.onStatus(({ status, retryCount, pendingSwReload }) => {
      const pill = $('netStatusPill');
      const lbl = $('netStatusText');
      if (!pill || !lbl) return;
      pill.classList.remove('offline', 'reconnecting');
      if (status === 'offline') {
        pill.classList.add('offline');
        lbl.textContent = 'Offline';
      } else if (status === 'reconnecting') {
        pill.classList.add('reconnecting');
        lbl.textContent = retryCount > 0 ? `Retry ${retryCount}/5` : 'Syncing...';
      } else {
        lbl.textContent = 'Online';
      }
      if ($('updateReadyBtn') && pendingSwReload) $('updateReadyBtn').hidden = false;
    });

    NET.onReconnect(() => {
      if (swRegRef && typeof swRegRef.update === 'function') swRegRef.update().catch(() => {});
      if (AI && AI.getStatus && AI.getStatus() === 'offline') {
        AI.resetAndRetry().then((ok) => {
          if (ok) showToast('🤖 Real AI Vision reconnected!');
        }).catch(() => {});
      }
    });

    if ($('netStatusPill')) {
      $('netStatusPill').addEventListener('click', async () => {
        showToast('🔄 Checking connection & reconnecting...');
        const ok = await NET.checkNow();
        showToast(ok ? '✅ Back online & synced!' : '⚠️ Still offline — offline mode active');
      });
    }
  }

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

  // Phase 2 Real Vision AI integration hook
  async function analyzeWithRealVisionAI(_imageDataUrl) {
    // Plug in your secure backend endpoint (Gemini Vision API) here.
    return null;
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2500);
  }

  function triggerConfetti(count = 34) {
    const layer = $('confettiLayer');
    const colors = ['#1F7A54', '#F5A623', '#D9533D', '#2B7BB9', '#39B07C'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.25 + 's';
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function grantXp(amount, skillKey, anchorEl, challengeType) {
    if (AU && !AU.isLoggedIn()) return null;
    let finalAmount = amount;
    if (window.SG_MONITOR) {
      if (AU && AU.isLoggedIn()) {
        const cur = AU.getCurrentUser();
        if (cur && window.SG_MONITOR.isUserFrozen(cur.email || cur.userId)) {
          showToast('🧊 Account is under Developer review — points paused.');
          return null;
        }
      }
      if (typeof window.SG_MONITOR.evaluateXpGrant === 'function') {
        const lvInfo = G.getScoreLevelInfo ? G.getScoreLevelInfo() : { curr: { level: 1 } };
        const currLv = (lvInfo && lvInfo.curr && lvInfo.curr.level) || 1;
        const paceRes = window.SG_MONITOR.evaluateXpGrant(amount, currLv, challengeType || skillKey || 'task');
        if (!paceRes.allow) return null;
        finalAmount = paceRes.granted;
      }
    }
    const res = G.addXp(finalAmount, skillKey, anchorEl);
    try {
      if (window.SG_COMMUNITY && typeof window.SG_COMMUNITY.markDailyTaskDone === 'function') window.SG_COMMUNITY.markDailyTaskDone();
      if (window.SG_CHAT_GATE && typeof window.SG_CHAT_GATE.markTaskDone === 'function') window.SG_CHAT_GATE.markTaskDone();
      if (window.SG_REFERRAL && typeof window.SG_REFERRAL.onVerifiedTask === 'function') window.SG_REFERRAL.onVerifiedTask();
      if (window.SG_ECO_CUP && typeof window.SG_ECO_CUP.addVerifiedCredit === 'function') window.SG_ECO_CUP.addVerifiedCredit(1);
    } catch (_) {}
    if (challengeType) {
      const ch = G.progressChallenge(challengeType);
      if (ch && ch.completed) {
        setTimeout(() => {
          let bonusAmt = ch.challenge.reward;
          if (window.SG_MONITOR && typeof window.SG_MONITOR.evaluateXpGrant === 'function') {
            const lvNow = G.getScoreLevelInfo();
            const lvNum = (lvNow && lvNow.curr && lvNow.curr.level) || 1;
            const paceBonus = window.SG_MONITOR.evaluateXpGrant(bonusAmt, lvNum, 'challenge_bonus');
            if (!paceBonus.allow) return;
            bonusAmt = paceBonus.granted;
          }
          G.playSfx('win');
          triggerConfetti(28);
          showToast(`🎯 Challenge Complete! +${bonusAmt} Bonus XP`);
          const bonus = G.addXp(bonusAmt, 'comedy', $('challengeChip'));
          renderHud();
          if (bonus.leveledUp) openLevelUp(bonus.newLevel);
        }, 420);
      }
    }
    renderHud();
    if (res.leveledUp) {
      if (state.currentItem && state.view === 'result') renderGeometryPanel();
      setTimeout(() => openLevelUp(res.newLevel), 260);
    }
  }

  function openLevelUp(lvObj) {
    G.playSfx('levelup');
    triggerConfetti(48);
    $('levelUpMascot').innerHTML = G.getMascotSvg('cool');
    $('levelUpHeading').textContent = `Lv.${lvObj.level} — ${pick(lvObj.title)}`;
    $('levelUpSub').textContent = state.lang === 'tamil'
      ? 'செம மாஸ்! தொடர்ந்து ஸ்கேன் செய்து புது சாதனை படைக்கலாம்!'
      : 'Mass panra bro! Keep turning scrap & spaces into genius.';
    $('levelUpModal').hidden = false;
  }

  function renderHud() {
    const info = G.getScoreLevelInfo();
    const d = G.getData();
    $('hudLevelBadge').textContent = `Lv.${info.curr.level}`;
    $('hudRankTitle').textContent = `${info.curr.badge} ${pick(info.curr.title)}`;
    $('hudStreak').textContent = `🔥 ${d.streak}d`;
    $('hudXpBar').style.width = `${info.pct}%`;
    $('hudXpText').textContent = info.next ? `${info.xp} / ${info.next.minXp} XP` : `${info.xp} XP • MAX!`;
    $('hudScore').textContent = Number(d.score || 0).toLocaleString('en-IN');

    $('hudSkillsMini').innerHTML = G.getAllSkills().map((sk) => `
      <span class="hud-sk-pill" title="${pick(sk.meta.name)}">${sk.meta.icon} Lv.${sk.level}</span>
    `).join('');

    const ch = G.getChallenge();
    const chBtn = $('challengeChip');
    chBtn.classList.toggle('done', ch.claimed);
    chBtn.disabled = !!ch.claimed;
    $('challengeText').textContent = ch.claimed
      ? 'Today’s Task Done ✅'
      : `${pick(ch.label)} (${ch.progress}/${ch.target})`;

    $('soundIcon').textContent = d.soundOn ? '🔊' : '🔇';
  }

  function renderMascot() {
    $('homeMascotSlot').innerHTML = G.getMascotSvg('happy');
    $('profileMascot').innerHTML = G.getMascotSvg('cool');
    const mood = state.mode === 'comedy' ? 'wink' : 'cool';
    $('resultMascotSlot').innerHTML = G.getMascotSvg(mood);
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
    $('surpriseLabel').textContent = state.lang === 'tamil' ? 'சர்ப்ரைஸ் ஸ்பின்' : 'Surprise Spin';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    $('themeIcon').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    updateSavedBadge();
    renderHud();
    renderMascot();
    renderCatalog();
    if (state.currentItem) renderResult();
    renderSavedView();
    renderSocialView();
  }

  function switchView(name) {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if (!loggedIn && name !== 'market') {
      showToast('🔐 Please sign in (Free or Paid) to unlock Scan, Tasks & Live!');
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      return;
    }
    state.view = name;
    document.body.classList.toggle('on-saved-view', name === 'saved');
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const targetId = name === 'home' ? 'viewHome'
      : name === 'result' ? 'viewResult'
      : name === 'social' ? 'viewSocial'
      : name === 'market' ? 'viewMarket'
      : name === 'fun' ? 'viewFun'
      : name === 'saved' ? 'viewSaved'
      : 'viewRoadmap';
    $(targetId).classList.add('active');

    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
      const match = btn.dataset.view === (name === 'result' ? 'home' : name);
      btn.classList.toggle('active', match);
    });

    if (name === 'saved') renderSavedView();
    if (name === 'social') {
      renderSocialView();
      if (window.SG_ECO_MAP) {
        setTimeout(() => window.SG_ECO_MAP.renderMap('ecoHaloMapCanvas'), 80);
        document.querySelectorAll('[data-halo-filter]').forEach((btn) => {
          if (btn.dataset.haloBound === '1') return;
          btn.dataset.haloBound = '1';
          btn.addEventListener('click', () => {
            document.querySelectorAll('[data-halo-filter]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            window.SG_ECO_MAP.setFilter(btn.dataset.haloFilter);
          });
        });
        const locBtn = $('ecoMapLocateBtn');
        if (locBtn && locBtn.dataset.locBound !== '1') {
          locBtn.dataset.locBound = '1';
          locBtn.addEventListener('click', () => window.SG_ECO_MAP.locateUserLive(true));
        }
      }
    }
    if (name === 'market') renderMarketView();
    if (name === 'fun' && typeof renderFunAndTree === 'function') renderFunAndTree();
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
        G.playSfx('pop');
        const found = window.SG_ITEMS.find((x) => x.id === card.dataset.itemId);
        if (found) runScan(found, null, false);
      });
    });

    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.scale === state.scaleFilter);
    });
  }

  function matchItemFromQuery(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return null;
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
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore >= 3 ? best : window.SG_buildCustomItem(query);
  }

  function runSurpriseSpin(anchorEl) {
    stopTimer();
    const pool = window.SG_ITEMS;
    const overlay = $('scanOverlay');
    const media = $('scanPreviewMedia');
    const status = $('scanStatusText');
    if ($('scanBrainSteps')) $('scanBrainSteps').innerHTML = '';
    overlay.hidden = false;
    let ticks = 0;
    let chosen = pool[0];

    const iv = setInterval(() => {
      chosen = pool[Math.floor(Math.random() * pool.length)];
      media.innerHTML = `<span aria-hidden="true">${chosen.emoji}</span>`;
      status.textContent = `🎲 ${pick(chosen.name)}...`;
      G.playSfx('spin');
      ticks += 1;
      if (ticks >= 10) {
        clearInterval(iv);
        overlay.hidden = true;
        finishScan(chosen, null, anchorEl, true);
      }
    }, 105);
  }

  function runScan(item, photoDataUrl, fromSpin, geoData, initialTier) {
    stopTimer();
    const overlay = $('scanOverlay');
    const media = $('scanPreviewMedia');
    const status = $('scanStatusText');
    const stepsWrap = $('scanBrainSteps');
    const lines = t().loadingLines;
    const chain = GN ? GN.getThinkingChain(item, state.lang, state.selectedCond, state.selectedGoal) : [];

    media.innerHTML = photoDataUrl
      ? `<img src="${photoDataUrl}" alt="Scanning preview" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    if (stepsWrap && chain.length) {
      stepsWrap.innerHTML = chain.map((s, i) => `
        <div class="scan-brain-step ${i === 0 ? 'active' : ''}" data-think-idx="${i}">
          <span>${s.icon}</span>
          <span>${s.label}</span>
          <span class="scan-brain-state">${i === 0 ? '⚡' : '•'}</span>
        </div>
      `).join('');
    }

    let stepIdx = 0;
    status.textContent = lines[0];
    overlay.hidden = false;
    G.playSfx('scan');

    const interval = setInterval(() => {
      stepIdx += 1;
      status.textContent = lines[stepIdx % lines.length];
      if (stepsWrap && chain.length) {
        stepsWrap.querySelectorAll('.scan-brain-step').forEach((el, idx) => {
          const isDone = idx < stepIdx;
          const isAct = idx === stepIdx;
          el.classList.toggle('done', isDone);
          el.classList.toggle('active', isAct);
          const st = el.querySelector('.scan-brain-state');
          if (st) st.textContent = isDone ? '✅' : isAct ? '⚡' : '•';
        });
      }
      G.playSfx('think', stepIdx);
    }, 340);

    setTimeout(() => {
      clearInterval(interval);
      G.playSfx('cheer');
      overlay.hidden = true;
      finishScan(item, photoDataUrl, null, fromSpin, geoData, initialTier);
    }, 1480);
  }

  function finishScan(item, photoDataUrl, anchorEl, fromSpin, geoData, initialTier) {
    state.currentItem = item;
    state.currentPhoto = photoDataUrl;
    state.currentGeo = geoData || (photoDataUrl ? state.currentGeo : null);
    state.peekMax = false;
    state.roastIdx = 0;
    state.tierIdx = typeof initialTier === 'number' ? initialTier : (state.selectedGoal === 'big' ? 2 : state.selectedGoal === 'useful' ? 1 : 0);
    state.checkedSteps = {};
    resetTimerToTier();
    renderResult();
    switchView('result');
    G.playSfx('roast');
    if (state.isDupPreviewOnly) {
      showToast('ℹ️ Duplicate photo — Preview Only (0 XP added)');
      state.isDupPreviewOnly = false;
      return;
    }
    const skKey = G.skillForScale(item.scale);
    grantXp(item.scale === 'macro' ? 25 : 15, skKey, anchorEl || $('resultSkillReward'), fromSpin ? 'spin' : (item.scale === 'macro' ? 'macro' : null));
    if (fromSpin && item.scale === 'macro') G.progressChallenge('macro');
    triggerDailyTask('scan', $('resultSkillReward'));
  }

  function renderResult() {
    const item = state.currentItem;
    if (!item) return;

    const media = $('resultMedia');
    media.innerHTML = state.currentPhoto
      ? `<img src="${state.currentPhoto}" alt="${pick(item.name)}" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool');

    const sc = $('resultScaleTag');
    sc.textContent = getScaleLabel(item.scale);
    sc.className = `scale-chip ${item.scale === 'macro' ? 'scale-macro' : item.scale === 'midi' ? 'scale-midi' : 'scale-micro'}`;

    $('resultCategoryTag').textContent = item.category;
    const skKey = G.skillForScale(item.scale);
    const skMeta = G.SKILL_META[skKey];
    $('resultSkillReward').textContent = `${skMeta.icon} ${pick(skMeta.name)}`;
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

    // Update reaction counts
    $('reactionBar').querySelectorAll('[data-rcount]').forEach((b) => {
      b.textContent = G.getReactionCount(item.id, b.dataset.rcount);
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

    renderTransformShowcase();
    renderGeometryPanel();
    renderTier();
  }

  function getCondLabel(c) {
    if (c === 'broken') return 'Broken / Torn';
    if (c === 'old') return 'Old / Unused';
    if (c === 'street') return 'Street Waste';
    return 'Empty / Spare';
  }

  function getTierOutcomeIcon(tierIdx, scale) {
    if (scale === 'macro') return tierIdx === 0 ? '🎨' : tierIdx === 1 ? '☕' : '☀️';
    if (tierIdx === 0) return '⚡';
    if (tierIdx === 1) return '🌱';
    return '🏆';
  }

  function renderTransformShowcase() {
    const item = state.currentItem;
    if (!item || !$('transformCard')) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const geo = state.currentGeo || syntheticGeoForItem(item);

    $('tfBeforeMedia').innerHTML = state.currentPhoto
      ? `<img src="${state.currentPhoto}" alt="${pick(item.name)}" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;
    $('tfBeforeName').textContent = pick(item.name);
    $('tfBeforeMeta').textContent = `${getCondLabel(state.selectedCond)} • ${geo.dims}`;

    $('tfAfterIcon').textContent = getTierOutcomeIcon(state.tierIdx, item.scale);
    $('tfAfterName').textContent = pick(tier.title);
    $('tfAfterMeta').textContent = `Saves ${formatMoney(tier.savings)} • ${getTimeLabel(tier)}`;

    const row = $('tfOptionsRow');
    row.innerHTML = item.tiers.map((tr, i) => `
      <button type="button" class="tf-opt-card ${i === state.tierIdx ? 'active' : ''}" data-tf-idx="${i}">
        <div class="tf-opt-top">
          <span>${getTierOutcomeIcon(i, item.scale)} Option ${i + 1}</span>
          <span>⏱️ ${getTimeLabel(tr)}</span>
        </div>
        <div class="tf-opt-title">${pick(tr.title)}</div>
        <div class="tf-opt-save">Save ${formatMoney(tr.savings)}</div>
      </button>
    `).join('');

    row.querySelectorAll('.tf-opt-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        G.playSfx('pop');
        state.tierIdx = Number(btn.dataset.tfIdx);
        resetTimerToTier();
        renderResult();
      });
    });
  }

  function renderGeniusBrainCard() {
    const item = state.currentItem;
    const card = $('geniusBrainCard');
    if (!item || !card || !GN) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const geo = state.currentGeo || syntheticGeoForItem(item);
    const lvInfo = G.getScoreLevelInfo();
    const playerLv = lvInfo.curr.level;
    const tm = G.getTierMeta(state.tierIdx);
    const isUnlocked = playerLv >= tm.minLevel;
    const bp = GN.getGeniusBlueprint(item, tier, state.tierIdx, geo, state.lang, state.selectedCond, state.selectedGoal, playerLv);
    const reqs = (tm.reqs && tm.reqs[state.lang]) || (tm.reqs && tm.reqs.english) || [];
    const planAllowed = !BL || BL.canAccessTier(state.tierIdx);
    const reqPlanName = state.tierIdx === 2 ? 'Master & Seller' : 'Pro Maker';
    const acctPreview = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { discountPct: 0, score: 0 };

    card.innerHTML = `
      ${!planAllowed ? `
        <div class="paywall-banner">
          <span>🔒 <strong>${reqPlanName}</strong> unlocks full ${tm.band} access &amp; ${tm.xpMult}× XP! Your Eco Score (${acctPreview.score}/100) gives <strong>${acctPreview.discountPct}% off</strong>.</span>
          <button id="inlineUnlockPlanBtn" class="btn btn-primary btn-sm" type="button">💎 View Plans</button>
        </div>
      ` : ''}
      <div class="gb-band-row">
        <span class="gb-band-pill" style="background:${tm.color}">${tm.stars} ${tm.band} • ${tm.xpMult}× XP</span>
        <span class="tier-diff-chip">🎯 ${bp.precisionTarget}</span>
        ${isUnlocked
          ? `<span class="tier-diff-chip" style="background:var(--primary-soft);color:var(--primary)">✅ Unlocked (Lv.${playerLv})</span>`
          : `<span class="gb-lock-note">👀 Challenge Preview • Full Unlock at Lv.${tm.minLevel}</span>`}
      </div>
      <div class="gb-head">
        ${GN.getBrainSvg(bp.iqScore)}
        <div class="gb-head-text">
          <span class="gb-kicker">🧠 ${bp.geniusLabel}</span>
          <h3>${pick(tier.title)}</h3>
          <p>${pick({ tanglish: 'Why this works, pro hack, swap & earn idea — level-ku yethamathiri deep guidance!', tamil: 'உங்கள் நிலைக்கு ஏற்ப ஆழமான யோசனை, ப்ரோ ஹேக், மாற்று பொருள் & வருமான வழி!', english: 'Why it works, pro upgrade, swaps & earn spark — tailored to your mastery level!' })}</p>
        </div>
      </div>
      <div class="gb-meters">
        ${bp.meters.map((m) => `
          <div class="gb-meter">
            <div class="gb-meter-top"><span>${m.icon} ${m.name}</span><span>${m.val}%</span></div>
            <div class="gb-meter-track"><div class="gb-meter-fill" style="width:${m.val}%;background:${m.color}"></div></div>
          </div>
        `).join('')}
      </div>
      <div class="gb-cards-grid">
        ${bp.cards.map((c) => `
          <div class="gb-card">
            <div class="gb-card-title"><span>${c.icon}</span><span>${c.title}</span></div>
            <p>${c.body}</p>
          </div>
        `).join('')}
      </div>
      ${bp.masterBrief ? `
        <div class="gb-master-brief">
          <strong>${bp.masterBrief.title}</strong>
          <p>${bp.masterBrief.body}</p>
        </div>
      ` : ''}
      <div class="gb-req-box">
        <div class="gb-req-title">
          <span>📋 ${pick(tm.label)} Mastery Criteria (${reqs.length} checks)</span>
          <span style="color:var(--primary)">+${tm.stepXp} XP/step • +${tm.completeXp} XP Trophy</span>
        </div>
        <ul class="gb-req-list">
          ${reqs.map((r) => `<li class="gb-req-item"><span>◆</span><span>${r}</span></li>`).join('')}
        </ul>
      </div>
      <div class="gb-safety">🛡️ ${bp.safetyTip}</div>
    `;
    const unlockBtn = $('inlineUnlockPlanBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', () => openPlansModal('tier_gate'));
  }

  function showStepHype(stepIdx, totalSteps) {
    const banner = $('stepHypeBanner');
    const txtEl = $('stepHypeText');
    const icoEl = $('stepHypeMascot');
    if (!banner || !txtEl || !GN) return;
    const item = state.currentItem;
    const msg = GN.getStepHypeReply(stepIdx, totalSteps, state.lang, item ? pick(item.name) : '');
    const icons = ['🚀', '⚡', '🔥', '🌟', '🏆'];
    icoEl.textContent = stepIdx >= totalSteps - 1 ? '🏆' : icons[stepIdx % (icons.length - 1)];
    txtEl.textContent = msg;
    banner.hidden = false;
    banner.style.animation = 'none';
    void banner.offsetWidth;
    banner.style.animation = '';
  }

  function openCongratsModal(totalSteps, bonusXp) {
    const item = state.currentItem;
    const modal = $('congratsModal');
    if (!item || !modal || !GN) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const tm = G.getTierMeta(state.tierIdx);
    const reward = typeof bonusXp === 'number' ? bonusXp : tm.completeXp;
    const savedTxt = formatMoney(tier.savings);
    const copy = GN.getCongratsCopy(state.lang, pick(item.name), pick(tier.title), reward, savedTxt);

    $('congratsTrophySlot').innerHTML = `<div class="congrats-emblem-row"><img src="./assets/genius-emblem.jpg" alt="ScrapGenius Champion" class="emblem-img" />${GN.getTrophySvg()}</div>`;
    $('congratsKicker').textContent = `${tm.stars} ${tm.band} • ${copy.kicker}`;
    $('congratsTitle').textContent = copy.title;
    $('congratsSub').textContent = copy.sub;
    $('congratsStats').innerHTML = `
      <div class="congrats-stat"><span>STEPS DONE</span><strong>${totalSteps}/${totalSteps} ✅</strong></div>
      <div class="congrats-stat"><span>VALUE SAVED</span><strong>${savedTxt}</strong></div>
      <div class="congrats-stat"><span>BONUS XP</span><strong>+${reward} XP 🎉</strong></div>
    `;
    modal.hidden = false;
  }

  function renderTier() {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    if (!tier) return;
    const tm = G.getTierMeta(state.tierIdx);

    renderGeniusBrainCard();

    $('tierTitle').textContent = pick(tier.title);
    $('tierTimePill').textContent = `⏱️ ${getTimeLabel(tier)}`;
    $('tierDiffPill').textContent = `${tm.stars} ${pick(tm.label)}`;
    $('tierSavePill').textContent = `💰 ${formatMoney(tier.savings)}`;

    const mats = (tier.materials && tier.materials[state.lang]) || (tier.materials && tier.materials.english) || [];
    $('materialsList').innerHTML = mats.map((m) => `<li>${m}</li>`).join('');

    const steps = (tier.steps && tier.steps[state.lang]) || (tier.steps && tier.steps.english) || [];
    const tierKey = `${item.id}_${state.tierIdx}`;
    const checks = state.checkedSteps[tierKey] || {};
    if ($('stepHypeBanner')) {
      const doneSoFar = Object.values(checks).filter(Boolean).length;
      if (doneSoFar === 0) $('stepHypeBanner').hidden = true;
    }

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
        const wasDone = Boolean(state.checkedSteps[tierKey][idx]);
        state.checkedSteps[tierKey][idx] = cb.checked;
        li.classList.toggle('done', cb.checked);
        const allDone = updateChecklistProgress(steps.length, state.checkedSteps[tierKey]);

        if (cb.checked && !wasDone) {
          const doneCount = Object.values(state.checkedSteps[tierKey]).filter(Boolean).length;
          G.playSfx('step', doneCount);
          showStepHype(doneCount - 1, steps.length);
          if ($('resultMascotSlot')) {
            $('resultMascotSlot').innerHTML = G.getMascotSvg('wow');
            setTimeout(() => { $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool'); }, 900);
          }
          // Anti-cheat: Manual checkbox ticks give 0 XP — use Live/Photo Audited Guide for real step XP!
          if (allDone) {
            state.completedTiers[tierKey] = true;
            setTimeout(() => {
              G.playSfx('congrats');
              triggerConfetti(58);
              openCongratsModal(steps.length, 0);
            }, 340);
          } else {
            triggerConfetti(10);
          }
        }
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
    return total > 0 && doneCount === total;
  }

  // Timer
  function resetTimerToTier() {
    stopTimer();
    const tier = state.currentItem && state.currentItem.tiers[state.tierIdx];
    state.timerSec = (tier ? Math.max(1, tier.minutes || 5) : 5) * 60;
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
    if (state.timerHandle) { clearInterval(state.timerHandle); state.timerHandle = null; }
    updateTimerDisplay();
  }

  $('timerToggleBtn').addEventListener('click', () => {
    if (state.timerRunning) { stopTimer(); return; }
    G.playSfx('pop');
    state.timerRunning = true;
    updateTimerDisplay();
    state.timerHandle = setInterval(() => {
      if (state.timerSec > 0) { state.timerSec -= 1; updateTimerDisplay(); }
      else {
        stopTimer();
        G.playSfx('win');
        triggerConfetti();
        showToast('⏰ Time up! Mass build ready!');
      }
    }, 1000);
  });

  $('timerResetBtn').addEventListener('click', resetTimerToTier);

  // Save Build
  $('saveBuildBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    state.saved.unshift({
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
    });
    persistSaved();
    updateSavedBadge();
    G.playSfx('win');
    triggerConfetti(38);
    showToast(t().builtDone);
    const tm = G.getTierMeta(state.tierIdx);
    const baseXp = item.scale === 'macro' ? 120 : item.scale === 'midi' ? 80 : 60;
    const xpGain = Math.round(baseXp * tm.xpMult);
    grantXp(xpGain, G.skillForScale(item.scale), $('saveBuildBtn'), 'save');
    if (AU) AU.logEvent('BUILD_SAVED', 'ECO', `${pick(item.name)} — ${pick(tier.title)} (${tm.band}, +${xpGain} XP)`);
  });

  function renderSavedView() {
    const info = G.getScoreLevelInfo();
    const d = G.getData();
    if (window.SG_PROFILE && typeof window.SG_PROFILE.renderProfileHero === 'function') {
      window.SG_PROFILE.renderProfileHero();
    } else {
      $('profileMascot').innerHTML = `<img src="./assets/genius-emblem.jpg" alt="ScrapGenius mascot" class="emblem-img" />`;
    }
    $('profileLvBadge').textContent = `Lv.${info.curr.level}`;
    $('profileStreakBadge').textContent = `🔥 ${d.streak} Day Streak`;
    $('profileRankName').textContent = `${info.curr.badge} ${pick(info.curr.title)}`;
    $('profileXpBar').style.width = `${info.pct}%`;
    $('profileXpText').textContent = info.next ? `${info.xp} / ${info.next.minXp} XP` : `${info.xp} XP • MAX!`;
    $('profileScoreVal').textContent = Number(d.score || 0).toLocaleString('en-IN');
    renderAccountAuditPanel();

    if ($('masteryRoadmap')) {
      $('masteryRoadmap').innerHTML = G.SCORE_LEVELS.map((lv) => {
        const unlocked = info.xp >= lv.minXp;
        const isCurrent = info.curr.level === lv.level;
        return `
          <div class="mr-node ${unlocked ? 'unlocked' : ''} ${isCurrent ? 'current' : ''}">
            <div class="mr-top">
              <span>${lv.badge} Lv.${lv.level}</span>
              <span class="mr-band" style="background:${lv.color}">${lv.band}</span>
            </div>
            <div class="mr-title">${pick(lv.title)}</div>
            <div class="mr-unlock">${pick(lv.unlock)}</div>
            <div class="mr-xp">${unlocked ? (isCurrent ? '🔥 Current Rank' : '✅ Mastered') : `🔒 ${lv.minXp.toLocaleString('en-IN')} XP`}</div>
          </div>
        `;
      }).join('');
    }

    $('skillsGrid').innerHTML = G.getAllSkills().map((sk) => `
      <div class="skill-card">
        <div class="skill-head">
          <span class="skill-ico">${sk.meta.icon}</span>
          <div>
            <strong>${pick(sk.meta.name)}</strong>
            <small>${pick(sk.meta.desc)}</small>
          </div>
          <span class="skill-lv">Lv.${sk.level}</span>
        </div>
        <div class="skill-track">
          <div class="skill-bar" style="width:${sk.pct}%;background:${sk.meta.color}"></div>
        </div>
        <div class="skill-foot">${sk.xp} XP ${sk.nextMin ? `• Next at ${sk.nextMin} XP` : '• MAXED!'}</div>
      </div>
    `).join('');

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

  // Build synthetic geometry for catalog/text items without photo
  function syntheticGeoForItem(item) {
    const scale = state.refScale !== 'auto' ? state.refScale : (item.scale || 'micro');
    const isMacro = scale === 'macro';
    const isMidi = scale === 'midi';
    const aspectRatio = isMacro ? 1.55 : item.id === 'plastic_bottle' || item.id === 'shampoo_bottle' ? 0.48 : 1.18;
    const box = aspectRatio < 0.7
      ? { x: 0.32, y: 0.12, w: 0.36, h: 0.76 }
      : isMacro
      ? { x: 0.1, y: 0.16, w: 0.8, h: 0.68 }
      : { x: 0.2, y: 0.18, w: 0.6, h: 0.64 };
    const dims = isMacro ? '~14 × 9 m' : isMidi ? '~95 × 68 cm' : (aspectRatio < 0.7 ? '~9 × 22 cm' : '~20 × 15 cm');
    const areaText = isMacro ? '~126 m²' : isMidi ? '~0.65 m²' : '~280 cm²';
    return {
      box, centerX: 0.5, centerY: 0.5, offsetDist: 0, fillRatio: 52, aspectRatio,
      brightness: 72, sharpness: 68, tiltDeg: 0,
      swatches: isMacro
        ? [{ hex: '#8B918E' }, { hex: '#C68B59' }, { hex: '#4B7B5C' }]
        : isMidi
        ? [{ hex: '#5D7D9A' }, { hex: '#9E734E' }, { hex: '#39403C' }]
        : [{ hex: '#39B07C' }, { hex: '#F5A623' }, { hex: '#DCE3DD' }],
      materialTone: isMacro ? 'concrete_metal' : isMidi ? 'cardboard_wood' : 'plastic_denim',
      shapeClass: aspectRatio < 0.7 ? 'tall_vertical' : isMacro ? 'wide_horizontal' : 'boxy',
      estimatedScale: scale,
      dims, areaText,
      cutHint: isMacro ? 'Zone split: 35% public / 65% utility' : (aspectRatio < 0.7 ? 'Primary cut at 35% from top' : 'Fold / cut along 50% axis'),
      tolerance: isMacro ? 'Verify load limit, drainage & fire exit width' : isMidi ? 'Sand edges ±2 mm; test load' : 'Trim cleanly ±3 mm; tape sharp edge',
      co2Text: isMacro ? '~1,800 kg CO₂ saved vs rebuild' : isMidi ? '~8.2 kg CO₂ saved' : '~0.65 kg CO₂ saved',
      candidateId: item.id, alignmentStatus: 'centered', lightingStatus: 'good', confidence: 92,
      cutLine: isMacro ? { type: 'grid', ratio: 0.5, label: 'ZONE GRID' }
        : aspectRatio < 0.7 ? { type: 'horizontal', ratio: 0.35, label: 'CUT 35%' }
        : { type: 'diagonal', ratio: 0.45, label: 'FOLD / CUT' }
    };
  }

  function effectiveGeniusLevel() {
    if (state.peekMax) return 6;
    return G.getScoreLevelInfo().curr.level;
  }

  function renderGeometryPanel() {
    const item = state.currentItem;
    if (!item || !V) return;
    if (!state.currentGeo) state.currentGeo = syntheticGeoForItem(item);
    const geo = state.currentGeo;
    const lv = effectiveGeniusLevel();

    // Update scale ref buttons
    document.querySelectorAll('.ref-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.ref === state.refScale);
    });
    $('peekMaxBtn').textContent = state.peekMax ? '🔒 Back to My Level' : '👀 Peek Lv.6 Details';

    // Draw schematic or photo with live blueprint overlay
    const cv = $('geoCanvas');
    const drawWithBg = (imgEl) => {
      if (imgEl) {
        V.drawGeometryOverlay(cv, imgEl, geo, lv, 0);
        if (AI && state.lastAiBoxes && state.lastAiBoxes.length) {
          AI.drawAiBoxes(cv, state.lastAiBoxes);
        }
      } else {
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#182A21';
        ctx.fillRect(0, 0, cv.width, cv.height);
        // subtle drafting blueprint ticks
        ctx.strokeStyle = 'rgba(203, 231, 216, 0.12)';
        ctx.lineWidth = 1;
        for (let x = 24; x < cv.width; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cv.height); ctx.stroke(); }
        for (let y = 24; y < cv.height; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke(); }
        ctx.font = '88px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.emoji, cv.width / 2, cv.height / 2 + 28);
        ctx.textAlign = 'left';
        V.drawGeometryOverlay(cv, null, geo, lv, 0);
      }
    };

    if (state.currentPhoto) {
      const img = new Image();
      img.onload = () => drawWithBg(img);
      img.src = state.currentPhoto;
    } else {
      drawWithBg(null);
    }

    // Progressive Genius Level Metrics
    const metrics = [
      { minLv: 1, k: 'Shape / Class', v: geo.shapeClass.replace(/_/g, ' ') },
      { minLv: 1, k: 'Confidence', v: `${geo.confidence}%` },
      { minLv: 2, k: 'Aspect Ratio', v: `${geo.aspectRatio} : 1` },
      { minLv: 2, k: 'Guide Cut-Line', v: geo.cutHint },
      { minLv: 3, k: 'Est. Size', v: geo.dims },
      { minLv: 3, k: 'Surface Area', v: geo.areaText },
      { minLv: 4, k: 'Tolerance / Check', v: geo.tolerance },
      { minLv: 4, k: 'CO₂ Impact', v: geo.co2Text },
      { minLv: 5, k: 'Tilt & Sharpness', v: `${geo.tiltDeg}° • ${geo.sharpness}%` },
      { minLv: 6, k: 'Master Tip', v: state.currentItem.scale === 'macro' ? 'Solar + Rainwater = Double Savings!' : 'Modular join = zero glue waste!' }
    ];

    $('geoMetricsGrid').innerHTML = metrics.map((m) => {
      const ok = lv >= m.minLv;
      return `
        <div class="geo-metric ${ok ? '' : 'locked'}">
          <span>${m.k} ${ok ? '' : `• 🔒 Lv.${m.minLv}`}</span>
          <strong>${ok ? m.v : 'Level up to unlock'}</strong>
        </div>
      `;
    }).join('');

    $('geoSwatchesRow').innerHTML = `
      <span>Material tones:</span>
      ${geo.swatches.map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.hex}"></span>`).join('')}
      <span>(${geo.materialTone.replace(/_/g, ' ')})</span>
    `;

    $('geniusUnlockList').innerHTML = V.GENIUS_UNLOCKS.map((u) => {
      const ok = lv >= u.level;
      return `
        <div class="unlock-row ${ok ? 'unlocked' : 'locked'}">
          <span class="unlock-lv">Lv.${u.level}</span>
          <strong>${pick(u.name)}</strong>
          <span>${ok ? '✅' : '🔒'} ${pick(u.desc)}</span>
        </div>
      `;
    }).join('');
  }

  // Accurate Photo/Snap Flow: Run REAL AI Vision + Strict 2-Pass Photo Audit + duplicate guard + geometry!
  async function analyzeAndLaunchPhoto(dataUrl, fileName = '') {
    showToast('🔍 Running 2-Pass Photo Audit & item scan...');
    state.pendingFileName = fileName || '';
    const auditPromise = PA
      ? PA.runTwoPassAudit({
          dataUrl,
          fileName: state.pendingFileName,
          purpose: 'scan'
        }).catch(() => null)
      : Promise.resolve(null);

    const [aiHook, geo, aiRes, auditRes] = await Promise.all([
      analyzeWithRealVisionAI(dataUrl).catch(() => null),
      V.analyzeDataUrl(dataUrl, state.refScale).catch(() => null),
      AI ? AI.detectDataUrl(dataUrl).catch(() => null) : Promise.resolve(null),
      auditPromise
    ]);

    const dupRes = auditRes
      ? { isDuplicate: Boolean(auditRes.pass1 && (auditRes.pass1.reasons || []).some((r) => /duplicate/i.test(r))), sameDay: Boolean(auditRes.pass1 && (auditRes.pass1.reasons || []).some((r) => /today/i.test(r))), fp: auditRes.fp || null }
      : (GD ? await GD.checkDuplicate(dataUrl, 'scan').catch(() => null) : null);

    state.lastAi = aiRes;
    state.lastAiBoxes = (aiRes && aiRes.boxes) || [];
    state.lastDup = dupRes;
    state.lastScanAudit = auditRes;
    state.pendingLoc = null;

    let matched = aiHook || null;
    if (!matched && aiRes && aiRes.topLabel) {
      if (aiRes.mappedItemId) {
        matched = window.SG_ITEMS.find((x) => x.id === aiRes.mappedItemId) || null;
      }
      if (!matched) {
        // Honest recognition: build custom blueprint using the EXACT detected AI object name!
        matched = window.SG_buildCustomItem(aiRes.topLabel);
      }
    }
    if (!matched && geo) {
      matched = window.SG_ITEMS.find((x) => x.id === geo.candidateId) || null;
    }
    if (!matched) matched = window.SG_ITEMS[0];

    state.currentGeo = geo || syntheticGeoForItem(matched);
    state.pendingPhoto = dataUrl;
    state.pendingCandidateId = matched.id;
    openPhotoConfirm(dataUrl, matched, state.currentGeo, aiRes, dupRes, auditRes);
  }

  // Full-Screen helpers (safe across Chrome, Android WebView, and iOS Safari)
  function setCameraScrollLock(locked) {
    document.documentElement.classList.toggle('camera-open', locked);
    document.body.classList.toggle('camera-open', locked);
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterElementFullscreen(el) {
    if (!el || isFullscreenActive()) return;
    try {
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn) {
        const res = fn.call(el);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function exitElementFullscreen() {
    if (!isFullscreenActive()) return;
    try {
      const fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (fn) {
        const res = fn.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function toggleFullscreenFor(el, btn) {
    if (isFullscreenActive()) {
      exitElementFullscreen();
      if (btn) btn.classList.remove('active');
    } else {
      enterElementFullscreen(el);
      if (btn) btn.classList.add('active');
    }
  }

  function syncHudCanvas(canvas) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  let currentCamZoom = 1;
  let camZoomBadgeTimer = null;

  function applyCameraZoom(zoomVal, showBadge = false) {
    const z = Math.max(1, Math.min(4, Math.round(Number(zoomVal || 1) * 10) / 10));
    currentCamZoom = z;
    const vid = $('cameraVideo');
    const badge = $('camZoomBadge');
    if (badge && showBadge) {
      badge.textContent = `${z.toFixed(1)}×`;
      badge.hidden = false;
      if (camZoomBadgeTimer) clearTimeout(camZoomBadgeTimer);
      camZoomBadgeTimer = setTimeout(() => {
        badge.hidden = true;
      }, 1100);
    }

    // Try native hardware optical/digital zoom on primary lens first; otherwise CSS scale VIDEO ONLY
    let appliedHardware = false;
    if (state.cameraStream) {
      const track = state.cameraStream.getVideoTracks()[0];
      if (track && typeof track.getCapabilities === 'function' && typeof track.applyConstraints === 'function') {
        try {
          const caps = track.getCapabilities();
          if (caps && caps.zoom) {
            const hw = Math.max(caps.zoom.min, Math.min(caps.zoom.max, z));
            track.applyConstraints({ advanced: [{ zoom: hw }] }).catch(() => {});
            appliedHardware = true;
          }
        } catch (_) {}
      }
    }
    if (vid) {
      vid.style.transform = appliedHardware ? 'scale(1)' : `scale(${z})`;
    }
  }

  async function requestCameraStream() {
    const isPortrait = window.innerHeight >= window.innerWidth;
    const resW = isPortrait ? 1080 : 1280;
    const resH = isPortrait ? 1280 : 720;

    // Step 1: Prefer explicit primary back/rear camera label when available (skip front/ultra-wide/macro)
    try {
      if (navigator.mediaDevices.enumerateDevices) {
        const devs = await navigator.mediaDevices.enumerateDevices();
        const vids = devs.filter((d) => d.kind === 'videoinput');
        const rearCandidates = vids.filter((d) => {
          const lbl = (d.label || '').toLowerCase();
          return lbl && !/front|user|selfie/.test(lbl) && (/back|rear|environment|main|camera 0/.test(lbl));
        });
        const primaryRear = rearCandidates.find((d) => !/ultra|wide|macro|tele|depth/.test((d.label || '').toLowerCase()))
          || rearCandidates[0];
        if (primaryRear && primaryRear.deviceId) {
          return await navigator.mediaDevices.getUserMedia({
            video: { deviceId: { exact: primaryRear.deviceId }, width: { ideal: resW }, height: { ideal: resH } },
            audio: false
          });
        }
      }
    } catch (_) {}

    // Step 2: Strict rear environment lens first, then ideal fallback (never default to selfie if rear exists)
    const attempts = [
      { video: { facingMode: { exact: 'environment' }, width: { ideal: resW }, height: { ideal: resH } }, audio: false },
      { video: { facingMode: { exact: 'environment' } }, audio: false },
      { video: { facingMode: { ideal: 'environment' }, width: { ideal: resW }, height: { ideal: resH } }, audio: false },
      { video: { facingMode: { ideal: 'environment' } }, audio: false },
      { video: true, audio: false }
    ];
    let lastErr = null;
    for (const constraints of attempts) {
      try {
        return await navigator.mediaDevices.getUserMedia(constraints);
      } catch (err) {
        lastErr = err;
        if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) break;
      }
    }
    throw lastErr || new Error('Camera unavailable');
  }

  function describeCameraError(err) {
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      return 'HTTPS required: open the live https:// link to use direct camera.';
    }
    const name = (err && err.name) || '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return 'Camera permission was denied. Tap the lock icon in browser bar → Allow Camera → Retry.';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return 'No camera detected on this device.';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return 'Camera is currently busy in another app. Close other camera apps & tap Retry.';
    }
    return 'Live camera could not open in this view. Tap Direct Phone Camera below!';
  }

  // Full-Screen Camera Handling: call getUserMedia FIRST (before fullscreen!) so browsers never block permission prompt.
  async function startCamera() {
    stopCamera(false);
    $('cameraErrorBox').hidden = true;
    $('cameraActions').hidden = false;
    $('cameraVideo').hidden = false;
    $('cameraHudCanvas').hidden = false;
    $('cameraModal').hidden = false;
    $('cameraLiveStatus').textContent = 'Starting camera...';
    setCameraScrollLock(true);
    syncHudCanvas($('cameraHudCanvas'));

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $('cameraVideo').hidden = true;
      $('cameraHudCanvas').hidden = true;
      $('cameraActions').hidden = true;
      if ($('cameraErrorReason')) $('cameraErrorReason').textContent = describeCameraError(null);
      $('cameraErrorBox').hidden = false;
      return;
    }

    try {
      const stream = await requestCameraStream(state.facingMode);
      state.cameraStream = stream;
      const vid = $('cameraVideo');
      vid.srcObject = stream;
      await new Promise((res) => {
        if (vid.readyState >= 1) { res(); return; }
        vid.onloadedmetadata = () => res();
        setTimeout(res, 1200);
      });
      try { await vid.play(); } catch (_) {}
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = true;
      if (camWatchdog) camWatchdog.attach(stream);

      // Preload real AI model in background without slowing camera start!
      let liveLabelText = 'Point at any item — AI loading...';
      if (AI) {
        AI.ensureModels((msg) => { liveLabelText = msg; }).then((ok) => {
          liveLabelText = ok ? '🤖 Real AI Ready — aim at item' : '📐 Offline mode — aim & snap';
        });
      }

      state.camHudLoop = setInterval(() => {
        if (!vid.videoWidth || $('cameraModal').hidden) return;
        const geo = V.analyzeSource(vid, state.refScale);
        const hud = $('cameraHudCanvas');
        syncHudCanvas(hud);
        V.drawGeometryOverlay(hud, null, geo, effectiveGeniusLevel(), 0);
        if (AI && state.lastAiBoxes && state.lastAiBoxes.length) {
          AI.drawAiBoxes(hud, state.lastAiBoxes);
        }
        let edgeInfo = '';
        if (window.SG_EDGE_GUIDE && typeof window.SG_EDGE_GUIDE.analyzeFrame === 'function') {
          const er = window.SG_EDGE_GUIDE.analyzeFrame(vid);
          window.SG_EDGE_GUIDE.drawGuideOverlay(hud, er);
          edgeInfo = ` • Edge ${er.score}%`;
        }
        const alignMsg = geo.alignmentStatus === 'centered' ? 'Centered ✅' : 'Center 🎯';
        const lightMsg = geo.lightingStatus === 'dark' ? 'More light 💡' : 'Light OK';
        $('cameraLiveStatus').textContent = `${liveLabelText} • ${alignMsg} • ${lightMsg}${edgeInfo}`;
      }, 360);

      // Run real AI object recognition smoothly every ~1.2s on live frames
      if (AI) {
        state.camAiLoop = setInterval(async () => {
          if (!vid.videoWidth || $('cameraModal').hidden || AI.getStatus() !== 'ready') return;
          try {
            const det = await AI.detectElement(vid);
            state.lastAiBoxes = det.boxes || [];
            if (det.topLabel) {
              liveLabelText = `🤖 ${det.topLabel} (${det.confidence}%)`;
            }
          } catch (_) {}
        }, 1250);
      }
    } catch (err) {
      $('cameraVideo').hidden = true;
      $('cameraHudCanvas').hidden = true;
      $('cameraActions').hidden = true;
      $('cameraLiveStatus').textContent = 'Camera unavailable — use options below';
      if ($('cameraErrorReason')) $('cameraErrorReason').textContent = describeCameraError(err);
      $('cameraErrorBox').hidden = false;
    }
  }

  const camWatchdog = NET ? NET.createCameraWatchdog({
    getVideo: () => $('cameraVideo'),
    isActive: () => $('cameraModal') && !$('cameraModal').hidden,
    onReconnectStart: (attempt, max) => {
      $('cameraLiveStatus').textContent = `🔄 Camera dropped — reconnecting (${attempt}/${max})...`;
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = false;
    },
    onReconnectFail: () => {
      $('cameraLiveStatus').textContent = '⚠️ Camera paused — tap Reconnect Camera Now';
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = false;
    },
    restartFn: () => startCamera()
  }) : null;

  function stopCamera(unlockAndExit = true) {
    if (camWatchdog) camWatchdog.stop();
    if (state.camHudLoop) { clearInterval(state.camHudLoop); state.camHudLoop = null; }
    if (state.camAiLoop) { clearInterval(state.camAiLoop); state.camAiLoop = null; }
    state.lastAiBoxes = [];
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((tr) => tr.stop());
      state.cameraStream = null;
    }
    $('cameraVideo').srcObject = null;
    if ($('cameraVideo')) $('cameraVideo').style.transform = 'scale(1)';
    currentCamZoom = 1;
    if ($('camZoomBadge')) $('camZoomBadge').hidden = true;
    if (unlockAndExit) {
      setCameraScrollLock(false);
      exitElementFullscreen();
    }
  }

  $('openCameraBtn').addEventListener('click', startCamera);
  if ($('retryCameraBtn')) $('retryCameraBtn').addEventListener('click', startCamera);
  if ($('camReconnectBtn')) $('camReconnectBtn').addEventListener('click', () => {
    if (camWatchdog) camWatchdog.triggerNow();
    else startCamera();
  });
  $('closeCameraBtn').addEventListener('click', () => { stopCamera(true); $('cameraModal').hidden = true; });
  $('flipCameraBtn').addEventListener('click', () => {
    G.playSfx('pop');
    showToast('📷 Primary Rear Camera locked for accurate scale & AI scans!');
  });
  // Touch-Only Pinch Zoom In/Out + Double-Tap Quick Zoom (buttons & UI options NEVER zoom!)
  const camStage = document.querySelector('#cameraModal .fs-video-stage');
  if (camStage) {
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let lastTapAt = 0;
    const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    camStage.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = touchDist(e.touches[0], e.touches[1]);
        pinchStartZoom = currentCamZoom;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapAt < 280) {
          applyCameraZoom(currentCamZoom > 1.2 ? 1 : 2, true);
          lastTapAt = 0;
        } else {
          lastTapAt = now;
        }
      }
    }, { passive: true });
    camStage.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 10) {
        e.preventDefault();
        const ratio = touchDist(e.touches[0], e.touches[1]) / pinchStartDist;
        applyCameraZoom(pinchStartZoom * ratio, true);
      }
    }, { passive: false });
    camStage.addEventListener('touchend', () => { pinchStartDist = 0; }, { passive: true });
  }
  if ($('camFitToggleBtn')) {
    $('camFitToggleBtn').addEventListener('click', () => {
      const vid = $('cameraVideo');
      const isFit = vid.classList.toggle('fit-contain');
      $('camFitToggleBtn').classList.toggle('active', isFit);
      showToast(isFit ? 'Wide uncropped view' : 'Full screen fill view');
    });
  }
  if ($('camFullscreenBtn')) {
    $('camFullscreenBtn').addEventListener('click', () => toggleFullscreenFor($('cameraModal'), $('camFullscreenBtn')));
  }
  if ($('guideFullscreenBtn')) {
    $('guideFullscreenBtn').addEventListener('click', () => toggleFullscreenFor($('guideModal'), $('guideFullscreenBtn')));
  }
  const syncFsButtons = () => {
    const active = isFullscreenActive();
    if ($('camFullscreenBtn')) $('camFullscreenBtn').classList.toggle('active', active);
    if ($('guideFullscreenBtn')) $('guideFullscreenBtn').classList.toggle('active', active);
  };
  document.addEventListener('fullscreenchange', syncFsButtons);
  document.addEventListener('webkitfullscreenchange', syncFsButtons);
  window.addEventListener('resize', () => {
    if (!$('cameraModal').hidden) syncHudCanvas($('cameraHudCanvas'));
    if (!$('guideModal').hidden) syncHudCanvas($('guideCanvas'));
  });

  document.querySelectorAll('.cam-ref-pill, .ref-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.refScale = btn.dataset.camref || btn.dataset.ref || 'auto';
      document.querySelectorAll('.cam-ref-pill').forEach((x) => x.classList.toggle('active', x.dataset.camref === state.refScale));
      document.querySelectorAll('.ref-pill').forEach((x) => x.classList.toggle('active', x.dataset.ref === state.refScale));
      if (state.currentPhoto && state.currentItem) {
        V.analyzeDataUrl(state.currentPhoto, state.refScale).then((g) => {
          state.currentGeo = g;
          renderGeometryPanel();
          renderTransformShowcase();
        }).catch(() => {});
      } else if (state.currentItem) {
        state.currentGeo = syntheticGeoForItem(state.currentItem);
        renderGeometryPanel();
        renderTransformShowcase();
      }
    });
  });

  $('peekMaxBtn').addEventListener('click', () => {
    G.playSfx('pop');
    state.peekMax = !state.peekMax;
    renderGeometryPanel();
  });

  $('swapItemBtn').addEventListener('click', () => openPhotoConfirm(state.currentPhoto || '', state.currentItem, state.currentGeo));
  if ($('tfStartBtn')) $('tfStartBtn').addEventListener('click', openGuideModal);

  $('capturePhotoBtn').addEventListener('click', () => {
    const video = $('cameraVideo');
    const canvas = $('captureCanvas');
    if (!video.videoWidth) return;
    const maxW = 960;
    const scale = Math.min(1, maxW / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    $('cameraModal').hidden = true;
    analyzeAndLaunchPhoto(dataUrl, 'camera_capture.jpg');
  });

  function handleIncomingPhotoFile(file) {
    if (!file) return;
    stopCamera(true);
    $('cameraModal').hidden = true;
    const reader = new FileReader();
    reader.onload = () => analyzeAndLaunchPhoto(reader.result, file.name || '');
    reader.readAsDataURL(file);
  }

  $('photoUploadInput').addEventListener('change', (e) => {
    handleIncomingPhotoFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });
  if ($('directCameraInput')) {
    $('directCameraInput').addEventListener('change', (e) => {
      handleIncomingPhotoFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
  }

  function openPhotoConfirm(dataUrl, suggestedItem, geo, aiRes, dupRes, auditRes) {
    state.pendingPhoto = dataUrl || null;
    const item = suggestedItem || state.currentItem || window.SG_ITEMS[0];
    state.pendingCandidateId = item.id;
    const g = geo || state.currentGeo || syntheticGeoForItem(item);
    const ai = aiRes !== undefined ? aiRes : state.lastAi;
    const dup = dupRes !== undefined ? dupRes : state.lastDup;
    const audit = auditRes !== undefined ? auditRes : state.lastScanAudit;

    const hasPhoto = Boolean(dataUrl);
    $('confirmPreviewImg').hidden = !hasPhoto;
    $('intakeEmojiBox').hidden = hasPhoto;
    if (hasPhoto) $('confirmPreviewImg').src = dataUrl;
    else $('intakeEmojiBox').textContent = item.emoji || '📦';

    // AI Engine badge (honest: shows real AI model vs offline geometry fallback!)
    const badge = $('intakeAiBadge');
    if (badge) {
      if (ai && ai.engine && ai.engine !== 'offline' && ai.topLabel) {
        badge.className = 'ai-engine-badge real';
        badge.textContent = `🤖 AI: ${ai.engine} (${ai.confidence}%)`;
      } else {
        badge.className = 'ai-engine-badge';
        badge.textContent = '📐 Offline Shape Mode (verify item below)';
      }
    }

    $('intakeShapeSummary').textContent = (ai && ai.topLabel)
      ? `${ai.topLabel} • ${g.dims} (${ai.confidence}% AI)`
      : `${g.shapeClass.replace(/_/g, ' ')} • ${g.dims}`;
    $('intakeSwatches').innerHTML = (g.swatches || []).slice(0, 4).map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.hex}"></span>`).join('');
    $('confirmItemInput').value = (ai && ai.topLabel && !ai.mappedItemId) ? ai.topLabel : pick(item.name);

    // Top real AI guesses as 1-tap chips
    const guessesWrap = $('intakeAiGuesses');
    if (guessesWrap) {
      if (ai && ai.predictions && ai.predictions.length) {
        guessesWrap.hidden = false;
        guessesWrap.innerHTML = ai.predictions.slice(0, 4).map((p) => `
          <button type="button" class="ai-guess-chip" data-ai-label="${p.label}" data-ai-id="${p.mappedItemId || ''}">
            ${p.label} • ${p.score}%
          </button>
        `).join('');
        guessesWrap.querySelectorAll('.ai-guess-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            G.playSfx('pop');
            $('confirmItemInput').value = btn.dataset.aiLabel;
            state.pendingCandidateId = btn.dataset.aiId || null;
          });
        });
      } else {
        guessesWrap.hidden = true;
        guessesWrap.innerHTML = '';
      }
    }

    // Strict 2-Pass Photo Audit & Duplicate Guard banner
    const dupBanner = $('intakeDupBanner');
    const confirmSubmitBtn = $('submitConfirmBtn');
    state.isDupPreviewOnly = false;
    if (dupBanner) {
      if (hasPhoto && audit && PA) {
        PA.renderBanner(dupBanner, audit);
        if (!audit.ok) {
          state.isDupPreviewOnly = true;
          if (confirmSubmitBtn) {
            confirmSubmitBtn.disabled = true;
            confirmSubmitBtn.textContent = '🚫 Audit Failed — Retake Clear Photo';
          }
        } else if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      } else if (hasPhoto && dup && dup.isDuplicate) {
        dupBanner.hidden = false;
        state.isDupPreviewOnly = true;
        if (GD) GD.recordBlocked(dup.sameDay);
        dupBanner.className = dup.sameDay ? 'dup-banner warn' : 'dup-banner old';
        dupBanner.textContent = dup.sameDay
          ? `⛔ Same-day duplicate photo blocked! Already submitted today at ${dup.match.timeStr} (${dup.match.label}).`
          : `⚠️ Duplicate photo seen earlier on ${dup.match.dateStr} (${dup.match.label}).`;
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = true;
          confirmSubmitBtn.textContent = '🚫 Duplicate Blocked — Retake';
        }
      } else if (hasPhoto && dup) {
        dupBanner.hidden = false;
        dupBanner.className = 'dup-banner';
        dupBanner.textContent = '✅ Fresh unique photo verified! Ready to scan.';
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      } else {
        dupBanner.hidden = true;
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      }
    }

    // Reset GPS display for each new photo
    if ($('intakeGpsText')) {
      $('intakeGpsText').className = state.pendingLoc ? 'gps-status ok' : 'gps-status';
      $('intakeGpsText').textContent = state.pendingLoc
        ? `📍 ${state.pendingLoc.lat}, ${state.pendingLoc.lng} (±${state.pendingLoc.accuracy}m)`
        : 'Optional • stored locally for clean data & duplicate check';
    }

    const chipsWrap = $('confirmQuickChips');
    chipsWrap.innerHTML = window.SG_ITEMS.map((it) => `
      <button class="quick-chip ${it.id === item.id ? 'cleanup-chip active' : ''}" type="button" data-pick-id="${it.id}">${it.emoji} ${pick(it.name)}</button>
    `).join('');
    chipsWrap.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const found = window.SG_ITEMS.find((x) => x.id === chip.dataset.pickId);
        if (!found) return;
        state.pendingCandidateId = found.id;
        $('confirmItemInput').value = pick(found.name);
        if (!state.pendingPhoto) $('intakeEmojiBox').textContent = found.emoji;
        chipsWrap.querySelectorAll('.quick-chip').forEach((c) => c.classList.remove('cleanup-chip', 'active'));
        chip.classList.add('cleanup-chip', 'active');
      });
    });

    // Condition & Goal pills sync
    document.querySelectorAll('#intakeCondRow .intake-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.cond === state.selectedCond);
    });
    document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.goal === state.selectedGoal);
    });

    $('confirmModal').hidden = false;
  }

  if ($('intakeGpsBtn')) {
    $('intakeGpsBtn').addEventListener('click', async () => {
      if (!GD) return;
      $('intakeGpsText').textContent = '📍 Getting GPS location...';
      try {
        const loc = await GD.requestLocation();
        state.pendingLoc = loc;
        $('intakeGpsText').className = 'gps-status ok';
        const near = GD.checkNearbyRepeat(loc);
        $('intakeGpsText').textContent = `📍 ${loc.lat}, ${loc.lng} (±${loc.accuracy}m)${near ? ` • Same spot (${near.meters}m)` : ' • Tagged ✅'}`;
        G.playSfx('bonus');
      } catch (err) {
        $('intakeGpsText').className = 'gps-status';
        $('intakeGpsText').textContent = '⚠️ GPS unavailable / denied (you can still continue)';
      }
    });
  }

  document.querySelectorAll('#intakeCondRow .intake-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.selectedCond = btn.dataset.cond;
      document.querySelectorAll('#intakeCondRow .intake-pill').forEach((p) => p.classList.toggle('active', p === btn));
      if (state.selectedCond === 'street') {
        state.selectedGoal = 'bin';
        document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => p.classList.toggle('active', p.dataset.goal === 'bin'));
      }
    });
  });

  document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.selectedGoal = btn.dataset.goal;
      document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => p.classList.toggle('active', p === btn));
    });
  });

  // Live Camera Guided Coach with REAL-TIME LIVE STEP AUDIT & NEXT-STEP PERMISSION GATE!
  function currentTierKey() {
    return state.currentItem ? `${state.currentItem.id}_${state.tierIdx}` : '';
  }

  function isGuideStepConfirmed(idx = state.guideStepIdx) {
    const tk = currentTierKey();
    return Boolean(tk && state.checkedSteps[tk] && state.checkedSteps[tk][idx]);
  }

  function syncGuideGateUi() {
    const item = state.currentItem;
    if (!item) return;
    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    const confirmed = isGuideStepConfirmed(state.guideStepIdx);
    const isLast = state.guideStepIdx >= steps.length - 1;

    const gate = $('guideGateBadge');
    if (gate) {
      if (confirmed) {
        gate.className = 'guide-gate-badge unlocked';
        gate.textContent = isLast ? '🏆 ALL AUDITS PASSED — Finishing!' : `✅ AUDIT CONFIRMED — Step ${state.guideStepIdx + 2} Unlocked!`;
      } else {
        gate.className = 'guide-gate-badge';
        gate.textContent = `🔒 ${isLast ? 'FINAL STEP LOCKED' : 'NEXT STEP LOCKED'} — Pass Live Audit`;
      }
    }

    const nextBtn = $('guideNextBtn');
    if (nextBtn) {
      nextBtn.classList.toggle('guide-next-locked', !confirmed || isLast);
      nextBtn.classList.toggle('guide-next-unlocked', confirmed && !isLast);
      nextBtn.textContent = isLast ? 'Done ✓' : (confirmed ? '🔓 Next Step →' : '🔒 Next →');
      nextBtn.setAttribute('aria-disabled', String(!confirmed || isLast));
    }

    const bar = $('guideAuditBar');
    if (bar && confirmed) {
      bar.style.width = '100%';
      bar.classList.add('confirmed');
    } else if (bar && !confirmed) {
      bar.classList.remove('confirmed');
    }

    const verBtn = $('guideVerifyBtn');
    if (verBtn) {
      verBtn.textContent = confirmed ? '🔁 Re-audit Step' : '✅ Audit & Confirm';
    }
  }

  function renderAuditEvalUi(ev) {
    if (!ev) return;
    const map = { light: 'gaLight', frame: 'gaFrame', steady: 'gaSteady', proof: 'gaProof' };
    ev.checks.forEach((c) => {
      const el = $(map[c.id]);
      if (!el) return;
      el.className = `audit-pill ${c.ok ? 'ok' : 'fail'}`;
      el.textContent = `${c.ok ? '✅' : c.icon} ${c.label} (${c.detail})`;
    });
    const confirmed = isGuideStepConfirmed(state.guideStepIdx);
    const bar = $('guideAuditBar');
    if (bar && !confirmed) {
      const steadyBoost = Math.min(100, Math.round(ev.scorePct * 0.6 + (state.auditSteadyStreak / 4) * 40));
      bar.style.width = `${steadyBoost}%`;
    }
    if (!confirmed) {
      $('guideFeedbackText').textContent = ev.passed
        ? `Hold steady to auto-confirm (${state.auditSteadyStreak}/4)...`
        : ev.summary;
    }
  }

  function confirmGuideStepWithProof(sourceEl, evalRes, sourceMode = 'live-camera') {
    const item = state.currentItem;
    if (!item) return;
    const tk = currentTierKey();
    if (!state.checkedSteps[tk]) state.checkedSteps[tk] = {};
    if (!state.stepProofs[tk]) state.stepProofs[tk] = {};
    const alreadyDone = Boolean(state.checkedSteps[tk][state.guideStepIdx]);

    // Save this step's confirmed visual signature as the baseline for NEXT step!
    if (SA && sourceEl) {
      const snapSig = SA.sampleSignature(sourceEl);
      if (snapSig) state.auditBaselineSig = snapSig;
      const thumb = SA.snapshotDataUrl(sourceEl, 360);
      if (thumb) state.stepProofs[tk][state.guideStepIdx] = thumb;
    }

    state.checkedSteps[tk][state.guideStepIdx] = true;
    state.auditSteadyStreak = 0;

    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    const doneCount = Object.values(state.checkedSteps[tk]).filter(Boolean).length;
    const hypeMsg = GN ? GN.getStepHypeReply(state.guideStepIdx, steps.length, state.lang, pick(item.name)) : '✅ Step confirmed!';
    const diffNote = evalRes ? (state.guideStepIdx === 0 ? `Fill ${evalRes.checks[3].detail}` : `Change ${evalRes.changePct}%`) : 'Verified';

    G.playSfx('step', doneCount);
    triggerConfetti(28);
    $('guideFeedbackText').textContent = `✅ LIVE AUDIT CONFIRMED (${diffNote})! ${hypeMsg}`;
    if (VC && VC.isActive() && BL && BL.canUseVoiceCoach()) {
      const nextMsg = doneCount >= steps.length
        ? 'Congratulations! All steps finished! You are a true ScrapGenius!'
        : `Step ${state.guideStepIdx + 1} confirmed! Step ${state.guideStepIdx + 2} is unlocked. Say next when ready!`;
      VC.speak(nextMsg, state.lang);
    }
    syncGuideGateUi();

    if (!alreadyDone) {
      const tm = G.getTierMeta(state.tierIdx);
      grantXp(tm.stepXp, G.skillForScale(item.scale), $('guideVerifyBtn'));
      if (GD) {
        GD.recordSubmission({
          dHash: '',
          sha256: '',
          label: `${pick(item.name)} — Step ${state.guideStepIdx + 1}`,
          itemId: item.id,
          scale: item.scale,
          mode: 'step-audit',
          engine: sourceMode,
          confidence: evalRes ? evalRes.scorePct : 100,
          loc: state.pendingLoc,
          area: `Step ${state.guideStepIdx + 1} (${diffNote})`
        });
      }
    }

    renderTier();
    showStepHype(state.guideStepIdx, steps.length);

    if (doneCount >= steps.length) {
      const tm = G.getTierMeta(state.tierIdx);
      setTimeout(() => {
        stopGuideCamera(true);
        $('guideModal').hidden = true;
        G.playSfx('congrats');
        triggerConfetti(60);
        openCongratsModal(steps.length, tm.completeXp);
      }, 950);
    }
  }

  function syncVoiceCoachBtn() {
    const btn = $('guideVoiceBtn');
    const strip = $('voiceHudStrip');
    if (!btn) return;
    const allowed = Boolean(BL && BL.canUseVoiceCoach());
    const active = Boolean(VC && VC.isActive());
    btn.classList.toggle('active', active);
    btn.classList.toggle('locked', !allowed);
    btn.textContent = !allowed ? '🔒 Voice' : (active ? '🎙️ Listening' : '🎙️ Voice');
    if (strip) strip.hidden = !(allowed && active);
  }

  if ($('guideVoiceBtn')) {
    $('guideVoiceBtn').addEventListener('click', () => {
      if (!BL || !BL.canUseVoiceCoach()) {
        G.playSfx('roast');
        if (AU) AU.logEvent('VOICE_PAYWALL', 'BILLING', 'Tapped Voice Coach on Free plan');
        openPlansModal('voice_gate');
        showToast('🎙️ Real-Time 2-Way Voice Coach is for Pro & Master subscribers!');
        return;
      }
      if (!VC) return;
      if (VC.isActive()) {
        VC.stop();
        syncVoiceCoachBtn();
        showToast('🎙️ Voice Coach paused.');
      } else {
        VC.setLang(state.lang);
        VC.start({
          onState: (st) => {
            if ($('voiceWaves')) $('voiceWaves').classList.toggle('speaking', st === 'speaking' || st === 'listening');
          },
          onTranscript: (txt) => {
            if ($('voiceHudText')) $('voiceHudText').textContent = `Heard: "${txt}"`;
          },
          onCommand: (cmd) => {
            if (AU) AU.logEvent('VOICE_CMD', 'VOICE', `Voice command: ${cmd}`);
            if (cmd === 'next' && $('guideNextBtn') && !$('guideNextBtn').classList.contains('guide-next-locked')) $('guideNextBtn').click();
            else if (cmd === 'prev' && $('guidePrevBtn')) $('guidePrevBtn').click();
            else if (cmd === 'audit' && $('guideVerifyBtn')) $('guideVerifyBtn').click();
            else if (cmd === 'stop') { VC.stop(); syncVoiceCoachBtn(); }
            else if (cmd === 'repeat' && $('guideStepText')) VC.speak($('guideStepText').textContent, state.lang);
          }
        });
        if (AU) AU.logEvent('VOICE_COACH_START', 'VOICE', 'Started paid 2-way voice guidance');
        syncVoiceCoachBtn();
        if ($('guideStepText')) VC.speak($('guideStepText').textContent, state.lang);
      }
    });
  }

  async function openGuideModal() {
    if (!state.currentItem) return;
    state.guideStepIdx = 0;
    state.auditBaselineSig = null;
    state.auditPrevFrameSig = null;
    state.auditSteadyStreak = 0;
    state.auditLastEval = null;
    $('guideFeedbackText').textContent = 'Starting live camera audit...';
    $('guideModal').hidden = false;
    setCameraScrollLock(true);
    syncHudCanvas($('guideCanvas'));
    updateGuideStepUi();
    syncVoiceCoachBtn();
    stopGuideCamera(false);

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        // Call getUserMedia FIRST (before fullscreen) so mobile permission prompt never gets blocked!
        const stream = await requestCameraStream('environment');
        state.guideStream = stream;
        const vid = $('guideVideo');
        vid.srcObject = stream;
        await new Promise((res) => {
          if (vid.readyState >= 1) { res(); return; }
          vid.onloadedmetadata = () => res();
          setTimeout(res, 1200);
        });
        try { await vid.play(); } catch (_) {}

        $('guideFeedbackText').textContent = 'Show this step to camera — all 4 audit checks will auto-confirm!';
        state.guideLoop = setInterval(() => {
          if (!vid.videoWidth || $('guideModal').hidden) return;
          const geo = V.analyzeSource(vid, state.refScale);
          const cv = $('guideCanvas');
          syncHudCanvas(cv);
          V.drawGeometryOverlay(cv, null, geo, effectiveGeniusLevel(), state.guideStepIdx);
          updateGuidePills(geo);

          if (SA) {
            const currSig = SA.sampleSignature(vid);
            const ev = SA.evaluateFrame(geo, currSig, state.auditPrevFrameSig, state.auditBaselineSig, state.guideStepIdx);
            state.auditPrevFrameSig = currSig;
            state.auditLastEval = ev;

            if (!isGuideStepConfirmed(state.guideStepIdx)) {
              if (ev.passed) {
                state.auditSteadyStreak += 1;
              } else {
                state.auditSteadyStreak = Math.max(0, state.auditSteadyStreak - 1);
              }
              renderAuditEvalUi(ev);
              // AUTO-CONFIRM live once all 4 checks stay green for 4 steady frames (~1.1s)!
              if (ev.passed && state.auditSteadyStreak >= 4) {
                confirmGuideStepWithProof(vid, ev, 'live-audit');
              }
            } else {
              renderAuditEvalUi(ev);
            }
          }
        }, 280);
        return;
      } catch (_) {}
    }

    $('guideFeedbackText').textContent = '📷 Live camera unavailable — tap 📸 Proof Photo to audit & unlock each step!';
    const geo = state.currentGeo || syntheticGeoForItem(state.currentItem);
    updateGuidePills(geo);
    renderGuideFallbackCanvas(geo);
  }

  function renderGuideFallbackCanvas(geo) {
    const cv = $('guideCanvas');
    syncHudCanvas(cv);
    if (state.currentPhoto) {
      const img = new Image();
      img.onload = () => V.drawGeometryOverlay(cv, img, geo, effectiveGeniusLevel(), state.guideStepIdx);
      img.src = state.currentPhoto;
    } else {
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#14221B';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.font = '130px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.currentItem.emoji, cv.width / 2, cv.height / 2 + 30);
      ctx.textAlign = 'left';
      V.drawGeometryOverlay(cv, null, geo, effectiveGeniusLevel(), state.guideStepIdx);
    }
  }

  function updateGuidePills(geo) {
    const lp = $('gpLight');
    lp.textContent = geo.lightingStatus === 'dark' ? '💡 Dark' : geo.lightingStatus === 'bright' ? '💡 Glare' : '💡 Light OK';
    lp.className = `gp-pill ${geo.lightingStatus === 'good' ? 'ok' : 'warn'}`;

    const cp = $('gpCenter');
    cp.textContent = geo.alignmentStatus === 'centered' ? '🎯 Centered' : '🎯 Center';
    cp.className = `gp-pill ${geo.alignmentStatus === 'centered' ? 'ok' : 'warn'}`;

    const tp = $('gpTilt');
    tp.textContent = `📐 ${geo.tiltDeg}°`;
    tp.className = `gp-pill ${Math.abs(geo.tiltDeg) <= 5 ? 'ok' : 'warn'}`;
  }

  function updateGuideStepUi() {
    const tier = state.currentItem && state.currentItem.tiers[state.tierIdx];
    if (!tier) return;
    const steps = (tier.steps && tier.steps[state.lang]) || (tier.steps && tier.steps.english) || [];
    state.guideStepIdx = Math.max(0, Math.min(steps.length - 1, state.guideStepIdx));
    state.auditSteadyStreak = 0;
    state.auditLastEval = null;
    $('guideStepBadge').textContent = `Step ${state.guideStepIdx + 1}/${steps.length}`;
    $('guideStepText').textContent = steps[state.guideStepIdx] || '';
    const bar = $('guideAuditBar');
    if (bar && !isGuideStepConfirmed(state.guideStepIdx)) bar.style.width = '0%';
    ['gaLight', 'gaFrame', 'gaSteady', 'gaProof'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.className = isGuideStepConfirmed(state.guideStepIdx) ? 'audit-pill ok' : 'audit-pill';
    });
    if ($('gaProof')) {
      $('gaProof').textContent = state.guideStepIdx === 0 ? '👁️ Visible' : '🔄 Changed';
    }
    syncGuideGateUi();
    if (!state.guideStream) renderGuideFallbackCanvas(state.currentGeo || syntheticGeoForItem(state.currentItem));
  }

  async function reconnectGuideStreamOnly() {
    const stream = await requestCameraStream('environment');
    if (state.guideStream) {
      state.guideStream.getTracks().forEach((tr) => tr.stop());
    }
    state.guideStream = stream;
    const vid = $('guideVideo');
    vid.srcObject = stream;
    await new Promise((res) => {
      if (vid.readyState >= 1) { res(); return; }
      vid.onloadedmetadata = () => res();
      setTimeout(res, 1200);
    });
    try { await vid.play(); } catch (_) {}
    if (guideWatchdog) guideWatchdog.attach(stream);
    $('guideFeedbackText').textContent = `✅ Camera reconnected! Continue Step ${state.guideStepIdx + 1} audit.`;
  }

  const guideWatchdog = NET ? NET.createCameraWatchdog({
    getVideo: () => $('guideVideo'),
    isActive: () => $('guideModal') && !$('guideModal').hidden,
    onReconnectStart: (attempt, max) => {
      $('guideFeedbackText').textContent = `🔄 Live camera dropped — reconnecting (${attempt}/${max})...`;
    },
    onReconnectFail: () => {
      $('guideFeedbackText').textContent = '⚠️ Camera paused — tap 📸 Proof Photo or reopen Guide.';
    },
    restartFn: reconnectGuideStreamOnly
  }) : null;

  function stopGuideCamera(unlockScroll = true) {
    if (guideWatchdog) guideWatchdog.stop();
    if (state.guideLoop) { clearInterval(state.guideLoop); state.guideLoop = null; }
    if (state.guideStream) { state.guideStream.getTracks().forEach((tr) => tr.stop()); state.guideStream = null; }
    $('guideVideo').srcObject = null;
    if (unlockScroll) {
      setCameraScrollLock(false);
      exitElementFullscreen();
    }
  }

  $('openGuideBtn').addEventListener('click', openGuideModal);
  $('bpGuideBtn').addEventListener('click', openGuideModal);
  $('closeGuideBtn').addEventListener('click', () => { stopGuideCamera(); $('guideModal').hidden = true; });
  $('guidePrevBtn').addEventListener('click', () => {
    if (state.guideStepIdx <= 0) return;
    state.guideStepIdx -= 1;
    updateGuideStepUi();
  });
  $('guideNextBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    if (state.guideStepIdx >= steps.length - 1) return;
    if (!isGuideStepConfirmed(state.guideStepIdx)) {
      G.playSfx('roast');
      const reason = state.auditLastEval && !state.auditLastEval.passed
        ? `🔒 Audit not passed yet! ${state.auditLastEval.summary}`
        : `🔒 Finish & audit Step ${state.guideStepIdx + 1} first to unlock Step ${state.guideStepIdx + 2}!`;
      $('guideFeedbackText').textContent = reason;
      showToast('🔒 Pass current step live audit first!');
      return;
    }
    G.playSfx('pop');
    state.guideStepIdx += 1;
    updateGuideStepUi();
    $('guideFeedbackText').textContent = `Show Step ${state.guideStepIdx + 1} changes to camera for live audit!`;
  });

  $('guideVerifyBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const vid = $('guideVideo');
    if (state.guideStream && vid.videoWidth && SA) {
      const geo = V.analyzeSource(vid, state.refScale);
      const currSig = SA.sampleSignature(vid);
      const ev = SA.evaluateFrame(geo, currSig, state.auditPrevFrameSig, state.auditBaselineSig, state.guideStepIdx);
      state.auditLastEval = ev;
      renderAuditEvalUi(ev);
      if (!ev.passed) {
        G.playSfx('roast');
        $('guideFeedbackText').textContent = `⛔ Cannot unlock yet! ${ev.summary}`;
        showToast('Fix the highlighted checks & try again!');
        return;
      }
      confirmGuideStepWithProof(vid, ev, 'live-audit-manual');
      return;
    }
    // No live camera -> require real Proof Photo upload instead of fake pass!
    G.playSfx('roast');
    $('guideFeedbackText').textContent = '📸 No live camera — please tap "Proof Photo" to audit this step and unlock Next!';
    showToast('📸 Upload a proof photo to audit this step!');
  });

  if ($('guideProofInput')) {
    $('guideProofInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        if (PA) {
          $('guideFeedbackText').textContent = '🔍 Running 2-Pass Photo Audit on step proof...';
          const audit = await PA.runTwoPassAudit({
            dataUrl,
            fileName: file.name || '',
            purpose: 'scan'
          });
          if (!audit.ok) {
            G.playSfx('roast');
            $('guideFeedbackText').textContent = `🚫 ${audit.blockedReason}`;
            showToast(`🚫 ${audit.blockedReason}`);
            return;
          }
          // Goal-Lock Check: ensure user didn't drift to a different item/goal!
          if (AI && state.currentItem && typeof AI.detectDataUrl === 'function' && typeof AI.verifyGoalMatch === 'function') {
            const proofAi = await AI.detectDataUrl(dataUrl).catch(() => null);
            const gm = AI.verifyGoalMatch(state.currentItem.id, proofAi);
            if (gm && !gm.matched) {
              G.playSfx('roast');
              $('guideFeedbackText').textContent = `🎯 Goal Lock: ${gm.reason}`;
              showToast(`🎯 Stay on "${pick(state.currentItem.name)}"! Upload proof of the same item.`);
              return;
            }
          }
          if (GD && audit.fp) {
            GD.recordSubmission({
              fp: audit.fp,
              label: `Guide Step ${state.guideStepIdx + 1}: ${state.currentItem ? pick(state.currentItem.name) : 'build'}`,
              itemId: (state.currentItem && state.currentItem.id) || 'guide_step',
              scale: (state.currentItem && state.currentItem.scale) || 'micro',
              mode: 'guide-proof',
              engine: (audit.pass2 && audit.pass2.engine) || 'photo-audit-v2',
              confidence: 100,
              loc: null,
              area: ''
            });
          }
        }
        const img = new Image();
        img.onload = () => {
          const geo = V.analyzeSource(img, state.refScale);
          const currSig = SA ? SA.sampleSignature(img) : null;
          const ev = SA ? SA.evaluateFrame(geo, currSig, null, state.auditBaselineSig, state.guideStepIdx) : { passed: true, checks: [], scorePct: 100, changePct: 100, summary: 'Verified' };
          // Relax steady check on static photo uploads (only Light, Frame & Change matter!)
          const staticFail = ev.checks.filter((c) => c.id !== 'steady' && !c.ok);
          ev.passed = staticFail.length === 0;
          ev.failedLabels = staticFail.map((c) => `${c.icon} ${c.label}`);
          ev.summary = ev.passed ? `Proof photo verified (${ev.changePct}% change)!` : `Proof rejected — fix: ${ev.failedLabels.join(' • ')}`;
          state.auditLastEval = ev;
          renderAuditEvalUi(ev);
          const cv = $('guideCanvas');
          syncHudCanvas(cv);
          V.drawGeometryOverlay(cv, img, geo, effectiveGeniusLevel(), state.guideStepIdx);

          if (!ev.passed) {
            G.playSfx('roast');
            $('guideFeedbackText').textContent = `⛔ ${ev.summary}`;
            showToast('⛔ Step photo did not pass audit!');
            return;
          }
          confirmGuideStepWithProof(img, ev, 'photo-proof-audit');
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  $('closeConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('cancelConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('submitConfirmBtn').addEventListener('click', () => {
    if (state.pendingPhoto && ((state.lastScanAudit && !state.lastScanAudit.ok) || state.isDupPreviewOnly)) {
      G.playSfx('roast');
      showToast((state.lastScanAudit && state.lastScanAudit.blockedReason) || '🚫 Photo failed 2-Pass Audit! Please take a new clear photo.');
      return;
    }
    const val = $('confirmItemInput').value.trim();
    const matched = matchItemFromQuery(val || 'scrap paper');
    $('confirmModal').hidden = true;
    if (state.selectedGoal === 'bin') {
      openCleanupModal();
      if (state.pendingPhoto) {
        const forwardedPhoto = state.pendingPhoto;
        const forwardedName = state.pendingFileName || '';
        state.cleanupLoc = state.pendingLoc;
        if (state.cleanupLoc && $('cleanupGpsText')) {
          $('cleanupGpsText').className = 'gps-status ok';
          $('cleanupGpsText').textContent = `📍 ${state.cleanupLoc.lat}, ${state.cleanupLoc.lng} (±${state.cleanupLoc.accuracy}m)`;
        }
        runCleanupPhotoAudit(forwardedPhoto, forwardedName);
      }
      $('cleanupCaptionInput').value = `${pick(matched.name)} put into the dustbin!`;
      G.playSfx('bonus');
      return;
    }

    // Record clean unique photo submission for analytics & future duplicate blocking
    if (GD && state.pendingPhoto && (!state.lastScanAudit || state.lastScanAudit.ok) && !state.isDupPreviewOnly) {
      GD.recordSubmission({
        fp: (state.lastScanAudit && state.lastScanAudit.fp) || (state.lastDup && state.lastDup.fp),
        label: val || pick(matched.name),
        itemId: matched.id,
        scale: matched.scale,
        mode: 'scan',
        engine: (state.lastAi && state.lastAi.engine) || 'offline',
        confidence: (state.lastAi && state.lastAi.confidence) || (state.currentGeo && state.currentGeo.confidence) || 0,
        loc: state.pendingLoc,
        area: ''
      });
    }

    const targetTier = state.selectedGoal === 'big' ? 2 : state.selectedGoal === 'useful' ? 1 : 0;
    runScan(matched, state.pendingPhoto, false, state.currentGeo, targetTier);
  });

  // Share Card Canvas Generator (with Score Level & Rank stamp!)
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
      } else line = test;
    }
    if (line) ctx.fillText(line, x, y + lineCount * lineHeight);
    return y + (lineCount + 1) * lineHeight;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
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
    const lv = G.getScoreLevelInfo();

    ctx.fillStyle = '#FBF7EE';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1F7A54';
    ctx.fillRect(0, 0, W, 134);

    ctx.fillStyle = '#FBF7EE';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText('ScrapGenius', 42, 66);
    ctx.fillStyle = '#CBE7D8';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText('Paper to Buildings • Reimagined', 42, 100);

    // Player rank pill on header right
    ctx.fillStyle = '#F5A623';
    drawRoundRect(ctx, W - 245, 36, 205, 62, 16);
    ctx.fill();
    ctx.fillStyle = '#241A08';
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(`Lv.${lv.curr.level} • ${G.getData().score} pts`, W - 224, 74);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E5DAC4';
    ctx.lineWidth = 3;
    drawRoundRect(ctx, 40, 166, W - 80, 178, 24);
    ctx.fill();
    ctx.stroke();

    ctx.font = '84px system-ui, sans-serif';
    ctx.fillText(item.emoji, 72, 282);
    ctx.fillStyle = '#1F7A54';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(getScaleLabel(item.scale).toUpperCase(), 190, 222);
    ctx.fillStyle = '#1E2521';
    ctx.font = 'bold 34px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(item.name), 190, 268, 450, 40, 2);

    const roasts = (item.roasts && item.roasts[state.lang]) || ['Ready to reuse!'];
    const quote = state.mode === 'comedy' ? `“${roasts[state.roastIdx % roasts.length]}”` : t().seriousNote;

    ctx.fillStyle = '#FFF1D6';
    drawRoundRect(ctx, 40, 378, W - 80, 172, 22);
    ctx.fill();
    ctx.fillStyle = '#F5A623';
    ctx.fillRect(40, 378, 12, 172);
    ctx.fillStyle = '#1E2521';
    ctx.font = '600 25px system-ui, sans-serif';
    wrapCanvasText(ctx, quote, 76, 434, W - 140, 36, 4);

    const tier = item.tiers[state.tierIdx];
    const metrics = [
      { k: 'POTENTIAL', v: `${item.potentialScore}%` },
      { k: 'WASTE LVL', v: `${item.kuppaiScore}/10` },
      { k: 'EST. VALUE', v: item.savingsLabel || formatMoney(item.maxSavings) }
    ];
    metrics.forEach((m, i) => {
      const bx = 40 + i * 220;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E5DAC4';
      drawRoundRect(ctx, bx, 584, 200, 110, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#58635C';
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.fillText(m.k, bx + 20, 624);
      ctx.fillStyle = i === 0 ? '#1F7A54' : i === 2 ? '#C87F0B' : '#1E2521';
      ctx.font = '800 33px system-ui, sans-serif';
      ctx.fillText(m.v, bx + 20, 670);
    });

    ctx.fillStyle = '#1F7A54';
    drawRoundRect(ctx, 40, 725, W - 80, 112, 20);
    ctx.fill();
    ctx.fillStyle = '#CBE7D8';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText('TOP REIMAGINATION BLUEPRINT', 68, 764);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(tier.title), 68, 806, W - 140, 34, 1);

    ctx.fillStyle = '#58635C';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText(`Rank: ${pick(lv.curr.title)} • ScrapGenius`, 190, 876);

    $('nativeShareBtn').hidden = !navigator.share;
  }

  $('openShareBtn').addEventListener('click', () => {
    renderShareCard();
    $('shareModal').hidden = false;
    G.playSfx('pop');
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
    try { await navigator.clipboard.writeText(txt); showToast(t().copied); } catch (_) { showToast(txt.slice(0, 60) + '...'); }
  });
  $('nativeShareBtn').addEventListener('click', async () => {
    const item = state.currentItem;
    if (!item || !navigator.share) return;
    const tier = item.tiers[state.tierIdx];
    try { await navigator.share({ title: `ScrapGenius — ${pick(item.name)}`, text: `${pick(item.name)} → ${pick(tier.title)}` }); } catch (_) {}
  });

  // Wire UI Events
  $('brandBtn').addEventListener('click', () => { G.playSfx('pop'); switchView('home'); });
  $('backHomeBtn').addEventListener('click', () => { G.playSfx('pop'); switchView('home'); });
  $('closeLevelUpBtn').addEventListener('click', () => { $('levelUpModal').hidden = true; });
  if ($('congratsShareBtn')) {
    $('congratsShareBtn').addEventListener('click', () => {
      $('congratsModal').hidden = true;
      renderShareCard();
      $('shareModal').hidden = false;
      G.playSfx('cheer');
    });
  }
  if ($('congratsNextBtn')) {
    $('congratsNextBtn').addEventListener('click', () => {
      $('congratsModal').hidden = true;
      G.playSfx('pop');
      switchView('home');
    });
  }

  $('mascotBtn').addEventListener('click', () => {
    G.playSfx('roast');
    const moods = ['wink', 'cool', 'wow', 'happy'];
    $('homeMascotSlot').innerHTML = G.getMascotSvg(moods[Math.floor(Math.random() * moods.length)]);
    $('mascotBubble').textContent = G.getMascotQuote(state.lang);
    grantXp(5, 'comedy', $('mascotBtn'));
  });

  $('surpriseBtn').addEventListener('click', () => runSurpriseSpin($('surpriseBtn')));
  $('surpriseResultBtn').addEventListener('click', () => runSurpriseSpin($('surpriseResultBtn')));

  $('challengeChip').addEventListener('click', () => {
    G.playSfx('pop');
    const ch = G.getChallenge();
    if (ch.id === 'macro') {
      state.scaleFilter = 'macro';
      switchView('home');
      renderCatalog();
      $('quickPickHeading').scrollIntoView({ behavior: 'smooth' });
    } else if (ch.id === 'spin') {
      runSurpriseSpin($('challengeChip'));
    } else {
      switchView('saved');
    }
  });

  $('reactionBar').querySelectorAll('.react-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!state.currentItem) return;
      const emoji = btn.dataset.emoji;
      const count = G.addReaction(state.currentItem.id, emoji);
      btn.querySelector('[data-rcount]').textContent = count;
      G.playSfx('pop');
      $('resultMascotSlot').innerHTML = G.getMascotSvg('wow');
      setTimeout(() => { $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool'); }, 900);
    });
  });

  $('soundBtn').addEventListener('click', () => {
    const on = G.toggleSound();
    $('soundIcon').textContent = on ? '🔊' : '🔇';
    if (on) G.playSfx('pop');
    showToast(on ? 'Sound ON 🔊' : 'Sound muted 🔇');
  });

  document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => { G.playSfx('pop'); switchView(btn.dataset.view); });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.lang = btn.dataset.lang;
      if (VC) VC.setLang(state.lang);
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
      G.playSfx('pop');
      state.scaleFilter = pill.dataset.scale;
      renderCatalog();
    });
  });

  document.querySelectorAll('.spectrum-step').forEach((step) => {
    step.addEventListener('click', () => {
      G.playSfx('pop');
      state.scaleFilter = step.dataset.scaleJump;
      renderCatalog();
      $('quickPickHeading').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('itemSearchInput').value.trim();
    if (!val) { $('itemSearchInput').focus(); return; }
    const found = matchItemFromQuery(val);
    if (found) runScan(found, null, false);
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.mode = btn.dataset.mode;
      renderResult();
    });
  });

  $('roastAgainBtn').addEventListener('click', () => {
    G.playSfx('roast');
    state.roastIdx += 1;
    renderResult();
  });

  document.querySelectorAll('.tier-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.tierIdx = Number(btn.dataset.tier);
      resetTimerToTier();
      renderResult();
    });
  });

  // Record Daily Task progress (cleanup | scan | cheer) with bonus popups
  function triggerDailyTask(actionId, anchorEl) {
    if (!S) return;
    const res = S.recordDailyAction(actionId);
    if (res.rewarded > 0) {
      setTimeout(() => {
        G.playSfx('win');
        triggerConfetti(28);
        showToast(`🎯 Daily Task Done! +${res.rewarded} Bonus XP!`);
        grantXp(res.rewarded, res.mission.skill, anchorEl || $('dailyBonusBadge'));
      }, 360);
    }
    if (res.grandReward > 0) {
      setTimeout(() => {
        G.playSfx('levelup');
        triggerConfetti(54);
        showToast(`👑 ALL 3 DAILY TASKS DONE! +${res.grandReward} Champion Bonus XP!`);
        grantXp(res.grandReward, 'cleanup', $('dailyBonusBadge'));
      }, 880);
    }
    if (state.view === 'social') renderSocialView();
  }

  function renderSocialView() {
    if (!S || !$('socialFeedList')) return;
    const daily = S.getDailyStatus();
    const doneCount = daily.missions.filter((m) => m.done).length;
    $('dailyBonusBadge').textContent = daily.allDone ? '👑 3/3 Champion!' : `${doneCount}/3 Done`;

    $('dailyMissionsGrid').innerHTML = daily.missions.map((m) => `
      <div class="daily-task ${m.done ? 'done' : ''}">
        <div class="daily-task-top">
          <span>${m.icon}</span>
          <span class="daily-reward">${m.done ? '✅ Claimed' : `+${m.reward} XP`}</span>
        </div>
        <strong>${pick(m.title)}</strong>
        <p>${pick(m.desc)}</p>
        <div class="daily-task-foot">
          <span>${m.progress}/${m.target}</span>
          <button class="btn btn-secondary btn-sm" data-daily-go="${m.id}" type="button">${m.done ? 'Done' : (m.id === 'cleanup' ? 'Go Live' : m.id === 'scan' ? 'Scan' : 'Cheer ↓')}</button>
        </div>
      </div>
    `).join('');

    $('dailyMissionsGrid').querySelectorAll('[data-daily-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.dailyGo;
        if (id === 'cleanup') openCleanupModal();
        else if (id === 'scan') switchView('home');
        else $('socialFeedList').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.feed-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.feed === state.feedFilter);
    });

    const posts = S.getPosts(state.feedFilter);
    $('socialFeedList').innerHTML = posts.map((post) => {
      const postComments = S.getComments(post.id);
      return `
        <article class="post-card" data-post-id="${post.id}">
          <div class="post-head">
            <span class="post-avatar">${post.avatar || '🌍'}</span>
            <div class="post-user">
              <strong>${post.user}</strong>
              <span>📍 ${post.area} • ${post.time}</span>
            </div>
            <span class="${post.live ? 'post-live-tag' : 'post-tag'}">${post.live ? '🔴 LIVE' : post.tag}</span>
          </div>
          <h4 class="post-title">${post.emoji || ''} ${pick(post.title)}</h4>
          <p class="post-caption">${pick(post.caption)}</p>
          ${post.photo ? `<img class="post-photo" src="${post.photo}" alt="Clean-up proof" />` : ''}
          <div class="post-actions">
            ${['👏', '🔥', '🌍'].map((em) => `
              <button class="cheer-btn ${S.hasCheered(post.id, em) ? 'cheered' : ''}" data-cheer-post="${post.id}" data-cheer-em="${em}" type="button">
                ${em} <span>${S.getCheerCount(post, em)}</span>
              </button>
            `).join('')}
            <span class="post-xp">+${post.xpEarned || 60} XP</span>
            ${post.isMine ? `<button class="btn btn-ghost btn-sm" data-del-post="${post.id}" type="button">Delete</button>` : ''}
          </div>
          ${postComments.length ? `<div class="post-comments">${postComments.map((c) => `<div class="comment-line"><strong>${c.author}:</strong> ${c.text}</div>`).join('')}</div>` : ''}
          <form class="comment-form" data-comment-form="${post.id}">
            <input type="text" placeholder="Say Mass / Respect bro!..." autocomplete="off" />
            <button class="btn btn-secondary btn-sm" type="submit">Send</button>
          </form>
        </article>
      `;
    }).join('');

    $('socialFeedList').querySelectorAll('[data-cheer-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = S.toggleCheer(btn.dataset.cheerPost, btn.dataset.cheerEm);
        G.playSfx('pop');
        if (res.added) {
          grantXp(5, 'cleanup', btn);
          triggerDailyTask('cheer', btn);
        }
        renderSocialView();
      });
    });

    $('socialFeedList').querySelectorAll('[data-del-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.deletePost(btn.dataset.delPost);
        renderSocialView();
      });
    });

    $('socialFeedList').querySelectorAll('[data-comment-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = form.querySelector('input');
        const txt = inp.value.trim();
        if (!txt) return;
        S.addComment(form.dataset.commentForm, txt);
        inp.value = '';
        G.playSfx('pop');
        grantXp(5, 'comedy', form);
        renderSocialView();
      });
    });

    // Leaderboard with Rare Earth Element Ranks & Rare Tree Credits
    const myTree = TR ? TR.getStatus().credit : { icon: '🌿', name: 'Neem Sapling' };
    const myLabel = (AU && AU.getCurrentUser()) ? AU.getCurrentUser().name : 'You';
    const leaders = S.getLeaderboard(G.getData().score, myLabel, `${myTree.icon} ${myTree.name}`);
    $('leaderboardList').innerHTML = leaders.map((r) => `
      <div class="lb-row ${r.isMe ? 'me' : ''}">
        <span class="lb-rank">${r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : r.rank}</span>
        <span>${r.avatar}</span>
        <div class="lb-meta">
          <strong>${r.name}${r.isMe ? ' (You)' : ''} <span class="element-pill" style="background:${r.element.bg};color:${r.element.color}">${r.element.icon} ${r.element.name}</span></strong>
          <span>${r.area} • ${r.cleanups} clean-ups • ${r.treeBadge || '🌿 Neem'}</span>
        </div>
        <strong class="lb-score">${Number(r.score).toLocaleString('en-IN')}</strong>
      </div>
    `).join('');

    renderAnalyticsCard();
  }

  function renderAnalyticsCard() {
    if (!GD || !$('analyticsStatsGrid')) return;
    const a = GD.getAnalytics();
    $('analyticsStatsGrid').innerHTML = `
      <div class="an-stat"><span>UNIQUE PHOTOS</span><strong>${a.totalVerified}</strong></div>
      <div class="an-stat blocked"><span>DUP BLOCKED</span><strong>${a.duplicatesBlocked}</strong></div>
      <div class="an-stat"><span>GPS TAGGED</span><strong>${a.locationsTracked}</strong></div>
      <div class="an-stat"><span>CLEAN-UPS</span><strong>${a.cleanupCount}</strong></div>
    `;

    const maxCount = (a.topLabels[0] && a.topLabels[0].count) || 1;
    $('analyticsTopLabels').innerHTML = a.topLabels.length
      ? a.topLabels.map((t) => `
          <div class="an-bar-row">
            <span>${t.label}</span><span>${t.count}</span>
            <div class="an-bar-track"><div class="an-bar-fill" style="width:${Math.round((t.count / maxCount) * 100)}%"></div></div>
          </div>
        `).join('')
      : `<p class="an-log-meta">Scan or upload photos to start clean waste analytics!</p>`;

    $('analyticsRecentLog').innerHTML = a.recent.length
      ? a.recent.map((e) => `
          <div class="an-log-item">
            <div>
              <strong>${e.mode === 'cleanup' ? '🗑️' : '♻️'} ${e.label}</strong>
              <div class="an-log-meta">${e.dateStr} ${e.timeStr} • ${e.engine}${e.loc ? ` • 📍 ${e.loc.lat},${e.loc.lng}` : (e.area ? ` • 📍 ${e.area}` : '')}</div>
            </div>
            <span class="an-hash" title="Unique photo check ID">✅ #${(e.dHash || e.sha256 || 'ok').slice(0, 5)}</span>
          </div>
        `).join('')
      : `<p class="an-log-meta">No verified photo submissions yet.</p>`;
  }

  function downloadTextFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if ($('exportCsvBtn')) {
    $('exportCsvBtn').addEventListener('click', () => {
      if (!GD) return;
      downloadTextFile(GD.exportCsv(), 'scrapgenius-analytics.csv', 'text/csv;charset=utf-8');
      showToast('📊 CSV exported!');
    });
  }
  if ($('exportJsonBtn')) {
    $('exportJsonBtn').addEventListener('click', () => {
      if (!GD) return;
      downloadTextFile(GD.exportJson(), 'scrapgenius-analytics.json', 'application/json');
      showToast('📊 JSON exported!');
    });
  }

  function updateCleanupDupUi(dup) {
    const banner = $('cleanupDupBanner');
    const btn = $('submitCleanupBtn');
    if (!banner) return;
    if (!dup) { banner.hidden = true; if (btn) btn.disabled = false; return; }
    if (dup.isDuplicate && dup.sameDay) {
      banner.hidden = false;
      banner.className = 'dup-banner warn';
      banner.textContent = `⛔ Duplicate photo blocked! Same photo already uploaded today at ${dup.match.timeStr}. Please take a NEW photo to claim +80 XP!`;
      if (btn) btn.disabled = true;
    } else if (dup.isDuplicate) {
      banner.hidden = false;
      banner.className = 'dup-banner old';
      banner.textContent = `⚠️ This photo was already uploaded on ${dup.match.dateStr}. Please snap a fresh clean-up photo for bonus points!`;
      if (btn) btn.disabled = true;
    } else {
      banner.hidden = false;
      banner.className = 'dup-banner';
      banner.textContent = '✅ Fresh clean-up proof photo verified!';
      if (btn) btn.disabled = false;
    }
  }

  function openCleanupModal() {
    state.cleanupPhoto = null;
    state.cleanupLoc = null;
    state.cleanupDup = null;
    state.cleanupAudit = null;
    $('cleanupPreviewImg').hidden = true;
    $('cleanupPlaceholder').hidden = false;
    updateCleanupDupUi(null);
    if ($('submitCleanupBtn')) $('submitCleanupBtn').disabled = false;
    if ($('cleanupGpsText')) {
      $('cleanupGpsText').className = 'gps-status';
      $('cleanupGpsText').style.color = '';
      $('cleanupGpsText').style.fontWeight = '';
      $('cleanupGpsText').textContent = 'Required for Live Clean-Up — tap to share location!';
    }
    $('cleanupModal').hidden = false;
  }

  async function runCleanupPhotoAudit(dataUrl, fileName = '') {
    const banner = $('cleanupDupBanner');
    const submitBtn = $('submitCleanupBtn');
    state.cleanupPhoto = null;
    state.cleanupDup = null;
    state.cleanupAudit = null;
    $('cleanupPreviewImg').hidden = true;
    $('cleanupPlaceholder').hidden = false;
    if (submitBtn) submitBtn.disabled = true;

    if (PA) {
      const audit = await PA.runTwoPassAudit({
        dataUrl,
        fileName,
        purpose: 'cleanup',
        onProgress: (msg) => PA.renderBanner(banner, null, msg)
      });
      state.cleanupAudit = audit;
      state.cleanupDup = { isDuplicate: !audit.ok && Boolean(audit.pass1 && (audit.pass1.reasons || []).some((r) => /duplicate/i.test(r))), fp: audit.fp || null };
      PA.renderBanner(banner, audit);
      if (!audit.ok) {
        G.playSfx('roast');
        showToast(`🚫 ${audit.blockedReason}`);
        if (submitBtn) submitBtn.disabled = true;
        return false;
      }
      state.cleanupPhoto = dataUrl;
      $('cleanupPreviewImg').src = dataUrl;
      $('cleanupPreviewImg').hidden = false;
      $('cleanupPlaceholder').hidden = true;
      if (submitBtn) submitBtn.disabled = false;
      G.playSfx('bonus');
      return true;
    }

    // Fallback if PA unavailable
    state.cleanupPhoto = dataUrl;
    $('cleanupPreviewImg').src = dataUrl;
    $('cleanupPreviewImg').hidden = false;
    $('cleanupPlaceholder').hidden = true;
    if (GD) {
      const dup = await GD.checkDuplicate(dataUrl, 'cleanup');
      state.cleanupDup = dup;
      if (dup.isDuplicate) {
        GD.recordBlocked(dup.sameDay);
        showToast('⛔ Duplicate photo detected! Please snap a new photo.');
      }
      updateCleanupDupUi(dup);
    }
    return true;
  }

  function handleCleanupPhotoFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await runCleanupPhotoAudit(reader.result, file.name || '');
    };
    reader.readAsDataURL(file);
  }

  $('openCleanupBtn').addEventListener('click', openCleanupModal);
  $('openCleanupHeroBtn').addEventListener('click', openCleanupModal);
  $('closeCleanupBtn').addEventListener('click', () => { $('cleanupModal').hidden = true; });
  $('cancelCleanupBtn').addEventListener('click', () => { $('cleanupModal').hidden = true; });

  $('cleanupFileInput').addEventListener('change', (e) => {
    handleCleanupPhotoFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });
  if ($('cleanupCameraInput')) {
    $('cleanupCameraInput').addEventListener('change', (e) => {
      handleCleanupPhotoFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
  }

  if ($('cleanupGpsBtn')) {
    $('cleanupGpsBtn').addEventListener('click', async () => {
      if (!GD) return;
      $('cleanupGpsText').textContent = '📍 Getting GPS location...';
      try {
        const loc = await GD.requestLocation();
        state.cleanupLoc = loc;
        $('cleanupGpsText').className = 'gps-status ok';
        $('cleanupGpsText').style.color = '';
        $('cleanupGpsText').style.fontWeight = '';
        const near = GD.checkNearbyRepeat(loc);
        $('cleanupGpsText').textContent = `📍 ${loc.lat}, ${loc.lng} (±${loc.accuracy}m)${near ? ` • Near recent spot (${near.meters}m)` : ' • Tagged ✅'}`;
        if (!$('cleanupAreaInput').value.trim()) {
          $('cleanupAreaInput').value = `GPS ${loc.lat}, ${loc.lng}`;
        }
        G.playSfx('bonus');
      } catch (_) {
        $('cleanupGpsText').className = 'gps-status';
        $('cleanupGpsText').textContent = '⚠️ Location is required for Live Clean-Up! Allow location access & retry.';
      }
    });
  }

  if ($('cleanupLiveCheck')) {
    $('cleanupLiveCheck').addEventListener('change', (e) => {
      if (state.cleanupLoc || !$('cleanupGpsText')) return;
      $('cleanupGpsText').textContent = e.target.checked
        ? 'Required for Live Clean-Up — tap to share location!'
        : 'Optional when not posting as Live Clean-Up';
    });
  }

  document.querySelectorAll('.cleanup-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cleanup-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      $('cleanupCaptionInput').value = chip.dataset.cleanTxt;
    });
  });

  $('submitCleanupBtn').addEventListener('click', () => {
    if (!state.cleanupPhoto) {
      G.playSfx('roast');
      showToast('📸 Please capture or upload a clear clean-up photo that passes 2-Pass Audit!');
      return;
    }
    if (state.cleanupAudit && !state.cleanupAudit.ok) {
      G.playSfx('roast');
      showToast(`🚫 ${state.cleanupAudit.blockedReason}`);
      return;
    }
    if (state.cleanupDup && state.cleanupDup.isDuplicate) {
      showToast('⛔ Duplicate photo blocked! Snap a NEW clean-up photo.');
      return;
    }
    const isLive = $('cleanupLiveCheck').checked;
    // Mandatory location guard for every Live Clean-Up post!
    if (isLive && (!state.cleanupLoc || typeof state.cleanupLoc.lat !== 'number' || typeof state.cleanupLoc.lng !== 'number')) {
      G.playSfx('roast');
      if ($('cleanupGpsText')) {
        $('cleanupGpsText').className = 'gps-status';
        $('cleanupGpsText').style.color = '#C0392B';
        $('cleanupGpsText').style.fontWeight = '800';
        $('cleanupGpsText').textContent = '📍 Location required! Tap "Share Location (Required)" before posting Live.';
      }
      if ($('cleanupGpsBtn')) $('cleanupGpsBtn').scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('📍 Live Clean-Up-ku location kattayam! Share location first.');
      return;
    }
    const title = $('cleanupCaptionInput').value.trim() || 'Put street litter in the dustbin!';
    const area = $('cleanupAreaInput').value.trim() || (state.cleanupLoc ? `GPS ${state.cleanupLoc.lat}, ${state.cleanupLoc.lng}` : 'My Street');
    const curUser = AU ? AU.getCurrentUser() : null;
    S.addPost({
      type: 'cleanup',
      user: curUser ? curUser.name : 'You',
      area,
      title,
      caption: 'Small clean-up action, big street vibe! Keep our neighborhood clean.',
      emoji: '🗑️',
      photo: state.cleanupPhoto,
      xpEarned: 80,
      live: isLive,
      tag: state.cleanupLoc ? 'Street Hero • Location Verified' : 'Street Hero • Verified'
    });
    if (GD && state.cleanupPhoto) {
      GD.recordSubmission({
        fp: state.cleanupDup && state.cleanupDup.fp,
        label: title,
        itemId: 'street_cleanup',
        scale: 'micro',
        mode: 'cleanup',
        engine: 'cleanup-proof',
        confidence: 100,
        loc: state.cleanupLoc,
        area
      });
    }
    $('cleanupModal').hidden = true;
    state.feedFilter = 'all';
    G.playSfx('win');
    triggerConfetti(42);
    switchView('social');
    grantXp(80, 'cleanup', $('openCleanupBtn'));
    triggerDailyTask('cleanup', $('dailyBonusBadge'));
    if (AU) AU.logEvent('CLEANUP_POST', 'ECO', `${title} @ ${area}${state.cleanupLoc ? ' (Location verified)' : ''}`);
    showToast(isLive ? '🌍 Live Street Clean-Up Posted (Location Verified)! +80 XP!' : '🌍 Clean-Up Posted! +80 XP!');
  });

  document.querySelectorAll('.feed-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      G.playSfx('pop');
      state.feedFilter = pill.dataset.feed;
      renderSocialView();
    });
  });

  // ========================================================
  // Step 1: Secure-Structured Auth, Eco Accountability & Audit Log
  // ========================================================
  function syncAuthHeader() {
    if (!AU || !$('authNavBtn') || !$('authNavLabel')) return;
    const user = AU.getCurrentUser();
    $('authNavBtn').classList.toggle('signed-in', Boolean(user));
    $('authNavLabel').textContent = user ? `👤 ${user.name.split(' ')[0]}` : '🔐 Login';
  }

  function openAuthModal() {
    if (!AU || !$('authModal')) return;
    const user = AU.getCurrentUser();
    const sess = AU.getSession();
    $('authErrorMsg').hidden = true;
    $('authSessionView').hidden = !user;
    $('authFormsView').hidden = Boolean(user);

    if (user && sess) {
      $('authUserName').textContent = `👤 ${user.name}`;
      if ($('authUserCode')) $('authUserCode').textContent = `User ID: ${user.userCode || 'SG-NEW'}`;
      $('authUserEmail').textContent = user.email;
      if ($('authUserPhone')) $('authUserPhone').textContent = user.phone ? `📱 ${user.phone}` : '📱 Phone not added';
      const sub = BL ? BL.getCurrentSub() : null;
      $('authUserPlan').textContent = sub ? `Plan: ${sub.plan.badge} ${sub.plan.name}` : 'Plan: Beginner Free (Lv.1–Lv.5)';
      if ($('authReverifyDate')) {
        const nextDt = user.nextReverifyAt ? new Date(user.nextReverifyAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '60 days';
        $('authReverifyDate').textContent = `🛡️ Next 2-month OTP check: ${nextDt}`;
      }
      const hrsLeft = Math.max(1, Math.round((sess.expiresAt - Date.now()) / 3600000));
      $('authSessionExp').textContent = `Session active • expires in ~${hrsLeft}h`;
    }
    $('authModal').hidden = false;
  }

  function switchAuthTab(mode) {
    const isLogin = mode === 'login';
    $('authTabLogin').classList.toggle('active', isLogin);
    $('authTabSignup').classList.toggle('active', !isLogin);
    $('loginForm').hidden = !isLogin;
    $('signupForm').hidden = isLogin;
    $('authErrorMsg').hidden = true;
  }

  if ($('authNavBtn')) $('authNavBtn').addEventListener('click', openAuthModal);
  if ($('openAuthFromProfileBtn')) $('openAuthFromProfileBtn').addEventListener('click', openAuthModal);
  if ($('closeAuthBtn')) $('closeAuthBtn').addEventListener('click', () => { $('authModal').hidden = true; });
  if ($('authTabLogin')) $('authTabLogin').addEventListener('click', () => switchAuthTab('login'));
  if ($('authTabSignup')) $('authTabSignup').addEventListener('click', () => switchAuthTab('signup'));

  if ($('loginForm')) {
    $('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signIn({
        email: $('loginEmailInput').value,
        password: $('loginPassInput').value
      });
      if (!res.ok) {
        G.playSfx('roast');
        $('authErrorMsg').textContent = res.error;
        $('authErrorMsg').hidden = false;
        renderAccountAuditPanel();
        return;
      }
      G.playSfx('win');
      $('loginPassInput').value = '';
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      showToast(`👋 Welcome back, ${res.user.name}!`);
    });
  }

  if ($('signupForm')) {
    $('signupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signUp({
        name: $('signupNameInput').value,
        email: $('signupEmailInput').value,
        password: $('signupPassInput').value
      });
      if (!res.ok) {
        G.playSfx('roast');
        $('authErrorMsg').textContent = res.error;
        $('authErrorMsg').hidden = false;
        return;
      }
      G.playSfx('congrats');
      triggerConfetti(32);
      $('signupPassInput').value = '';
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      showToast(`🎉 Account ready, ${res.user.name}! Beginner Lv.1–Lv.5 is Free!`);
    });
  }

  if ($('authLogoutBtn')) {
    $('authLogoutBtn').addEventListener('click', async () => {
      if (!AU) return;
      await AU.signOut();
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(true);
      G.playSfx('pop');
      showToast('🚪 Signed out securely.');
    });
  }

  if ($('authViewLogBtn')) {
    $('authViewLogBtn').addEventListener('click', () => {
      $('authModal').hidden = true;
      switchView('saved');
      if ($('accountAuditCard')) $('accountAuditCard').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function renderAccountAuditPanel() {
    if (!AU || !$('accountabilityScoreBox') || !$('auditLogList')) return;
    const guardStats = GD ? GD.getAnalytics() : null;
    const acct = AU.getAccountability(guardStats, state.saved.length);
    const user = AU.getCurrentUser();

    const activeSub = BL ? BL.getCurrentSub() : null;
    const rightPillTxt = acct.discountPct > 0
      ? `🎉 ${acct.discountPct}% Eco Discount`
      : (activeSub ? `${activeSub.plan.badge} ${activeSub.plan.name}` : 'Beginner Free');
    $('accountabilityScoreBox').innerHTML = `
      <div class="acct-score-circle">
        <span>${acct.score}</span>
        <small>/100</small>
      </div>
      <div class="acct-meta">
        <strong>${acct.badge} ${acct.tierName} ${user ? `• ${user.name}` : '(Guest)'}</strong>
        <p>${acct.optionNote}</p>
        <p style="font-size:0.71rem;margin-top:3px">Scans: ${acct.breakdown.uniqueScans} • Audited Steps: ${acct.breakdown.auditedSteps} • Clean-Ups: ${acct.breakdown.cleanups} • Saves: ${acct.breakdown.savedCount} • Dup Blocked: ${acct.breakdown.dupBlocked}</p>
      </div>
      <span class="acct-discount-pill">${rightPillTxt}</span>
    `;

    const allLogs = AU.getLogs().slice().reverse();
    const filtered = state.auditFilter === 'ALL'
      ? allLogs
      : allLogs.filter((l) => l.category === state.auditFilter);

    $('auditLogList').innerHTML = filtered.length
      ? filtered.slice(0, 60).map((e) => `
          <div class="audit-row">
            <div>
              <span class="audit-cat ${e.category}">${e.category}</span>
              <strong>${e.action}</strong>
              <div class="an-log-meta">${e.detail} • ${e.userEmail} • ${e.timeStr}</div>
            </div>
            <span class="an-hash" title="Verified activity record">🛡️ #${(e.hash || '').slice(0, 5)}</span>
          </div>
        `).join('')
      : `<p class="an-log-meta" style="padding:8px">No audit events recorded for this filter yet.</p>`;

    document.querySelectorAll('.audit-filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.auditCat === state.auditFilter);
    });
  }

  document.querySelectorAll('.audit-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.auditFilter = btn.dataset.auditCat;
      renderAccountAuditPanel();
    });
  });

  if ($('verifyAuditBtn')) {
    $('verifyAuditBtn').addEventListener('click', async () => {
      if (!AU) return;
      const res = await AU.verifyChain();
      const badge = $('auditIntegrityBadge');
      if (badge) {
        badge.className = `audit-integrity-badge ${res.ok ? '' : 'tampered'}`;
        badge.textContent = res.ok
          ? `✅ Chain Verified (${res.count} intact)`
          : `⛔ Tamper detected at row #${res.brokenAt + 1}`;
      }
      G.playSfx(res.ok ? 'cheer' : 'roast');
      showToast(res.ok ? `✅ Audit log intact (${res.count} events)` : '⛔ Audit log integrity mismatch!');
    });
  }

  if ($('exportAuditCsvBtn')) {
    $('exportAuditCsvBtn').addEventListener('click', () => {
      if (!AU) return;
      downloadTextFile(AU.exportAuditCsv(), 'scrapgenius-audit-log.csv', 'text/csv;charset=utf-8');
      showToast('🛡️ Audit Log CSV exported!');
    });
  }
  if ($('exportAuditJsonBtn')) {
    $('exportAuditJsonBtn').addEventListener('click', () => {
      if (!AU) return;
      downloadTextFile(AU.exportAuditJson(), 'scrapgenius-audit-log.json', 'application/json');
      showToast('🛡️ Audit Log JSON exported!');
    });
  }

  // ========================================================
  // Step 2: Accountability-Based Subscription Plans & Paywall
  // ========================================================
  function syncPlansHeader() {
    if (!BL || !$('plansNavLabel')) return;
    const sub = BL.getCurrentSub();
    $('plansNavLabel').textContent = sub.planId === 'master' ? '👑 Master' : sub.planId === 'pro' ? '⚡ Pro' : '💎 Plans';
    syncVoiceCoachBtn();
  }

  function openPlansModal(source = 'header') {
    if (!BL || !$('plansModal')) return;
    renderPlansGrid();
    $('plansModal').hidden = false;
    if (AU && source === 'tier_gate') {
      AU.logEvent('PAYWALL_VIEW', 'BILLING', `Opened subscription plans from locked tier gate`);
    }
  }

  function renderPlansGrid() {
    if (!BL || !$('plansGrid')) return;
    const sub = BL.getCurrentSub();
    const acct = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { score: 0, discountPct: 0, badge: '🌱', tierName: 'Starter' };
    if ($('plansDiscountBadge')) {
      $('plansDiscountBadge').textContent = `${acct.badge} Eco Score: ${acct.score}/100 • ${acct.discountPct}% Discount`;
    }
    if ($('cycleMonthlyBtn')) $('cycleMonthlyBtn').classList.toggle('active', state.billingCycle === 'monthly');
    if ($('cycleYearlyBtn')) $('cycleYearlyBtn').classList.toggle('active', state.billingCycle === 'yearly');

    const isLivePay = Boolean(BL.isLiveMode && BL.isLiveMode());
    if (BL.refreshPaymentMode) {
      BL.refreshPaymentMode().then((live) => {
        if (live !== isLivePay) renderPlansGrid();
      });
    }

    $('plansGrid').innerHTML = BL.PLANS.map((plan) => {
      const pr = BL.computePrice(plan.id, state.billingCycle, acct.discountPct);
      const isCurrent = sub.planId === plan.id;
      const canTrial = acct.score >= 85 && plan.id !== 'beginner_free' && !isCurrent;
      const btnLabel = plan.id === 'beginner_free'
        ? 'Switch to Free'
        : isLivePay
          ? `💳 Pay ${pr.finalInr === 0 ? 'Free' : `₹${pr.finalInr}${pr.periodLabel}`}`
          : `Activate Demo (${pr.finalInr === 0 ? 'Free' : `₹${pr.finalInr}${pr.periodLabel}`})`;
      return `
        <div class="plan-card ${isCurrent ? 'current' : ''} ${plan.id === 'pro' ? 'featured' : ''}">
          <div class="plan-head">
            <strong>${plan.badge} ${plan.name}</strong>
            <span class="tier-diff-chip">${plan.maxLevelLabel}</span>
          </div>
          <div class="plan-price-row">
            <span class="plan-price">${pr.finalInr === 0 ? 'FREE' : `₹${pr.finalInr}`}</span>
            ${pr.discountRs > 0 ? `<span class="plan-strike">₹${pr.baseInr}</span>` : ''}
            ${pr.baseInr > 0 ? `<span class="plan-period">${pr.periodLabel}</span>` : ''}
          </div>
          <ul class="plan-features">
            ${plan.features.map((f) => `<li><span>✅</span><span>${f}</span></li>`).join('')}
          </ul>
          ${isCurrent
            ? `<button class="btn btn-secondary btn-sm" type="button" disabled>✅ Current Plan</button>`
            : `<button class="btn btn-primary btn-sm" type="button" data-select-plan="${plan.id}">${btnLabel}</button>`}
          ${canTrial ? `<button class="btn btn-accent btn-sm" type="button" data-trial-plan="${plan.id}">👑 Use 7-Day Hero Trial</button>` : ''}
        </div>
      `;
    }).join('');

    $('plansGrid').querySelectorAll('[data-select-plan]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.selectPlan;
        const pricing = BL.computePrice(pid, state.billingCycle, acct.discountPct);
        const origText = btn.textContent;
        btn.disabled = true;
        btn.textContent = pid === 'beginner_free' ? 'Switching...' : '⏳ Opening Gateway...';
        const real = await BL.startRealCheckout(pid, state.billingCycle, pricing, {
          onSuccess: (res) => {
            if (AU) AU.logEvent('PLAN_CHANGE', 'BILLING', `Verified Razorpay payment for ${res.sub.plan.name} (${state.billingCycle}, ₹${pricing.finalInr}, ${res.sub.razorpayPaymentId || ''})`);
            syncPlansHeader();
            renderPlansGrid();
            if (state.currentItem) renderGeniusBrainCard();
            G.playSfx('congrats');
            triggerConfetti(42);
            showToast(`✅ Payment Verified! ${res.sub.plan.badge} ${res.sub.plan.name} is now LIVE!`);
          },
          onError: (msg) => {
            btn.disabled = false;
            btn.textContent = origText;
            showToast(`⚠️ ${msg}`);
          },
          onCancel: () => {
            btn.disabled = false;
            btn.textContent = origText;
            showToast('Payment cancelled. No money charged.');
          }
        });
        if (real && real.handled) {
          if (real.ok === false) {
            btn.disabled = false;
            btn.textContent = origText;
          }
          return;
        }
        const res = BL.activateDemoPlan(pid, state.billingCycle, acct.discountPct, false);
        if (res.ok) {
          if (AU) AU.logEvent('PLAN_CHANGE', 'BILLING', `Switched to ${res.sub.plan.name} (${state.billingCycle}, ₹${pricing.finalInr}, ${acct.discountPct}% Eco Discount, demo mode)`);
          syncPlansHeader();
          renderPlansGrid();
          if (state.currentItem) renderGeniusBrainCard();
          G.playSfx(pid === 'beginner_free' ? 'pop' : 'congrats');
          if (pid !== 'beginner_free') triggerConfetti(36);
          showToast(`${res.sub.plan.badge} ${res.sub.plan.name} activated (Demo Mode)!`);
        }
      });
    });

    $('plansGrid').querySelectorAll('[data-trial-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.trialPlan;
        const res = BL.activateDemoPlan(pid, state.billingCycle, acct.discountPct, true);
        if (res.ok) {
          if (AU) AU.logEvent('PLAN_CHANGE', 'BILLING', `Activated 7-day Eco Hero Trial for ${res.sub.plan.name} (Score ${acct.score}/100)`);
          syncPlansHeader();
          renderPlansGrid();
          if (state.currentItem) renderGeniusBrainCard();
          G.playSfx('congrats');
          triggerConfetti(42);
          showToast(`👑 7-Day Hero Trial unlocked for ${res.sub.plan.name}!`);
        }
      });
    });
  }

  if ($('openPlansNavBtn')) $('openPlansNavBtn').addEventListener('click', () => openPlansModal('header'));
  if ($('closePlansBtn')) $('closePlansBtn').addEventListener('click', () => { $('plansModal').hidden = true; });
  if ($('cycleMonthlyBtn')) $('cycleMonthlyBtn').addEventListener('click', () => { state.billingCycle = 'monthly'; renderPlansGrid(); });
  if ($('cycleYearlyBtn')) $('cycleYearlyBtn').addEventListener('click', () => { state.billingCycle = 'yearly'; renderPlansGrid(); });

  // ========================================================
  // Step 3 (v19): 360° Craft Studio Marketplace, Funny Quotes,
  //               Strict Visitor/Free Bid Lock & Weekly Auction
  // ========================================================
  const ANGLE_KEYS = ['front', 'back', 'left', 'right'];
  const ANGLE_LABELS = { front: 'Front', back: 'Back', left: 'Left', right: 'Right' };
  const SIDE_FUN_LABELS = {
    front: '😎 Mass Front',
    back: '🕵️ Back Proof',
    left: '👈 Left Curve',
    right: '✨ Right Polish'
  };
  const MKT_JOKES = [
    '🤣 "Idhu second-hand illa bro… SECOND CHANCE luxury!"',
    '😂 "Amma thooki podra munnaadi Market-la ₹500 tag podunga!"',
    '😎 "Broken mug-la pen potta → ₹250 Vintage Studio Decor!"',
    '🪑 "Old chair solradhu: Boss, ennai sell pannunga, retire aagaren!"',
    '💸 "Kuppai-um kooda 4 side photo potta VIP product aagum!"',
    '🏆 "Indha week trash, next Sunday Weekly Auction star macha!"',
    '😄 "Plastic bottle: Naan dustbin-ku poga maaten, balcony-la poven!"',
    '🛒 "Budget-friendly? Illa bro, FUN-friendly & Earth-friendly!"'
  ];
  let mktJokeIdx = 0;
  const studioModeMap = {}; // id -> 'slide' | 'split' | 'spin'
  const studioAutoMap = {}; // id -> intervalId

  function refreshMktComedy() {
    if ($('mktComedyText')) $('mktComedyText').textContent = MKT_JOKES[mktJokeIdx % MKT_JOKES.length];
  }
  if ($('mktComedyNextBtn')) {
    $('mktComedyNextBtn').addEventListener('click', () => {
      mktJokeIdx = (mktJokeIdx + 1) % MKT_JOKES.length;
      refreshMktComedy();
      G.playSfx('pop');
    });
  }

  function renderAngleVisual(angleObj) {
    if (!angleObj) return MK.makeAngleCardSvg('No Photo', 'Side not uploaded yet', '#58635C');
    if (typeof angleObj === 'string' && angleObj.startsWith('data:image')) {
      return `<img src="${angleObj}" alt="Creation side" draggable="false" />`;
    }
    if (angleObj.dataUrl) {
      return `<img src="${angleObj.dataUrl}" alt="${angleObj.label || 'Side'}" draggable="false" />`;
    }
    if (angleObj.photoUrl) {
      return `<img src="${angleObj.photoUrl}" alt="${angleObj.label || 'Side'}" draggable="false" />`;
    }
    return MK.makeAngleCardSvg(angleObj.label || 'Side', angleObj.note || '', angleObj.color || '#1F7A54');
  }

  function buildStudioHtml(id, anglesObj, activeKey) {
    const mode = studioModeMap[id] || 'slide';
    const isAuto = Boolean(studioAutoMap[id]);
    const idx = Math.max(0, ANGLE_KEYS.indexOf(activeKey));
    const currKey = ANGLE_KEYS[idx];
    const currObj = (anglesObj && anglesObj[currKey]) || null;

    let stageHtml = '';
    if (mode === 'split') {
      stageHtml = `<div class="studio-split-grid">
        ${ANGLE_KEYS.map((k) => `
          <div class="studio-split-cell" data-studio-pick="${id}" data-side="${k}" title="Tap to open ${ANGLE_LABELS[k]}">
            ${renderAngleVisual(anglesObj && anglesObj[k])}
            <span class="studio-split-tag">${SIDE_FUN_LABELS[k]}</span>
          </div>
        `).join('')}
      </div>`;
    } else if (mode === 'spin') {
      stageHtml = `<div class="studio-spin-stage" data-studio-spin="${id}">
        <div class="studio-spin-card" data-spin-card="${id}">
          ${renderAngleVisual(currObj)}
        </div>
        <span class="studio-side-pill">${SIDE_FUN_LABELS[currKey]} (${idx + 1}/4)</span>
        <span class="studio-spin-hint">🌀 Drag Left / Right to Spin Sides!</span>
      </div>`;
    } else {
      stageHtml = `<div class="studio-slide-stage">
        <div class="studio-slide-inner">${renderAngleVisual(currObj)}</div>
        <span class="studio-side-pill">${SIDE_FUN_LABELS[currKey]} (${idx + 1}/4)</span>
        <button type="button" class="studio-arrow prev" data-studio-step="${id}" data-dir="-1" aria-label="Previous side">‹</button>
        <button type="button" class="studio-arrow next" data-studio-step="${id}" data-dir="1" aria-label="Next side">›</button>
        <div class="studio-dots">
          ${ANGLE_KEYS.map((k, i) => `<button type="button" class="studio-dot ${i === idx ? 'active' : ''}" data-studio-pick="${id}" data-side="${k}" aria-label="View ${ANGLE_LABELS[k]}"></button>`).join('')}
        </div>
      </div>`;
    }

    return `<div class="studio-wrap" data-studio-root="${id}">
      <div class="studio-mode-bar">
        <div class="studio-modes">
          <button type="button" class="studio-mode-btn ${mode === 'slide' ? 'active' : ''}" data-studio-mode="${id}" data-mode="slide">🎞️ Slide</button>
          <button type="button" class="studio-mode-btn ${mode === 'split' ? 'active' : ''}" data-studio-mode="${id}" data-mode="split">↔️ Side-by-Side</button>
          <button type="button" class="studio-mode-btn ${mode === 'spin' ? 'active' : ''}" data-studio-mode="${id}" data-mode="spin">🌀 3D Spin</button>
        </div>
        <button type="button" class="studio-auto-btn ${isAuto ? 'active' : ''}" data-studio-auto="${id}">${isAuto ? '⏸ Stop Auto' : '▶ Auto Slide'}</button>
      </div>
      ${stageHtml}
    </div>`;
  }

  function bindStudioEvents(container, id, getCurrKey, setCurrKey, rerenderFn) {
    if (!container) return;
    container.querySelectorAll(`[data-studio-mode="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        studioModeMap[id] = btn.dataset.mode;
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-step="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir || 1);
        const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
        setCurrKey(ANGLE_KEYS[(i + dir + ANGLE_KEYS.length) % ANGLE_KEYS.length]);
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-pick="${id}"]`).forEach((el) => {
      el.addEventListener('click', () => {
        setCurrKey(el.dataset.side);
        if (studioModeMap[id] === 'split') studioModeMap[id] = 'slide';
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-auto="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (studioAutoMap[id]) {
          clearInterval(studioAutoMap[id]);
          delete studioAutoMap[id];
        } else {
          studioModeMap[id] = 'slide';
          studioAutoMap[id] = setInterval(() => {
            if (!$('viewMarket') || !$('viewMarket').classList.contains('active')) return;
            const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
            setCurrKey(ANGLE_KEYS[(i + 1) % ANGLE_KEYS.length]);
            rerenderFn();
          }, 1800);
        }
        G.playSfx('pop');
        rerenderFn();
      });
    });

    // Interactive 3D Drag / Swipe Spin
    const spinStage = container.querySelector(`[data-studio-spin="${id}"]`);
    const spinCard = container.querySelector(`[data-spin-card="${id}"]`);
    if (spinStage && spinCard) {
      let startX = null;
      const start = (x) => { startX = x; };
      const move = (x) => {
        if (startX === null) return;
        const dx = x - startX;
        const deg = Math.max(-28, Math.min(28, dx * 0.25));
        spinCard.style.transform = `rotateY(${deg}deg) scale(1.02)`;
      };
      const end = (x) => {
        if (startX === null) return;
        const dx = x - startX;
        startX = null;
        spinCard.style.transform = 'rotateY(0deg)';
        if (Math.abs(dx) > 36) {
          const dir = dx < 0 ? 1 : -1;
          const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
          setCurrKey(ANGLE_KEYS[(i + dir + ANGLE_KEYS.length) % ANGLE_KEYS.length]);
          G.playSfx('pop');
          rerenderFn();
        }
      };
      spinStage.addEventListener('pointerdown', (e) => start(e.clientX));
      spinStage.addEventListener('pointermove', (e) => move(e.clientX));
      spinStage.addEventListener('pointerup', (e) => end(e.clientX));
      spinStage.addEventListener('pointerleave', () => { startX = null; spinCard.style.transform = 'rotateY(0deg)'; });
    }
  }

  function renderAuctionArena() {
    if (!MK || !$('auctionArena')) return;
    const auc = MK.getAuction();
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    const canBid = Boolean(loggedIn && BL && BL.canBidAuction());

    $('auctionTitle').textContent = `${auc.emoji} ${auc.title}`;
    $('auctionSellerMeta').textContent = `By ${auc.seller} • 📍 ${auc.area} • Min +₹${auc.minStep}/bid`;
    $('auctionCountdown').textContent = auc.countdown;
    $('auctionCurrentBid').textContent = `₹${Number(auc.currentBid).toLocaleString('en-IN')}`;
    $('auctionLeaderTag').textContent = `👑 ${auc.highestBidder}`;

    // STRICTLY lock rate-quote input box for Visitors & Free users!
    const bidForm = $('auctionBidForm');
    const bidInp = $('auctionBidInput');
    const bidBtn = $('auctionBidBtn');
    const lockedBox = $('auctionLockedBox');
    const lockedText = $('auctionLockedText');
    const unlockBtn = $('auctionUnlockBtn');

    if (canBid) {
      if (bidForm) bidForm.hidden = false;
      if (bidInp) {
        bidInp.disabled = false;
        bidInp.placeholder = `Min ₹${auc.minNextBid}`;
        if (!Number(bidInp.value) || Number(bidInp.value) < auc.minNextBid) bidInp.value = String(auc.minNextBid);
      }
      if (bidBtn) { bidBtn.disabled = false; bidBtn.textContent = '🔨 Place Bid'; }
      if (lockedBox) lockedBox.hidden = true;
      $('auctionAccessNote').textContent = `✅ Paid member (${BL.getCurrentSub().plan.name}) — You can quote & bid live!`;
    } else {
      if (bidForm) bidForm.hidden = true;
      if (bidInp) { bidInp.disabled = true; bidInp.value = ''; }
      if (bidBtn) bidBtn.disabled = true;
      if (lockedBox) lockedBox.hidden = false;
      if (!loggedIn) {
        $('auctionAccessNote').textContent = '👀 Visitor Read-Only — Rate quoting disabled!';
        if (lockedText) lockedText.textContent = '🔒 Login required (Pro or Master) to quote a bid rate or participate in the Weekly Auction.';
        if (unlockBtn) unlockBtn.textContent = '🔐 Sign In / Join Free';
      } else {
        $('auctionAccessNote').textContent = '👀 Free Plan Viewer — Watch live auction only!';
        if (lockedText) lockedText.textContent = '🔒 Free users can watch only — upgrade to Pro or Master to quote bids!';
        if (unlockBtn) unlockBtn.textContent = '💎 Upgrade to Bid';
      }
    }

    if (unlockBtn && !unlockBtn.dataset.bound) {
      unlockBtn.dataset.bound = '1';
      unlockBtn.addEventListener('click', () => {
        if (!AU || !AU.isLoggedIn()) {
          G.playSfx('pop');
          if (typeof syncAuthGate === 'function') syncAuthGate(false);
        } else {
          openPlansModal('auction_gate');
        }
      });
    }

    // Creative 360° Studio viewer for weekly auction
    const actAngle = state.auctionAngle || 'front';
    if ($('auctionStudioWrap')) {
      $('auctionStudioWrap').innerHTML = buildStudioHtml('__auction__', auc.angles, actAngle);
      bindStudioEvents(
        $('auctionStudioWrap'),
        '__auction__',
        () => state.auctionAngle || 'front',
        (k) => { state.auctionAngle = k; },
        renderAuctionArena
      );
    }

    $('auctionBidHistory').innerHTML = (auc.bids || []).slice().reverse().slice(0, 6).map((b, i) => `
      <div class="auc-bid-row">
        <span>${i === 0 ? '👑 ' : ''}${b.bidder}</span>
        <strong>₹${Number(b.amount).toLocaleString('en-IN')} <small style="color:var(--text-muted)">${b.time}</small></strong>
      </div>
    `).join('');

    if (!state.auctionTimer) {
      state.auctionTimer = setInterval(() => {
        if ($('viewMarket') && $('viewMarket').classList.contains('active') && $('auctionCountdown')) {
          $('auctionCountdown').textContent = MK.getAuction().countdown;
        }
      }, 1000);
    }
  }

  function renderMarketView() {
    if (!MK || !$('marketGrid')) return;
    refreshMktComedy();
    renderAuctionArena();

    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if ($('openMarketPostBtn')) {
      $('openMarketPostBtn').textContent = loggedIn ? '📸 Post 360° Item' : '🔒 Login to Sell / Post';
    }

    document.querySelectorAll('.mkt-filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.mktFilter === state.marketFilter);
    });

    const posts = MK.getPosts(state.marketFilter);
    $('marketGrid').innerHTML = posts.map((p) => {
      const sc = MK.computeQualityScore(p);
      const currAngle = state.mktAngleMap[p.id] || 'front';
      const liked = MK.hasLiked(p.id);

      const buyBtnHtml = p.forSale
        ? (loggedIn
            ? `<button type="button" class="btn btn-primary btn-sm" data-mkt-buy="${p.id}">🛒 Reserve (₹${p.priceInr})</button>`
            : `<button type="button" class="btn btn-secondary btn-sm mkt-buy-locked" data-mkt-buy="${p.id}">🔒 Login to Buy (₹${p.priceInr})</button>`)
        : '';

      const commentAreaHtml = loggedIn
        ? `<form class="comment-form" data-mkt-comment="${p.id}">
            <input type="text" placeholder="Drop a funny or helpful comment..." autocomplete="off" />
            <button class="btn btn-secondary btn-sm" type="submit">Send</button>
          </form>`
        : `<div class="mkt-locked-comment">
            <span>🔒 Sign in (Free or Paid) to comment!</span>
            <button type="button" class="btn btn-secondary btn-sm" data-mkt-login="1">Login</button>
          </div>`;

      return `
        <article class="mkt-card" data-mkt-id="${p.id}">
          <div class="mkt-head">
            <div class="mkt-seller">
              <strong>${p.emoji} ${p.title}</strong>
              <span>By ${p.seller} • 📍 ${p.area} • ${p.createdAt}</span>
            </div>
            <div class="mkt-badges">
              ${p.forSale ? `<span class="mkt-sale-tag">🏷️ FOR SALE • ₹${p.priceInr}</span>` : `<span class="mkt-show-tag">✨ Showcase</span>`}
              <span class="mkt-score-pill">⭐ ${sc.total}/100 (${sc.grade})</span>
            </div>
          </div>

          ${buildStudioHtml(p.id, p.angles, currAngle)}

          <p class="post-caption" style="margin:0">${p.desc || ''}</p>
          <div class="mkt-score-breakdown">
            Score: 🌀 ${sc.anglePts}/40 (${sc.angleCount}/4 sides) • 🛡️ ${sc.trustPts}/25 Trust • ✅ ${sc.verifiedPts}/15 Verified • ❤️ ${sc.engagementPts}/20 Likes/Shares
          </div>

          <div class="mkt-actions">
            <button type="button" class="mkt-act-btn ${liked ? 'liked' : ''}" data-mkt-like="${p.id}">
              ${liked ? '❤️' : '🤍'} <span>${p.likes || 0}</span>
            </button>
            <button type="button" class="mkt-act-btn" data-mkt-share="${p.id}">
              📤 Share <span>${p.shares || 0}</span>
            </button>
            ${buyBtnHtml}
          </div>

          ${(p.comments && p.comments.length) ? `
            <div class="post-comments">
              ${p.comments.map((c) => `<div class="comment-line"><strong>${c.author}:</strong> ${c.text} <small style="color:var(--text-muted)">(${c.time})</small></div>`).join('')}
            </div>
          ` : ''}

          ${commentAreaHtml}
        </article>
      `;
    }).join('');

    // Bind 360° Craft Studio controls for each card
    posts.forEach((p) => {
      const cardEl = $('marketGrid').querySelector(`[data-mkt-id="${p.id}"]`);
      bindStudioEvents(
        cardEl,
        p.id,
        () => state.mktAngleMap[p.id] || 'front',
        (k) => { state.mktAngleMap[p.id] = k; },
        renderMarketView
      );
    });

    function requireLoginForMarket(actionLabel) {
      if (AU && AU.isLoggedIn()) return true;
      G.playSfx('roast');
      showToast(`🔐 Sign in (Free or Paid) required to ${actionLabel}!`);
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      return false;
    }

    $('marketGrid').querySelectorAll('[data-mkt-login]').forEach((btn) => {
      btn.addEventListener('click', () => requireLoginForMarket('comment & participate'));
    });

    $('marketGrid').querySelectorAll('[data-mkt-like]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requireLoginForMarket('like posts')) return;
        const res = MK.toggleLike(btn.dataset.mktLike);
        G.playSfx('pop');
        if (res.liked) grantXp(5, 'comedy', btn);
        renderMarketView();
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-share]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireLoginForMarket('share posts')) return;
        const pid = btn.dataset.mktShare;
        MK.recordShare(pid);
        const post = MK.getPosts('all').find((x) => x.id === pid);
        const txt = post ? `Check out "${post.title}" on ScrapGenius 360° Craft Studio! ${post.forSale ? `₹${post.priceInr}` : 'Showcase'}` : 'ScrapGenius Marketplace';
        try {
          if (navigator.share) await navigator.share({ title: 'ScrapGenius Market', text: txt });
          else if (navigator.clipboard) await navigator.clipboard.writeText(txt);
        } catch (_) {}
        G.playSfx('cheer');
        showToast('📤 Shared & +1 share score added!');
        renderMarketView();
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requireLoginForMarket('buy / reserve items')) return;
        const user = AU ? AU.getCurrentUser() : null;
        const ord = MK.reserveItem(btn.dataset.mktBuy, user ? user.name : 'Guest');
        if (ord) {
          if (AU) AU.logEvent('MARKET_ORDER', 'MARKET', `Reserved "${ord.title}" (₹${ord.priceInr}) from ${ord.seller}`);
          G.playSfx('win');
          triggerConfetti(26);
          showToast(`🛒 Reserved "${ord.title}" (Demo Order)!`);
        }
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-comment]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!requireLoginForMarket('comment on posts')) return;
        const inp = form.querySelector('input');
        const txt = inp.value.trim();
        if (!txt) return;
        const user = AU ? AU.getCurrentUser() : null;
        MK.addComment(form.dataset.mktComment, user ? user.name : 'You', txt);
        inp.value = '';
        G.playSfx('pop');
        grantXp(5, 'comedy', form);
        renderMarketView();
      });
    });
  }

  document.querySelectorAll('.mkt-filter-pill').forEach((p) => {
    p.addEventListener('click', () => {
      G.playSfx('pop');
      state.marketFilter = p.dataset.mktFilter;
      renderMarketView();
    });
  });

  if ($('auctionBidForm')) {
    $('auctionBidForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!AU || !AU.isLoggedIn()) {
        G.playSfx('roast');
        showToast('🔐 Sign in required to bid in the Weekly Auction!');
        if (typeof syncAuthGate === 'function') syncAuthGate(false);
        return;
      }
      if (!BL || !BL.canBidAuction()) {
        G.playSfx('roast');
        if (AU) AU.logEvent('PAYWALL_VIEW', 'BILLING', 'Tapped Weekly Auction Bid on Free plan');
        openPlansModal('auction_gate');
        showToast('🔨 Upgrade to Pro or Master to bid in the Weekly Auction!');
        return;
      }
      const user = AU ? AU.getCurrentUser() : null;
      const amt = Number($('auctionBidInput').value || 0);
      const res = MK.placeBid({ bidder: user ? user.name : 'Pro Member', amount: amt, isPaid: true });
      if (!res.ok) {
        G.playSfx('roast');
        showToast(res.error);
        return;
      }
      if (AU) AU.logEvent('AUCTION_BID', 'MARKET', `Placed bid ₹${amt} on Weekly Auction`);
      G.playSfx('congrats');
      triggerConfetti(32);
      showToast(`🔨 Bid placed! You lead at ₹${amt}!`);
      renderAuctionArena();
    });
  }

  // 4-Angle Post Composer Modal
  function resetMarketComposer() {
    state.mktAngles = {};
    if ($('mktTitleInput')) $('mktTitleInput').value = '';
    if ($('mktDescInput')) $('mktDescInput').value = '';
    if ($('mktAreaInput')) $('mktAreaInput').value = '';
    if ($('mktForSaleCheck')) $('mktForSaleCheck').checked = false;
    if ($('mktPriceRow')) $('mktPriceRow').hidden = true;
    if ($('mktAuditBanner')) $('mktAuditBanner').hidden = true;
    ANGLE_KEYS.forEach((k) => {
      const cap = k[0].toUpperCase() + k.slice(1);
      if ($('prev' + cap)) $('prev' + cap).hidden = true;
      if ($('slot' + cap)) $('slot' + cap).classList.remove('filled');
    });
  }

  if ($('openMarketPostBtn')) {
    $('openMarketPostBtn').addEventListener('click', () => {
      if (!AU || !AU.isLoggedIn()) {
        G.playSfx('roast');
        showToast('🔐 Sign in required to sell or publish 4-angle posts!');
        if (typeof syncAuthGate === 'function') syncAuthGate(false);
        return;
      }
      resetMarketComposer();
      $('marketPostModal').hidden = false;
    });
  }
  if ($('closeMarketPostBtn')) $('closeMarketPostBtn').addEventListener('click', () => { $('marketPostModal').hidden = true; });
  if ($('cancelMarketPostBtn')) $('cancelMarketPostBtn').addEventListener('click', () => { $('marketPostModal').hidden = true; });

  if ($('mktForSaleCheck')) {
    $('mktForSaleCheck').addEventListener('change', (e) => {
      if (e.target.checked && BL && !BL.canListForSale()) {
        e.target.checked = false;
        $('mktPriceRow').hidden = true;
        if (AU) AU.logEvent('PAYWALL_VIEW', 'BILLING', 'Tapped Selling Tag without Master & Seller plan');
        openPlansModal('seller_gate');
        showToast('👑 Master & Seller plan unlocks FOR SALE listing tags!');
        return;
      }
      $('mktPriceRow').hidden = !e.target.checked;
    });
  }

  ANGLE_KEYS.forEach((k) => {
    const cap = k[0].toUpperCase() + k.slice(1);
    const inp = $('angle' + cap + 'Input');
    if (!inp) return;
    inp.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        const banner = $('mktAuditBanner');
        const extraHashes = ANGLE_KEYS
          .filter((ok) => ok !== k && state.mktAngles[ok] && state.mktAngles[ok].dHash)
          .map((ok) => state.mktAngles[ok].dHash);

        if (PA) {
          const audit = await PA.runTwoPassAudit({
            dataUrl,
            fileName: file.name || '',
            purpose: 'market',
            extraHashes,
            onProgress: (msg) => PA.renderBanner(banner, null, `[${ANGLE_LABELS[k]}] ${msg}`)
          });
          PA.renderBanner(banner, audit);
          if (!audit.ok) {
            delete state.mktAngles[k];
            $('prev' + cap).hidden = true;
            $('slot' + cap).classList.remove('filled');
            G.playSfx('roast');
            showToast(`🚫 ${ANGLE_LABELS[k]} blocked: ${audit.blockedReason}`);
            return;
          }
          state.mktAngles[k] = {
            label: ANGLE_LABELS[k],
            dataUrl,
            dHash: audit.fp && audit.fp.dHash,
            fp: audit.fp || null,
            auditOk: true
          };
        } else if (GD) {
          const fp = await GD.computeFingerprints(dataUrl);
          const clash = extraHashes.some((h) => h && fp.dHash && GD.hammingDist(fp.dHash, h) <= 5);
          if (clash) {
            showToast('⚠️ That looks like the same angle photo! Please upload a different side.');
            return;
          }
          state.mktAngles[k] = { label: ANGLE_LABELS[k], dataUrl, dHash: fp.dHash, fp, auditOk: true };
        } else {
          state.mktAngles[k] = { label: ANGLE_LABELS[k], dataUrl, auditOk: true };
        }
        $('prev' + cap).src = dataUrl;
        $('prev' + cap).hidden = false;
        $('slot' + cap).classList.add('filled');
        G.playSfx('pop');
      };
      reader.readAsDataURL(file);
    });
  });

  if ($('submitMarketPostBtn')) {
    $('submitMarketPostBtn').addEventListener('click', () => {
      const title = ($('mktTitleInput').value || '').trim();
      const angleCount = ANGLE_KEYS.filter((k) => Boolean(state.mktAngles[k])).length;
      const auditedCount = ANGLE_KEYS.filter((k) => Boolean(state.mktAngles[k] && state.mktAngles[k].auditOk)).length;
      if (!title) { showToast('Please add a title for your creation!'); return; }
      if (angleCount < 4) {
        showToast(`📸 Please upload all 4 sides (${angleCount}/4 uploaded: Front, Back, Left, Right)!`);
        return;
      }
      if (auditedCount < 4) {
        G.playSfx('roast');
        showToast('🚫 All 4 side photos must pass the 2-Pass Photo Audit before publishing!');
        return;
      }
      const forSale = Boolean($('mktForSaleCheck').checked && BL && BL.canListForSale());
      const priceInr = forSale ? Number($('mktPriceInput').value || 0) : 0;
      const minPrice = window.SG_PRICING ? window.SG_PRICING.getRules().minPriceInr : 150;
      if (forSale && priceInr < minPrice) {
        showToast(`Minimum selling price is ₹${minPrice.toFixed(2)}!`);
        return;
      }
      const user = AU ? AU.getCurrentUser() : null;
      const acct = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { score: 50 };
      const post = MK.addPost({
        title,
        desc: $('mktDescInput').value.trim(),
        seller: user ? user.name : 'You',
        area: $('mktAreaInput').value.trim() || 'My City',
        emoji: forSale ? '🏷️' : '✨',
        forSale,
        priceInr,
        condition: $('mktCondInput').value.trim() || 'Newly Made',
        verifiedBuild: true,
        sellerTrust: acct.score,
        angles: { ...state.mktAngles }
      });
      if (GD) {
        ANGLE_KEYS.forEach((k) => {
          const side = state.mktAngles[k];
          if (side && side.fp) {
            GD.recordSubmission({
              fp: side.fp,
              label: `${title} (${ANGLE_LABELS[k]})`,
              itemId: 'market_' + post.id,
              scale: 'midi',
              mode: 'market',
              engine: 'photo-audit-v2',
              confidence: 100,
              loc: null,
              area: $('mktAreaInput').value.trim() || ''
            });
          }
        });
      }
      if (AU) AU.logEvent('MARKET_LIST', 'MARKET', `Posted "${post.title}" (4 angles, ${forSale ? `FOR SALE ₹${priceInr}` : 'Showcase'})`);
      $('marketPostModal').hidden = true;
      state.marketFilter = 'all';
      G.playSfx('congrats');
      triggerConfetti(42);
      grantXp(40, 'craft', $('openMarketPostBtn'));
      renderMarketView();
      showToast(`🚀 4-Angle post published! Quality Score: ${MK.computeQualityScore(post).total}/100`);
    });
  }

  // ========================================================
  // v17: First-Page Trending Showcase Login Gate & Screen Protection Shield
  // ========================================================
  let gateTimer = null;
  let gateTickElapsed = 0;
  let gatePaused = false;
  const GATE_TICK_MS = 250;

  function renderLoginGate(payload) {
    if (!SC || !$('loginGateScreen')) return;
    const data = payload || SC.getCurrent();
    const { item, meta } = data;
    const sched = (meta && meta.schedule) || SC.getScheduleInfo();
    if ($('gateSchedulePill')) $('gateSchedulePill').textContent = `${sched.badge} ${sched.label}`;
    if ($('gateSlotTimer')) $('gateSlotTimer').textContent = `Next slot in ${sched.nextLabel}`;
    if ($('gateCyclePill')) $('gateCyclePill').textContent = `Cycle #${meta.cycle} • ${meta.index}/${meta.total}`;

    if (!item) return;
    if ($('gateRankBadge')) {
      $('gateRankBadge').textContent = meta.rank === 1
        ? '🔥 #1 MOST LIKED & SHARED'
        : `⭐ #${meta.rank} TRENDING • TOP PICK`;
    }
    if ($('gateHeroImg')) {
      $('gateHeroImg').src = item.photoUrl;
      $('gateHeroImg').alt = item.title;
    }
    if ($('gateSaleTag')) {
      if (item.isAuction) {
        $('gateSaleTag').textContent = `🔨 LIVE AUCTION • ₹${Number(item.priceInr).toLocaleString('en-IN')}`;
      } else if (item.forSale) {
        $('gateSaleTag').textContent = `🏷️ FOR SALE • ₹${Number(item.priceInr).toLocaleString('en-IN')}`;
      } else {
        $('gateSaleTag').textContent = '✨ COMMUNITY SHOWCASE';
      }
    }
    if ($('gateGradeTag')) $('gateGradeTag').textContent = `⭐ ${item.grade} (${item.qualityScore}/100)`;
    if ($('gateItemTitle')) $('gateItemTitle').textContent = `${item.emoji} ${item.title}`;
    if ($('gateItemMeta')) $('gateItemMeta').textContent = `By ${item.seller} • 📍 ${item.area} • ${item.angleCount}-Angle Verified`;
    if ($('gateLikesChip')) $('gateLikesChip').textContent = `❤️ ${item.likes} Likes`;
    if ($('gateSharesChip')) $('gateSharesChip').textContent = `📤 ${item.shares} Shares`;
    if ($('gateConditionChip')) {
      $('gateConditionChip').textContent = item.isAuction ? '⏰ Sunday 8 PM IST' : (item.forSale ? '⚡ Selling Fast' : '💡 DIY Idea');
    }
    if ($('gateItemDesc')) $('gateItemDesc').textContent = item.desc;

    if ($('gateUpNextRow')) {
      const nextList = meta.upNext || [];
      $('gateUpNextRow').innerHTML = nextList.length
        ? nextList.map((n) => `
          <div class="gate-mini-card" title="${n.title}">
            <img src="${n.photoUrl}" alt="${n.title}" draggable="false" />
            <div class="gate-mini-body">
              <strong>${n.title}</strong>
              <span>${n.isAuction ? `Bid ₹${n.priceInr}` : (n.forSale ? `₹${n.priceInr} • ❤️${n.likes}` : `❤️${n.likes} • 📤${n.shares}`)}</span>
            </div>
          </div>
        `).join('')
        : '<p style="font-size:0.74rem;color:var(--text-muted);margin:0">Cycle complete! Next tap reshuffles fresh picks.</p>';
    }
  }

  function resetGateProgress() {
    gateTickElapsed = 0;
    if ($('gateProgressBar')) $('gateProgressBar').style.width = '0%';
  }

  function stopShowcaseTimer() {
    if (gateTimer) {
      clearInterval(gateTimer);
      gateTimer = null;
    }
  }

  function startShowcaseTimer() {
    stopShowcaseTimer();
    if (!SC || !document.body.classList.contains('auth-locked')) return;
    resetGateProgress();
    const rotateMs = SC.ROTATE_MS || 6000;
    gateTimer = setInterval(() => {
      if (gatePaused || document.hidden || !document.body.classList.contains('auth-locked')) return;
      gateTickElapsed += GATE_TICK_MS;
      const pct = Math.min(100, (gateTickElapsed / rotateMs) * 100);
      if ($('gateProgressBar')) $('gateProgressBar').style.width = `${pct}%`;
      if (gateTickElapsed >= rotateMs) {
        resetGateProgress();
        renderLoginGate(SC.next());
      }
    }, GATE_TICK_MS);
  }

  function enterVisitorMarket() {
    state.visitorMode = true;
    stopShowcaseTimer();
    document.body.classList.remove('auth-locked');
    document.body.classList.add('visitor-mode');
    if ($('loginGateScreen')) $('loginGateScreen').hidden = true;
    if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = false;
    const gb = document.getElementById('sgGuideBotBackdrop');
    if (gb) gb.remove();
    switchView('market');
    if (SH) SH.updateWatermark();
    G.playSfx('pop');
  }

  function syncAuthGate(advanceFresh = false) {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if (loggedIn) {
      state.visitorMode = false;
      document.body.classList.remove('auth-locked', 'visitor-mode');
      if ($('loginGateScreen')) $('loginGateScreen').hidden = true;
      if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = true;
      stopShowcaseTimer();
      if (SH) SH.updateWatermark();
    } else {
      state.visitorMode = false;
      document.body.classList.remove('visitor-mode');
      document.body.classList.add('auth-locked');
      if ($('loginGateScreen')) $('loginGateScreen').hidden = false;
      if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = true;
      // Close any open in-app modals & halt live camera/voice on logout
      document.querySelectorAll('.modal-backdrop, .fs-camera-modal').forEach((m) => { m.hidden = true; });
      if (VC && typeof VC.stop === 'function') { try { VC.stop(); } catch (_) {} }
      try { stopCamera(true); } catch (_) {}
      try { stopGuideCamera(true); } catch (_) {}
      if ($('gateLoginPass')) $('gateLoginPass').value = '';
      if ($('gateSignupPass')) $('gateSignupPass').value = '';
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      // Reset view to home behind the gate so next login lands cleanly on Home
      state.view = 'home';
      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      if ($('viewHome')) $('viewHome').classList.add('active');
      document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.view === 'home');
      });
      if (SC) renderLoginGate(advanceFresh ? SC.next() : SC.getCurrent());
      startShowcaseTimer();
      if (SH) SH.updateWatermark();
    }
  }

  if ($('gateVisitorBtn')) $('gateVisitorBtn').addEventListener('click', enterVisitorMarket);
  if ($('visitorSignInBtn')) $('visitorSignInBtn').addEventListener('click', () => syncAuthGate(false));

  let pendingReverifyUser = null;

  function switchGateTab(mode) {
    const isLogin = mode === 'login';
    const isSignup = mode === 'signup';
    const isForgot = mode === 'forgot';
    const isReverify = mode === 'reverify';
    const isResetPw = mode === 'resetpw';
    if ($('gateTabLogin')) $('gateTabLogin').classList.toggle('active', isLogin);
    if ($('gateTabSignup')) $('gateTabSignup').classList.toggle('active', isSignup);
    if ($('gateLoginForm')) $('gateLoginForm').hidden = !isLogin;
    if ($('gateSignupForm')) $('gateSignupForm').hidden = !isSignup;
    if ($('gateForgotForm')) $('gateForgotForm').hidden = !isForgot;
    if ($('gateReverifyForm')) $('gateReverifyForm').hidden = !isReverify;
    if ($('gateResetPwForm')) $('gateResetPwForm').hidden = !isResetPw;
    if ($('gateAuthError')) $('gateAuthError').hidden = true;
  }

  function showGateErr(msg) {
    if (!$('gateAuthError')) return;
    $('gateAuthError').textContent = msg;
    $('gateAuthError').hidden = false;
  }

  if ($('gateTabLogin')) $('gateTabLogin').addEventListener('click', () => switchGateTab('login'));
  if ($('gateTabSignup')) $('gateTabSignup').addEventListener('click', () => switchGateTab('signup'));
  if ($('gateResetPwOpenBtn')) $('gateResetPwOpenBtn').addEventListener('click', () => {
    if ($('gateResetHint')) $('gateResetHint').hidden = true;
    if ($('gateResetOtpInput')) $('gateResetOtpInput').value = '';
    if ($('gateResetNewPass')) $('gateResetNewPass').value = '';
    if ($('gateResetConfirmPass')) $('gateResetConfirmPass').value = '';
    if ($('gateResetContact') && $('gateLoginEmail')) $('gateResetContact').value = $('gateLoginEmail').value || '';
    switchGateTab('resetpw');
  });
  if ($('gateResetBackBtn')) $('gateResetBackBtn').addEventListener('click', () => switchGateTab('login'));
  if ($('gateToggleResetPw')) {
    $('gateToggleResetPw').addEventListener('click', () => {
      const inp = $('gateResetNewPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }
  if ($('gateResetSendBtn')) {
    $('gateResetSendBtn').addEventListener('click', async () => {
      if (!AU) return;
      const contact = ($('gateResetContact').value || '').trim();
      const res = await AU.requestPasswordResetOtp(contact);
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateResetHint')) {
        $('gateResetHint').hidden = false;
        $('gateResetHint').textContent = `📩 Reset OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 Password Reset OTP: ${res.demoCode}`);
    });
  }
  if ($('gateResetPwForm')) {
    $('gateResetPwForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const contact = ($('gateResetContact').value || '').trim();
      const code = ($('gateResetOtpInput').value || '').trim();
      const newPassword = ($('gateResetNewPass').value || '');
      const confirmPass = ($('gateResetConfirmPass').value || '');
      if (newPassword !== confirmPass) {
        G.playSfx('roast');
        showGateErr('New password and Confirm password do not match!');
        return;
      }
      const res = await AU.resetPasswordWithOtp({ contact, code, newPassword });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateLoginEmail')) $('gateLoginEmail').value = res.userCode || res.email;
      if ($('gateLoginPass')) $('gateLoginPass').value = '';
      switchGateTab('login');
      G.playSfx('congrats');
      triggerConfetti(24);
      showToast(`✅ Password updated for ${res.name}! Sign in with your new password.`);
    });
  }

  if ($('gateForgotOpenBtn')) $('gateForgotOpenBtn').addEventListener('click', () => {
    if ($('gateForgotResult')) $('gateForgotResult').hidden = true;
    if ($('gateForgotHint')) $('gateForgotHint').hidden = true;
    switchGateTab('forgot');
  });
  if ($('gateForgotBackBtn')) $('gateForgotBackBtn').addEventListener('click', () => switchGateTab('login'));
  if ($('gateReverifyBackBtn')) $('gateReverifyBackBtn').addEventListener('click', () => {
    pendingReverifyUser = null;
    switchGateTab('login');
  });

  if ($('gateToggleLoginPw')) {
    $('gateToggleLoginPw').addEventListener('click', () => {
      const inp = $('gateLoginPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }
  if ($('gateToggleSignupPw')) {
    $('gateToggleSignupPw').addEventListener('click', () => {
      const inp = $('gateSignupPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }

  if ($('gatePrevBtn')) {
    $('gatePrevBtn').addEventListener('click', () => {
      if (!SC) return;
      G.playSfx('pop');
      resetGateProgress();
      renderLoginGate(SC.prev());
    });
  }
  if ($('gateNextBtn')) {
    $('gateNextBtn').addEventListener('click', () => {
      if (!SC) return;
      G.playSfx('pop');
      resetGateProgress();
      renderLoginGate(SC.next());
    });
  }
  if ($('gatePauseBtn')) {
    $('gatePauseBtn').addEventListener('click', () => {
      gatePaused = !gatePaused;
      $('gatePauseBtn').textContent = gatePaused ? '▶ Resume' : '⏸ Pause';
    });
  }

  // Send 6-Digit One-Time OTP (Email OR Phone) for Signup
  if ($('gateSendOtpBtn')) {
    $('gateSendOtpBtn').addEventListener('click', async () => {
      if (!AU) return;
      const chanEl = document.querySelector('input[name="gateOtpChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const target = channel === 'phone' ? ($('gateSignupPhone').value || '') : ($('gateSignupEmail').value || '');
      const res = await AU.requestOtp({ target, channel, purpose: 'signup' });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateOtpHint')) {
        $('gateOtpHint').hidden = false;
        $('gateOtpHint').textContent = `📩 OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode} • valid 5 min)`;
      }
      G.playSfx('cheer');
      showToast(`📩 Preview OTP for ${channel}: ${res.demoCode}`);
    });
  }

  if ($('gateLoginForm')) {
    $('gateLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signIn({
        email: $('gateLoginEmail').value,
        password: $('gateLoginPass').value
      });
      if (!res.ok) {
        if (res.needsReverify) {
          pendingReverifyUser = res;
          if ($('gateReverifyMeta')) {
            $('gateReverifyMeta').textContent = `Hi ${res.name} (${res.userCode})! It's been 60 days — verify OTP via Email or Phone to stay protected.`;
          }
          if ($('gateReverifyHint')) $('gateReverifyHint').hidden = true;
          if ($('gateReverifyOtpInput')) $('gateReverifyOtpInput').value = '';
          switchGateTab('reverify');
          showToast('🗓️ 2-month OTP check needed to continue!');
          return;
        }
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      G.playSfx('win');
      $('gateLoginPass').value = '';
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`👋 Welcome back, ${res.user.name} (${res.user.userCode})!`);
    });
  }

  if ($('gateSignupForm')) {
    $('gateSignupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const chanEl = document.querySelector('input[name="gateOtpChan"]:checked');
      const otpChannel = chanEl ? chanEl.value : 'email';
      const res = await AU.signUp({
        name: $('gateSignupName').value,
        email: $('gateSignupEmail').value,
        phone: $('gateSignupPhone').value,
        password: $('gateSignupPass').value,
        otpChannel,
        otpCode: ($('gateSignupOtpInput') ? $('gateSignupOtpInput').value : '')
      });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      G.playSfx('congrats');
      triggerConfetti(36);
      $('gateSignupPass').value = '';
      if ($('gateSignupOtpInput')) $('gateSignupOtpInput').value = '';
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`🎉 Verified! Welcome ${res.user.name} — Your User ID is ${res.user.userCode}!`);
    });
  }

  // Forgot Username / User ID OTP flow
  if ($('gateForgotSendBtn')) {
    $('gateForgotSendBtn').addEventListener('click', async () => {
      if (!AU) return;
      const contact = ($('gateForgotContact').value || '').trim();
      const res = await AU.requestForgotOtp(contact);
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateForgotHint')) {
        $('gateForgotHint').hidden = false;
        $('gateForgotHint').textContent = `📩 Recovery OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 Recovery OTP: ${res.demoCode}`);
    });
  }
  if ($('gateForgotForm')) {
    $('gateForgotForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const contact = ($('gateForgotContact').value || '').trim();
      const code = ($('gateForgotOtpInput').value || '').trim();
      const res = await AU.verifyForgotAndReveal({ contact, code });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      const r = res.recovered;
      if ($('gateForgotResult')) {
        $('gateForgotResult').hidden = false;
        $('gateForgotResult').innerHTML = `
          <strong>✅ Account Found!</strong><br/>
          Username: <strong>${r.name}</strong><br/>
          User ID: <strong>${r.userCode}</strong><br/>
          Email: ${r.maskedEmail} • Phone: ${r.maskedPhone}
        `;
      }
      if ($('gateLoginEmail')) $('gateLoginEmail').value = r.userCode;
      G.playSfx('win');
      showToast(`🔑 Recovered! User ID ${r.userCode} copied to login box.`);
    });
  }

  // 2-Month (60-day) Re-Verification OTP flow
  if ($('gateReverifySendBtn')) {
    $('gateReverifySendBtn').addEventListener('click', async () => {
      if (!AU || !pendingReverifyUser) return;
      const chanEl = document.querySelector('input[name="gateReverifyChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const target = channel === 'phone' ? pendingReverifyUser.phone : pendingReverifyUser.email;
      const res = await AU.requestOtp({ target, channel, purpose: 'reverify' });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateReverifyHint')) {
        $('gateReverifyHint').hidden = false;
        $('gateReverifyHint').textContent = `📩 Check OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 60-day Check OTP: ${res.demoCode}`);
    });
  }
  if ($('gateReverifyForm')) {
    $('gateReverifyForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU || !pendingReverifyUser) return;
      const chanEl = document.querySelector('input[name="gateReverifyChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const code = ($('gateReverifyOtpInput').value || '').trim();
      const res = await AU.completeReverifyLogin({ userId: pendingReverifyUser.userId, channel, code });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      pendingReverifyUser = null;
      G.playSfx('congrats');
      triggerConfetti(28);
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`✅ Ownership re-verified for next 60 days! Welcome back, ${res.user.name}!`);
    });
  }

  // Init Screen Protection Shield & Watermark on every page
  if (SH) {
    SH.init({
      getWatermarkText: () => {
        const u = AU ? AU.getCurrentUser() : null;
        return u ? `SCRAPGENIUS • ${u.email}` : 'SCRAPGENIUS • PROTECTED';
      },
      onEvent: (action, detail) => {
        if (AU && typeof AU.logEvent === 'function') {
          AU.logEvent(action, 'SECURITY', detail);
        }
      }
    });
  }

  // ========================================================
  // v20: My Living Eco Tree + Fun Zone (Vidukathai, Kadi Jokes, Picture Guess & Timed Challenge)
  // ========================================================
  let activeFunTab = 'vidukathai';
  let riddleIdx = 0;
  let kadiIdx = 0;
  let kadiRevealed = false;
  let picIdx = 0;
  let picRevealed = false;
  let qcIdx = 0;
  let qcTimer = null;
  let qcSecsLeft = 45;

  function stopQcTimer() {
    if (qcTimer) { clearInterval(qcTimer); qcTimer = null; }
  }

  function renderTreeCard() {
    if (!TR || !$('ecoTreeSvgSlot')) return;
    const st = TR.getStatus();
    $('ecoTreeSvgSlot').innerHTML = TR.getTreeSvg(st.growth);
    if ($('ecoTreeName')) $('ecoTreeName').textContent = st.treeName;
    if ($('treeNameInput') && document.activeElement !== $('treeNameInput')) $('treeNameInput').value = st.treeName;
    if ($('ecoTreeCreditBadge')) {
      $('ecoTreeCreditBadge').textContent = `${st.credit.icon} ${st.credit.name} • ${st.credit.rarity}`;
    }
    const nextGoal = st.nextTree ? st.nextTree.minGrowth : st.stage.next;
    const pct = Math.min(100, Math.round((st.growth / Math.max(1, nextGoal)) * 100));
    if ($('ecoTreeBar')) $('ecoTreeBar').style.width = `${pct}%`;
    if ($('ecoTreeProgressTxt')) {
      $('ecoTreeProgressTxt').textContent = st.nextTree
        ? `${st.growth} / ${st.nextTree.minGrowth} growth (${st.nextTree.icon} next)`
        : `${st.growth} growth • MAX LEGEND!`;
    }
    if ($('ecoTreeMeta')) {
      $('ecoTreeMeta').textContent = `🔥 ${st.streak}-day routine streak • ${st.doneCount}/${st.totalTasks} daily tasks done • 🪙 ${st.credits} Tree Credits`;
    }
    if ($('ecoTreeTasksGrid')) {
      $('ecoTreeTasksGrid').innerHTML = st.tasks.map((tk) => `
        <button type="button" class="tree-task-btn ${tk.done ? 'done' : ''}" data-tree-task="${tk.id}" ${tk.done ? 'disabled' : ''}>
          <span style="font-size:1.35rem">${tk.done ? '✅' : tk.icon}</span>
          <div>
            <strong>${tk.label} (+${tk.growth}🌱)</strong>
            <small>${tk.done ? 'Done for today!' : `${tk.hint} (+${tk.xp} XP)`}</small>
          </div>
        </button>
      `).join('');
      $('ecoTreeTasksGrid').querySelectorAll('[data-tree-task]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const res = TR.completeTask(btn.dataset.treeTask);
          if (!res.ok) return;
          grantXp(res.xpReward, 'cleanup', btn);
          G.playSfx(res.unlockedNewTree || res.allDone ? 'congrats' : 'cheer');
          if (res.unlockedNewTree || res.allDone) triggerConfetti(36);
          if (AU) AU.logEvent('TREE_TASK', 'ECO', `Completed "${res.task.label}" (+${res.gainedGrowth} growth)`);
          showToast(res.unlockedNewTree
            ? `🌺 Rare Tree Unlocked: ${res.unlockedNewTree.icon} ${res.unlockedNewTree.name}!`
            : res.allDone
              ? `🎉 All 4 Tree Tasks Complete! +${res.xpReward} XP Bonus!`
              : `🌳 ${res.task.label} done! Tree grew +${res.gainedGrowth} (+${res.xpReward} XP)`);
          renderTreeCard();
        });
      });
    }
  }

  if ($('treeRenameBtn')) {
    $('treeRenameBtn').addEventListener('click', () => {
      if (!TR || !$('treeNameInput')) return;
      if (TR.renameTree($('treeNameInput').value)) {
        G.playSfx('pop');
        renderTreeCard();
        showToast('🌳 Tree name saved!');
      }
    });
  }
  if ($('shareTreeBtn')) {
    $('shareTreeBtn').addEventListener('click', async () => {
      if (!TR) return;
      const st = TR.getStatus();
      const txt = `🌳 My ScrapGenius Eco Tree "${st.treeName}" is a ${st.credit.icon} ${st.credit.name} (${st.growth} growth, ${st.streak}-day streak, ${st.credits} Tree Credits)! Grow yours daily!`;
      try {
        if (navigator.share) await navigator.share({ title: 'My ScrapGenius Eco Tree', text: txt });
        else if (navigator.clipboard) await navigator.clipboard.writeText(txt);
      } catch (_) {}
      G.playSfx('cheer');
      showToast('📤 Tree card shared!');
    });
  }

  function renderFunStatsPill() {
    if (!FN || !$('funStatsPill')) return;
    const s = FN.getStats();
    $('funStatsPill').textContent = `🧩 ${s.riddlesSolved} • 🤣 ${s.jokesLaughed} • 🖼️ ${s.picturesGuessed} • ⚡ ${s.quickWins}`;
  }

  function pickLangText(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.tanglish || obj.english || '';
  }

  function renderFunZone() {
    if (!FN || !$('funStageBox')) return;
    stopQcTimer();
    renderFunStatsPill();
    document.querySelectorAll('.fun-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.funTab === activeFunTab);
    });
    const box = $('funStageBox');
    const userLv = (G.getScoreLevelInfo ? G.getScoreLevelInfo().curr.level : 1);

    if (activeFunTab === 'vidukathai') {
      const r = FN.VIDUKATHAI[riddleIdx % FN.VIDUKATHAI.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🧩 Vidukathai #${(riddleIdx % FN.VIDUKATHAI.length) + 1}/${FN.VIDUKATHAI.length}</span>
        <p class="fun-q-text">${pickLangText(r.q)}</p>
        <div class="fun-opts-grid">
          ${r.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-rid-opt="${idx}">${opt}</button>`).join('')}
        </div>
        <div id="funFeedback" class="fun-result-box" hidden></div>
        <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Vidukathai →</button>
      `;
      box.querySelectorAll('[data-rid-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ok = Number(btn.dataset.ridOpt) === r.answer;
          box.querySelectorAll('[data-rid-opt]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.ridOpt) === r.answer) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          const fb = $('funFeedback');
          fb.hidden = false;
          if (ok) {
            FN.recordRiddleWin();
            grantXp(25, 'comedy', btn);
            G.playSfx('win');
            renderFunStatsPill();
            fb.innerHTML = `<strong>🎉 Semma Genius! Correct! (+25 XP)</strong><span>${pickLangText(r.tip)}</span>`;
          } else {
            G.playSfx('roast');
            fb.innerHTML = `<strong>😄 Close try! Answer: ${r.options[r.answer]}</strong><span>${pickLangText(r.tip)}</span>`;
          }
        });
      });
      $('funNextBtn').addEventListener('click', () => { riddleIdx += 1; G.playSfx('pop'); renderFunZone(); });
      return;
    }

    if (activeFunTab === 'kadi') {
      const j = FN.KADI_JOKES[kadiIdx % FN.KADI_JOKES.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🤣 Kadi Joke #${(kadiIdx % FN.KADI_JOKES.length) + 1}/${FN.KADI_JOKES.length}</span>
        <p class="fun-q-text">${pickLangText(j.q)}</p>
        ${kadiRevealed
          ? `<div class="fun-result-box"><strong style="font-size:1rem">${pickLangText(j.a)}</strong></div>`
          : `<button id="revealKadiBtn" class="btn btn-primary" type="button" style="align-self:flex-start">😂 Reveal Punchline!</button>`}
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="laughKadiBtn" class="btn btn-fun btn-sm" type="button">🤣 HaHa!</button>
          <button id="nextKadiBtn" class="btn btn-secondary btn-sm" type="button">Next Joke →</button>
        </div>
      `;
      if ($('revealKadiBtn')) $('revealKadiBtn').addEventListener('click', () => { kadiRevealed = true; G.playSfx('cheer'); renderFunZone(); });
      $('laughKadiBtn').addEventListener('click', () => {
        FN.recordJokeLaugh();
        G.playSfx('cheer');
        renderFunStatsPill();
        showToast('🤣 Glad you laughed!');
      });
      $('nextKadiBtn').addEventListener('click', async () => {
        G.playSfx('pop');
        if (window.SG_FUN_ONLINE && typeof window.SG_FUN_ONLINE.fetchFreshJoke === 'function') {
          try {
            const fresh = await window.SG_FUN_ONLINE.fetchFreshJoke();
            if (fresh && fresh.setup && fresh.punchline) {
              FN.KADI_JOKES.push({
                q: { tanglish: fresh.setup, tamil: fresh.setup, english: fresh.setup },
                a: { tanglish: fresh.punchline, tamil: fresh.punchline, english: fresh.punchline }
              });
              kadiIdx = FN.KADI_JOKES.length - 1;
              kadiRevealed = false;
              renderFunZone();
              return;
            }
          } catch (_) {}
        }
        kadiIdx += 1;
        kadiRevealed = false;
        renderFunZone();
      });
      return;
    }

    if (activeFunTab === 'picture') {
      const p = FN.PICTURE_GUESSES[picIdx % FN.PICTURE_GUESSES.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🖼️ Picture Guess #${(picIdx % FN.PICTURE_GUESSES.length) + 1}/${FN.PICTURE_GUESSES.length}</span>
        <div class="pic-guess-wrap">
          <img src="${p.img}" alt="Guess the upcycled scrap" class="pic-guess-img ${picRevealed ? '' : 'blurred'}" draggable="false" />
        </div>
        <p class="fun-q-text">${pickLangText(p.clue)}</p>
        <div class="fun-opts-grid">
          ${p.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-pic-opt="${idx}">${opt}</button>`).join('')}
        </div>
        <div id="funFeedback" class="fun-result-box" hidden></div>
        <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Picture →</button>
      `;
      box.querySelectorAll('[data-pic-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          picRevealed = true;
          const img = box.querySelector('.pic-guess-img');
          if (img) img.classList.remove('blurred');
          const ok = Number(btn.dataset.picOpt) === p.answer;
          box.querySelectorAll('[data-pic-opt]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.picOpt) === p.answer) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          const fb = $('funFeedback');
          fb.hidden = false;
          const buyTxt = p.marketPrice > 0
            ? `🛒 Want to own "${p.marketTitle}"? Only ₹${p.marketPrice} in Market!`
            : `✨ Love "${p.marketTitle}"? See all sides in Market!`;
          fb.innerHTML = `
            <strong>${ok ? '🎯 Spot On! (+35 XP)' : `😄 Answer: ${p.options[p.answer]}`}</strong>
            <span>${buyTxt}</span>
            <button type="button" class="btn btn-primary btn-sm" id="picToMarketBtn" style="align-self:flex-start">🛒 Open in 360° Market →</button>
          `;
          if (ok) {
            FN.recordPictureWin();
            grantXp(35, 'craft', btn);
            G.playSfx('win');
            renderFunStatsPill();
          } else {
            G.playSfx('roast');
          }
          if ($('picToMarketBtn')) $('picToMarketBtn').addEventListener('click', () => switchView('market'));
        });
      });
      $('funNextBtn').addEventListener('click', () => { picIdx += 1; picRevealed = false; G.playSfx('pop'); renderFunZone(); });
      return;
    }

    // Timed Quick Skill Challenge (speed scales with Level 1–25!)
    const qc = FN.QUICK_CHALLENGES[qcIdx % FN.QUICK_CHALLENGES.length];
    qcSecsLeft = FN.getChallengeSeconds(userLv);
    box.innerHTML = `
      <span id="qcTimerPill" class="fun-timer-pill">⏱️ ${qcSecsLeft}s left • Lv.${userLv} Speed</span>
      <p class="fun-q-text">${pickLangText(qc.q)}</p>
      <div class="fun-opts-grid">
        ${qc.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-qc-opt="${idx}">${opt}</button>`).join('')}
      </div>
      <div id="funFeedback" class="fun-result-box" hidden></div>
      <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Challenge →</button>
    `;
    qcTimer = setInterval(() => {
      qcSecsLeft -= 1;
      if ($('qcTimerPill')) $('qcTimerPill').textContent = `⏱️ ${Math.max(0, qcSecsLeft)}s left • Lv.${userLv} Speed`;
      if (qcSecsLeft <= 0) {
        stopQcTimer();
        box.querySelectorAll('[data-qc-opt]').forEach((b) => { b.disabled = true; });
        const fb = $('funFeedback');
        if (fb) {
          fb.hidden = false;
          fb.innerHTML = `<strong>⏰ Time’s Up! Answer: ${qc.options[qc.answer]}</strong><span>Try the next challenge to beat the clock!</span>`;
        }
      }
    }, 1000);
    box.querySelectorAll('[data-qc-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopQcTimer();
        const ok = Number(btn.dataset.qcOpt) === qc.answer;
        box.querySelectorAll('[data-qc-opt]').forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.qcOpt) === qc.answer) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        const fb = $('funFeedback');
        fb.hidden = false;
        if (ok) {
          FN.recordQuickWin();
          const speedBonus = Math.min(25, Math.max(5, Math.floor(qcSecsLeft / 2)));
          grantXp(30 + speedBonus, qc.skill, btn);
          G.playSfx('congrats');
          triggerConfetti(18);
          renderFunStatsPill();
          const bonus = FN.getLevelBonusCard(userLv, state.lang);
          fb.innerHTML = `<strong>⚡ Fast Win! +${30 + speedBonus} XP (includes +${speedBonus} speed bonus)</strong><span>🤣 Bonus Joke: ${bonus.jokeQ} — ${bonus.jokeA}</span>`;
        } else {
          G.playSfx('roast');
          fb.innerHTML = `<strong>😄 Nice try! Answer: ${qc.options[qc.answer]}</strong>`;
        }
      });
    });
    $('funNextBtn').addEventListener('click', () => { qcIdx += 1; G.playSfx('pop'); renderFunZone(); });
  }

  document.querySelectorAll('.fun-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFunTab = btn.dataset.funTab;
      kadiRevealed = false;
      picRevealed = false;
      G.playSfx('pop');
      renderFunZone();
    });
  });

  // ========================================================
  // v21: Real-World Tree Monthly GPS Growth Tracker Controller
  // ========================================================
  let rtPendingLoc = null;
  let rtPendingPhoto = '';
  let rtPendingHash = '';
  let ciActiveTreeId = null;
  let ciPendingLoc = null;
  let ciPendingPhoto = '';
  let ciPendingHash = '';

  function captureLiveGps(statusEl, onSuccess) {
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = '⚠️ Location not supported on this device.';
      return;
    }
    if (statusEl) statusEl.textContent = '⏳ Getting your exact location...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          acc: Math.round(pos.coords.accuracy || 0)
        };
        onSuccess(loc);
      },
      (err) => {
        if (statusEl) {
          statusEl.textContent = err && err.code === 1
            ? '⚠️ Location permission denied — allow location & retry.'
            : '⚠️ Could not get location. Move outdoors & retry.';
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }

  function handleTreeFile(file, previewEl, bannerEl, extraHashes, onReady, onFail) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      if (PA) {
        if (previewEl) previewEl.hidden = true;
        if (onFail) onFail();
        const audit = await PA.runTwoPassAudit({
          dataUrl,
          fileName: file.name || '',
          purpose: 'tree',
          extraHashes: Array.isArray(extraHashes) ? extraHashes : [],
          onProgress: (msg) => PA.renderBanner(bannerEl, null, msg)
        });
        PA.renderBanner(bannerEl, audit);
        if (!audit.ok) {
          G.playSfx('roast');
          showToast(`🚫 ${audit.blockedReason}`);
          if (onFail) onFail(audit);
          return;
        }
        const hash = (audit.fp && (audit.fp.dHash || audit.fp.sha256)) || '';
        if (previewEl) {
          previewEl.src = dataUrl;
          previewEl.hidden = false;
        }
        onReady(dataUrl, hash, audit);
        G.playSfx('pop');
        return;
      }

      let hash = '';
      if (GD && typeof GD.computeFingerprints === 'function') {
        try {
          const fp = await GD.computeFingerprints(dataUrl);
          hash = fp.dHash || fp.sha256 || '';
        } catch (_) {}
      }
      if (previewEl) {
        previewEl.src = dataUrl;
        previewEl.hidden = false;
      }
      onReady(dataUrl, hash, null);
      G.playSfx('pop');
    };
    reader.readAsDataURL(file);
  }

  function collectAllTreePhotoHashes() {
    if (!TR) return [];
    const hashes = [];
    (TR.getRealTrees() || []).forEach((t) => {
      if (t.photoHash) hashes.push(t.photoHash);
      (t.checkIns || []).forEach((c) => { if (c.photoHash) hashes.push(c.photoHash); });
    });
    return hashes;
  }

  function renderRealTrees() {
    if (!TR || !$('realTreesList')) return;
    const list = TR.getRealTrees();
    if (!list.length) {
      $('realTreesList').innerHTML = `<div class="rt-empty-box">
        <strong>🌱 No real-world tree planted yet!</strong><br/>
        Tap <strong>Plant Real Tree (+100 XP)</strong> above, pin its spot once, and check in monthly as it grows tall!
      </div>`;
      return;
    }
    $('realTreesList').innerHTML = list.map((t) => `
      <div class="rt-item-card">
        <div class="rt-item-top">
          <div>
            <strong>${t.species.split(' ')[0]} ${t.name}</strong>
            <span>${t.species} • 📍 ${t.area} • Planted ${t.plantedDate}</span>
            <span style="display:block;margin-top:2px;color:var(--primary)">📏 ${t.currentHeightCm} cm • 🗓️ ${t.monthsTracked} month(s) tracked • ⭐ ${t.totalXpEarned} XP earned</span>
          </div>
          <button type="button" class="btn ${t.checkedThisMonth ? 'btn-secondary' : 'btn-primary'} btn-sm" data-rt-checkin="${t.id}" ${t.checkedThisMonth ? 'disabled' : ''}>
            ${t.checkedThisMonth ? `✅ Done (${t.nextDueDays}d)` : '📍 Monthly Check-In'}
          </button>
        </div>
        <div class="rt-timeline">
          ${(t.checkIns || []).map((c) => `
            <div class="rt-month-chip">
              ${c.photoUrl ? `<img src="${c.photoUrl}" alt="Month ${c.monthNum}" draggable="false" />` : `<div class="rt-month-placeholder">🌱</div>`}
              <strong>Month ${c.monthNum}</strong>
              <span>${c.heightCm} cm ${c.deltaCm > 0 ? `(+${c.deltaCm}↑)` : ''}</span>
              <span class="rt-gps-badge ${c.gpsStatus === 'nearby' ? 'nearby' : ''}">
                ${c.gpsStatus === 'verified' ? `📍 Verified` : `⚠️ ${TR.formatDist(c.distMeters)}`}
              </span>
              <small style="color:var(--text-muted)">+${c.xpEarned} XP</small>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    $('realTreesList').querySelectorAll('[data-rt-checkin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tree = list.find((x) => x.id === btn.dataset.rtCheckin);
        if (!tree) return;
        ciActiveTreeId = tree.id;
        ciPendingLoc = null;
        ciPendingPhoto = '';
        ciPendingHash = '';
        state.ciPendingAudit = null;
        if ($('ciModalTitle')) $('ciModalTitle').textContent = `📍 Monthly Check-In: ${tree.name}`;
        if ($('ciModalSub')) $('ciModalSub').textContent = `Last height: ${tree.currentHeightCm} cm • Visit within 500 m for points!`;
        if ($('ciHeightInput')) $('ciHeightInput').value = String(tree.currentHeightCm + 5);
        if ($('ciGpsStatus')) $('ciGpsStatus').textContent = 'Tap button to verify your spot';
        if ($('ciPreviewImg')) $('ciPreviewImg').hidden = true;
        if ($('ciAuditBanner')) $('ciAuditBanner').hidden = true;
        if ($('ciErrorMsg')) $('ciErrorMsg').hidden = true;
        if ($('checkInTreeModal')) $('checkInTreeModal').hidden = false;
      });
    });
  }

  // Plant Real-World Tree Modal events
  if ($('openPlantTreeBtn')) {
    $('openPlantTreeBtn').addEventListener('click', () => {
      rtPendingLoc = null;
      rtPendingPhoto = '';
      rtPendingHash = '';
      state.rtPendingAudit = null;
      if ($('rtNameInput')) $('rtNameInput').value = '';
      if ($('rtAreaInput')) $('rtAreaInput').value = '';
      if ($('rtHeightInput')) $('rtHeightInput').value = '35';
      if ($('rtGpsStatus')) $('rtGpsStatus').textContent = 'Required to verify monthly visits';
      if ($('rtPreviewImg')) $('rtPreviewImg').hidden = true;
      if ($('rtAuditBanner')) $('rtAuditBanner').hidden = true;
      if ($('plantTreeModal')) $('plantTreeModal').hidden = false;
    });
  }
  if ($('closePlantTreeBtn')) $('closePlantTreeBtn').addEventListener('click', () => { $('plantTreeModal').hidden = true; });
  if ($('cancelPlantTreeBtn')) $('cancelPlantTreeBtn').addEventListener('click', () => { $('plantTreeModal').hidden = true; });
  if ($('rtPinGpsBtn')) {
    $('rtPinGpsBtn').addEventListener('click', () => {
      captureLiveGps($('rtGpsStatus'), (loc) => {
        rtPendingLoc = loc;
        $('rtGpsStatus').textContent = `✅ Spot pinned! (±${loc.acc}m accuracy)`;
        G.playSfx('win');
      });
    });
  }
  ['rtCameraInput', 'rtUploadInput'].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        e.target.value = '';
        handleTreeFile(
          f,
          $('rtPreviewImg'),
          $('rtAuditBanner'),
          collectAllTreePhotoHashes(),
          (url, hash, audit) => { rtPendingPhoto = url; rtPendingHash = hash; state.rtPendingAudit = audit; },
          (audit) => { rtPendingPhoto = ''; rtPendingHash = ''; state.rtPendingAudit = audit || null; }
        );
      });
    }
  });
  if ($('submitPlantTreeBtn')) {
    $('submitPlantTreeBtn').addEventListener('click', () => {
      if (!TR) return;
      if (!rtPendingPhoto || (state.rtPendingAudit && !state.rtPendingAudit.ok)) {
        G.playSfx('roast');
        showToast((state.rtPendingAudit && state.rtPendingAudit.blockedReason) || '🌱 Please capture a clear real tree photo that passes 2-Pass Audit!');
        return;
      }
      const res = TR.plantRealTree({
        name: $('rtNameInput').value,
        species: $('rtSpeciesSelect').value,
        area: $('rtAreaInput').value,
        heightCm: Number($('rtHeightInput').value || 35),
        photoUrl: rtPendingPhoto,
        photoHash: rtPendingHash,
        loc: rtPendingLoc
      });
      if (!res.ok) {
        G.playSfx('roast');
        showToast(res.error);
        return;
      }
      if (GD && state.rtPendingAudit && state.rtPendingAudit.fp) {
        GD.recordSubmission({
          fp: state.rtPendingAudit.fp,
          label: `Tree: ${res.tree.name} (${res.tree.species})`,
          itemId: 'tree_' + res.tree.id,
          scale: 'macro',
          mode: 'tree',
          engine: (state.rtPendingAudit.pass2 && state.rtPendingAudit.pass2.engine) || 'photo-audit-v2',
          confidence: 100,
          loc: rtPendingLoc,
          area: $('rtAreaInput').value.trim() || ''
        });
      }
      $('plantTreeModal').hidden = true;
      grantXp(res.xpReward, 'cleanup', $('openPlantTreeBtn'));
      if (AU) AU.logEvent('REAL_TREE_PLANTED', 'ECO', `Planted real tree "${res.tree.name}" (${res.tree.species})`);
      G.playSfx('congrats');
      triggerConfetti(42);
      renderTreeCard();
      renderRealTrees();
      showToast(`🌱 "${res.tree.name}" pinned! +${res.xpReward} XP & +${res.creditsReward} Tree Credits!`);
    });
  }

  // Monthly Check-In Modal events
  if ($('closeCheckInBtn')) $('closeCheckInBtn').addEventListener('click', () => { $('checkInTreeModal').hidden = true; });
  if ($('cancelCheckInBtn')) $('cancelCheckInBtn').addEventListener('click', () => { $('checkInTreeModal').hidden = true; });
  if ($('ciGpsBtn')) {
    $('ciGpsBtn').addEventListener('click', () => {
      captureLiveGps($('ciGpsStatus'), (loc) => {
        ciPendingLoc = loc;
        const tree = TR ? TR.getRealTrees().find((x) => x.id === ciActiveTreeId) : null;
        if (tree) {
          const d = TR.haversineMeters(tree.pin.lat, tree.pin.lng, loc.lat, loc.lng);
          $('ciGpsStatus').textContent = d <= TR.VERIFIED_RADIUS_M
            ? `✅ Verified same spot! (${TR.formatDist(d)} away)`
            : d <= TR.NEARBY_RADIUS_M
              ? `⚠️ Nearby spot (${TR.formatDist(d)} away — partial bonus)`
              : `❌ Too far (${TR.formatDist(d)} away — visit your tree!)`;
        } else {
          $('ciGpsStatus').textContent = `✅ Location ready (±${loc.acc}m)`;
        }
        G.playSfx('pop');
      });
    });
  }
  if ($('ciSelfieInput')) {
    $('ciSelfieInput').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f || !window.SG_TREE_VERIFY) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const res = await window.SG_TREE_VERIFY.verifyOwnerSelfie(reader.result);
        ciSelfieVerified = Boolean(res.ok);
        if ($('ciSelfieStatus')) {
          $('ciSelfieStatus').textContent = res.ok ? `✅ ${res.reason}` : `🚫 ${res.reason}`;
          $('ciSelfieStatus').style.color = res.ok ? '#1E8449' : '#C0392B';
        }
        G.playSfx(res.ok ? 'win' : 'roast');
        if (!res.ok) showToast(`🚫 ${res.reason}`);
      };
      reader.readAsDataURL(f);
    });
  }

  ['ciCameraInput', 'ciUploadInput'].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        e.target.value = '';
        handleTreeFile(
          f,
          $('ciPreviewImg'),
          $('ciAuditBanner'),
          collectAllTreePhotoHashes(),
          (url, hash, audit) => { ciPendingPhoto = url; ciPendingHash = hash; state.ciPendingAudit = audit; if ($('ciErrorMsg')) $('ciErrorMsg').hidden = true; },
          (audit) => { ciPendingPhoto = ''; ciPendingHash = ''; state.ciPendingAudit = audit || null; }
        );
      });
    }
  });
  if ($('submitCheckInBtn')) {
    $('submitCheckInBtn').addEventListener('click', () => {
      if (!TR || !ciActiveTreeId) return;
      if (!ciPendingPhoto || (state.ciPendingAudit && !state.ciPendingAudit.ok)) {
        const msg = (state.ciPendingAudit && state.ciPendingAudit.blockedReason) || '🌱 Please take a fresh real tree photo that passes 2-Pass Audit!';
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = msg;
          $('ciErrorMsg').hidden = false;
        }
        showToast(msg);
        return;
      }
      if (window.SG_TREE_VERIFY && !ciSelfieVerified) {
        const msg = '🤳 Owner Selfie match required! Tap "Verify Owner Selfie (Required)" first.';
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = msg;
          $('ciErrorMsg').hidden = false;
        }
        showToast(msg);
        return;
      }
      const res = TR.addMonthlyCheckIn({
        treeId: ciActiveTreeId,
        heightCm: Number($('ciHeightInput').value || 0),
        health: $('ciHealthSelect').value,
        photoUrl: ciPendingPhoto,
        photoHash: ciPendingHash,
        loc: ciPendingLoc
      });
      if (!res.ok) {
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = res.error;
          $('ciErrorMsg').hidden = false;
        }
        showToast(res.error);
        return;
      }
      if (GD && state.ciPendingAudit && state.ciPendingAudit.fp) {
        GD.recordSubmission({
          fp: state.ciPendingAudit.fp,
          label: `Tree Month ${res.record.monthNum}: ${res.tree.name}`,
          itemId: 'tree_ci_' + res.tree.id + '_' + res.record.monthNum,
          scale: 'macro',
          mode: 'tree',
          engine: (state.ciPendingAudit.pass2 && state.ciPendingAudit.pass2.engine) || 'photo-audit-v2',
          confidence: 100,
          loc: ciPendingLoc,
          area: res.tree.area || ''
        });
      }
      $('checkInTreeModal').hidden = true;
      grantXp(res.xpReward, 'cleanup', $('openPlantTreeBtn'));
      if (AU) AU.logEvent('REAL_TREE_CHECKIN', 'ECO', `Month ${res.record.monthNum} check-in for "${res.tree.name}" (${res.record.heightCm} cm, ${TR.formatDist(res.distMeters)})`);
      G.playSfx('congrats');
      triggerConfetti(38);
      renderTreeCard();
      renderRealTrees();
      showToast(res.unlockedNewTree
        ? `🌺 Rare Tree Unlocked: ${res.unlockedNewTree.icon} ${res.unlockedNewTree.name}! (+${res.xpReward} XP)`
        : `📍 Month ${res.record.monthNum} verified! +${res.xpReward} XP & +${res.creditsReward} Tree Credits!`);
    });
  }

  // ========================================================
  // v23: Fun & Tree Eligibility Gate
  // Requires: (1) Daily Login Today, (2) 1 Make/Reuse/Clean-Up Today,
  //           (3) 1 Buy or Sell in Market, (4) Lv.3+ OR Score >= 280
  // ========================================================
  const MIN_FUN_LEVEL = 3;
  const MIN_FUN_SCORE = 280;

  function checkFunTreeAccess() {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    const daily = S ? S.getDailyStatus() : { missions: [] };
    const scanM = daily.missions.find((m) => m.id === 'scan');
    const cleanM = daily.missions.find((m) => m.id === 'cleanup');
    const madeToday = Boolean((scanM && scanM.progress > 0) || (cleanM && cleanM.progress > 0));
    const ordersCount = MK ? (MK.getOrders() || []).length : 0;
    const myListingsCount = MK ? (MK.getPosts('all') || []).filter((p) => p.isMine).length : 0;
    const hasBuyOrSell = (ordersCount + myListingsCount) > 0;
    const lvInfo = G.getScoreLevelInfo ? G.getScoreLevelInfo() : { curr: { level: 1 } };
    const currLevel = (lvInfo && lvInfo.curr && lvInfo.curr.level) || 1;
    const currScore = (G.getData && G.getData().score) || 0;
    const meetsScoreLevel = currLevel >= MIN_FUN_LEVEL || currScore >= MIN_FUN_SCORE;

    const checks = [
      { id: 'login', ok: loggedIn, title: '🔐 Daily Login Today', detail: loggedIn ? 'Signed in today!' : 'Login is compulsory every day', cta: 'Sign In', action: () => { if (typeof syncAuthGate === 'function') syncAuthGate(false); } },
      { id: 'make', ok: madeToday, title: '🛠️ Make / Scan 1 Item Today', detail: madeToday ? 'Daily activity completed!' : 'Scan a reuse build or post a Live Clean-Up', cta: 'Scan & Make', action: () => switchView('home') },
      { id: 'market', ok: hasBuyOrSell, title: '🛒 Buy or Sell 1 Item', detail: hasBuyOrSell ? `${ordersCount} bought • ${myListingsCount} listed` : 'Reserve or post 1 creation in 360° Market', cta: 'Open Market', action: () => switchView('market') },
      { id: 'score', ok: meetsScoreLevel, title: `⭐ Reach Lv.${MIN_FUN_LEVEL} or ${MIN_FUN_SCORE}+ Score`, detail: `Current: Lv.${currLevel} • ${currScore} pts`, cta: 'Earn Score', action: () => switchView('social') }
    ];
    const doneCount = checks.filter((c) => c.ok).length;
    return {
      allowed: doneCount === checks.length,
      doneCount,
      total: checks.length,
      currLevel,
      currScore,
      checks
    };
  }

  function renderFunAndTree() {
    const gate = $('funLockGate');
    const content = $('funUnlockedContent');
    if (!gate || !content) return;
    const access = checkFunTreeAccess();

    if (!access.allowed) {
      stopQcTimer();
      gate.hidden = false;
      content.hidden = true;
      const pct = Math.round((access.doneCount / access.total) * 100);
      if ($('funUnlockBar')) $('funUnlockBar').style.width = `${pct}%`;
      if ($('funUnlockPct')) $('funUnlockPct').textContent = `${access.doneCount} / ${access.total} Done`;
      if ($('funLockChecklist')) {
        $('funLockChecklist').innerHTML = access.checks.map((c) => `
          <div class="fun-lock-item ${c.ok ? 'done' : ''}">
            <div>
              <strong>${c.ok ? '✅' : '🔒'} ${c.title}</strong>
              <small>${c.detail}</small>
            </div>
            ${c.ok ? '' : `<button type="button" class="btn btn-primary btn-sm" data-fun-unlock="${c.id}">${c.cta}</button>`}
          </div>
        `).join('');
        $('funLockChecklist').querySelectorAll('[data-fun-unlock]').forEach((btn) => {
          const item = access.checks.find((x) => x.id === btn.dataset.funUnlock);
          if (item) btn.addEventListener('click', item.action);
        });
      }
      return;
    }

    gate.hidden = true;
    content.hidden = false;
    if ($('funAccessPill')) {
      $('funAccessPill').textContent = `👑 VIP Unlocked • Lv.${access.currLevel} • ${access.currScore.toLocaleString('en-IN')} pts`;
    }
    renderTreeCard();
    renderRealTrees();
    renderFunZone();
  }

  // Init
  syncAuthHeader();
  syncPlansHeader();
  applyI18N();
  syncAuthGate(false);
})();
