// ScrapGenius — Real In-Browser AI Object & Waste Recognition Engine
// Uses TensorFlow.js + COCO-SSD (real bounding boxes) + MobileNet v2 (1000+ everyday item classes)
// Runs 100% client-side with zero API keys! Gracefully falls back to offline geometry if unreachable.

window.SG_AI = (function () {
  const CDN = {
    tf: 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js',
    coco: 'https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js',
    mobilenet: 'https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js'
  };

  let state = {
    status: 'idle', // idle | loading | ready | offline
    cocoModel: null,
    mobileModel: null,
    loadPromise: null
  };

  // Map real COCO-SSD / ImageNet MobileNet labels to ScrapGenius curated 30-item IDs
  const LABEL_MAP = [
    { id: 'plastic_bottle', terms: ['water bottle', 'plastic bottle', 'pop bottle', 'soda bottle', 'bottle', 'flask', 'water jug', 'jug', 'pill bottle', 'lotion', 'perfume'] },
    { id: 'shampoo_bottle', terms: ['shampoo', 'soap dispenser', 'detergent', 'sunscreen', 'hairspray'] },
    { id: 'glass_jar', terms: ['jar', 'mason jar', 'vase', 'wine bottle', 'beer bottle', 'glass', 'beaker', 'pitcher', 'carafe', 'goblet'] },
    { id: 'biscuit_tin', terms: ['tin', 'can', 'soda can', 'beer can', 'canister', 'metal', 'container', 'cookie jar', 'drum', 'cylinder'] },
    { id: 'cardboard_box', terms: ['cardboard', 'carton', 'box', 'crate', 'pack', 'package', 'hamper', 'mailbag', 'tissue box', 'pizza box'] },
    { id: 'scrap_paper', terms: ['paper', 'envelope', 'newspaper', 'magazine', 'book', 'notebook', 'comic', 'menu', 'paper towel', 'handkerchief', 'binder', 'letter', 'document', 'receipt', 'note'] },
    { id: 'egg_tray', terms: ['egg', 'eggnog', 'tray'] },
    { id: 'coffee_grounds', terms: ['coffee grounds', 'used coffee', 'espresso', 'coffee cup', 'coffee mug', 'tea bag', 'tea leaf', 'coffeepot', 'teapot'] },
    { id: 'dead_bulb', terms: ['bulb', 'light bulb', 'lamp', 'spotlight', 'lampshade', 'lantern', 'torch'] },
    { id: 'tangled_cables', terms: ['cable', 'wire', 'cord', 'charger', 'power', 'plug', 'extension', 'earphone', 'headphone', 'usb', 'mouse', 'remote'] },
    { id: 'old_keyboard', terms: ['keyboard', 'typewriter', 'laptop', 'computer', 'notebook computer'] },
    { id: 'old_jeans', terms: ['jean', 'jeans', 'denim', 'trouser', 'pants', 'shorts', 'jacket', 'shirt', 't-shirt', 'jersey', 'cloth', 'fabric', 'backpack', 'tote'] },
    { id: 'old_shoes', terms: ['shoe', 'sneaker', 'boot', 'sandal', 'slipper', 'loafer', 'running shoe', 'clog'] },
    { id: 'broken_umbrella', terms: ['umbrella', 'parasol'] },
    { id: 'broken_bucket', terms: ['bucket', 'pail', 'tub', 'basin', 'trash can', 'waste container', 'dustbin', 'ashcan', 'barrel', 'bin'] },
    { id: 'broken_chair', terms: ['chair', 'folding chair', 'rocking chair', 'armchair', 'stool', 'bench', 'couch', 'sofa', 'table', 'desk', 'furniture', 'bed'] },
    { id: 'old_cycle', terms: ['bicycle', 'bike', 'mountain bike', 'tandem', 'tricycle', 'moped', 'scooter', 'wheel', 'tire'] },
    { id: 'banana_peel', terms: ['banana', 'orange', 'lemon', 'apple', 'fruit', 'vegetable', 'peel', 'compost', 'cabbage', 'broccoli', 'carrot', 'cucumber'] },
    { id: 'milk_pouch', terms: ['milk', 'packet', 'pouch', 'bag', 'plastic bag', 'shopping bag', 'wrapper', 'foil'] },
    { id: 'empty_rooftop', terms: ['roof', 'terrace', 'patio', 'balcony', 'deck', 'railing', 'courtyard'] },
    { id: 'abandoned_house', terms: ['house', 'home', 'building', 'cottage', 'shack', 'cabin', 'villa', 'bungalow', 'ruin', 'wall', 'window', 'door', 'brick'] },
    { id: 'old_factory', terms: ['factory', 'warehouse', 'industrial', 'barn', 'hangar', 'garage', 'mill', 'concrete', 'bridge'] },
    { id: 'vacant_plot', terms: ['park', 'field', 'lawn', 'meadow', 'garden', 'yard', 'lot', 'ground', 'grass', 'soil', 'tree', 'plant', 'forest'] },
    { id: 'closed_shop', terms: ['shop', 'store', 'bakery', 'cafe', 'restaurant', 'bookstore', 'market', 'booth', 'kiosk', 'barbershop'] },
    { id: 'old_theatre', terms: ['theater', 'theatre', 'cinema', 'auditorium', 'stage', 'hall', 'screen'] }
  ];

  // Skip obviously non-waste background labels when choosing best candidate
  const IGNORE_LABELS = new Set(['person', 'human', 'face', 'man', 'woman', 'boy', 'girl', 'spotlight', 'studio couch']);

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[data-sg-cdn="${url}"]`);
      if (existing) {
        if (existing.dataset.loaded === '1') { resolve(); return; }
        existing.remove();
      }
      const s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.dataset.sgCdn = url;
      const timer = setTimeout(() => {
        s.remove();
        reject(new Error('CDN timeout'));
      }, 25000);
      s.onload = () => {
        clearTimeout(timer);
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => {
        clearTimeout(timer);
        s.remove();
        reject(new Error('CDN load failed'));
      };
      document.head.appendChild(s);
    });
  }

  function ensureModels(onStatus) {
    if (state.status === 'ready') return Promise.resolve(true);
    if (state.loadPromise) return state.loadPromise;

    state.status = 'loading';
    if (onStatus) onStatus('🤖 Loading Real AI Vision (first time takes a few seconds)...');

    state.loadPromise = (async () => {
      try {
        await loadScript(CDN.tf);
        if (window.tf && window.tf.ready) {
          await window.tf.ready();
        }
        // Load COCO-SSD and MobileNet in parallel; tolerate partial failure!
        const jobs = [];
        jobs.push(
          loadScript(CDN.coco)
            .then(() => window.cocoSsd ? window.cocoSsd.load({ base: 'lite_mobilenet_v2' }) : null)
            .then((m) => { state.cocoModel = m; })
            .catch(() => {})
        );
        jobs.push(
          loadScript(CDN.mobilenet)
            .then(async () => {
              if (!window.mobilenet) return null;
              try { return await window.mobilenet.load({ version: 2, alpha: 0.75 }); }
              catch (_) { return await window.mobilenet.load({ version: 2, alpha: 0.5 }); }
            })
            .then((m) => { state.mobileModel = m; })
            .catch(() => {})
        );
        await Promise.all(jobs);

        if (state.cocoModel || state.mobileModel) {
          state.status = 'ready';
          return true;
        }
        state.status = 'offline';
        return false;
      } catch (_) {
        state.status = 'offline';
        return false;
      } finally {
        if (state.status !== 'ready') state.loadPromise = null;
      }
    })();

    return state.loadPromise;
  }

  function resetAndRetry(onStatus) {
    if (state.status === 'ready' || state.status === 'loading') return ensureModels(onStatus);
    state.status = 'idle';
    state.loadPromise = null;
    return ensureModels(onStatus);
  }

  function mapLabelToItemId(label) {
    const clean = String(label || '').toLowerCase();
    for (const entry of LABEL_MAP) {
      for (const term of entry.terms) {
        if (clean === term || clean.includes(term)) return entry.id;
      }
    }
    return null;
  }

  function cleanLabel(raw) {
    return String(raw || '').split(',')[0].trim();
  }

  async function detectElement(el) {
    const ok = await ensureModels();
    if (!ok) {
      return { engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null };
    }

    const srcW = el.videoWidth || el.naturalWidth || el.width || 1;
    const srcH = el.videoHeight || el.naturalHeight || el.height || 1;
    let boxes = [];
    let predictions = [];

    if (state.cocoModel) {
      try {
        const res = await state.cocoModel.detect(el, 6);
        boxes = (res || []).map((b) => ({
          label: cleanLabel(b.class),
          score: Math.round((b.score || 0) * 100),
          x: b.bbox[0] / srcW,
          y: b.bbox[1] / srcH,
          w: b.bbox[2] / srcW,
          h: b.bbox[3] / srcH
        })).filter((b) => b.score >= 30);
        boxes.forEach((b) => {
          predictions.push({
            label: b.label,
            score: b.score,
            source: 'COCO-SSD',
            mappedItemId: mapLabelToItemId(b.label)
          });
        });
      } catch (_) {}
    }

    // Full-frame + 70% Center-Crop ensemble for much higher object accuracy
    if (state.mobileModel) {
      const scoreMap = new Map();
      const addCls = (cls, weight) => {
        (cls || []).forEach((c) => {
          const lbl = cleanLabel(c.className);
          const sc = Math.round((c.probability || 0) * 100);
          if (sc < 10) return;
          const key = lbl.toLowerCase();
          const prev = scoreMap.get(key) || { label: lbl, score: 0, mappedItemId: mapLabelToItemId(lbl), hits: 0 };
          prev.score = Math.min(99, Math.round(prev.score + sc * weight));
          prev.hits += 1;
          scoreMap.set(key, prev);
        });
      };

      try {
        const clsFull = await state.mobileModel.classify(el, 6);
        addCls(clsFull, 0.7);
      } catch (_) {}

      // Center crop removes background clutter (walls, beds, desks)
      try {
        const cw = Math.max(120, Math.round(srcW * 0.7));
        const ch = Math.max(120, Math.round(srcH * 0.7));
        const sx = Math.round((srcW - cw) / 2);
        const sy = Math.round((srcH - ch) / 2);
        const crop = document.createElement('canvas');
        crop.width = 224;
        crop.height = 224;
        crop.getContext('2d').drawImage(el, sx, sy, cw, ch, 0, 0, 224, 224);
        const clsCrop = await state.mobileModel.classify(crop, 6);
        addCls(clsCrop, 0.65);
      } catch (_) {}

      scoreMap.forEach((v) => {
        // Bonus when both full frame and center crop agree
        const boost = v.hits >= 2 ? 12 : 0;
        predictions.push({
          label: v.label,
          score: Math.min(99, v.score + boost),
          source: v.hits >= 2 ? 'Ensemble (Full+Crop)' : 'MobileNet v2',
          mappedItemId: v.mappedItemId
        });
      });
    }

    // Deduplicate and rank (boost mapped ScrapGenius waste/craft items, penalize ignored background noise)
    const seen = new Set();
    const dedup = [];
    predictions
      .sort((a, b) => {
        const aIgn = IGNORE_LABELS.has(a.label.toLowerCase()) ? -50 : 0;
        const bIgn = IGNORE_LABELS.has(b.label.toLowerCase()) ? -50 : 0;
        const aMap = a.mappedItemId ? 15 : 0;
        const bMap = b.mappedItemId ? 15 : 0;
        return (b.score + bIgn + bMap) - (a.score + aIgn + aMap);
      })
      .forEach((p) => {
        const key = p.label.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        dedup.push(p);
      });

    // Confidence gate: hide random ultra-low guesses like "nematode (14%)" unless mapped to a real item
    const strong = dedup.filter((p) => p.score >= 22 || (p.mappedItemId && p.score >= 16));
    const top = strong[0] || null;
    const engine = state.cocoModel && state.mobileModel
      ? 'COCO-SSD + MobileNet Ensemble'
      : state.cocoModel
      ? 'COCO-SSD'
      : state.mobileModel
      ? 'MobileNet Ensemble'
      : 'offline';

    return {
      engine,
      topLabel: top ? top.label : null,
      confidence: top ? top.score : 0,
      mappedItemId: top ? top.mappedItemId : null,
      boxes,
      predictions: (strong.length ? strong : dedup).slice(0, 5)
    };
  }

  // Goal-Lock Check: verify that a follow-up / proof upload stays on the active goal item
  function verifyGoalMatch(targetItemId, aiRes) {
    if (!targetItemId || !aiRes || aiRes.engine === 'offline') {
      return { matched: true, reason: 'Offline check skipped' };
    }
    const preds = aiRes.predictions || [];
    if (!preds.length) return { matched: true, reason: 'No strong conflicting object detected' };
    const direct = preds.some((p) => p.mappedItemId === targetItemId);
    if (direct) return { matched: true, reason: 'Proof matches your active goal item!' };
    const conflicting = preds.find((p) => p.mappedItemId && p.mappedItemId !== targetItemId && p.score >= 45);
    if (conflicting) {
      return {
        matched: false,
        detected: conflicting.label,
        reason: `Looks like "${conflicting.label}" (${conflicting.score}%) instead of your active goal! Stay on the same item to finish the task.`
      };
    }
    return { matched: true, reason: 'Compatible with active goal' };
  }

  function detectDataUrl(dataUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        try { resolve(await detectElement(img)); }
        catch (_) { resolve({ engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null }); }
      };
      img.onerror = () => resolve({ engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null });
      img.src = dataUrl;
    });
  }

  function drawAiBoxes(canvas, boxes) {
    if (!canvas || !boxes || !boxes.length) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    boxes.forEach((b) => {
      if (IGNORE_LABELS.has(b.label.toLowerCase()) && boxes.length > 1) return;
      const x = Math.max(2, b.x * W);
      const y = Math.max(2, b.y * H);
      const w = Math.min(W - x - 2, b.w * W);
      const h = Math.min(H - y - 2, b.h * H);

      ctx.strokeStyle = '#39B07C';
      ctx.lineWidth = Math.max(2.5, W * 0.004);
      ctx.strokeRect(x, y, w, h);

      const tag = `${b.label} ${b.score}%`;
      const fontSize = Math.max(12, Math.round(W * 0.022));
      ctx.font = `800 ${fontSize}px system-ui, sans-serif`;
      const tw = ctx.measureText(tag).width + 14;
      const th = fontSize + 10;
      const ly = y > th + 4 ? y - th : y + 4;
      ctx.fillStyle = '#1F7A54';
      ctx.fillRect(x, ly, tw, th);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(tag, x + 7, ly + fontSize + 2);
    });
  }

  return {
    getStatus: () => state.status,
    ensureModels,
    resetAndRetry,
    detectElement,
    detectDataUrl,
    mapLabelToItemId,
    verifyGoalMatch,
    drawAiBoxes
  };
})();
