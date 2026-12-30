/* ScrapGenius — One-Tap "Before / After" WhatsApp Status Share Card (v102)
 * Generates a crisp 1080x1920 vertical branded PNG card with Before + After photos,
 * Eco Score, Level badge & ScrapGenius watermark — ready for WhatsApp Status or Download.
 */
(function () {
  'use strict';

  const SHARE_URL = 'kamaleshmvijay007-ux.github.io/scrapgenius/';
  const COPY = {
    tanglish: {
      btn: '🎬 Before / After Share Card',
      title: '🎬 Create Before / After Story Card',
      sub: 'Waste → Useful DIY transformation-a WhatsApp Status image-aa ready pannunga!',
      itemPh: 'Build title (e.g. Bottle Planter)',
      beforeLbl: '1. Before Photo (Waste)',
      afterLbl: '2. After Photo (Your Build)',
      genBtn: '✨ Generate Share Card',
      dlBtn: '⬇️ Download PNG',
      waBtn: '📲 Share to WhatsApp',
      needPhotos: 'Before & After rendu photo-um select pannunga!',
      unsafeFile: 'JPG, PNG, or WEBP image (max 5 MB) mattum podunga.'
    },
    tamil: {
      title: '🎬 Before / After பகிர்வு அட்டை',
      btn: '🎬 Before / After Share Card',
      sub: 'குப்பை → பயனுள்ள DIY மாற்றத்தை WhatsApp Status படமாக உருவாக்குங்க!',
      itemPh: 'தயாரிப்பு பெயர் (எ.கா. பாட்டில் செடி தொட்டி)',
      beforeLbl: '1. Before படம் (பழைய பொருள்)',
      afterLbl: '2. After படம் (உங்க தயாரிப்பு)',
      genBtn: '✨ அட்டையை உருவாக்கு',
      dlBtn: '⬇️ PNG பதிவிறக்கு',
      waBtn: '📲 WhatsApp-ல் பகிர்க',
      needPhotos: 'Before & After இரண்டு படங்களையும் தேர்வு செய்யுங்க!',
      unsafeFile: 'JPG, PNG, WEBP படம் (அதிகபட்சம் 5 MB) மட்டுமே.'
    },
    en: {
      btn: '🎬 Before / After Share Card',
      title: '🎬 Create Before / After Story Card',
      sub: 'Turn your waste-to-wonder transformation into a WhatsApp Status-ready image!',
      itemPh: 'Build title (e.g. Bottle Planter)',
      beforeLbl: '1. Before Photo (Waste)',
      afterLbl: '2. After Photo (Your Build)',
      genBtn: '✨ Generate Share Card',
      dlBtn: '⬇️ Download PNG',
      waBtn: '📲 Share to WhatsApp',
      needPhotos: 'Please select both Before and After photos.',
      unsafeFile: 'Only JPG, PNG, or WEBP images (max 5 MB) are allowed.'
    }
  };

  function getLang() {
    try {
      const l = localStorage.getItem('sg_lang') || 'tanglish';
      return COPY[l] ? l : 'tanglish';
    } catch (_) { return 'tanglish'; }
  }

  function loadImg(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = String(reader.result || '');
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function drawCoverImage(ctx, img, x, y, w, h, r) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.clip();

    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function drawCardToCanvas(canvas, beforeImg, afterImg, title, level, score) {
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Eco Gradient Background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0C3B2A');
    grad.addColorStop(0.5, '#1B6B4A');
    grad.addColorStop(1, '#0F4C5C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 62px system-ui, sans-serif';
    ctx.fillText('🌱 ScrapGenius', W / 2, 128);
    ctx.fillStyle = '#D9FDD3';
    ctx.font = '600 32px system-ui, sans-serif';
    ctx.fillText('Waste to Wonder • Before & After', W / 2, 184);

    // Title Pill
    const safeTitle = String(title || 'Eco DIY Build').slice(0, 32);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(100, 224, W - 200, 82);
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText(safeTitle, W / 2, 279);

    // BEFORE Frame
    drawCoverImage(ctx, beforeImg, 90, 345, W - 180, 560, 32);
    ctx.fillStyle = 'rgba(220,38,38,0.92)';
    ctx.fillRect(120, 375, 240, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText('BEFORE', 240, 418);

    // Arrow Badge
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(W / 2, 955, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 58px system-ui, sans-serif';
    ctx.fillText('↓', W / 2, 976);

    // AFTER Frame
    drawCoverImage(ctx, afterImg, 90, 1005, W - 180, 560, 32);
    ctx.fillStyle = 'rgba(5,150,105,0.94)';
    ctx.fillRect(120, 1035, 220, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText('AFTER', 230, 1078);

    // Stats Footer Card
    ctx.fillStyle = 'rgba(255,253,248,0.96)';
    ctx.fillRect(90, 1605, W - 180, 185);
    ctx.fillStyle = '#065F46';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.fillText(`Lv.${level} Eco Maker  •  Score ${Number(score || 0).toLocaleString('en-IN')}`, W / 2, 1678);
    ctx.fillStyle = '#334155';
    ctx.font = '600 30px system-ui, sans-serif';
    ctx.fillText('✅ Verified Eco Transformation', W / 2, 1738);

    // Watermark URL
    ctx.fillStyle = '#D9FDD3';
    ctx.font = '600 28px system-ui, sans-serif';
    ctx.fillText(`Try it free: ${SHARE_URL}`, W / 2, 1858);
  }

  function openModal() {
    const old = document.getElementById('sgShareCardModal');
    if (old) old.remove();
    const c = COPY[getLang()];
    let beforeFile = null;
    let afterFile = null;
    let lastBlob = null;

    const wrap = document.createElement('div');
    wrap.id = 'sgShareCardModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.7);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#1F2421;border-radius:20px;padding:16px;box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="font-size:1rem;color:#1B6B4A">${c.title}</strong>
          <button id="sgScClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 10px;font-size:0.8rem;color:#475569">${c.sub}</p>
        <input id="sgScTitle" type="text" maxlength="32" placeholder="${c.itemPh}" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem" />
        <label style="display:block;font-size:0.78rem;font-weight:700;color:#B91C1C;margin-bottom:3px">${c.beforeLbl}</label>
        <input id="sgScBefore" type="file" accept="image/jpeg,image/png,image/webp" style="width:100%;margin-bottom:8px;font-size:0.8rem" />
        <label style="display:block;font-size:0.78rem;font-weight:700;color:#059669;margin-bottom:3px">${c.afterLbl}</label>
        <input id="sgScAfter" type="file" accept="image/jpeg,image/png,image/webp" style="width:100%;margin-bottom:10px;font-size:0.8rem" />
        <button id="sgScGenBtn" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;cursor:pointer;font-size:0.88rem">${c.genBtn}</button>
        <div id="sgScMsg" style="font-size:0.76rem;color:#DC2626;margin-top:6px;min-height:14px"></div>
        <canvas id="sgScCanvas" style="display:none;width:100%;max-height:360px;object-fit:contain;border-radius:12px;margin:10px 0;background:#0C3B2A"></canvas>
        <div id="sgScActions" style="display:none;gap:8px;flex-wrap:wrap">
          <button id="sgScDlBtn" type="button" style="flex:1;padding:9px;border-radius:10px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-weight:700;font-size:0.82rem;cursor:pointer">${c.dlBtn}</button>
          <button id="sgScWaBtn" type="button" style="flex:1;padding:9px;border-radius:10px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">${c.waBtn}</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const msg = (t, ok) => {
      const el = document.getElementById('sgScMsg');
      if (!el) return;
      el.style.color = ok ? '#059669' : '#DC2626';
      el.textContent = t;
    };

    const checkFile = (f) => {
      if (!f) return false;
      if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanFile === 'function') {
        return window.SG_SENTINEL.scanFile(f).safe;
      }
      return /^image\/(jpeg|png|webp)$/i.test(f.type || '') && f.size <= 5 * 1024 * 1024;
    };

    document.getElementById('sgScClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgScBefore').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f && !checkFile(f)) { msg(c.unsafeFile, false); e.target.value = ''; beforeFile = null; return; }
      beforeFile = f || null;
      msg('', true);
    });
    document.getElementById('sgScAfter').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f && !checkFile(f)) { msg(c.unsafeFile, false); e.target.value = ''; afterFile = null; return; }
      afterFile = f || null;
      msg('', true);
    });
    document.getElementById('sgScGenBtn').addEventListener('click', async () => {
      if (!beforeFile || !afterFile) { msg(c.needPhotos, false); return; }
      try {
        const [bImg, aImg] = await Promise.all([loadImg(beforeFile), loadImg(afterFile)]);
        let level = 1;
        let score = 0;
        if (window.SG_GAME) {
          if (typeof window.SG_GAME.getScoreLevelInfo === 'function') level = window.SG_GAME.getScoreLevelInfo().curr.level || 1;
          if (typeof window.SG_GAME.getData === 'function') score = window.SG_GAME.getData().score || 0;
        }
        const canvas = document.getElementById('sgScCanvas');
        drawCardToCanvas(canvas, bImg, aImg, document.getElementById('sgScTitle').value, level, score);
        canvas.style.display = 'block';
        document.getElementById('sgScActions').style.display = 'flex';
        canvas.toBlob((blob) => { lastBlob = blob; }, 'image/png');
        msg('✅ Story card ready! Download or share to WhatsApp Status.', true);
      } catch (_) {
        msg('Could not read images. Please try another photo.', false);
      }
    });
    document.getElementById('sgScDlBtn').addEventListener('click', () => {
      const canvas = document.getElementById('sgScCanvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `scrapgenius-before-after-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
    document.getElementById('sgScWaBtn').addEventListener('click', async () => {
      const shareText = `Check out my ScrapGenius Before & After Eco Build! 🌱 https://${SHARE_URL}`;
      if (lastBlob && navigator.share && navigator.canShare) {
        const file = new File([lastBlob], 'scrapgenius-story.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], title: 'ScrapGenius Before & After', text: shareText }); return; } catch (_) {}
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    });
  }

  function mountLauncher() {
    const host = document.getElementById('viewSaved');
    if (!host || document.getElementById('sgShareCardLauncher')) return;
    const btn = document.createElement('button');
    btn.id = 'sgShareCardLauncher';
    btn.type = 'button';
    btn.textContent = COPY[getLang()].btn;
    btn.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:12px 0;padding:12px 14px;border-radius:14px;border:none;background:linear-gradient(135deg,#128C7E,#1B6B4A);color:#fff;font-weight:700;font-size:0.9rem;cursor:pointer;box-shadow:0 6px 16px rgba(18,140,126,0.28);';
    btn.addEventListener('click', openModal);
    const refCard = document.getElementById('sgReferralCard');
    if (refCard && refCard.parentElement === host) host.insertBefore(btn, refCard);
    else host.appendChild(btn);
  }

  window.SG_SHARE_CARD = { openModal, mountLauncher };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountLauncher, 650));
  } else {
    setTimeout(mountLauncher, 650);
  }
})();
