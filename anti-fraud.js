// ScrapGenius — Anti-Duplicate Photo Guard, GPS Location Tagging & Local Analytics
// Computes perceptual dHash + SHA-256 to block duplicate daily photo uploads,
// tracks optional user-consented GPS locations, and exports clean CSV/JSON datasets.

window.SG_GUARD = (function () {
  const GUARD_KEY = 'scrapgenius_guard_v1';

  const defaultStore = () => ({
    entries: [],       // Verified unique submissions
    blockedCount: 0,   // Total duplicate attempts prevented
    sameDayBlocked: 0, // Same-day duplicate attempts prevented
    locationOptIn: false
  });

  let store = defaultStore();
  try {
    const raw = JSON.parse(localStorage.getItem(GUARD_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      store = Object.assign(defaultStore(), raw);
      if (!Array.isArray(store.entries)) store.entries = [];
    }
  } catch (_) {}

  function save() {
    try { localStorage.setItem(GUARD_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function todayKey(ts = Date.now()) {
    return new Date(ts).toISOString().slice(0, 10);
  }

  function hammingDist(hex1, hex2) {
    if (!hex1 || !hex2 || hex1.length !== hex2.length) return 64;
    let dist = 0;
    for (let i = 0; i < hex1.length; i++) {
      let x = parseInt(hex1[i], 16) ^ parseInt(hex2[i], 16);
      while (x) { dist += x & 1; x >>= 1; }
    }
    return dist;
  }

  function computeDHashFromImage(img) {
    const cv = document.createElement('canvas');
    cv.width = 9;
    cv.height = 8;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0, 9, 8);
    const px = ctx.getImageData(0, 0, 9, 8).data;
    let bits = '';
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const i1 = (y * 9 + x) * 4;
        const i2 = (y * 9 + x + 1) * 4;
        const g1 = px[i1] * 0.299 + px[i1 + 1] * 0.587 + px[i1 + 2] * 0.114;
        const g2 = px[i2] * 0.299 + px[i2 + 1] * 0.587 + px[i2 + 2] * 0.114;
        bits += g1 > g2 ? '1' : '0';
      }
    }
    let hex = '';
    for (let i = 0; i < 64; i += 4) {
      hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
    }
    return hex;
  }

  function fallbackHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += Math.max(1, Math.floor(str.length / 2000))) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  async function computeSha256(dataUrl) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const enc = new TextEncoder().encode(String(dataUrl || ''));
        const buf = await crypto.subtle.digest('SHA-256', enc);
        return Array.from(new Uint8Array(buf)).slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    return fallbackHash(String(dataUrl || ''));
  }

  function computeFingerprints(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) { resolve({ dHash: '', sha256: '' }); return; }
      const img = new Image();
      img.onload = async () => {
        try {
          const dHash = computeDHashFromImage(img);
          const sha256 = await computeSha256(dataUrl);
          resolve({ dHash, sha256 });
        } catch (_) {
          resolve({ dHash: '', sha256: await computeSha256(dataUrl) });
        }
      };
      img.onerror = async () => resolve({ dHash: '', sha256: await computeSha256(dataUrl) });
      img.src = dataUrl;
    });
  }

  async function checkDuplicate(dataUrl, mode = 'scan') {
    const fp = await computeFingerprints(dataUrl);
    if (!fp.dHash && !fp.sha256) return { isDuplicate: false, sameDay: false, match: null, fp };

    const today = todayKey();
    let bestMatch = null;
    let bestDist = 64;

    for (let i = store.entries.length - 1; i >= 0; i--) {
      const e = store.entries[i];
      const exactSha = fp.sha256 && e.sha256 && fp.sha256 === e.sha256;
      const dist = (fp.dHash && e.dHash) ? hammingDist(fp.dHash, e.dHash) : 64;
      if (exactSha || dist <= 6) {
        if (exactSha || dist < bestDist) {
          bestDist = exactSha ? 0 : dist;
          bestMatch = e;
          if (exactSha && e.day === today) break;
        }
      }
    }

    if (bestMatch) {
      const sameDay = bestMatch.day === today;
      return {
        isDuplicate: true,
        sameDay,
        distance: bestDist,
        match: bestMatch,
        fp,
        mode
      };
    }

    return { isDuplicate: false, sameDay: false, distance: 64, match: null, fp, mode };
  }

  function recordBlocked(sameDay) {
    store.blockedCount += 1;
    if (sameDay) store.sameDayBlocked += 1;
    save();
  }

  function haversineMeters(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function requestLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('GPS not supported on this device/browser'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          store.locationOptIn = true;
          save();
          resolve({
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
            accuracy: Math.round(pos.coords.accuracy || 0),
            capturedAt: Date.now()
          });
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }

  function checkNearbyRepeat(loc, windowMs = 5 * 60 * 1000, minMeters = 15) {
    if (!loc) return null;
    const now = Date.now();
    for (let i = store.entries.length - 1; i >= 0; i--) {
      const e = store.entries[i];
      if (!e.loc || now - e.ts > windowMs) continue;
      const dist = haversineMeters(loc.lat, loc.lng, e.loc.lat, e.loc.lng);
      if (dist <= minMeters) return { entry: e, meters: dist };
    }
    return null;
  }

  function recordSubmission(payload) {
    const ts = Date.now();
    const entry = {
      id: ts.toString(36) + Math.random().toString(36).slice(2, 5),
      ts,
      day: todayKey(ts),
      timeStr: new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      dateStr: new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      dHash: (payload.fp && payload.fp.dHash) || payload.dHash || '',
      sha256: (payload.fp && payload.fp.sha256) || payload.sha256 || '',
      label: payload.label || 'Unknown item',
      itemId: payload.itemId || '',
      scale: payload.scale || 'micro',
      mode: payload.mode || 'scan', // scan | cleanup
      engine: payload.engine || 'offline',
      confidence: Number(payload.confidence || 0),
      loc: payload.loc || null,
      area: payload.area || ''
    };
    store.entries.push(entry);
    if (store.entries.length > 250) store.entries = store.entries.slice(-250);
    save();
    return entry;
  }

  function getAnalytics() {
    const today = todayKey();
    const byLabel = {};
    let locsCount = 0;
    let todayCount = 0;
    let cleanupCount = 0;

    store.entries.forEach((e) => {
      const k = e.label || 'Unknown';
      byLabel[k] = (byLabel[k] || 0) + 1;
      if (e.loc) locsCount += 1;
      if (e.day === today) todayCount += 1;
      if (e.mode === 'cleanup') cleanupCount += 1;
    });

    const topLabels = Object.entries(byLabel)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([label, count]) => ({ label, count }));

    return {
      totalVerified: store.entries.length,
      todayCount,
      cleanupCount,
      duplicatesBlocked: store.blockedCount,
      sameDayBlocked: store.sameDayBlocked,
      locationsTracked: locsCount,
      topLabels,
      recent: store.entries.slice(-8).reverse(),
      locationOptIn: store.locationOptIn
    };
  }

  function exportJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      note: 'Local device analytics log (unique verified photos & optional GPS tags)',
      analytics: getAnalytics(),
      entries: store.entries
    }, null, 2);
  }

  function exportCsv() {
    const header = ['id', 'date', 'time', 'mode', 'label', 'scale', 'confidence', 'engine', 'lat', 'lng', 'accuracy_m', 'area', 'dHash'];
    const rows = store.entries.map((e) => [
      e.id, e.day, e.timeStr, e.mode,
      `"${String(e.label || '').replace(/"/g, '""')}"`,
      e.scale, e.confidence, `"${e.engine}"`,
      e.loc ? e.loc.lat : '', e.loc ? e.loc.lng : '', e.loc ? e.loc.accuracy : '',
      `"${String(e.area || '').replace(/"/g, '""')}"`,
      e.dHash
    ].join(','));
    return [header.join(','), ...rows].join('\n');
  }

  return {
    computeFingerprints,
    hammingDist,
    checkDuplicate,
    recordBlocked,
    requestLocation,
    checkNearbyRepeat,
    recordSubmission,
    getAnalytics,
    exportJson,
    exportCsv
  };
})();
