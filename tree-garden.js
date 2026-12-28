// ScrapGenius — My Living Eco Tree, Daily Tree Routine Tasks & Rare Tree Credits
window.SG_TREE = (function () {
  const TREE_KEY = 'scrapgenius_eco_tree_v1';

  const TREE_TASKS = [
    { id: 'water', icon: '💧', growth: 15, xp: 25, label: 'Water My Tree', hint: 'Do 1 daily check-in or Fun riddle!' },
    { id: 'sun', icon: '☀️', growth: 15, xp: 20, label: 'Give Sunlight', hint: 'Read or share 1 smart eco idea!' },
    { id: 'compost', icon: '🌱', growth: 25, xp: 45, label: 'Feed Compost', hint: 'Reuse kitchen waste or scan scrap!' },
    { id: 'clear', icon: '🛡️', growth: 20, xp: 35, label: 'Clean Ground', hint: 'Keep surroundings plastic-free today!' }
  ];

  // Rare Tree Credits earned as your daily routine grows your tree!
  const RARE_TREES = [
    { id: 'banyan', minGrowth: 1200, icon: '🌸', name: 'Sacred Banyan Legend', rarity: 'Diamond Credit', color: '#1F87B8' },
    { id: 'sandal', minGrowth: 820, icon: '🌺', name: 'Red Sandalwood', rarity: 'Ruby Rare Credit', color: '#C0392B' },
    { id: 'konnai', minGrowth: 520, icon: '🌼', name: 'Golden Konnai', rarity: 'Gold Tree Credit', color: '#C87F0B' },
    { id: 'peepal', minGrowth: 280, icon: '🌳', name: 'Peepal Oxygen Hero', rarity: 'Silver Tree Credit', color: '#5D6D7E' },
    { id: 'palm', minGrowth: 120, icon: '🌴', name: 'Coconut Eco Palm', rarity: 'Uncommon Credit', color: '#1F7A54' },
    { id: 'neem', minGrowth: 0, icon: '🌿', name: 'Neem Sapling', rarity: 'Starter Credit', color: '#2FA370' }
  ];

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      treeName: 'My Green Buddy',
      growth: 0,
      credits: 0,
      streak: 1,
      totalDays: 1,
      lastDay: todayStr(),
      todayDate: todayStr(),
      todayDone: {}
    };
  }

  let st = defaultState();
  try {
    const raw = JSON.parse(localStorage.getItem(TREE_KEY) || 'null');
    if (raw && typeof raw === 'object') st = Object.assign(defaultState(), raw);
  } catch (_) {}

  function ensureToday() {
    const today = todayStr();
    if (st.todayDate !== today) {
      const prev = new Date(st.todayDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      st.streak = diffDays === 1 ? (st.streak || 1) + 1 : 1;
      st.totalDays = (st.totalDays || 1) + 1;
      st.todayDate = today;
      st.todayDone = {};
      persist();
    }
  }

  function persist() {
    try { localStorage.setItem(TREE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getRareTreeCredit(growth = st.growth) {
    const g = Number(growth || 0);
    return RARE_TREES.find((t) => g >= t.minGrowth) || RARE_TREES[RARE_TREES.length - 1];
  }

  function getStage(growth = st.growth) {
    if (growth >= 820) return { idx: 5, name: 'Flowering Rare Tree', emoji: '🌸', next: 1200 };
    if (growth >= 520) return { idx: 4, name: 'Golden Eco Tree', emoji: '🌼', next: 820 };
    if (growth >= 280) return { idx: 3, name: 'Lush Shade Tree', emoji: '🌳', next: 520 };
    if (growth >= 120) return { idx: 2, name: 'Strong Young Tree', emoji: '🌴', next: 280 };
    if (growth >= 35) return { idx: 1, name: 'Growing Sprout', emoji: '🌿', next: 120 };
    return { idx: 0, name: 'Fresh Planted Seed', emoji: '🌰', next: 35 };
  }

  function completeTask(taskId) {
    ensureToday();
    const task = TREE_TASKS.find((t) => t.id === taskId);
    if (!task) return { ok: false, error: 'Task not found' };
    if (st.todayDone[taskId]) return { ok: false, alreadyDone: true };

    st.todayDone[taskId] = true;
    const bonusStreak = st.streak >= 7 ? 10 : st.streak >= 3 ? 5 : 0;
    const gainedGrowth = task.growth + bonusStreak;
    const prevCredit = getRareTreeCredit(st.growth);
    st.growth = (st.growth || 0) + gainedGrowth;
    st.credits = (st.credits || 0) + task.growth;
    const newCredit = getRareTreeCredit(st.growth);

    const allDone = TREE_TASKS.every((t) => Boolean(st.todayDone[t.id]));
    let allBonus = 0;
    if (allDone && !st.todayDone.__allBonus) {
      st.todayDone.__allBonus = true;
      allBonus = 50;
      st.credits += 30;
      st.growth += 25;
    }

    persist();
    return {
      ok: true,
      task,
      gainedGrowth,
      xpReward: task.xp + allBonus,
      allDone,
      allBonus,
      unlockedNewTree: newCredit.id !== prevCredit.id ? newCredit : null,
      state: getStatus()
    };
  }

  function renameTree(name) {
    const clean = String(name || '').trim().replace(/[<>]/g, '').slice(0, 28);
    if (!clean) return false;
    st.treeName = clean;
    persist();
    return true;
  }

  function getStatus() {
    ensureToday();
    const stage = getStage(st.growth);
    const credit = getRareTreeCredit(st.growth);
    const nextTree = RARE_TREES.slice().reverse().find((t) => t.minGrowth > st.growth) || null;
    return {
      ...st,
      stage,
      credit,
      nextTree,
      tasks: TREE_TASKS.map((t) => ({ ...t, done: Boolean(st.todayDone[t.id]) })),
      doneCount: TREE_TASKS.filter((t) => Boolean(st.todayDone[t.id])).length,
      totalTasks: TREE_TASKS.length
    };
  }

  function getTreeSvg(growth = st.growth) {
    const stage = getStage(growth);
    const canopyScale = 0.5 + stage.idx * 0.14;
    const trunkH = 38 + stage.idx * 12;
    const leafColors = ['#58D68D', '#2ECC71', '#1F7A54', '#27AE60', '#F4D03F', '#F1948A'];
    const mainLeaf = leafColors[stage.idx] || '#2ECC71';
    const subLeaf = stage.idx >= 4 ? '#2ECC71' : '#1F7A54';
    const flowers = stage.idx >= 4
      ? `<circle cx="98" cy="68" r="5" fill="#FFE082"/><circle cx="132" cy="54" r="5" fill="#FFAB91"/><circle cx="116" cy="40" r="4.5" fill="#FFF59D"/><circle cx="145" cy="76" r="4.5" fill="#FFE082"/><circle cx="88" cy="84" r="4" fill="#F48FB1"/>`
      : '';
    return `<svg viewBox="0 0 240 190" class="eco-tree-svg" role="img" aria-label="${stage.name}">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#DFF7EC"/>
          <stop offset="100%" stop-color="#FFFDF3"/>
        </linearGradient>
      </defs>
      <rect width="240" height="190" rx="20" fill="url(#skyGrad)"/>
      <circle cx="196" cy="36" r="18" fill="#FFD54F" opacity="0.88"/>
      <ellipse cx="120" cy="166" rx="76" ry="18" fill="#8D6E63"/>
      <ellipse cx="120" cy="162" rx="68" ry="12" fill="#5D4037"/>
      ${stage.idx === 0
        ? `<ellipse cx="120" cy="154" rx="10" ry="7" fill="#A16A2E"/><path d="M120 148 Q124 136 130 134" stroke="#2ECC71" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<rect x="${120 - (6 + stage.idx)}" y="${162 - trunkH}" width="${12 + stage.idx * 2}" height="${trunkH}" rx="6" fill="#6D4C41"/>
           <g transform="translate(120, ${160 - trunkH}) scale(${canopyScale.toFixed(2)}) translate(-120, -82)">
             <circle cx="94" cy="84" r="34" fill="${subLeaf}"/>
             <circle cx="146" cy="84" r="34" fill="${subLeaf}"/>
             <circle cx="120" cy="58" r="42" fill="${mainLeaf}"/>
             ${flowers}
           </g>`
      }
      <text x="120" y="183" text-anchor="middle" font-size="11" font-weight="800" fill="#155A3D">${stage.emoji} ${stage.name}</text>
    </svg>`;
  }

  // ========================================================
  // v21: Real-World Tree Monthly GPS Growth Tracker
  // ========================================================
  const REAL_TREES_KEY = 'scrapgenius_real_trees_v1';
  const VERIFIED_RADIUS_M = 150;
  const NEARBY_RADIUS_M = 500;
  const SPECIES_LIST = [
    '🌿 Neem', '🥭 Mango', '🌴 Coconut', '🌳 Peepal',
    '🌸 Banyan', '🌳 Tamarind', '🍐 Guava', '🌺 Gulmohar', '🌱 Other Native'
  ];

  let realTrees = [];
  try {
    const rawR = JSON.parse(localStorage.getItem(REAL_TREES_KEY) || '[]');
    if (Array.isArray(rawR)) realTrees = rawR;
  } catch (_) {}

  function persistReal() {
    try { localStorage.setItem(REAL_TREES_KEY, JSON.stringify(realTrees)); } catch (_) {}
  }

  function currentMonthKey(dateObj = new Date()) {
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function formatDist(m) {
    if (m === null || m === undefined || Number.isNaN(m)) return 'GPS N/A';
    if (m < 1000) return `${m} m`;
    return `${(m / 1000).toFixed(2)} km`;
  }

  function daysUntilNextMonth(lastCheckMs) {
    if (!lastCheckMs) return 0;
    const nextDue = lastCheckMs + 30 * 86400000;
    return Math.max(0, Math.ceil((nextDue - Date.now()) / 86400000));
  }

  function plantRealTree({ name, species, area, heightCm, photoUrl, photoHash, loc }) {
    const cleanName = String(name || '').trim().replace(/[<>]/g, '').slice(0, 40);
    if (!cleanName) return { ok: false, error: 'Please give your real tree a name!' };
    if (!loc || typeof loc.lat !== 'number' || typeof loc.lng !== 'number') {
      return { ok: false, error: 'Please capture your tree’s GPS location pin first!' };
    }
    const nowMs = Date.now();
    const hCm = Math.max(5, Math.min(2000, Math.round(Number(heightCm || 25))));
    const mKey = currentMonthKey(new Date(nowMs));
    const id = 'rt_' + nowMs.toString(36);
    const entry = {
      id,
      name: cleanName,
      species: String(species || '🌿 Neem').slice(0, 30),
      area: String(area || 'My Planting Spot').trim().replace(/[<>]/g, '').slice(0, 50),
      plantedAt: nowMs,
      plantedDate: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      pin: { lat: Number(loc.lat.toFixed(6)), lng: Number(loc.lng.toFixed(6)), acc: Math.round(loc.acc || 0) },
      currentHeightCm: hCm,
      lastMonthKey: mKey,
      lastCheckMs: nowMs,
      totalXpEarned: 100,
      checkIns: [
        {
          monthNum: 1,
          monthKey: mKey,
          dateStr: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          heightCm: hCm,
          deltaCm: 0,
          health: 'Planted Fresh',
          distMeters: 0,
          gpsStatus: 'verified',
          photoUrl: photoUrl || '',
          photoHash: photoHash || '',
          xpEarned: 100,
          creditsEarned: 40
        }
      ]
    };
    realTrees.unshift(entry);
    if (realTrees.length > 20) realTrees = realTrees.slice(0, 20);
    // Boost virtual Living Eco Tree too!
    st.growth = (st.growth || 0) + 50;
    st.credits = (st.credits || 0) + 40;
    persist();
    persistReal();
    return { ok: true, tree: entry, xpReward: 100, creditsReward: 40 };
  }

  function addMonthlyCheckIn({ treeId, heightCm, health, photoUrl, photoHash, loc }) {
    const idx = realTrees.findIndex((t) => t.id === treeId);
    if (idx < 0) return { ok: false, error: 'Tree not found.' };
    const tree = realTrees[idx];
    const nowMs = Date.now();
    const mKey = currentMonthKey(new Date(nowMs));

    // Enforce once-per-month check-in rule
    if (tree.lastMonthKey === mKey) {
      const waitDays = daysUntilNextMonth(tree.lastCheckMs);
      return {
        ok: false,
        alreadyThisMonth: true,
        error: `This month’s check-in is already done! Next check-in opens next month (~${waitDays || 1} day(s)).`
      };
    }

    if (!loc || typeof loc.lat !== 'number' || typeof loc.lng !== 'number') {
      return { ok: false, error: 'Please capture your current GPS location at the tree!' };
    }

    // Check duplicate photo against previous check-ins
    if (photoHash && tree.checkIns.some((c) => c.photoHash && c.photoHash === photoHash)) {
      return { ok: false, duplicate: true, error: 'That looks like an older photo of this tree! Please take a fresh photo this month.' };
    }

    // Haversine GPS distance verification against planted pin
    const dist = haversineMeters(tree.pin.lat, tree.pin.lng, loc.lat, loc.lng);
    let gpsStatus = 'verified';
    let locXp = 80;
    let locCredits = 40;
    let growthBoost = 45;
    if (dist <= VERIFIED_RADIUS_M) {
      gpsStatus = 'verified';
    } else if (dist <= NEARBY_RADIUS_M) {
      gpsStatus = 'nearby';
      locXp = 45;
      locCredits = 20;
      growthBoost = 25;
    } else {
      return {
        ok: false,
        tooFar: true,
        distMeters: dist,
        error: `You are ${formatDist(dist)} away from "${tree.name}". Visit your planted spot (within 500 m) to earn monthly points!`
      };
    }

    const newH = Math.max(5, Math.min(2500, Math.round(Number(heightCm || tree.currentHeightCm))));
    const deltaCm = Math.max(0, newH - (tree.currentHeightCm || 0));
    const growthBonusXp = Math.min(60, deltaCm * 2);
    const totalXp = locXp + growthBonusXp;
    const totalCredits = locCredits + Math.min(30, Math.round(deltaCm / 2));

    const prevCredit = getRareTreeCredit(st.growth);
    const record = {
      monthNum: tree.checkIns.length + 1,
      monthKey: mKey,
      dateStr: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      heightCm: newH,
      deltaCm,
      health: String(health || 'Thriving').slice(0, 30),
      distMeters: dist,
      gpsStatus,
      photoUrl: photoUrl || '',
      photoHash: photoHash || '',
      xpEarned: totalXp,
      creditsEarned: totalCredits
    };
    tree.checkIns.push(record);
    if (tree.checkIns.length > 36) tree.checkIns = tree.checkIns.slice(-36);
    tree.currentHeightCm = Math.max(tree.currentHeightCm || 0, newH);
    tree.lastMonthKey = mKey;
    tree.lastCheckMs = nowMs;
    tree.totalXpEarned = (tree.totalXpEarned || 0) + totalXp;

    st.growth = (st.growth || 0) + growthBoost + Math.min(40, deltaCm);
    st.credits = (st.credits || 0) + totalCredits;
    const newCredit = getRareTreeCredit(st.growth);

    persist();
    persistReal();
    return {
      ok: true,
      tree,
      record,
      xpReward: totalXp,
      creditsReward: totalCredits,
      distMeters: dist,
      gpsStatus,
      unlockedNewTree: newCredit.id !== prevCredit.id ? newCredit : null
    };
  }

  function getRealTrees() {
    const mKey = currentMonthKey();
    return realTrees.map((t) => ({
      ...t,
      checkedThisMonth: t.lastMonthKey === mKey,
      nextDueDays: t.lastMonthKey === mKey ? daysUntilNextMonth(t.lastCheckMs) : 0,
      monthsTracked: (t.checkIns || []).length
    }));
  }

  return {
    RARE_TREES,
    TREE_TASKS,
    SPECIES_LIST,
    VERIFIED_RADIUS_M,
    NEARBY_RADIUS_M,
    getStatus,
    getRareTreeCredit,
    getStage,
    completeTask,
    renameTree,
    getTreeSvg,
    haversineMeters,
    formatDist,
    plantRealTree,
    addMonthlyCheckIn,
    getRealTrees
  };
})();
