// ScrapGenius — App-Wide AI Monitor (Permission-First Governance)
// Monitors users, payment flow, score progress, eco accountability, and security events.
// STRICT RULE: AI Monitor NEVER executes actions automatically. Every recommended action
// waits in the Pending Approval Queue until the Developer explicitly clicks Approve or Reject.
window.SG_MONITOR = (function () {
  const STORE_KEY = 'scrapgenius_ai_monitor_v1';
  const FREEZE_KEY = 'scrapgenius_dev_frozen_users_v1';

  const DEFAULT_STORE = {
    lastScanAt: null,
    totalScans: 0,
    proposals: [], // { id, createdAt, category, severity, title, detail, recommendedAction, targetUser, status: 'PENDING'|'APPROVED'|'REJECTED', decidedAt, note }
    decisions: []  // { id, proposalId, title, decision, at }
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function loadStore() {
    const parsed = safeParse(localStorage.getItem(STORE_KEY), null);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_STORE, proposals: [], decisions: [] };
    return {
      lastScanAt: parsed.lastScanAt || null,
      totalScans: Number(parsed.totalScans || 0),
      proposals: Array.isArray(parsed.proposals) ? parsed.proposals : [],
      decisions: Array.isArray(parsed.decisions) ? parsed.decisions : []
    };
  }

  function saveStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (_) {}
  }

  function getFrozenUsers() {
    return safeParse(localStorage.getItem(FREEZE_KEY), {});
  }

  function setUserFrozen(emailOrId, frozen, reason = '') {
    const map = getFrozenUsers();
    if (frozen) {
      map[String(emailOrId).toLowerCase()] = { frozen: true, reason: reason || 'Developer hold', at: new Date().toISOString() };
    } else {
      delete map[String(emailOrId).toLowerCase()];
    }
    try { localStorage.setItem(FREEZE_KEY, JSON.stringify(map)); } catch (_) {}
    return map;
  }

  function isUserFrozen(emailOrId) {
    const map = getFrozenUsers();
    return Boolean(map[String(emailOrId || '').toLowerCase()]);
  }

  // Pull real live data across all ScrapGenius modules on this device
  function collectSnapshot() {
    const authStore = safeParse(localStorage.getItem('scrapgenius_auth_v1'), { users: [], currentEmail: null, auditLog: [] });
    const gameStore = safeParse(localStorage.getItem('scrapgenius_game_v2'), { xp: 0, score: 0, streak: 1, skills: {} });
    const saves = safeParse(localStorage.getItem('scrapgenius_saves_v1'), []);
    const billingStore = safeParse(localStorage.getItem('scrapgenius_billing_v1'), { plan: 'free', history: [] });
    const guardStore = safeParse(localStorage.getItem('scrapgenius_guard_v1'), { entries: [], blockedDupCount: 0, sameDayBlocked: 0 });
    const marketStore = safeParse(localStorage.getItem('scrapgenius_market_v1'), { posts: [], orders: [], auction: null });
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [], treeCredits: 0, streak: 0 });

    const users = Array.isArray(authStore.users) ? authStore.users : [];
    const auditLog = Array.isArray(authStore.auditLog) ? authStore.auditLog : [];
    const guardEntries = Array.isArray(guardStore.entries) ? guardStore.entries : [];
    const orders = Array.isArray(marketStore.orders) ? marketStore.orders : [];
    const posts = Array.isArray(marketStore.posts) ? marketStore.posts : [];
    const realTrees = Array.isArray(treeStore.realTrees) ? treeStore.realTrees : [];

    const score = Number(gameStore.score || 0);
    const xp = Number(gameStore.xp || 0);
    const level = Math.min(25, Math.max(1, Math.floor(Math.sqrt(xp / 40)) + 1));

    const securityEvents = auditLog.filter((e) => e.category === 'SECURITY');
    const authEvents = auditLog.filter((e) => e.category === 'AUTH');
    const ecoEvents = auditLog.filter((e) => e.category === 'ECO');

    // Plan summary
    const planCounts = { free: 0, pro: 0, master: 0 };
    if (users.length === 0) {
      planCounts.free = 1;
    } else {
      users.forEach((u) => {
        const p = (u.plan || billingStore.plan || 'free').toLowerCase();
        if (planCounts[p] !== undefined) planCounts[p] += 1;
        else planCounts.free += 1;
      });
    }
    const estMrrInr = planCounts.pro * 99 + planCounts.master * 249;
    const orderVolumeInr = orders.reduce((acc, o) => acc + Number(o.priceInr || o.amount || 0), 0);

    // Eco Accountability (same formula as SG_AUTH for developer-only visibility)
    const scansCount = guardEntries.filter((e) => e.mode === 'scan').length;
    const cleanupCount = guardEntries.filter((e) => e.mode === 'cleanup').length;
    const dupBlocked = Number(guardStore.blockedDupCount || 0);
    const acctScore = Math.max(0, Math.min(100,
      40 + Math.min(25, scansCount * 2) + Math.min(25, cleanupCount * 10) + Math.min(10, saves.length * 2) - dupBlocked * 5
    ));

    return {
      timestamp: new Date().toISOString(),
      users,
      currentEmail: authStore.currentEmail || null,
      frozenUsers: getFrozenUsers(),
      auditLog,
      securityEvents,
      authEvents,
      ecoEvents,
      score,
      xp,
      level,
      streak: Number(gameStore.streak || 1),
      skills: gameStore.skills || {},
      savesCount: Array.isArray(saves) ? saves.length : 0,
      activePlan: billingStore.plan || 'free',
      billingHistory: Array.isArray(billingStore.history) ? billingStore.history : [],
      planCounts,
      estMrrInr,
      orders,
      orderVolumeInr,
      postsCount: posts.length,
      scansCount,
      cleanupCount,
      dupBlocked,
      sameDayBlocked: Number(guardStore.sameDayBlocked || 0),
      acctScore,
      realTreesCount: realTrees.length,
      treeCredits: Number(treeStore.treeCredits || 0)
    };
  }

  function makeProposal(store, spec) {
    // Avoid duplicating an already-pending proposal with same title
    const exists = store.proposals.some((p) => p.status === 'PENDING' && p.title === spec.title);
    if (exists) return null;
    const prop = {
      id: 'AIM-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(100 + Math.random() * 899),
      createdAt: new Date().toISOString(),
      category: spec.category, // 'USER' | 'PAYMENT' | 'SCORE' | 'SECURITY' | 'ECO'
      severity: spec.severity, // 'LOW' | 'MEDIUM' | 'HIGH'
      title: spec.title,
      detail: spec.detail,
      recommendedAction: spec.recommendedAction,
      actionType: spec.actionType || 'REVIEW_ONLY',
      targetUser: spec.targetUser || 'All / Active User',
      status: 'PENDING',
      decidedAt: null,
      note: ''
    };
    store.proposals.unshift(prop);
    return prop;
  }

  // Run full AI Monitor scan — generates proposals ONLY, never auto-acts!
  function runFullScan() {
    const snap = collectSnapshot();
    const store = loadStore();
    store.lastScanAt = snap.timestamp;
    store.totalScans += 1;

    const added = [];
    // 1. Score spike monitoring
    if (snap.score >= 5000 && snap.scansCount < 10) {
      const p = makeProposal(store, {
        category: 'SCORE',
        severity: 'HIGH',
        title: `Unusual Score-to-Scan Ratio (${snap.score} pts / ${snap.scansCount} scans)`,
        detail: `Score is ${snap.score} at Lv.${snap.level}, while verified scans logged are ${snap.scansCount}. Check for rapid score jump before rewarding paid perks.`,
        recommendedAction: 'Place score bonus reward under Developer review (no auto-change made).',
        actionType: 'FLAG_SCORE_REVIEW',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 2. Duplicate photo abuse monitoring
    if (snap.dupBlocked >= 2) {
      const p = makeProposal(store, {
        category: 'SECURITY',
        severity: snap.dupBlocked >= 5 ? 'HIGH' : 'MEDIUM',
        title: `Repeated Duplicate Photo Attempts (${snap.dupBlocked} blocked)`,
        detail: `${snap.dupBlocked} duplicate uploads were blocked (${snap.sameDayBlocked} same-day). Consider issuing a warning or temporary upload cooldown.`,
        recommendedAction: 'Send gentle warning & monitor next 24h uploads.',
        actionType: 'WARN_DUPLICATE',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 3. Payment / Plan gate monitoring
    if (snap.level >= 6 && snap.activePlan === 'free') {
      const p = makeProposal(store, {
        category: 'PAYMENT',
        severity: 'MEDIUM',
        title: `Free-Tier User Above Lv.5 Limit (Lv.${snap.level})`,
        detail: `User reached Lv.${snap.level} (beyond Free Lv.1–5). Ready for Pro (₹99/mo) upgrade offer with ${snap.acctScore >= 85 ? '60%' : snap.acctScore >= 65 ? '40%' : '20%'} Eco Discount.`,
        recommendedAction: 'Send Pro Upgrade invite (wait for developer permission before locking features).',
        actionType: 'SEND_UPGRADE_OFFER',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 4. Security Shield event spike monitoring
    if (snap.securityEvents.length >= 3) {
      const p = makeProposal(store, {
        category: 'SECURITY',
        severity: 'MEDIUM',
        title: `Screen-Shield Triggers Logged (${snap.securityEvents.length} events)`,
        detail: `Focus-loss / screen-protection shield fired ${snap.securityEvents.length} times. Verify if normal app switching or repeated capture attempts.`,
        recommendedAction: 'Review security audit log entries & mark safe if normal.',
        actionType: 'REVIEW_SECURITY_LOG',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 5. Eco Accountability reward suggestion
    if (snap.acctScore >= 80 && snap.cleanupCount >= 1) {
      const p = makeProposal(store, {
        category: 'ECO',
        severity: 'LOW',
        title: `High Eco Accountability Candidate (${snap.acctScore}/100)`,
        detail: `User has ${snap.cleanupCount} clean-up(s) and ${snap.scansCount} scan(s) with strong eco score (${snap.acctScore}/100).`,
        recommendedAction: 'Approve 60% Eco Hero subscription discount badge.',
        actionType: 'APPROVE_ECO_DISCOUNT',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // Always ensure Developer sees a live baseline health proposal on first scan
    if (store.proposals.length === 0) {
      const p = makeProposal(store, {
        category: 'USER',
        severity: 'LOW',
        title: 'AI Monitor Baseline Active — Ready for Permission Approvals',
        detail: `All systems checked: ${snap.users.length} account(s), ${snap.orders.length} order(s), ${snap.postsCount} market post(s), ${snap.securityEvents.length} security event(s).`,
        recommendedAction: 'Approve baseline monitoring report to lock today\'s snapshot.',
        actionType: 'ACK_BASELINE',
        targetUser: 'Entire App'
      });
      if (p) added.push(p);
    }

    saveStore(store);
    return { snapshot: snap, store, addedCount: added.length };
  }

  function decideProposal(proposalId, decision, note = '') {
    const store = loadStore();
    const prop = store.proposals.find((p) => p.id === proposalId);
    if (!prop || prop.status !== 'PENDING') return { ok: false, error: 'Proposal not found or already decided.' };
    prop.status = decision === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    prop.decidedAt = new Date().toISOString();
    prop.note = note || (prop.status === 'APPROVED' ? 'Approved by Developer' : 'Rejected by Developer');
    store.decisions.unshift({
      id: 'DEC-' + Date.now().toString(36).toUpperCase(),
      proposalId: prop.id,
      title: prop.title,
      decision: prop.status,
      at: prop.decidedAt
    });
    if (store.decisions.length > 50) store.decisions.length = 50;
    saveStore(store);
    return { ok: true, proposal: prop };
  }

  function getStatus() {
    const store = loadStore();
    const pending = store.proposals.filter((p) => p.status === 'PENDING');
    return {
      ...store,
      pendingCount: pending.length,
      approvedCount: store.proposals.filter((p) => p.status === 'APPROVED').length,
      rejectedCount: store.proposals.filter((p) => p.status === 'REJECTED').length
    };
  }

  // ===== v31: Silent 1-Year (365-Day) Pacing Engine & AI Event Log =====
  // User never sees this rule. All pacing & tree-sync decisions are logged strictly to the Developer Console.
  const TIME_KEY = 'scrapgenius_timescale_v1';
  const AI_LOG_KEY = 'scrapgenius_ai_logs_v1';
  const FULL_JOURNEY_DAYS = 365;
  const MAX_LEVEL = 25;
  const MAX_DAILY_XP = 280; // Keeps Lv.25 naturally at ~1 year of steady play

  function loadTimeState() {
    const today = new Date().toISOString().slice(0, 10);
    const s = safeParse(localStorage.getItem(TIME_KEY), null);
    if (!s || !s.startedAt) {
      const fresh = { startedAt: new Date().toISOString(), day: today, dailyXp: 0, heldXp: 0 };
      try { localStorage.setItem(TIME_KEY, JSON.stringify(fresh)); } catch (_) {}
      return fresh;
    }
    if (s.day !== today) {
      s.day = today;
      s.dailyXp = 0;
      try { localStorage.setItem(TIME_KEY, JSON.stringify(s)); } catch (_) {}
    }
    return s;
  }

  function saveTimeState(s) {
    try { localStorage.setItem(TIME_KEY, JSON.stringify(s)); } catch (_) {}
  }

  function logAiEvent(type, message, meta = null) {
    const logs = safeParse(localStorage.getItem(AI_LOG_KEY), []);
    logs.unshift({
      id: 'AIL-' + Date.now().toString(36).toUpperCase(),
      ts: new Date().toISOString(),
      type,
      message,
      meta
    });
    if (logs.length > 200) logs.length = 200;
    try { localStorage.setItem(AI_LOG_KEY, JSON.stringify(logs)); } catch (_) {}
    return logs[0];
  }

  function getAiLogs() {
    return safeParse(localStorage.getItem(AI_LOG_KEY), []);
  }

  function getPaceInfo() {
    const ts = loadTimeState();
    const elapsedMs = Math.max(0, Date.now() - new Date(ts.startedAt).getTime());
    const elapsedDays = Math.floor(elapsedMs / 86400000);
    // Smooth 1-year pacing curve: Lv.1-2 on day 0, +1 allowed level roughly every 15 days, Lv.25 at ~365 days
    const allowedMaxLevel = Math.min(MAX_LEVEL, Math.max(2, Math.floor((elapsedDays / FULL_JOURNEY_DAYS) * (MAX_LEVEL - 2)) + 2));
    const remainingDailyXp = Math.max(0, MAX_DAILY_XP - Number(ts.dailyXp || 0));
    return {
      startedAt: ts.startedAt,
      elapsedDays,
      fullJourneyDays: FULL_JOURNEY_DAYS,
      allowedMaxLevel,
      dailyXp: Number(ts.dailyXp || 0),
      maxDailyXp: MAX_DAILY_XP,
      remainingDailyXp,
      heldXp: Number(ts.heldXp || 0)
    };
  }

  // Called silently before granting XP. Returns { allow, granted, held }
  function evaluateXpGrant(requestedAmount, currentLevel, reason = 'task') {
    const req = Math.max(0, Math.round(Number(requestedAmount || 0)));
    if (req <= 0) return { allow: false, granted: 0, held: 0 };
    const ts = loadTimeState();
    const pace = getPaceInfo();

    // If user already reached current time-window level ceiling, hold extra XP silently
    if (currentLevel > pace.allowedMaxLevel) {
      ts.heldXp = Number(ts.heldXp || 0) + req;
      saveTimeState(ts);
      logAiEvent('PACE_HOLD', `Silent pace cap active: Lv.${currentLevel} > allowed Lv.${pace.allowedMaxLevel} (day ${pace.elapsedDays}/${FULL_JOURNEY_DAYS}). Held ${req} XP for ${reason}.`);
      return { allow: false, granted: 0, held: req };
    }

    if (pace.remainingDailyXp <= 0) {
      ts.heldXp = Number(ts.heldXp || 0) + req;
      saveTimeState(ts);
      logAiEvent('DAILY_CAP', `Daily pace limit (${MAX_DAILY_XP} XP) reached on day ${pace.elapsedDays}. Held ${req} XP for ${reason}.`);
      return { allow: false, granted: 0, held: req };
    }

    const granted = Math.min(req, pace.remainingDailyXp);
    const held = req - granted;
    ts.dailyXp = Number(ts.dailyXp || 0) + granted;
    if (held > 0) ts.heldXp = Number(ts.heldXp || 0) + held;
    saveTimeState(ts);
    logAiEvent('XP_VERIFIED', `Granted ${granted} XP (${reason})${held > 0 ? `, held ${held} XP by pace rule` : ''}. Daily: ${ts.dailyXp}/${MAX_DAILY_XP}.`);
    return { allow: granted > 0, granted, held };
  }

  // Sync check: Digital Eco Tree level vs Real-World Tree tracked months/growth
  function checkTreeSync() {
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [], stage: 1, totalTasks: 0 });
    const realCount = Array.isArray(treeStore.realTrees) ? treeStore.realTrees.length : 0;
    const monthsTracked = (treeStore.realTrees || []).reduce((acc, t) => acc + Number((t.checkIns || []).length || 1), 0);
    const maxDigitalStage = Math.min(6, Math.max(1, realCount > 0 ? Math.min(6, 1 + Math.floor(monthsTracked / 2)) : 1));
    const currentDigitalStage = Number(treeStore.stage || 1);
    const synced = currentDigitalStage <= maxDigitalStage;
    if (!synced) {
      logAiEvent('TREE_SYNC_ALERT', `Digital tree stage (${currentDigitalStage}) ahead of real-world tree growth (${maxDigitalStage}, ${realCount} real tree(s), ${monthsTracked} mo).`);
    }
    return { realCount, monthsTracked, currentDigitalStage, maxDigitalStage, synced };
  }

  return {
    collectSnapshot,
    runFullScan,
    decideProposal,
    getStatus,
    getFrozenUsers,
    setUserFrozen,
    isUserFrozen,
    getPaceInfo,
    evaluateXpGrant,
    checkTreeSync,
    logAiEvent,
    getAiLogs
  };
})();
