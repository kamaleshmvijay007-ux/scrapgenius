// ScrapGenius — Non-Repeating Scheduled Showcase Engine (Login Gate)
// Shows most-liked & most-shared eco creations with selling temptation,
// rotating on a time-slot schedule with a persistent zero-repeat shuffle queue.
window.SG_SHOWCASE = (function () {
  const QUEUE_KEY = 'scrapgenius_showcase_queue_v1';
  const ROTATE_MS = 6000;

  const SLOTS = [
    { key: 'morning', start: 5, end: 11, badge: '🌅', label: 'Morning Makers', tag: 'Fresh picks for buyers' },
    { key: 'midday', start: 11, end: 17, badge: '☀️', label: 'Midday Hot Deals', tag: 'Top liked & shared now' },
    { key: 'evening', start: 17, end: 22, badge: '🌆', label: 'Evening Trending', tag: 'Prime auction preview' },
    { key: 'night', start: 22, end: 5, badge: '🌙', label: 'Night Artisan Picks', tag: 'Rare handmade drops' }
  ];

  function loadJson(key, fb) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fb : v;
    } catch (_) {
      return fb;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getScheduleInfo(dateObj = new Date()) {
    const h = dateObj.getHours();
    let active = SLOTS[3];
    for (const s of SLOTS) {
      if (s.start < s.end ? (h >= s.start && h < s.end) : (h >= s.start || h < s.end)) {
        active = s;
        break;
      }
    }
    const nextHour = active.end;
    const minsToNext = ((nextHour - h + 24) % 24) * 60 - dateObj.getMinutes();
    const hrsLeft = Math.floor(Math.max(0, minsToNext) / 60);
    const mLeft = Math.max(0, minsToNext) % 60;
    return {
      slotKey: active.key,
      badge: active.badge,
      label: active.label,
      tag: active.tag,
      nextLabel: `${hrsLeft}h ${String(mLeft).padStart(2, '0')}m`,
      rotateSec: ROTATE_MS / 1000
    };
  }

  // Fisher-Yates shuffle that avoids placing avoidId at index 0
  function shuffleNoFirstRepeat(ids, avoidId) {
    const arr = ids.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.length > 1 && avoidId && arr[0] === avoidId) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    return arr;
  }

  function getDeck() {
    if (window.SG_MARKET && typeof window.SG_MARKET.getTrendingShowcase === 'function') {
      return window.SG_MARKET.getTrendingShowcase();
    }
    return [];
  }

  function ensureState(deck) {
    const ids = deck.map((x) => x.id);
    const validSet = new Set(ids);
    let st = loadJson(QUEUE_KEY, null);
    if (!st || !Array.isArray(st.remainingIds)) {
      st = {
        cycle: 1,
        lastShownId: null,
        currentId: null,
        seenIds: [],
        remainingIds: shuffleNoFirstRepeat(ids, null),
        historyIds: [],
        slotKey: getScheduleInfo().slotKey
      };
    }

    // Filter out removed IDs & add any newly posted user creations
    st.remainingIds = st.remainingIds.filter((id) => validSet.has(id));
    st.seenIds = (st.seenIds || []).filter((id) => validSet.has(id));
    st.historyIds = (st.historyIds || []).filter((id) => validSet.has(id));
    const known = new Set([...st.remainingIds, ...st.seenIds, st.currentId].filter(Boolean));
    ids.forEach((id) => {
      if (!known.has(id)) st.remainingIds.unshift(id);
    });

    // If schedule slot changed, gently reshuffle unseen items for fresh vibe
    const nowSlot = getScheduleInfo().slotKey;
    if (st.slotKey && st.slotKey !== nowSlot && st.remainingIds.length > 1) {
      st.slotKey = nowSlot;
      st.remainingIds = shuffleNoFirstRepeat(st.remainingIds, st.lastShownId);
    }

    // Top-level refill if empty
    if (ids.length && !st.currentId && !st.remainingIds.length) {
      st.cycle = (st.cycle || 1) + 1;
      st.seenIds = [];
      st.remainingIds = shuffleNoFirstRepeat(ids, st.lastShownId);
    }

    saveJson(QUEUE_KEY, st);
    return st;
  }

  function pickById(deck, id) {
    return deck.find((x) => x.id === id) || deck[0] || null;
  }

  function advance(forceFresh = true) {
    const deck = getDeck();
    if (!deck.length) return { item: null, meta: { index: 0, total: 0, cycle: 1, schedule: getScheduleInfo(), upNext: [] } };
    const st = ensureState(deck);
    const ids = deck.map((x) => x.id);

    if (!st.currentId || forceFresh) {
      if (!st.remainingIds.length) {
        st.cycle = (st.cycle || 1) + 1;
        st.seenIds = [];
        st.remainingIds = shuffleNoFirstRepeat(ids, st.lastShownId || st.currentId);
      }
      const nextId = st.remainingIds.shift();
      if (st.currentId && !st.seenIds.includes(st.currentId)) {
        st.seenIds.push(st.currentId);
      }
      st.currentId = nextId;
      st.lastShownId = nextId;
      st.historyIds = [nextId, ...(st.historyIds || []).filter((h) => h !== nextId)].slice(0, 8);
      saveJson(QUEUE_KEY, st);
    }

    return buildPayload(deck, st);
  }

  function prev() {
    const deck = getDeck();
    if (!deck.length) return advance(false);
    const st = ensureState(deck);
    if (st.historyIds && st.historyIds.length > 1) {
      const current = st.historyIds.shift();
      if (current && !st.remainingIds.includes(current)) {
        st.remainingIds.unshift(current);
      }
      st.currentId = st.historyIds[0];
      st.lastShownId = st.currentId;
      saveJson(QUEUE_KEY, st);
      return buildPayload(deck, st);
    }
    return buildPayload(deck, st);
  }

  function getCurrent() {
    const deck = getDeck();
    if (!deck.length) return { item: null, meta: { index: 0, total: 0, cycle: 1, schedule: getScheduleInfo(), upNext: [] } };
    const st = ensureState(deck);
    if (!st.currentId || !deck.some((x) => x.id === st.currentId)) {
      return advance(true);
    }
    return buildPayload(deck, st);
  }

  function buildPayload(deck, st) {
    const item = pickById(deck, st.currentId);
    const shownCount = Math.min(deck.length, (st.seenIds ? st.seenIds.length : 0) + (item ? 1 : 0));
    const upNext = st.remainingIds
      .slice(0, 3)
      .map((id) => pickById(deck, id))
      .filter(Boolean)
      .filter((x) => !item || x.id !== item.id);
    const rankIdx = deck.findIndex((x) => item && x.id === item.id);
    return {
      item,
      meta: {
        index: shownCount,
        total: deck.length,
        remaining: st.remainingIds.length,
        cycle: st.cycle || 1,
        rank: rankIdx >= 0 ? rankIdx + 1 : 1,
        schedule: getScheduleInfo(),
        upNext,
        noRepeatActive: true
      }
    };
  }

  function resetCycle() {
    try { localStorage.removeItem(QUEUE_KEY); } catch (_) {}
    return advance(true);
  }

  return {
    ROTATE_MS,
    getScheduleInfo,
    getCurrent,
    next: () => advance(true),
    prev,
    resetCycle
  };
})();
