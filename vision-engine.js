// ScrapGenius — In-Browser Geometric Vision & Live Camera Guide Engine
// Real Canvas edge detection, bounding box, aspect ratio, tilt, lighting, dominant color & zero-text classification.
// Designed to run offline right in the browser, and seamlessly upgrade with Phase 2 Vision AI / depth models.

window.SG_VISION = (function () {
  const GENIUS_UNLOCKS = [
    { level: 1, name: { tanglish: 'Fun Basics', tamil: 'அடிப்படை', english: 'Fun Basics' }, desc: { tanglish: 'Bounding box, roast & simple steps', tamil: 'அடிப்படை பெட்டி, ரோஸ்ட் & எளிய செய்முறை', english: 'Bounding box, roast & quick steps' } },
    { level: 2, name: { tanglish: 'Geometry Pro', tamil: 'ஜியோமெட்ரி புரோ', english: 'Geometry Pro' }, desc: { tanglish: 'Aspect ratio, symmetry & live cut-lines', tamil: 'விகிதம், சமச்சீர் & வெட்டுக் கோடுகள்', english: 'Aspect ratio, symmetry & live cut-lines' } },
    { level: 3, name: { tanglish: 'Maker Specs', tamil: 'மேக்கர் அளவுகள்', english: 'Maker Specs' }, desc: { tanglish: 'Est. real size (cm/m), area & material palette', tamil: 'அளவு (cm/m), பரப்பளவு & நிறப் பகுப்பாய்வு', english: 'Est. dimensions (cm/m), area & color palette' } },
    { level: 4, name: { tanglish: 'Engineer Notes', tamil: 'இன்ஜினியர் குறிப்பு', english: 'Engineer Notes' }, desc: { tanglish: 'Load/edge tolerance, ₹ ROI & CO₂ impact', tamil: 'வலிமை, ₹ செலவு/சேமிப்பு & CO₂ தாக்கம்', english: 'Tolerance tips, cost breakdown & CO₂ saved' } },
    { level: 5, name: { tanglish: 'Architect Pro', tamil: 'ஆர்க்கிடெக்ட் புரோ', english: 'Architect Pro' }, desc: { tanglish: 'Alignment grid, tilt angle & payback phase', tamil: 'சாய்வு கோணம் & கிரிட் பிளான்', english: 'Tilt angle, alignment grid & phasing' } },
    { level: 6, name: { tanglish: 'Thalaivar Spec', tamil: 'தலைவர் மாஸ்டர்', english: 'Master Spec' }, desc: { tanglish: 'Full pro optimization & technical summary', tamil: 'முழு தொழில்நுட்ப சுருக்கம் & மேம்பாடு', english: 'Full technical sheet & pro optimization' } }
  ];

  // Quick real-world size calibration presets (no typing needed!)
  const SCALE_REFS = {
    auto: { id: 'auto', icon: '✨', label: { tanglish: 'Auto', tamil: 'ஆட்டோ', english: 'Auto' } },
    micro: { id: 'micro', icon: '✋', label: { tanglish: 'Hand / Coin', tamil: 'கை / காசு', english: 'Hand / Coin' } },
    midi: { id: 'midi', icon: '🪑', label: { tanglish: 'Chair / Bike', tamil: 'நாற்காலி', english: 'Chair / Bike' } },
    macro: { id: 'macro', icon: '🚪', label: { tanglish: 'Door / Building', tamil: 'கட்டிடம்', english: 'Door / Building' } }
  };

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function detectMaterialTone(swatches) {
    if (!swatches.length) return 'mixed';
    const top = swatches[0];
    const { h, s, l } = rgbToHsl(top.r, top.g, top.b);
    if (l > 80 && s < 20) return 'paper';
    if (h >= 20 && h <= 45 && s >= 18 && l >= 28 && l <= 74) return 'cardboard_wood';
    if (s < 16 && l >= 35 && l <= 75) return 'concrete_metal';
    if (l < 28) return 'dark_rubber_tech';
    if (h >= 165 && h <= 245 && s >= 25) return 'plastic_denim';
    if (h >= 75 && h <= 160 && s >= 22) return 'eco_outdoor';
    return 'mixed';
  }

  // Analyze an image dataURL or HTMLVideoElement on a fast offscreen canvas
  function analyzeSource(source, refScale = 'auto') {
    const W = 160;
    const H = 120;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(source, 0, 0, W, H);
    const img = ctx.getImageData(0, 0, W, H);
    const px = img.data;

    // 1. Grayscale + brightness + simple Sobel edge energy
    const gray = new Float32Array(W * H);
    let lumSum = 0;
    for (let i = 0; i < W * H; i++) {
      const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[i] = l;
      lumSum += l;
    }
    const avgBrightness = Math.round((lumSum / (W * H)) / 2.55); // 0-100

    let edgeTotal = 0;
    let minX = W, maxX = 0, minY = H, maxY = 0;
    let strongCount = 0;
    let sumGx = 0, sumGy = 0;
    let sumX = 0, sumY = 0;
    const edgeThreshold = 42;
    const rowEdges = new Float32Array(H);
    const colEdges = new Float32Array(W);

    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        const gx = -gray[idx - W - 1] + gray[idx - W + 1] - 2 * gray[idx - 1] + 2 * gray[idx + 1] - gray[idx + W - 1] + gray[idx + W + 1];
        const gy = -gray[idx - W - 1] - 2 * gray[idx - W] - gray[idx - W + 1] + gray[idx + W - 1] + 2 * gray[idx + W] + gray[idx + W + 1];
        const mag = Math.hypot(gx, gy);
        edgeTotal += mag;
        if (mag > edgeThreshold) {
          strongCount++;
          sumX += x; sumY += y;
          rowEdges[y]++; colEdges[x]++;
          if (Math.abs(gx) > Math.abs(gy) * 0.5) {
            sumGx += Math.abs(gx);
          } else {
            sumGy += Math.abs(gy);
          }
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Fallback box if image is very smooth/minimal
    if (strongCount < 40 || maxX <= minX || maxY <= minY) {
      minX = Math.round(W * 0.18); maxX = Math.round(W * 0.82);
      minY = Math.round(H * 0.14); maxY = Math.round(H * 0.86);
    } else {
      // Tighten slightly using 5%-95% edge projection so single outlier specs don't inflate box
      const findBounds = (arr, total) => {
        let acc = 0, lo = 0, hi = arr.length - 1;
        for (let i = 0; i < arr.length; i++) { acc += arr[i]; if (acc >= total * 0.05) { lo = i; break; } }
        acc = 0;
        for (let i = arr.length - 1; i >= 0; i--) { acc += arr[i]; if (acc >= total * 0.05) { hi = i; break; } }
        return [lo, hi];
      };
      const [bx1, bx2] = findBounds(colEdges, strongCount);
      const [by1, by2] = findBounds(rowEdges, strongCount);
      if (bx2 - bx1 > 12) { minX = bx1; maxX = bx2; }
      if (by2 - by1 > 12) { minY = by1; maxY = by2; }
    }

    const box = {
      x: minX / W,
      y: minY / H,
      w: Math.max(0.18, (maxX - minX) / W),
      h: Math.max(0.18, (maxY - minY) / H)
    };
    const centerX = box.x + box.w / 2;
    const centerY = box.y + box.h / 2;
    const offsetDist = Math.hypot(centerX - 0.5, centerY - 0.5);
    const fillRatio = Math.min(1, box.w * box.h);
    const aspectRatio = Number(((box.w * W) / Math.max(1, box.h * H)).toFixed(2));
    const sharpness = Math.min(100, Math.round((edgeTotal / (W * H)) * 2.1));

    // Estimate dominant tilt/orientation bias (-25 to +25 deg approx heuristic)
    const dirRatio = (sumGx - sumGy) / Math.max(1, sumGx + sumGy);
    const tiltDeg = Math.round(Math.max(-18, Math.min(18, dirRatio * 12)));

    // 2. Sample dominant colors inside bounding box
    const buckets = {};
    for (let y = Math.floor(minY); y <= Math.floor(maxY); y += 2) {
      for (let x = Math.floor(minX); x <= Math.floor(maxX); x += 2) {
        const i = (y * W + x) * 4;
        const r = px[i], g = px[i + 1], b = px[i + 2];
        const key = `${Math.round(r / 32) * 32}_${Math.round(g / 32) * 32}_${Math.round(b / 32) * 32}`;
        if (!buckets[key]) buckets[key] = { r: 0, g: 0, b: 0, n: 0 };
        buckets[key].r += r; buckets[key].g += g; buckets[key].b += b; buckets[key].n++;
      }
    }
    const swatches = Object.values(buckets)
      .sort((a, b) => b.n - a.n)
      .slice(0, 4)
      .map((c) => {
        const r = Math.round(c.r / c.n), g = Math.round(c.g / c.n), b = Math.round(c.b / c.n);
        return { r, g, b, hex: rgbToHex(r, g, b) };
      });

    const materialTone = detectMaterialTone(swatches);
    const edgeDensity = strongCount / (W * H);

    // 3. Geometric shape class
    let shapeClass = 'boxy';
    if (aspectRatio < 0.72) shapeClass = 'tall_vertical';
    else if (aspectRatio > 1.48) shapeClass = 'wide_horizontal';
    else if (fillRatio > 0.56 && edgeDensity > 0.14) shapeClass = 'architectural_plane';
    else if (Math.abs(aspectRatio - 1) <= 0.22 && sharpness > 32) shapeClass = 'compact_round';
    else if (materialTone === 'paper' && fillRatio > 0.25) shapeClass = 'flat_sheet';

    // 4. Determine scale (honoring user's quick size ref if tapped!)
    let estimatedScale = 'micro';
    if (refScale && refScale !== 'auto') {
      estimatedScale = refScale;
    } else if (edgeDensity > 0.19 && fillRatio > 0.55 && materialTone === 'concrete_metal') {
      estimatedScale = 'macro';
    } else if (aspectRatio > 1.65 && fillRatio > 0.52 && (materialTone === 'concrete_metal' || materialTone === 'cardboard_wood')) {
      estimatedScale = 'macro';
    } else if (fillRatio > 0.45 && edgeDensity > 0.14) {
      estimatedScale = 'midi';
    }

    // 5. Real-world dimensional estimate based on calibration scale
    let dims = '';
    let areaText = '';
    let cutHint = '';
    let tolerance = '';
    let co2Text = '';
    if (estimatedScale === 'macro') {
      const wM = Math.max(4, Math.round(6 + aspectRatio * 4.5));
      const hM = Math.max(3, Math.round(wM / Math.max(0.55, aspectRatio)));
      dims = `~${wM} × ${hM} m`;
      areaText = `~${wM * hM} m²`;
      cutHint = `Zone split: 35% public / 65% utility`;
      tolerance = `Verify load limit, drainage slope & fire exit width`;
      co2Text = `~${Math.round(wM * hM * 42)} kg CO₂ saved vs rebuild`;
    } else if (estimatedScale === 'midi') {
      const wCm = Math.round(55 + aspectRatio * 38);
      const hCm = Math.round(wCm / Math.max(0.5, aspectRatio));
      dims = `~${wCm} × ${hCm} cm`;
      areaText = `~${((wCm * hCm) / 10000).toFixed(2)} m²`;
      cutHint = `Balance axis at ${Math.round(50)}% center`;
      tolerance = `Sand edges ±2 mm; test joint load before use`;
      co2Text = `~${(4.5 + fillRatio * 6).toFixed(1)} kg CO₂ saved`;
    } else {
      const hCm = shapeClass === 'tall_vertical' ? 22 : shapeClass === 'flat_sheet' ? 29 : 14;
      const wCm = Math.max(5, Math.round(hCm * Math.max(0.35, Math.min(2.2, aspectRatio))));
      dims = `~${wCm} × ${hCm} cm`;
      areaText = `~${wCm * hCm} cm²`;
      cutHint = shapeClass === 'tall_vertical' ? `Primary cut at 35% from top` : `Fold / split at 50% axis`;
      tolerance = `Trim cleanly ±3 mm; tape sharp edges`;
      co2Text = `~${(0.3 + fillRatio * 0.9).toFixed(2)} kg CO₂ saved`;
    }

    // 6. Pick best matching curated item (zero text needed!)
    const candidateId = pickItemIdFromGeometry(estimatedScale, shapeClass, materialTone, aspectRatio);
    const alignmentStatus = offsetDist < 0.14 ? 'centered' : offsetDist < 0.24 ? 'slightly_off' : 'recenter';
    const lightingStatus = avgBrightness < 28 ? 'dark' : avgBrightness > 88 ? 'bright' : 'good';
    const confidence = Math.max(64, Math.min(96, Math.round(68 + (sharpness > 30 ? 12 : 4) + (alignmentStatus === 'centered' ? 10 : 3) + (fillRatio > 0.2 && fillRatio < 0.85 ? 6 : 0))));

    // Determine suggested guide cut-line (normalized 0-1)
    const cutLine = shapeClass === 'tall_vertical'
      ? { type: 'horizontal', ratio: 0.35, label: 'CUT 35%' }
      : estimatedScale === 'macro'
      ? { type: 'grid', ratio: 0.5, label: 'ZONE GRID' }
      : shapeClass === 'wide_horizontal'
      ? { type: 'vertical', ratio: 0.5, label: 'AXIS 50%' }
      : { type: 'diagonal', ratio: 0.45, label: 'FOLD / CUT' };

    return {
      box,
      centerX,
      centerY,
      offsetDist,
      fillRatio: Math.round(fillRatio * 100),
      aspectRatio,
      brightness: avgBrightness,
      sharpness,
      tiltDeg,
      swatches,
      materialTone,
      shapeClass,
      estimatedScale,
      dims,
      areaText,
      cutHint,
      tolerance,
      co2Text,
      candidateId,
      alignmentStatus,
      lightingStatus,
      confidence,
      cutLine,
      edgeDensity: Number(edgeDensity.toFixed(3))
    };
  }

  function pickItemIdFromGeometry(scale, shape, tone, ratio) {
    if (scale === 'macro') {
      if (shape === 'wide_horizontal' && tone === 'concrete_metal') return 'old_factory';
      if (tone === 'eco_outdoor') return 'vacant_plot';
      if (ratio > 1.35) return 'empty_rooftop';
      if (tone === 'dark_rubber_tech') return 'old_theatre';
      return 'abandoned_house';
    }
    if (scale === 'midi') {
      if (tone === 'plastic_denim') return 'old_jeans';
      if (tone === 'cardboard_wood') return 'broken_chair';
      if (shape === 'wide_horizontal') return 'old_cycle';
      if (shape === 'compact_round') return 'broken_bucket';
      return 'old_keyboard';
    }
    // micro
    if (tone === 'paper') return 'scrap_paper';
    if (tone === 'cardboard_wood') return 'cardboard_box';
    if (shape === 'tall_vertical') return 'plastic_bottle';
    if (shape === 'compact_round') return tone === 'dark_rubber_tech' ? 'dead_bulb' : 'glass_jar';
    if (tone === 'dark_rubber_tech') return 'tangled_cables';
    if (tone === 'concrete_metal') return 'biscuit_tin';
    return 'shampoo_bottle';
  }

  function analyzeDataUrl(dataUrl, refScale = 'auto') {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try { resolve(analyzeSource(img, refScale)); }
        catch (err) { reject(err); }
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  // Draw crisp geometric blueprint HUD overlay onto any canvas (used on result preview + live camera guide!)
  function drawGeometryOverlay(canvas, imgOrVideo, geo, geniusLevel = 1, activeStepIdx = 0) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    if (imgOrVideo) {
      // Draw cover-fit or contain-fit cleanly
      ctx.drawImage(imgOrVideo, 0, 0, W, H);
    }

    // Subtle dark blueprint tint outside object box so geometry pops
    const bx = geo.box.x * W;
    const by = geo.box.y * H;
    const bw = geo.box.w * W;
    const bh = geo.box.h * H;

    ctx.fillStyle = 'rgba(15, 28, 22, 0.24)';
    ctx.fillRect(0, 0, W, by);
    ctx.fillRect(0, by + bh, W, H - (by + bh));
    ctx.fillRect(0, by, bx, bh);
    ctx.fillRect(bx + bw, by, W - (bx + bw), bh);

    // Architect Grid (Lv.5+ or macro)
    if (geniusLevel >= 5 || geo.cutLine.type === 'grid') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(bx + (bw * i) / 3, by); ctx.lineTo(bx + (bw * i) / 3, by + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by + (bh * i) / 3); ctx.lineTo(bx + bw, by + (bh * i) / 3); ctx.stroke();
      }
    }

    // Bounding box outline
    ctx.strokeStyle = '#39B07C';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, bw, bh);

    // Bold mango corner brackets
    const cl = Math.min(24, bw * 0.22, bh * 0.22);
    ctx.strokeStyle = '#F5A623';
    ctx.lineWidth = 5;
    const corners = [
      [bx, by, 1, 1], [bx + bw, by, -1, 1],
      [bx, by + bh, 1, -1], [bx + bw, by + bh, -1, -1]
    ];
    corners.forEach(([x, y, dx, dy]) => {
      ctx.beginPath(); ctx.moveTo(x + dx * cl, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * cl); ctx.stroke();
    });

    // Cut/Fold/Zone guide line (Lv.2+ or step-guided mode)
    if (geniusLevel >= 2 || activeStepIdx >= 0) {
      ctx.save();
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = '#FFE082';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      if (geo.cutLine.type === 'horizontal') {
        const ly = by + bh * geo.cutLine.ratio;
        ctx.moveTo(bx - 6, ly); ctx.lineTo(bx + bw + 6, ly);
      } else if (geo.cutLine.type === 'vertical') {
        const lx = bx + bw * geo.cutLine.ratio;
        ctx.moveTo(lx, by - 6); ctx.lineTo(lx, by + bh + 6);
      } else if (geo.cutLine.type === 'diagonal') {
        ctx.moveTo(bx, by + bh * 0.65); ctx.lineTo(bx + bw, by + bh * 0.22);
      } else {
        ctx.moveTo(bx + bw / 2, by); ctx.lineTo(bx + bw / 2, by + bh);
        ctx.moveTo(bx, by + bh / 2); ctx.lineTo(bx + bw, by + bh / 2);
      }
      ctx.stroke();
      ctx.restore();

      // Label pill on cut line
      const tag = geo.cutLine.label;
      ctx.font = 'bold 12px system-ui, sans-serif';
      const tw = ctx.measureText(tag).width + 14;
      const tx = Math.min(W - tw - 8, Math.max(8, bx + 8));
      const ty = Math.max(8, by + bh * (geo.cutLine.ratio || 0.35) - 24);
      ctx.fillStyle = 'rgba(30, 37, 33, 0.85)';
      ctx.fillRect(tx, ty, tw, 20);
      ctx.fillStyle = '#FFE082';
      ctx.fillText(tag, tx + 7, ty + 14);
    }

    // Center crosshair
    const cx = bx + bw / 2;
    const cy = by + bh / 2;
    ctx.strokeStyle = '#39B07C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
    ctx.stroke();

    // Dimension / Ratio tag (Lv.2+ shows ratio, Lv.3+ shows real est. dims!)
    const dimLabel = geniusLevel >= 3
      ? `${geo.dims}  (${geo.aspectRatio}:1)`
      : geniusLevel >= 2
      ? `Ratio ${geo.aspectRatio}:1`
      : `Detected ${geo.confidence}%`;
    ctx.font = 'bold 13px system-ui, sans-serif';
    const dw = ctx.measureText(dimLabel).width + 16;
    const dx = Math.min(W - dw - 8, Math.max(8, bx));
    const dy = by > 30 ? by - 26 : Math.min(H - 28, by + bh + 6);
    ctx.fillStyle = '#1F7A54';
    ctx.fillRect(dx, dy, dw, 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(dimLabel, dx + 8, dy + 15);
  }

  return {
    analyzeSource,
    analyzeDataUrl,
    drawGeometryOverlay,
    GENIUS_UNLOCKS,
    SCALE_REFS
  };
})();
