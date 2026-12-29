// ScrapGenius — Level-Gated Extra Trees & Mandatory Owner Selfie Face-Match Verifier (v34)
// Enforces:
//   1. Extra Rare Trees unlock strictly by Level + Developer-fixed price (routed via SG_PRICING + SG_PAY_GUARD)
//   2. Real-World Tree uploads require mandatory Owner Selfie (registers private local signature on first upload,
//      then verifies same user on every monthly check-in before accepting photo or XP).
window.SG_TREE_VERIFY = (function () {
  const PRICES_KEY = 'scrapgenius_tree_prices_v1';
  const OWNED_KEY = 'scrapgenius_owned_trees_v1';
  const SELFIE_KEY = 'scrapgenius_owner_selfie_v1';
  const MATCH_THRESHOLD = 0.80;

  const DEFAULT_EXTRA_TREES = [
    { id: 'palm', icon: '🌴', name: 'Coastal Palm', minLevel: 5, priceInr: 199.00 },
    { id: 'peepal', icon: '🌳', name: 'Sacred Peepal', minLevel: 9, priceInr: 299.00 },
    { id: 'konnai', icon: '🌼', name: 'Golden Konnai', minLevel: 14, priceInr: 449.00 },
    { id: 'sandal', icon: '🪵', name: 'Red Sandalwood', minLevel: 19, priceInr: 699.00 },
    { id: 'banyan', icon: '🏛️', name: 'Banyan Legend', minLevel: 24, priceInr: 999.00 }
  ];

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getCatalog() {
    const customPrices = safeParse(localStorage.getItem(PRICES_KEY), {});
    return DEFAULT_EXTRA_TREES.map((t) => ({
      ...t,
      priceInr: customPrices[t.id] !== undefined ? Number(customPrices[t.id]) : t.priceInr
    }));
  }

  function setTreePrice(treeId, priceInr) {
    const map = safeParse(localStorage.getItem(PRICES_KEY), {});
    map[treeId] = Math.max(150, Math.round(Number(priceInr || 150) * 100) / 100);
    try { localStorage.setItem(PRICES_KEY, JSON.stringify(map)); } catch (_) {}
    return getCatalog();
  }

  function getOwnedTrees() {
    return safeParse(localStorage.getItem(OWNED_KEY), []);
  }

  function purchaseExtraTree(treeId, userLevel, buyer = 'user') {
    const tree = getCatalog().find((t) => t.id === treeId);
    if (!tree) return { ok: false, error: 'Tree not found.' };
    if (getOwnedTrees().includes(treeId)) return { ok: false, error: 'You already own this tree!' };
    if (Number(userLevel || 1) < tree.minLevel) {
      return { ok: false, error: `Reach Lv.${tree.minLevel} to unlock ${tree.icon} ${tree.name}!` };
    }
    const PR = window.SG_PRICING;
    const PG = window.SG_PAY_GUARD;
    let settlement = null;
    if (PR) {
      settlement = PR.calculateSettlement({ itemPriceInr: tree.priceInr, isGreen: true, title: tree.name, courierSize: 'small', paymentMethod: 'upi' });
      if (PG) {
        const g = PG.guardPayment({ buyer, seller: 'ScrapGenius-Dev', itemPriceInr: tree.priceInr, settlement });
        if (!g.ok) return { ok: false, error: g.error };
        PG.markEscrowHeld(g.idempotencyKey, 'TREE-' + tree.id.toUpperCase(), settlement.buyerTotalInr);
      }
    }
    const owned = getOwnedTrees();
    owned.push(treeId);
    try { localStorage.setItem(OWNED_KEY, JSON.stringify(owned)); } catch (_) {}
    return { ok: true, tree, settlement };
  }

  // Lightweight deterministic 8x8 center portrait luminance signature (private on-device)
  function computeSignatureFromArray(gray64) {
    const norm = Math.sqrt(gray64.reduce((s, v) => s + v * v, 0)) || 1;
    return gray64.map((v) => v / norm);
  }

  function cosineSimilarity(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length || !a.length) return 0;
    let dot = 0;
    let na = 0;
    let nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    return dot / ((Math.sqrt(na) * Math.sqrt(nb)) || 1);
  }

  function computeFaceSignature(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof document === 'undefined') {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = 8;
          cv.height = 8;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          const cw = Math.round(img.width * 0.65);
          const ch = Math.round(img.height * 0.65);
          const sx = Math.round((img.width - cw) / 2);
          const sy = Math.round((img.height - ch) / 2);
          ctx.drawImage(img, sx, sy, cw, ch, 0, 0, 8, 8);
          const px = ctx.getImageData(0, 0, 8, 8).data;
          const gray = [];
          for (let i = 0; i < 64; i++) {
            gray.push(0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]);
          }
          resolve(computeSignatureFromArray(gray));
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  function getSavedSelfie() {
    return safeParse(localStorage.getItem(SELFIE_KEY), null);
  }

  function hasOwnerSelfie() {
    const s = getSavedSelfie();
    return Boolean(s && Array.isArray(s.sig) && s.sig.length === 64);
  }

  async function registerOwnerSelfie(dataUrl, precomputedSig = null) {
    const sig = precomputedSig || await computeFaceSignature(dataUrl);
    if (!sig) return { ok: false, error: 'Could not read selfie clearly. Please retake in bright light!' };
    const rec = { registeredAt: new Date().toISOString(), sig };
    try { localStorage.setItem(SELFIE_KEY, JSON.stringify(rec)); } catch (_) {}
    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent('OWNER_SELFIE_SET', 'Private owner selfie reference registered for real-world tree verification.');
    }
    return { ok: true, registeredAt: rec.registeredAt };
  }

  async function verifyOwnerSelfie(dataUrl, precomputedSig = null) {
    const saved = getSavedSelfie();
    if (!saved || !Array.isArray(saved.sig)) {
      return { ok: false, reason: 'No registered owner selfie found — please register your first selfie.' };
    }
    const sig = precomputedSig || await computeFaceSignature(dataUrl);
    if (!sig) return { ok: false, reason: 'Selfie unclear — retake clearly in bright light!' };
    const sim = cosineSimilarity(saved.sig, sig);
    const pct = Math.round(sim * 100);
    const matched = sim >= MATCH_THRESHOLD;
    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent(
        matched ? 'FACE_MATCH_PASS' : 'FACE_MATCH_BLOCK',
        `Owner selfie check: ${pct}% match (${matched ? 'VERIFIED' : 'BLOCKED — mismatch'}).`
      );
    }
    return {
      ok: matched,
      similarityPct: pct,
      reason: matched
        ? `Same owner verified (${pct}% match)!`
        : `Selfie does not match the registered tree owner (${pct}% match). Upload blocked!`
    };
  }

  return {
    MATCH_THRESHOLD,
    getCatalog,
    setTreePrice,
    getOwnedTrees,
    purchaseExtraTree,
    hasOwnerSelfie,
    registerOwnerSelfie,
    verifyOwnerSelfie,
    computeFaceSignature,
    computeSignatureFromArray,
    cosineSimilarity
  };
})();
