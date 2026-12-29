/* ScrapGenius — Live Edge, Fold & Alignment Guide (v65)
 * On-device Sobel edge detection & framing/lighting coach (₹0 cost, works offline).
 * Gives real-time Red / Amber / Green guidance for paper folds, DIY outlines & craft proofs.
 */
(function () {
  'use strict';

  let rafId = null;
  let activeVideo = null;
  let activeCanvas = null;

  const COPY = {
    tanglish: {
      dark: 'Light kammiya irukku — bright place-la kaattunga.',
      flat: 'Edges theliva therila — background contrast nalla irukkura idathula vaiyunga.',
      moveIn: 'Konjam kitta (close-up) kaattunga — edges crisp-aa irukkanum.',
      good: 'Super alignment! Edges crisp-aa detect aagudhu ✅',
      great: 'Perfect Edge Lock! Photo edukkalaam / next fold pannunga 🟢'
    },
    tamil: {
      dark: 'வெளிச்சம் குறைவாக உள்ளது — நல்ல வெளிச்சமான இடத்தில் காட்டுங்க.',
      flat: 'விளிம்புகள் தெளிவாக இல்லை — contrast உள்ள பின்னணியில் வையுங்கள்.',
      moveIn: 'கொஞ்சம் அருகில் காட்டுங்க — edges தெளிவாக தெரியணும்.',
      good: 'நல்ல alignment! விளிம்புகள் தெளிவாக தெரிகின்றன ✅',
      great: 'Perfect Edge Lock! போட்டோ எடுக்கலாம் / அடுத்த மடிப்பு செய்யுங்க 🟢'
    },
    en: {
      dark: 'Lighting is too low — move to a brighter spot.',
      flat: 'Edges are weak — place the item on a contrasting background.',
      moveIn: 'Move slightly closer so the edges fill the guide frame.',
      good: 'Good alignment! Edges detected clearly ✅',
      great: 'Perfect Edge Lock! Ready to capture / proceed to next fold 🟢'
    }
  };

  function getLang() {
    try {
      const l = localStorage.getItem('sg_lang') || 'tanglish';
      return COPY[l] ? l : 'tanglish';
    } catch (_) {
      return 'tanglish';
    }
  }

  /**
   * Analyze a canvas/video frame using fast grayscale Sobel edge magnitude
   * on a downscaled 160×120 buffer for 60fps-friendly mobile performance.
   */
  function analyzeFrame(sourceEl) {
    if (!sourceEl) return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };
    const w = 160;
    const h = 120;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const ctx = off.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };

    try {
      ctx.drawImage(sourceEl, 0, 0, w, h);
    } catch (_) {
      return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };
    }

    const img = ctx.getImageData(0, 0, w, h).data;
    const gray = new Float32Array(w * h);
    let lumSum = 0;

    for (let i = 0; i < w * h; i++) {
      const idx = i * 4;
      const g = 0.299 * img[idx] + 0.587 * img[idx + 1] + 0.114 * img[idx + 2];
      gray[i] = g;
      lumSum += g;
    }

    const avgLum = lumSum / (w * h);
    let strongEdges = 0;
    let centerEdges = 0;
    let totalCenter = 0;

    const x0 = Math.floor(w * 0.18);
    const x1 = Math.floor(w * 0.82);
    const y0 = Math.floor(h * 0.18);
    const y1 = Math.floor(h * 0.82);

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const gx =
          -gray[i - w - 1] + gray[i - w + 1] +
          -2 * gray[i - 1] + 2 * gray[i + 1] +
          -gray[i + w - 1] + gray[i + w + 1];
        const gy =
          -gray[i - w - 1] - 2 * gray[i - w] - gray[i - w + 1] +
          gray[i + w - 1] + 2 * gray[i + w] + gray[i + w + 1];
        const mag = Math.sqrt(gx * gx + gy * gy);
        const inCenter = x >= x0 && x <= x1 && y >= y0 && y <= y1;
        if (inCenter) totalCenter++;
        if (mag > 85) {
          strongEdges++;
          if (inCenter) centerEdges++;
        }
      }
    }

    const centerDensity = totalCenter ? centerEdges / totalCenter : 0;
    const edgeScore = Math.min(100, Math.round(centerDensity * 480));
    const c = COPY[getLang()];

    if (avgLum < 42) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'red', tip: c.dark };
    }
    if (edgeScore < 18) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'red', tip: c.flat };
    }
    if (edgeScore < 42) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'amber', tip: c.moveIn };
    }
    if (edgeScore < 68) {
      return { ok: true, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'green', tip: c.good };
    }
    return { ok: true, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'green', tip: c.great };
  }

  /**
   * Draw a crisp translucent alignment box + corner markers over a live camera canvas.
   */
  function drawGuideOverlay(canvasEl, result, labelText) {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    const w = canvasEl.width;
    const h = canvasEl.height;
    ctx.clearRect(0, 0, w, h);

    const color = result.status === 'green'
      ? '#22C55E'
      : result.status === 'amber'
        ? '#F59E0B'
        : '#EF4444';

    const px = Math.round(w * 0.14);
    const py = Math.round(h * 0.14);
    const bw = w - px * 2;
    const bh = h - py * 2;
    const corner = Math.max(18, Math.round(Math.min(bw, bh) * 0.14));

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(px, py, bw, bh);
    ctx.setLineDash([]);

    // Solid corner brackets
    ctx.lineWidth = 5;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(px, py + corner); ctx.lineTo(px, py); ctx.lineTo(px + corner, py);
    // Top-right
    ctx.moveTo(px + bw - corner, py); ctx.lineTo(px + bw, py); ctx.lineTo(px + bw, py + corner);
    // Bottom-left
    ctx.moveTo(px, py + bh - corner); ctx.lineTo(px, py + bh); ctx.lineTo(px + corner, py + bh);
    // Bottom-right
    ctx.moveTo(px + bw - corner, py + bh); ctx.lineTo(px + bw, py + bh); ctx.lineTo(px + bw, py + bh - corner);
    ctx.stroke();

    // Small status pill at top
    const text = labelText || `Edge Match: ${result.score}%`;
    ctx.font = 'bold 13px system-ui, sans-serif';
    const tw = ctx.measureText(text).width + 18;
    const bx = Math.round((w - tw) / 2);
    const by = Math.max(10, py - 30);
    ctx.fillStyle = 'rgba(12, 20, 17, 0.78)';
    ctx.fillRect(bx, by, tw, 24);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, by + 12);
  }

  function stopLiveGuide() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (activeCanvas) {
      const ctx = activeCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);
    }
    activeVideo = null;
    activeCanvas = null;
  }

  function startLiveGuide(videoEl, canvasEl, onResult) {
    stopLiveGuide();
    if (!videoEl || !canvasEl) return;
    activeVideo = videoEl;
    activeCanvas = canvasEl;
    let lastTick = 0;

    function tick(ts) {
      if (!activeVideo || !activeCanvas) return;
      if (ts - lastTick > 220 && activeVideo.readyState >= 2) {
        lastTick = ts;
        const r = analyzeFrame(activeVideo);
        drawGuideOverlay(activeCanvas, r);
        if (typeof onResult === 'function') onResult(r);
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  /**
   * Call the backend Multimodal Vision API when online; fall back cleanly to on-device edge score.
   */
  async function analyzeWithBackend(imageDataUrl, context = {}) {
    const base = (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      const res = await fetch(`${base}/api/vision/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageDataUrl,
          goal: context.goal || '',
          step: context.step || '',
          lang: getLang()
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.ok) return await res.json();
    } catch (_) {}
    return { ok: false, mode: 'offline-fallback', tip: COPY[getLang()].good };
  }

  window.SG_EDGE_GUIDE = {
    analyzeFrame,
    drawGuideOverlay,
    startLiveGuide,
    stopLiveGuide,
    analyzeWithBackend
  };
})();
