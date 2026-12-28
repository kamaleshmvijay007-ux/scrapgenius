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

  return {
    RARE_TREES,
    TREE_TASKS,
    getStatus,
    getRareTreeCredit,
    getStage,
    completeTask,
    renameTree,
    getTreeSvg
  };
})();
