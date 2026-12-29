/* ScrapGenius — Online Fresh Fun Source (v64)
 * Pulls fresh, non-repeating Jokes, Riddles & Photo Guess challenges from free public APIs
 * with automatic safe-mode filtering, seen-history deduplication, and offline fallback.
 */
(function () {
  'use strict';

  const SEEN_KEY = 'sg_fun_seen_v1';
  const MAX_SEEN = 80;

  function loadSeen() {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (_) { return []; }
  }

  function markSeen(id) {
    if (!id) return;
    const list = loadSeen().filter((x) => x !== id);
    list.unshift(id);
    if (list.length > MAX_SEEN) list.length = MAX_SEEN;
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function isSeen(id) {
    return loadSeen().includes(id);
  }

  async function fetchWithTimeout(url, ms = 5500) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchFreshJoke(fallbackFn) {
    try {
      const d = await fetchWithTimeout('https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart');
      const id = 'joke-' + d.id;
      if (d && d.setup && d.delivery && !isSeen(id)) {
        markSeen(id);
        return { source: 'online', setup: d.setup, punchline: d.delivery, id };
      }
    } catch (_) {}
    try {
      const d2 = await fetchWithTimeout('https://official-joke-api.appspot.com/random_joke');
      const id2 = 'ojoke-' + d2.id;
      if (d2 && d2.setup && d2.punchline && !isSeen(id2)) {
        markSeen(id2);
        return { source: 'online', setup: d2.setup, punchline: d2.punchline, id: id2 };
      }
    } catch (_) {}
    return typeof fallbackFn === 'function' ? fallbackFn() : null;
  }

  async function fetchFreshRiddle(fallbackFn) {
    try {
      const d = await fetchWithTimeout('https://riddles-api.vercel.app/random');
      const id = 'riddle-' + String(d.riddle || '').slice(0, 24);
      if (d && d.riddle && d.answer && !isSeen(id)) {
        markSeen(id);
        return { source: 'online', question: d.riddle, answer: d.answer, id };
      }
    } catch (_) {}
    return typeof fallbackFn === 'function' ? fallbackFn() : null;
  }

  function getFreshPhotoUrl(seedTag) {
    const salt = (seedTag || 'eco') + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 9999);
    return `https://picsum.photos/seed/${encodeURIComponent(salt)}/640/420`;
  }

  function clearHistory() {
    try { localStorage.removeItem(SEEN_KEY); } catch (_) {}
  }

  window.SG_FUN_ONLINE = {
    fetchFreshJoke,
    fetchFreshRiddle,
    getFreshPhotoUrl,
    clearHistory
  };
})();
