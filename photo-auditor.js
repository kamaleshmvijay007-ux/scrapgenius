// ScrapGenius — Strict 2-Pass Photo Auditor (v24)
// Enforces BOTH Pass 1 (Quality, Sharpness/Blur, Blank/Censor, Duplicate, AI-Image Markers)
// AND Pass 2 (No Person/Selfie, No Unwanted/Unsafe/Screen, Purpose Match) before ANY photo
// can be shared, posted, or submitted anywhere in the app.
//
// HONEST DEVELOPER NOTE: Runs real client-side math (Laplacian blur, tile censor check,
// dHash/SHA-256 duplicate check, metadata/filename AI markers, skin-ratio pre-check) +
// TensorFlow.js COCO-SSD / MobileNet object checks. 100% foolproof deepfake/AI-art &
// server-enforced moderation requires a backend AI moderation service during online launch.
window.SG_PHOTO_AUDIT = (function () {
  const MIN_WIDTH = 160;
  const MIN_HEIGHT = 160;
  const MAX_ASPECT = 4.5;
  const MIN_MEAN_LUMA = 18;
  const MAX_MEAN_LUMA = 246;
  const MIN_STD_LUMA = 12;
  const MIN_SHARPNESS_VAR = 40; // Laplacian variance blur threshold
  const MAX_SKIN_RATIO = 0.44;
  const MAX_FLAT_TILES = 7; // out of 16 (4x4 grid)

  const AI_FILENAME_TERMS = [
    'midjourney', 'dalle', 'dall-e', 'dall_e', 'stable_diffusion', 'stablediffusion',
    'sdxl', 'flux', 'firefly', 'ideogram', 'leonardo', 'comfyui', 'automatic1111',
    'ai_gen', 'aigen', 'ai-gen', 'generated', 'chatgpt', 'copilot', 'bing_image',
    'imagen', 'synthid', 'gemini_generated', 'dreamstudio', 'nightcafe', 'craiyon'
  ];

  const AI_META_MARKERS = [
    'midjourney', 'dall-e', 'dall·e', 'stable diffusion', 'comfyui', 'automatic1111',
    'adobe firefly', 'trainedalgorithmicmedia', 'c2pa', 'synthid', 'imagen',
    'ideogram', 'leonardo.ai', 'negative prompt', 'cfg scale', 'steps:', 'sampler:'
  ];

  const PERSON_TERMS = [
    'person', 'human', 'face', 'selfie', 'man', 'woman', 'boy', 'girl', 'child',
    'baby', 'groom', 'bride', 'bikini', 'maillot', 'brassiere', 'miniskirt',
    'swimsuit', 'swimming trunks', 'lingerie', 'underwear', 'wig', 'diaper',
    'neck brace', 'pajama', 'kimono', 'sarong', 'suit'
  ];

  const UNWANTED_TERMS = [
    'gun', 'rifle', 'revolver', 'pistol', 'assault rifle', 'weapon', 'knife', 'cleaver',
    'sword', 'bomb', 'grenade', 'alcohol', 'beer', 'wine', 'vodka', 'whiskey',
    'cigarette', 'tobacco', 'cigar', 'bong', 'syringe', 'blood',
    'television', 'monitor', 'screen', 'web site', 'comic book', 'cartoon',
    'oscilloscope', 'slot', 'scoreboard', 'menu', 'crossword'
  ];

  const TREE_TERMS = [
    'tree', 'plant', 'leaf', 'leaves', 'potted plant', 'pot', 'flower', 'flowerpot',
    'garden', 'grass', 'soil', 'branch', 'palm', 'forest', 'park', 'lawn', 'fern',
    'moss', 'herb', 'bush', 'shrub', 'sapling', 'seedling', 'bamboo', 'cactus',
    'broccoli', 'daisy', 'sunflower', 'rose', 'valley', 'meadow', 'yard'
  ];

  const CLEANUP_TERMS = [
    'bottle', 'cup', 'bag', 'plastic', 'wrapper', 'paper', 'newspaper', 'cardboard',
    'box', 'can', 'tin', 'carton', 'trash', 'waste', 'bin', 'dustbin', 'ashcan',
    'garbage', 'bucket', 'street', 'road', 'sidewalk', 'pavement', 'curb', 'park',
    'litter', 'packet', 'pouch', 'container', 'bowl', 'plate', 'jar', 'tissue',
    'envelope', 'backpack', 'umbrella', 'shoe', 'tire', 'bench', 'fence', 'wall'
  ];

  function loadImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not read photo'));
      img.src = dataUrl;
    });
  }

  function decodeHeaderSample(dataUrl) {
    try {
      const comma = String(dataUrl || '').indexOf(',');
      if (comma < 0) return '';
      const b64 = dataUrl.slice(comma + 1, comma + 64000).replace(/\s/g, '');
      const chunkLen = b64.length - (b64.length % 4);
      if (chunkLen <= 0) return '';
      const raw = atob(b64.slice(0, Math.min(chunkLen, 48000)));
      return raw.toLowerCase();
    } catch (_) {
      return '';
    }
  }

  function detectAiMarkers(dataUrl, fileName = '') {
    const lowName = String(fileName || '').toLowerCase();
    for (const term of AI_FILENAME_TERMS) {
      if (lowName.includes(term)) {
        return { flagged: true, reason: 'AI-created photo detected from file tag. Please upload a real camera photo!' };
      }
    }
    const header = decodeHeaderSample(dataUrl);
    if (header) {
      for (const marker of AI_META_MARKERS) {
        if (header.includes(marker)) {
          return { flagged: true, reason: 'AI-created photo markers found. AI photos are strictly not allowed!' };
        }
      }
    }
    return { flagged: false, reason: '' };
  }

  // Computes luminance, contrast, Laplacian blur variance, censor flat tiles, skin ratio, green ratio, and synthetic flatness
  function analyzePixels(img) {
    const W = 160;
    const H = 120;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    const px = ctx.getImageData(0, 0, W, H).data;
    const N = W * H;
    const gray = new Float32Array(N);

    let sum = 0;
    let sumSq = 0;
    let skinCount = 0;
    let greenCount = 0;
    let highSatCount = 0;

    for (let i = 0; i < N; i++) {
      const r = px[i * 4];
      const g = px[i * 4 + 1];
      const b = px[i * 4 + 2];
      const y = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[i] = y;
      sum += y;
      sumSq += y * y;

      // YCbCr skin-tone range (conservative to avoid warm wood/terracotta false flags)
      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      if (y > 60 && y < 235 && cb >= 80 && cb <= 125 && cr >= 136 && cr <= 172) {
        skinCount += 1;
      }

      // Greenery ratio for plant/tree checks
      if (g > 45 && g > r * 1.08 && g > b * 1.08) {
        greenCount += 1;
      }

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      if (maxC > 60 && (maxC - minC) / maxC > 0.65) {
        highSatCount += 1;
      }
    }

    const mean = sum / N;
    const std = Math.sqrt(Math.max(0, sumSq / N - mean * mean));

    // Discrete Laplacian variance (blur detector)
    let lapSum = 0;
    let lapSq = 0;
    let lapN = 0;
    let microDiffSum = 0;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        const c = gray[idx];
        const lap = -4 * c + gray[idx - 1] + gray[idx + 1] + gray[idx - W] + gray[idx + W];
        lapSum += lap;
        lapSq += lap * lap;
        lapN += 1;
        microDiffSum += Math.abs(c - gray[idx + 1]);
      }
    }
    const lapMean = lapSum / Math.max(1, lapN);
    const sharpnessVar = Math.max(0, lapSq / Math.max(1, lapN) - lapMean * lapMean);
    const microNoise = microDiffSum / Math.max(1, lapN);

    // 4x4 grid censor / solid-bar / mosaic detector
    let flatTiles = 0;
    const tw = Math.floor(W / 4);
    const th = Math.floor(H / 4);
    for (let ty = 0; ty < 4; ty++) {
      for (let tx = 0; tx < 4; tx++) {
        let ts = 0;
        let ts2 = 0;
        let tn = 0;
        for (let y = ty * th; y < (ty + 1) * th; y++) {
          for (let x = tx * tw; x < (tx + 1) * tw; x++) {
            const v = gray[y * W + x];
            ts += v;
            ts2 += v * v;
            tn += 1;
          }
        }
        const tm = ts / tn;
        const tStd = Math.sqrt(Math.max(0, ts2 / tn - tm * tm));
        if (tStd < 6.5) flatTiles += 1;
      }
    }

    // Center-region sharpness check for Audit Pass #2
    let cLapSum = 0;
    let cLapSq = 0;
    let cLapN = 0;
    for (let y = Math.floor(H * 0.2); y < Math.floor(H * 0.8); y++) {
      for (let x = Math.floor(W * 0.2); x < Math.floor(W * 0.8); x++) {
        const idx = y * W + x;
        const lap = -4 * gray[idx] + gray[idx - 1] + gray[idx + 1] + gray[idx - W] + gray[idx + W];
        cLapSum += lap;
        cLapSq += lap * lap;
        cLapN += 1;
      }
    }
    const cMean = cLapSum / Math.max(1, cLapN);
    const centerSharpness = Math.max(0, cLapSq / Math.max(1, cLapN) - cMean * cMean);

    return {
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      meanLuma: mean,
      stdLuma: std,
      sharpnessVar,
      centerSharpness,
      microNoise,
      flatTiles,
      skinRatio: skinCount / N,
      greenRatio: greenCount / N,
      highSatRatio: highSatCount / N
    };
  }

  function hasAnyTerm(labelStr, list) {
    const low = String(labelStr || '').toLowerCase();
    return list.some((t) => {
      if (t.length <= 3) return new RegExp(`\\b${t}\\b`, 'i').test(low);
      return low.includes(t);
    });
  }

  async function runTwoPassAudit({ dataUrl, fileName = '', purpose = 'scan', extraHashes = [], onProgress = null }) {
    const pass1Reasons = [];
    const pass2Reasons = [];
    let fp = { dHash: '', sha256: '' };
    let metrics = null;
    let aiEngine = 'smart-local';

    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image')) {
      return {
        ok: false,
        pass1: { ok: false, reasons: ['Invalid photo file. Please take or pick a clear photo!'] },
        pass2: { ok: false, reasons: ['Waiting for valid photo.'], engine: 'none' },
        blockedReason: 'Invalid photo file. Please take or pick a clear photo!',
        fp
      };
    }

    // ============ AUDIT PASS 1: Technical, Quality, Blur, Censor, AI-Markers & Duplicate ============
    if (onProgress) onProgress('🔍 Audit 1/2: Checking clarity, duplicates & real photo signals...');

    const aiMeta = detectAiMarkers(dataUrl, fileName);
    if (aiMeta.flagged) pass1Reasons.push(aiMeta.reason);

    let img = null;
    try {
      img = await loadImage(dataUrl);
    } catch (_) {
      pass1Reasons.push('Photo could not be opened. Please retake a clear photo.');
    }

    if (img) {
      metrics = analyzePixels(img);
      const aspect = Math.max(metrics.width, metrics.height) / Math.max(1, Math.min(metrics.width, metrics.height));
      if (metrics.width < MIN_WIDTH || metrics.height < MIN_HEIGHT) {
        pass1Reasons.push('Photo is too small or low quality. Please take a closer real photo.');
      }
      if (aspect > MAX_ASPECT) {
        pass1Reasons.push('Unusual screenshot strip shape blocked. Use a normal full photo.');
      }
      if (metrics.meanLuma < MIN_MEAN_LUMA) {
        pass1Reasons.push('Photo is too dark or lens covered. Move to bright light!');
      } else if (metrics.meanLuma > MAX_MEAN_LUMA) {
        pass1Reasons.push('Photo is too bright / blank white. Retake clearly!');
      }
      if (metrics.stdLuma < MIN_STD_LUMA) {
        pass1Reasons.push('Blank or solid-color censored photo blocked.');
      }
      if (metrics.flatTiles >= MAX_FLAT_TILES && metrics.stdLuma < 36) {
        pass1Reasons.push('Blocked or heavily censored area detected. Show the full real item!');
      }
      if (metrics.sharpnessVar < MIN_SHARPNESS_VAR) {
        pass1Reasons.push('Photo is blurry or shaky. Hold steady & take a sharp photo!');
      }
      if (purpose !== 'avatar' && metrics.skinRatio > MAX_SKIN_RATIO) {
        pass1Reasons.push('Person / selfie / sensitive photo blocked. Show only the item or spot!');
      }
      // Synthetic smooth oversaturated render heuristic (AI art clue)
      if (metrics.microNoise < 1.2 && metrics.highSatRatio > 0.58) {
        pass1Reasons.push('Photo looks overly smooth / synthetic (possible AI image). Please use a real camera photo!');
      }
    }

    // Duplicate Check via SG_GUARD + extraHashes (e.g., other 3 sides of Market post / older tree months)
    const GD = window.SG_GUARD;
    if (GD) {
      const dup = await GD.checkDuplicate(dataUrl, purpose);
      fp = dup.fp || fp;
      if (dup.isDuplicate) {
        GD.recordBlocked(Boolean(dup.sameDay));
        pass1Reasons.push(dup.sameDay
          ? 'Duplicate photo blocked! You already used this photo today.'
          : 'Duplicate photo blocked! Please capture a brand new photo.');
      }
      if (Array.isArray(extraHashes) && extraHashes.length && fp.dHash) {
        const clash = extraHashes.some((h) => h && GD.hammingDist(fp.dHash, h) <= 5);
        if (clash) {
          pass1Reasons.push('Same photo reused in another slot or month! Capture a fresh angle.');
        }
      }
    }

    const pass1Ok = pass1Reasons.length === 0;
    if (!pass1Ok) {
      return {
        ok: false,
        purpose,
        pass1: { ok: false, reasons: pass1Reasons, metrics },
        pass2: { ok: false, reasons: ['Stopped after Audit 1 failed — fix photo first.'], engine: 'skipped' },
        blockedReason: pass1Reasons[0],
        fp
      };
    }

    // ============ AUDIT PASS 2: No Person, No Unwanted/Screen & Purpose Match ============
    if (onProgress) onProgress('🤖 Audit 2/2: Checking no people, safety & purpose match...');

    // Second-pass center focus confirmation
    if (metrics && metrics.centerSharpness < 22) {
      pass2Reasons.push('Main subject in center is out of focus. Center the item & retake!');
    }

    const AI = window.SG_AI;
    let labels = [];
    if (AI && typeof AI.detectElement === 'function' && img) {
      try {
        const det = await AI.detectElement(img);
        if (det && det.engine !== 'offline') {
          aiEngine = det.engine;
          const boxLabels = (det.boxes || []).map((b) => ({ label: b.label || '', score: Number(b.score || 0) }));
          const predLabels = (det.predictions || []).map((p) => ({ label: p.label || '', score: Number(p.score || 0) / 100 }));
          labels = [...boxLabels, ...predLabels];

          // Strict NO PERSON / SELFIE check (relaxed only for user's own profile avatar)
          if (purpose !== 'avatar') {
            const personHit = boxLabels.find((b) => b.label.toLowerCase() === 'person' && b.score >= 0.36)
              || predLabels.find((p) => p.score >= 0.22 && hasAnyTerm(p.label, PERSON_TERMS));
            if (personHit) {
              pass2Reasons.push('Person / selfie detected — strictly not allowed! Capture only the object, tree, or clean-up spot.');
            }
          }

          // Strict UNWANTED / UNSAFE / SCREEN-PHOTO check
          const badHit = labels.find((x) => x.score >= 0.26 && hasAnyTerm(x.label, UNWANTED_TERMS));
          if (badHit) {
            pass2Reasons.push(`Unwanted / screen content blocked (${badHit.label}). Upload a real physical photo!`);
          }

          // Purpose match verification
          if (pass2Reasons.length === 0 && labels.length > 0) {
            if (purpose === 'tree') {
              const treeMatch = labels.some((x) => x.score >= 0.12 && hasAnyTerm(x.label, TREE_TERMS));
              if (!treeMatch && metrics && metrics.greenRatio < 0.08) {
                pass2Reasons.push('Wrong photo for Tree Tracker! Show a real sapling, plant, or tree.');
              }
            } else if (purpose === 'cleanup') {
              const cleanMatch = labels.some((x) => x.score >= 0.1 && hasAnyTerm(x.label, CLEANUP_TERMS));
              if (!cleanMatch && (metrics && metrics.stdLuma < 26)) {
                pass2Reasons.push('Clean-up proof unclear! Show the waste, wrapper, bottle, or dustbin clearly.');
              }
            }
          }
        }
      } catch (_) {}
    }

    // Fallback offline purpose check when AI recognition CDN isn't ready
    if (aiEngine === 'smart-local' && pass2Reasons.length === 0 && metrics) {
      if (purpose === 'tree' && metrics.greenRatio < 0.06) {
        pass2Reasons.push('Not enough greenery seen for a Tree photo! Show leaves/sapling clearly in daylight.');
      }
      if (purpose === 'cleanup' && metrics.sharpnessVar < 52) {
        pass2Reasons.push('Clean-up photo needs clearer detail of waste or dustbin.');
      }
    }

    const pass2Ok = pass2Reasons.length === 0;
    return {
      ok: pass1Ok && pass2Ok,
      purpose,
      pass1: { ok: pass1Ok, reasons: pass1Reasons, metrics },
      pass2: { ok: pass2Ok, reasons: pass2Reasons, engine: aiEngine },
      blockedReason: pass2Ok ? '' : pass2Reasons[0],
      fp
    };
  }

  function renderBanner(el, result, loadingText = '') {
    if (!el) return;
    el.hidden = false;
    if (loadingText) {
      el.className = 'photo-audit-banner checking';
      el.innerHTML = `<span>${loadingText}</span>`;
      return;
    }
    if (!result) { el.hidden = true; return; }
    if (result.ok) {
      el.className = 'photo-audit-banner pass';
      el.innerHTML = `<strong>✅ 2-Pass Photo Audit Passed!</strong><span>Pass 1: Real • Sharp • Unique &nbsp;|&nbsp; Pass 2: No Person • Safe • Matches Purpose</span>`;
    } else {
      el.className = 'photo-audit-banner block';
      const p1 = result.pass1 && result.pass1.ok ? '✅' : '🚫';
      const p2 = result.pass2 && result.pass2.ok ? '✅' : '🚫';
      el.innerHTML = `<strong>🚫 Photo Blocked (${p1} Pass 1 • ${p2} Pass 2)</strong><span>${result.blockedReason}</span>`;
    }
  }

  return {
    runTwoPassAudit,
    renderBanner,
    analyzePixels,
    detectAiMarkers
  };
})();
