/* ScrapGenius — Company Profile, Donor Trust, Official Socials, Featured Partners & Official-Only Payment Shield (v119)
 * Single source of truth synced between Developer Console (#panel-company), Public Website (welcome.html),
 * User App (index.html), Donor Hub (events-donations.js), and Kids Mode Parent Gate (kids-mode.js).
 */
window.SG_COMPANY = (function () {
  'use strict';

  const STORE_KEY = 'sg_company_hub_v1';
  const BACKUP_KEY = 'sg_company_hub_backup_v1';

  const DEFAULTS = {
    profile: {
      appName: 'ScrapGenius',
      companyName: 'ScrapGenius Eco Innovation',
      tagline: 'Turn Waste into Wealth & Real Green Impact',
      story: 'ScrapGenius empowers families, students, makers, and communities to upcycle waste, verify street clean-ups, grow real-world trees, and trade safely with Escrow protection.',
      mission: 'Build a cleaner, zero-waste, scam-free eco economy for every home and school.',
      legalEntity: '',
      cinOrReg: '',
      gstOrPan: '',
      ngo80g: '',
      address: 'Tamil Nadu, India',
      supportEmail: '',
      supportPhone: '',
      businessHours: 'Mon–Sat, 9:30 AM – 6:30 PM IST',
      officialDomain: 'https://kamaleshmvijay007-ux.github.io/scrapgenius/',
      officialPaymentChannel: 'Official ScrapGenius In-App Razorpay Checkout',
      grievanceOfficer: '',
      grievanceEmail: '',
      grievanceSla: '48–72 hours',
      refundPolicy: 'Escrow marketplace orders are protected for 48 hours after delivery confirmation. Digital passes can be paused/cancelled anytime from account settings.',
      introVideoEmbed: '',
      updatedAt: null
    },
    socials: [
      { id: 'instagram', label: 'Instagram', icon: '📸', url: '', active: false },
      { id: 'youtube', label: 'YouTube', icon: '▶️', url: '', active: false },
      { id: 'x', label: 'X (Twitter)', icon: '𝕏', url: '', active: false },
      { id: 'facebook', label: 'Facebook', icon: '📘', url: '', active: false },
      { id: 'linkedin', label: 'LinkedIn', icon: '💼', url: '', active: false },
      { id: 'whatsapp', label: 'WhatsApp Channel', icon: '💬', url: '', active: false }
    ],
    partners: [
      {
        id: 'pt-community-schools',
        name: 'Tamil Nadu Eco Schools Network',
        icon: '🏫',
        category: 'School',
        city: 'Chennai',
        contribution: 'Weekend clean-up drives & student recycling education',
        website: '',
        verified: true,
        active: true
      }
    ],
    proofs: [
      {
        id: 'prf-seed-1',
        title: 'Initial Verified Seed Distribution',
        city: 'Chennai',
        category: 'seeds',
        qty: 45,
        date: '2026-12-20',
        summary: 'Verified native seed packs handed over to local green volunteers.',
        photoUrl: '',
        active: true
      }
    ],
    paymentWarning: {
      tanglish: 'Official ScrapGenius in-app checkout vazhiyaa mattum dhaan pay / donate pannanum. Personal UPI, WhatsApp/Telegram DM, third-party agents, or external links-ku endha kaasu-m anuppaadheenga. Veliyil yaarukkum panam anuppinaa adharkku company endha vithathilum poruppu illa.',
      tamil: 'அதிகாரப்பூர்வ ScrapGenius செயலிக்குள் உள்ள checkout வழியாக மட்டுமே பணம் / நன்கொடை செலுத்தவும். தனிநபர் UPI, WhatsApp/Telegram DM, முகவர்கள் அல்லது வெளிப்புற இணைப்புகளுக்குப் பணம் அனுப்ப வேண்டாம். வெளியே யாருக்கும் பணம் அனுப்பினால் அதற்கு நிறுவனம் எந்த விதத்திலும் பொறுப்பாகாது.',
      english: 'Pay or donate ONLY through the official ScrapGenius in-app checkout. Never send money to personal UPI numbers, WhatsApp/Telegram DMs, agents, or external links. The company is NOT responsible for any loss, dispute, or refund for payments sent outside official channels.'
    },
    scamAlert: { enabled: false, message: '' },
    transparency: { verifiedSeeds: 45, verifiedNursery: 28, verifiedPetCare: 16, verifiedCash: 0, activePartners: 1, scamsBlocked: 0, grievanceSla: '48–72 hours' },
    updatedAt: null
  };

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function safeHttpsUrl(u) {
    const raw = String(u || '').trim();
    if (!raw) return '';
    try {
      const p = new URL(raw);
      if (p.protocol !== 'https:') return '';
      if (/(bit\.ly|tinyurl\.|t\.me|wa\.me|shorturl)/i.test(p.hostname)) return '';
      return p.toString().slice(0, 300);
    } catch (_) { return ''; }
  }
  function safeYtEmbed(u) {
    const s = safeHttpsUrl(u);
    if (!s) return '';
    try {
      const p = new URL(s);
      if ((p.hostname === 'www.youtube-nocookie.com' || p.hostname === 'www.youtube.com') && p.pathname.startsWith('/embed/')) return s;
      return '';
    } catch (_) { return ''; }
  }
  function getLang() {
    try {
      const raw = JSON.parse(localStorage.getItem('scrapgenius_game_v2') || '{}');
      return raw.lang || 'tanglish';
    } catch (_) { return 'tanglish'; }
  }

  function normalize(src) {
    const d = clone(DEFAULTS);
    if (!src || typeof src !== 'object') return d;
    if (src.profile && typeof src.profile === 'object') d.profile = { ...d.profile, ...src.profile };
    if (Array.isArray(src.socials) && src.socials.length) d.socials = src.socials;
    if (Array.isArray(src.partners)) d.partners = src.partners;
    if (Array.isArray(src.proofs)) d.proofs = src.proofs;
    if (src.paymentWarning && typeof src.paymentWarning === 'object') d.paymentWarning = { ...d.paymentWarning, ...src.paymentWarning };
    if (src.scamAlert && typeof src.scamAlert === 'object') d.scamAlert = { ...d.scamAlert, ...src.scamAlert };
    if (src.transparency && typeof src.transparency === 'object') d.transparency = { ...d.transparency, ...src.transparency };
    d.updatedAt = src.updatedAt || null;
    return d;
  }

  function getData() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? normalize(JSON.parse(raw)) : clone(DEFAULTS);
    } catch (_) { return clone(DEFAULTS); }
  }

  function saveLocal(next) {
    const prev = getData();
    try { localStorage.setItem(BACKUP_KEY, JSON.stringify(prev)); } catch (_) {}
    const clean = normalize(next);
    clean.updatedAt = new Date().toISOString();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(clean)); } catch (_) {}
    return clean;
  }

  function restoreBackup() {
    try {
      const raw = localStorage.getItem(BACKUP_KEY);
      if (!raw) return { ok: false, error: 'No backup snapshot available yet.' };
      const data = normalize(JSON.parse(raw));
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      return { ok: true, data };
    } catch (_) { return { ok: false, error: 'Backup could not be restored.' }; }
  }

  async function pullFromServer() {
    try {
      const res = await fetch(`${apiBase()}/api/config/company`, { method: 'GET' });
      const data = await res.json();
      if (res.ok && data.ok && data.company) {
        const merged = normalize(data.company);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(merged)); } catch (_) {}
        return merged;
      }
    } catch (_) {}
    return getData();
  }

  function getPaymentWarningText(lang) {
    const d = getData();
    const k = (lang || getLang() || 'tanglish').toLowerCase();
    if (k.includes('tam') && !k.includes('tang')) return d.paymentWarning.tamil || d.paymentWarning.english;
    if (k.includes('en')) return d.paymentWarning.english;
    return d.paymentWarning.tanglish || d.paymentWarning.english;
  }

  function speakWarning(lang) {
    const text = getPaymentWarningText(lang);
    const lKey = (lang || getLang() || 'tanglish').toLowerCase();
    if (window.SG_VOICE && typeof window.SG_VOICE.speakFriendly === 'function') {
      window.SG_VOICE.speakFriendly(text, lKey);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lKey.includes('tam') && !lKey.includes('tang') ? 'ta-IN' : 'en-IN';
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  function getPaymentWarningHtml(lang, opts = {}) {
    const d = getData();
    const text = getPaymentWarningText(lang);
    const btnId = 'sgWarnAudio_' + Math.random().toString(36).slice(2, 7);
    const compact = Boolean(opts.compact);
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        const b = document.getElementById(btnId);
        if (b && !b.dataset.bound) {
          b.dataset.bound = '1';
          b.addEventListener('click', () => speakWarning(lang));
        }
      }, 60);
    }
    return `
      <div style="border-radius:14px;padding:${compact ? '9px 11px' : '12px 14px'};background:#FEF2F2;border:1.5px solid #FCA5A5;color:#7F1D1D;font-size:${compact ? '.73rem' : '.79rem'};line-height:1.4;margin:${compact ? '8px 0' : '12px 0'}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
          <strong style="color:#991B1B">🛡️ Official Company Payment Only</strong>
          <button id="${btnId}" type="button" style="border:1px solid #FCA5A5;background:#fff;color:#991B1B;border-radius:999px;padding:2px 8px;font-size:.69rem;font-weight:800;cursor:pointer">🔊 Hear Warning</button>
        </div>
        <div>${esc(text)}</div>
        <div style="margin-top:4px;font-size:.7rem;color:#B91C1C;font-weight:700">Official Channel: ${esc(d.profile.officialPaymentChannel)}</div>
      </div>
    `;
  }

  function renderScamAlertHtml() {
    const d = getData();
    if (!d.scamAlert || !d.scamAlert.enabled || !d.scamAlert.message) return '';
    return `
      <div class="sg-scam-alert-bar" role="alert" style="background:#991B1B;color:#fff;padding:10px 14px;text-align:center;font-size:.82rem;font-weight:800;border-bottom:2px solid #FCA5A5">
        🚨 SCAM ALERT: ${esc(d.scamAlert.message)}
      </div>
    `;
  }

  function mountScamAlertBar() {
    if (typeof document === 'undefined') return;
    if (document.body.classList.contains('kids-mode-active')) return;
    const old = document.getElementById('sgGlobalScamAlert');
    const html = renderScamAlertHtml();
    if (!html) { if (old) old.remove(); return; }
    if (old) { old.outerHTML = `<div id="sgGlobalScamAlert">${html}</div>`; return; }
    const wrap = document.createElement('div');
    wrap.id = 'sgGlobalScamAlert';
    wrap.innerHTML = html;
    document.body.prepend(wrap);
  }

  // ---------- PNG Official Receipt / Thank-You Card with Deterministic Verification Matrix ----------
  function downloadReceiptPng({ id = 'SG-DEMO', kind = 'DONATION_PLEDGE', title = 'Eco Impact Contribution', amount = '', city = 'India' } = {}) {
    if (typeof document === 'undefined') return false;
    const d = getData();
    const cv = document.createElement('canvas');
    cv.width = 720;
    cv.height = 420;
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 720, 420);
    g.addColorStop(0, '#0F5132');
    g.addColorStop(1, '#198754');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 720, 420);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(24, 24, 672, 372, 20) : ctx.rect(24, 24, 672, 372);
    ctx.fill();

    ctx.fillStyle = '#0F5132';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText(`✅ ${d.profile.companyName}`, 52, 74);
    ctx.fillStyle = '#059669';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText(`OFFICIAL VERIFICATION RECEIPT • ${kind}`, 52, 100);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(String(title).slice(0, 40), 52, 150);
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText(`Official ID: ${id}`, 52, 190);
    if (amount !== '') ctx.fillText(`Contribution: ${amount}`, 52, 222);
    ctx.fillText(`City: ${city}  •  Date: ${new Date().toISOString().slice(0, 10)}`, 52, 254);

    // Deterministic mini verification pattern (QR-style visual seal tied to ID)
    let seed = 0;
    for (let i = 0; i < String(id).length; i++) seed = (seed * 31 + String(id).charCodeAt(i)) >>> 0;
    const ox = 540, oy = 115, sz = 11, grid = 9;
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(ox - 8, oy - 8, sz * grid + 16, sz * grid + 16);
    ctx.strokeStyle = '#0F5132';
    ctx.strokeRect(ox - 8, oy - 8, sz * grid + 16, sz * grid + 16);
    ctx.fillStyle = '#0F172A';
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        if ((r < 2 && c < 2) || (r < 2 && c >= grid - 2) || (r >= grid - 2 && c < 2) || (seed & 1)) {
          ctx.fillRect(ox + c * sz, oy + r * sz, sz - 1, sz - 1);
        }
      }
    }
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.fillText('VERIFY IN APP', ox + 8, oy + sz * grid + 24);

    ctx.fillStyle = '#FEF2F2';
    ctx.fillRect(44, 300, 632, 70);
    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText('OFFICIAL PAYMENT ONLY — Verify ID inside ScrapGenius before trusting any screenshot.', 58, 326);
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText('Payments sent to personal UPI / WhatsApp / agents are NOT covered by company responsibility.', 58, 350);

    const a = document.createElement('a');
    a.download = `ScrapGenius-Receipt-${String(id).replace(/[^A-Za-z0-9_-]/g, '')}.png`;
    a.href = cv.toDataURL('image/png');
    a.click();
    return true;
  }

  // ---------- Public Combined Renderer (Website + User App Modal) ----------
  function renderCompanySectionsHtml(d, opts = {}) {
    const p = d.profile;
    const tr = d.transparency || {};
    const activeSocials = (d.socials || []).filter((s) => s.active && safeHttpsUrl(s.url));
    const activePartners = (d.partners || []).filter((pt) => pt.active);
    const activeProofs = (d.proofs || []).filter((pf) => pf.active);
    const yt = safeYtEmbed(p.introVideoEmbed);
    const pfx = opts.prefix || 'sgc';
    return `
      ${d.scamAlert && d.scamAlert.enabled && d.scamAlert.message ? `<div style="padding:12px 14px;border-radius:14px;background:#991B1B;color:#fff;font-weight:800;font-size:.84rem;margin-bottom:14px">🚨 SCAM ALERT: ${esc(d.scamAlert.message)}</div>` : ''}

      <!-- 1. Official Payment-Only Warning & Trust Verifier -->
      <div style="border-radius:18px;background:#fff;border:1.5px solid #FCA5A5;padding:16px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <strong style="font-size:1.05rem;color:#991B1B">🛡️ Donor Trust &amp; Official Payment Verification</strong>
          <button id="${pfx}ReportScamBtn" type="button" style="border:1px solid #FCA5A5;background:#FEF2F2;color:#991B1B;border-radius:999px;padding:5px 11px;font-size:.74rem;font-weight:800;cursor:pointer">🚨 Report Fake Account</button>
        </div>
        ${getPaymentWarningHtml(opts.lang || getLang())}
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px">
          <input id="${pfx}VerifyInp" type="text" maxlength="64" placeholder="Enter Order or Pledge ID (e.g. ORD-... / PLG-...)" style="flex:1 1 210px;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;font-size:.84rem" />
          <button id="${pfx}VerifyBtn" type="button" style="padding:9px 15px;border-radius:10px;border:none;background:#198754;color:#fff;font-weight:800;font-size:.84rem;cursor:pointer">✅ Verify Receipt ID</button>
        </div>
        <div id="${pfx}VerifyOut" style="font-size:.8rem;margin-top:8px;font-weight:600"></div>
      </div>

      <!-- 2. About App & Company Details -->
      <div style="border-radius:18px;background:#fff;border:1px solid rgba(25,135,84,0.2);padding:16px;margin-bottom:16px">
        <strong style="font-size:1.08rem;color:#0F5132;display:block;margin-bottom:4px">🏢 About ${esc(p.appName)} &amp; Company Details</strong>
        <div style="font-size:.82rem;color:#059669;font-weight:700;margin-bottom:8px">${esc(p.companyName)} — ${esc(p.tagline)}</div>
        <p style="margin:0 0 8px;font-size:.86rem;color:#334155;line-height:1.45">${esc(p.story)}</p>
        <p style="margin:0 0 10px;font-size:.83rem;color:#0F5132"><strong>Mission:</strong> ${esc(p.mission)}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;font-size:.79rem;color:#334155">
          ${p.legalEntity ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>Legal Entity:</strong><br/>${esc(p.legalEntity)}</div>` : ''}
          ${p.cinOrReg ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>Reg / CIN:</strong><br/>${esc(p.cinOrReg)}</div>` : ''}
          ${p.gstOrPan ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>GST / PAN:</strong><br/>${esc(p.gstOrPan)}</div>` : ''}
          ${p.ngo80g ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>12A / 80G:</strong><br/>${esc(p.ngo80g)}</div>` : ''}
          <div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>📍 Address:</strong><br/>${esc(p.address || 'Tamil Nadu, India')}</div>
          ${p.supportEmail ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>📧 Support Email:</strong><br/>${esc(p.supportEmail)}</div>` : ''}
          ${p.supportPhone ? `<div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>📞 Support Phone:</strong><br/>${esc(p.supportPhone)}</div>` : ''}
          <div style="padding:8px;border-radius:10px;background:#F4FBF6"><strong>🕒 Hours:</strong><br/>${esc(p.businessHours)}</div>
        </div>
        ${(p.grievanceOfficer || p.grievanceEmail || p.refundPolicy) ? `
          <div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:#FFFBEB;border:1px solid #FCD34D;font-size:.77rem;color:#78350F">
            <strong>⚖️ Grievance Officer &amp; Refund Policy:</strong>
            ${p.grievanceOfficer ? `${esc(p.grievanceOfficer)} • ` : ''}${p.grievanceEmail ? `${esc(p.grievanceEmail)} • ` : ''}SLA: ${esc(p.grievanceSla || '48–72 hours')}<br/>
            ${esc(p.refundPolicy)}
          </div>
        ` : ''}
        ${yt ? `<div style="margin-top:12px;position:relative;padding-bottom:56.25%;height:0;border-radius:12px;overflow:hidden"><iframe src="${esc(yt)}" title="How ScrapGenius Works Safely" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>` : ''}
      </div>

      <!-- 3. Official Social Media Platforms -->
      <div style="border-radius:18px;background:#fff;border:1px solid rgba(25,135,84,0.2);padding:16px;margin-bottom:16px">
        <strong style="font-size:1.05rem;color:#0F5132;display:block;margin-bottom:4px">📱 Official Verified Social Media</strong>
        <p style="margin:0 0 10px;font-size:.78rem;color:#64748B">Only trust accounts listed here. Report any impersonators claiming to be ScrapGenius!</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${activeSocials.length
            ? activeSocials.map((s) => `<a href="${esc(safeHttpsUrl(s.url))}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;background:#ECFDF5;border:1px solid #86EFAC;color:#065F46;font-size:.82rem;font-weight:800;text-decoration:none">${esc(s.icon)} ${esc(s.label)} ✅</a>`).join('')
            : '<div style="font-size:.82rem;color:#64748B;background:#F8FAFC;padding:10px 12px;border-radius:10px">Official social links are being verified &amp; published via Developer Console.</div>'}
        </div>
      </div>

      <!-- 4. Featured Partners & Become a Partner -->
      <div style="border-radius:18px;background:#fff;border:1px solid rgba(25,135,84,0.2);padding:16px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <strong style="font-size:1.05rem;color:#0F5132">🤝 Featured Eco Partners &amp; Sponsors</strong>
          <button id="${pfx}PartnerOpenBtn" type="button" style="border:1px solid #198754;background:#ECFDF5;color:#0F5132;border-radius:999px;padding:5px 11px;font-size:.76rem;font-weight:800;cursor:pointer">+ Become a Partner</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px">
          ${activePartners.map((pt) => {
            const wUrl = safeHttpsUrl(pt.website);
            return `
              <div style="border:1px solid #CBD5E1;border-radius:14px;padding:12px;background:#F9FCFA">
                <div style="font-size:1.35rem;margin-bottom:4px">${esc(pt.icon)} <strong style="font-size:.92rem;color:#0F5132">${esc(pt.name)}</strong> ${pt.verified ? '<span style="font-size:.66rem;background:#DCFCE7;color:#166534;padding:2px 6px;border-radius:999px;font-weight:800">✅ Verified</span>' : ''}</div>
                <div style="font-size:.73rem;color:#059669;font-weight:700;margin-bottom:4px">${esc(pt.category)} • 📍 ${esc(pt.city)}</div>
                <p style="margin:0 0 6px;font-size:.78rem;color:#475569">${esc(pt.contribution)}</p>
                ${wUrl ? `<a href="${esc(wUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:.74rem;font-weight:800;color:#198754">Visit Official Site →</a>` : ''}
              </div>
            `;
          }).join('') || '<div style="font-size:.82rem;color:#64748B">Partner listings coming soon.</div>'}
        </div>
        <form id="${pfx}PartnerForm" hidden style="margin-top:12px;padding:12px;border-radius:12px;background:#F0FDF4;border:1px solid #86EFAC;display:grid;gap:8px">
          <strong style="font-size:.86rem;color:#065F46">Apply to Join as Official Partner (Manual Approval Only)</strong>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px">
            <input id="${pfx}PtName" type="text" required maxlength="80" placeholder="School / NGO / Sponsor Name" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem" />
            <input id="${pfx}PtCity" type="text" maxlength="40" placeholder="City" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem" />
            <select id="${pfx}PtCat" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem;background:#fff">
              <option value="School">School / College</option>
              <option value="NGO">NGO / Green Club</option>
              <option value="Nursery">Nursery Partner</option>
              <option value="CSR">CSR Sponsor</option>
              <option value="Recycler">Recycling Partner</option>
            </select>
            <input id="${pfx}PtEmail" type="email" maxlength="80" placeholder="Official Email" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem" />
          </div>
          <input id="${pfx}PtWeb" type="url" maxlength="200" placeholder="Official https:// website (optional)" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem" />
          <textarea id="${pfx}PtMsg" rows="2" maxlength="240" placeholder="How would you like to collaborate? (no shortener links)" style="padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;font-size:.82rem"></textarea>
          <button type="submit" style="padding:9px 14px;border-radius:10px;border:none;background:#198754;color:#fff;font-weight:800;font-size:.82rem;cursor:pointer">Submit Partner Request</button>
          <div id="${pfx}PtOut" style="font-size:.78rem;font-weight:700"></div>
        </form>
      </div>

      <!-- 5. Monthly Public Transparency & Where Your Donation Went -->
      <div style="border-radius:18px;background:#fff;border:1px solid rgba(25,135,84,0.2);padding:16px">
        <strong style="font-size:1.05rem;color:#0F5132;display:block;margin-bottom:8px">📊 Monthly Public Transparency &amp; Impact Proof</strong>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:12px;text-align:center">
          <div style="padding:10px;border-radius:12px;background:#ECFDF5"><strong style="display:block;font-size:1.15rem;color:#065F46">${Number(tr.verifiedSeeds || 0)}</strong><span style="font-size:.7rem;color:#475569">🌱 Seeds Verified</span></div>
          <div style="padding:10px;border-radius:12px;background:#F0FDF4"><strong style="display:block;font-size:1.15rem;color:#15803D">${Number(tr.verifiedNursery || 0)}</strong><span style="font-size:.7rem;color:#475569">🪴 Saplings</span></div>
          <div style="padding:10px;border-radius:12px;background:#FFFBEB"><strong style="display:block;font-size:1.15rem;color:#B45309">${Number(tr.verifiedPetCare || 0)}</strong><span style="font-size:.7rem;color:#475569">🐾 Pet Care</span></div>
          <div style="padding:10px;border-radius:12px;background:#FEF2F2"><strong style="display:block;font-size:1.15rem;color:#991B1B">${Number(tr.scamsBlocked || 0)}</strong><span style="font-size:.7rem;color:#475569">🛡️ Threats Blocked</span></div>
          <div style="padding:10px;border-radius:12px;background:#EFF6FF"><strong style="display:block;font-size:1.15rem;color:#1D4ED8">${esc(tr.grievanceSla || '48–72h')}</strong><span style="font-size:.7rem;color:#475569">⏱️ Support SLA</span></div>
        </div>
        ${activeProofs.length ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
            ${activeProofs.map((pf) => {
              const img = safeHttpsUrl(pf.photoUrl);
              return `
                <div style="border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;background:#F8FAFC">
                  ${img ? `<img src="${esc(img)}" alt="${esc(pf.title)}" style="width:100%;height:120px;object-fit:cover;display:block" loading="lazy" />` : ''}
                  <div style="padding:10px">
                    <strong style="font-size:.84rem;color:#0F5132">${esc(pf.title)}</strong>
                    <div style="font-size:.71rem;color:#64748B;margin:2px 0">📍 ${esc(pf.city)} • ${esc(pf.date || '')} • Qty: ${esc(pf.qty)}</div>
                    <div style="font-size:.76rem;color:#334155">${esc(pf.summary)}</div>
                  </div>
                </div>`;
            }).join('')}
          </div>` : ''}
      </div>
    `;
  }

  function wireCompanyEvents(root, pfx = 'sgc') {
    if (!root) return;
    const vBtn = root.querySelector(`#${pfx}VerifyBtn`);
    if (vBtn) {
      vBtn.addEventListener('click', async () => {
        const inp = root.querySelector(`#${pfx}VerifyInp`);
        const out = root.querySelector(`#${pfx}VerifyOut`);
        const id = (inp?.value || '').trim().toUpperCase();
        if (!id || id.length < 4) { out.style.color = '#DC2626'; out.textContent = 'Enter a valid Order or Pledge ID.'; return; }
        out.style.color = '#475569'; out.textContent = 'Checking official ScrapGenius records...';
        try {
          const res = await fetch(`${apiBase()}/api/trust/verify?id=${encodeURIComponent(id)}`);
          const data = await res.json();
          if (res.ok && data.verified) {
            out.style.color = '#059669';
            out.textContent = `✅ VERIFIED OFFICIAL ${data.kind} (${data.id}) — Status: ${data.status}${data.city ? ' • ' + data.city : ''}`;
          } else {
            out.style.color = '#DC2626';
            out.textContent = `🚨 NOT VERIFIED: ${data.message || data.error || 'ID not found in official records.'}`;
          }
        } catch (_) {
          out.style.color = '#B45309'; out.textContent = 'Server temporarily unreachable. Please retry shortly.';
        }
      });
    }
    const rsBtn = root.querySelector(`#${pfx}ReportScamBtn`);
    if (rsBtn) {
      rsBtn.addEventListener('click', () => {
        if (window.SG_SUPPORT && typeof window.SG_SUPPORT.openUserModal === 'function') {
          window.SG_SUPPORT.openUserModal();
        } else {
          alert('To report a fake account or scam, open the ScrapGenius User App → Help & Support tab and share the screenshot/details.');
        }
      });
    }
    const poBtn = root.querySelector(`#${pfx}PartnerOpenBtn`);
    const pForm = root.querySelector(`#${pfx}PartnerForm`);
    if (poBtn && pForm) {
      poBtn.addEventListener('click', () => { pForm.hidden = !pForm.hidden; });
      pForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const out = root.querySelector(`#${pfx}PtOut`);
        out.style.color = '#475569'; out.textContent = 'Submitting safely...';
        try {
          const res = await fetch(`${apiBase()}/api/partners/apply`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: root.querySelector(`#${pfx}PtName`).value,
              city: root.querySelector(`#${pfx}PtCity`).value,
              category: root.querySelector(`#${pfx}PtCat`).value,
              email: root.querySelector(`#${pfx}PtEmail`).value,
              website: root.querySelector(`#${pfx}PtWeb`).value,
              message: root.querySelector(`#${pfx}PtMsg`).value
            })
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            out.style.color = '#059669';
            out.textContent = `✅ Request ${data.id} submitted! Status: PENDING Developer approval.`;
            pForm.reset();
          } else {
            out.style.color = '#DC2626';
            out.textContent = data.error || 'Could not submit request.';
          }
        } catch (_) {
          out.style.color = '#DC2626'; out.textContent = 'Network error — please retry.';
        }
      });
    }
  }

  async function mountWebsiteSections() {
    if (typeof document === 'undefined') return;
    const host = document.getElementById('sgWebsiteCompanySection');
    if (!host) return;
    host.innerHTML = renderCompanySectionsHtml(getData(), { prefix: 'sgw' });
    wireCompanyEvents(host, 'sgw');
    const live = await pullFromServer();
    host.innerHTML = renderCompanySectionsHtml(live, { prefix: 'sgw' });
    wireCompanyEvents(host, 'sgw');
    mountScamAlertBar();
  }

  async function openAboutModal() {
    if (typeof document === 'undefined') return;
    const old = document.getElementById('sgAboutModalBackdrop');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'sgAboutModalBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.74);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:680px;max-height:90vh;overflow-y:auto;background:#F4FBF6;color:#0F172A;border-radius:20px;padding:16px;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <strong style="font-size:1.1rem;color:#0F5132">🏢 About, Partners &amp; Donor Trust</strong>
          <button id="sgAboutClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 10px;cursor:pointer;font-weight:800">✕</button>
        </div>
        <div id="sgAboutModalBody">${renderCompanySectionsHtml(getData(), { prefix: 'sgm' })}</div>
        <div style="margin-top:14px;padding:12px;border-radius:14px;background:#FEF2F2;border:1px solid #FCA5A5">
          <strong style="font-size:.84rem;color:#991B1B;display:block;margin-bottom:4px">🗑️ Privacy &amp; DPDP Act 2023 — Delete My Data</strong>
          <p style="margin:0 0 8px;font-size:.74rem;color:#7F1D1D">Clear your account profile, saved progress, and local device data anytime.</p>
          <button id="sgDpdpDeleteBtn" type="button" style="border:none;background:#DC2626;color:#fff;border-radius:10px;padding:7px 12px;font-size:.76rem;font-weight:800;cursor:pointer">Delete My Account &amp; Data</button>
          <div id="sgDpdpDeleteMsg" style="font-size:.74rem;color:#991B1B;margin-top:6px;font-weight:700"></div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector('#sgAboutClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    wrap.querySelector('#sgDpdpDeleteBtn')?.addEventListener('click', async () => {
      const typed = prompt('Type DELETE to permanently remove your local account & request server deletion:');
      if (typed !== 'DELETE') return;
      const msg = wrap.querySelector('#sgDpdpDeleteMsg');
      let email = '';
      try { email = JSON.parse(localStorage.getItem('scrapgenius_auth_v1') || '{}').currentEmail || ''; } catch (_) {}
      try {
        const res = await fetch(`${apiBase()}/api/account/delete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ confirm: 'DELETE', email })
        });
        const data = await res.json().catch(() => ({}));
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && (k.startsWith('scrapgenius_') || k.startsWith('sg_'))) keys.push(k);
        }
        keys.forEach((k) => localStorage.removeItem(k));
        msg.style.color = '#065F46';
        msg.textContent = `✅ Account & device data deleted (${data.requestId || 'LOCAL'}). Reloading...`;
        setTimeout(() => window.location.reload(), 1100);
      } catch (_) {
        msg.textContent = '⚠️ Server unreachable — please retry when online.';
      }
    });
    wireCompanyEvents(wrap.querySelector('#sgAboutModalBody'), 'sgm');
    const live = await pullFromServer();
    const body = wrap.querySelector('#sgAboutModalBody');
    if (body) { body.innerHTML = renderCompanySectionsHtml(live, { prefix: 'sgm' }); wireCompanyEvents(body, 'sgm'); }
  }

  // ---------- Developer Console Tab (#panel-company) ----------
  function mountDevTab() {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('panel-company');
    if (!panel) return;

    function render(data) {
      const d = data || getData();
      const p = d.profile;
      const w = d.paymentWarning;
      const field = (id, label, val, type = 'text') => `
        <label style="font-size:.75rem;color:var(--muted);display:block">${label}
          <input id="${id}" class="dev-input" style="margin:4px 0 0" type="${type}" value="${esc(val)}" />
        </label>`;
      panel.innerHTML = `
        <div class="section-card">
          <div class="section-head">
            <div>
              <h2>🏢 About App, Company, Socials, Partners &amp; Donor Trust Studio</h2>
              <p>Single source of truth synced live to <strong>Website + User App + Donor Hub + Kids Parent Gate</strong>. Strict HTTPS &amp; zero-PII enforced.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button id="coPullBtn" class="btn btn-sm" type="button">🔄 Pull Live</button>
              <button id="coUndoBtn" class="btn btn-sm" type="button">↺ Undo Last Save</button>
            </div>
          </div>

          <div style="margin:12px 0;padding:12px;border-radius:14px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.45)">
            <strong style="display:block;font-size:.88rem;color:#FCA5A5;margin-bottom:6px">🚨 Live Scam Alert Banner (1-Tap Global Broadcast)</strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">
              <label style="font-size:.75rem;color:var(--muted)">Banner Status
                <select id="co_scam_on" class="dev-input" style="margin:4px 0 0">
                  <option value="false" ${!d.scamAlert.enabled ? 'selected' : ''}>OFF (Normal)</option>
                  <option value="true" ${d.scamAlert.enabled ? 'selected' : ''}>ON (Red Alert Active)</option>
                </select>
              </label>
              ${field('co_scam_msg', 'Alert Message', d.scamAlert.message || '')}
            </div>
          </div>

          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">1️⃣ Company, Legal &amp; Grievance Details</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:8px">
              ${field('co_appName', 'App Name', p.appName)}
              ${field('co_companyName', 'Company Name', p.companyName)}
              ${field('co_legalEntity', 'Legal Entity (Pvt Ltd / Trust)', p.legalEntity)}
              ${field('co_cinOrReg', 'Reg / CIN / MSME No (optional)', p.cinOrReg)}
              ${field('co_gstOrPan', 'GST / PAN (optional)', p.gstOrPan)}
              ${field('co_ngo80g', '12A / 80G (optional)', p.ngo80g)}
              ${field('co_email', 'Official Support Email', p.supportEmail, 'email')}
              ${field('co_phone', 'Official Support Phone', p.supportPhone)}
              ${field('co_address', 'Office Address', p.address)}
              ${field('co_hours', 'Business Hours', p.businessHours)}
              ${field('co_domain', 'Official Website (https://)', p.officialDomain, 'url')}
              ${field('co_paych', 'Official Payment Channel Label', p.officialPaymentChannel)}
              ${field('co_griev_name', 'Grievance Officer Name', p.grievanceOfficer)}
              ${field('co_griev_email', 'Grievance Email', p.grievanceEmail, 'email')}
              ${field('co_griev_sla', 'Response SLA', p.grievanceSla)}
              ${field('co_yt', 'Safe-Pay YouTube Embed URL', p.introVideoEmbed, 'url')}
            </div>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:8px">Tagline<input id="co_tagline" class="dev-input" style="margin:4px 0 0" value="${esc(p.tagline)}" /></label>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:6px">About Story<textarea id="co_story" class="dev-input" rows="2" style="margin:4px 0 0">${esc(p.story)}</textarea></label>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:6px">Mission<input id="co_mission" class="dev-input" style="margin:4px 0 0" value="${esc(p.mission)}" /></label>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:6px">Refund &amp; Cancellation Policy<textarea id="co_refund" class="dev-input" rows="2" style="margin:4px 0 0">${esc(p.refundPolicy)}</textarea></label>
          </div>

          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">2️⃣ Official Payment-Only Warning (Shown on Donors, Checkout, Website &amp; Kids Parent Gate)</h3>
            <label style="font-size:.75rem;color:var(--muted);display:block">Tanglish<textarea id="co_warn_tg" class="dev-input" rows="2" style="margin:4px 0 0">${esc(w.tanglish)}</textarea></label>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:6px">தமிழ் (Tamil)<textarea id="co_warn_ta" class="dev-input" rows="2" style="margin:4px 0 0">${esc(w.tamil)}</textarea></label>
            <label style="font-size:.75rem;color:var(--muted);display:block;margin-top:6px">English<textarea id="co_warn_en" class="dev-input" rows="2" style="margin:4px 0 0">${esc(w.english)}</textarea></label>
          </div>

          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">3️⃣ Official Social Media Links (Strict HTTPS Only)</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">
              ${(d.socials || []).map((s, i) => `
                <div style="padding:8px;border-radius:10px;border:1px solid var(--border);background:var(--surface)">
                  <label style="font-size:.75rem;font-weight:700;display:flex;justify-content:space-between;align-items:center">
                    <span>${esc(s.icon)} ${esc(s.label)}</span>
                    <input type="checkbox" data-soc-on="${i}" ${s.active ? 'checked' : ''} />
                  </label>
                  <input class="dev-input" data-soc-url="${i}" type="url" placeholder="https://..." value="${esc(s.url)}" style="margin:6px 0 0;font-size:.82rem" />
                </div>`).join('')}
            </div>
          </div>

          <div style="margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <h3 style="margin:0 0 8px;font-size:.94rem">4️⃣ Featured Partners (${(d.partners || []).length})</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px">
              <input id="co_new_pt_name" class="dev-input" placeholder="Partner Name" style="margin:0" />
              <input id="co_new_pt_city" class="dev-input" placeholder="City" style="margin:0" />
              <input id="co_new_pt_cat" class="dev-input" placeholder="Category (School/NGO/CSR)" style="margin:0" />
              <input id="co_new_pt_web" class="dev-input" placeholder="https:// website" style="margin:0" />
              <input id="co_new_pt_desc" class="dev-input" placeholder="Contribution summary" style="margin:0" />
              <button id="coAddPartnerBtn" class="btn btn-sm btn-primary" type="button">➕ Add Partner</button>
            </div>
            <div id="coPartnersList" style="display:grid;gap:6px;font-size:.8rem">
              ${(d.partners || []).map((pt, i) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border)">
                  <span>${esc(pt.icon)} <strong>${esc(pt.name)}</strong> • ${esc(pt.category)} • ${esc(pt.city)}</span>
                  <button class="btn btn-danger btn-sm" data-co-del-pt="${i}" type="button">Remove</button>
                </div>`).join('')}
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px">
            <button id="coSaveSyncBtn" class="btn btn-primary" type="button">💾 Save ALL &amp; Sync Live</button>
            <span id="coStatusMsg" style="font-size:.8rem;color:#9ff0bf;font-weight:700"></span>
          </div>
        </div>
      `;

      const msg = panel.querySelector('#coStatusMsg');
      const gv = (id) => panel.querySelector('#' + id)?.value || '';

      function readForm() {
        const curr = getData();
        const socials = (curr.socials || []).map((s, i) => ({
          ...s,
          url: panel.querySelector(`[data-soc-url="${i}"]`)?.value || '',
          active: Boolean(panel.querySelector(`[data-soc-on="${i}"]`)?.checked)
        }));
        return {
          ...curr,
          profile: {
            ...curr.profile,
            appName: gv('co_appName'), companyName: gv('co_companyName'), legalEntity: gv('co_legalEntity'),
            cinOrReg: gv('co_cinOrReg'), gstOrPan: gv('co_gstOrPan'), ngo80g: gv('co_ngo80g'),
            supportEmail: gv('co_email'), supportPhone: gv('co_phone'), address: gv('co_address'),
            businessHours: gv('co_hours'), officialDomain: gv('co_domain'), officialPaymentChannel: gv('co_paych'),
            grievanceOfficer: gv('co_griev_name'), grievanceEmail: gv('co_griev_email'), grievanceSla: gv('co_griev_sla'),
            introVideoEmbed: gv('co_yt'), tagline: gv('co_tagline'), story: gv('co_story'),
            mission: gv('co_mission'), refundPolicy: gv('co_refund')
          },
          paymentWarning: { tanglish: gv('co_warn_tg'), tamil: gv('co_warn_ta'), english: gv('co_warn_en') },
          scamAlert: { enabled: gv('co_scam_on') === 'true', message: gv('co_scam_msg') },
          socials
        };
      }

      panel.querySelector('#coAddPartnerBtn')?.addEventListener('click', () => {
        const name = gv('co_new_pt_name').trim();
        if (!name) return;
        const next = readForm();
        next.partners.unshift({
          id: 'pt-' + Date.now().toString(36),
          name,
          icon: '🤝',
          category: gv('co_new_pt_cat').trim() || 'Partner',
          city: gv('co_new_pt_city').trim() || 'India',
          contribution: gv('co_new_pt_desc').trim() || 'Verified eco partner',
          website: safeHttpsUrl(gv('co_new_pt_web')),
          verified: true,
          active: true
        });
        render(saveLocal(next));
      });
      panel.querySelectorAll('[data-co-del-pt]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = readForm();
          next.partners.splice(Number(b.dataset.coDelPt), 1);
          render(saveLocal(next));
        });
      });
      panel.querySelector('#coUndoBtn')?.addEventListener('click', () => {
        const r = restoreBackup();
        if (!r.ok) { msg.textContent = r.error; return; }
        render(r.data);
        const m2 = panel.querySelector('#coStatusMsg');
        if (m2) m2.textContent = '↺ Previous backup restored locally.';
      });
      panel.querySelector('#coPullBtn')?.addEventListener('click', async () => {
        const live = await pullFromServer();
        render(live);
        const m2 = panel.querySelector('#coStatusMsg');
        if (m2) m2.textContent = '✅ Pulled latest live Company & Trust config.';
      });
      panel.querySelector('#coSaveSyncBtn')?.addEventListener('click', async () => {
        const saved = saveLocal(readForm());
        const pin = prompt('Enter Developer PIN to publish live across App, Website, Donors & Kids:') || '';
        if (!pin) { msg.textContent = '✅ Saved locally (PIN skipped for live sync).'; return; }
        msg.textContent = 'Publishing live...';
        try {
          const res = await fetch(`${apiBase()}/api/dev/company`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
            body: JSON.stringify(saved)
          });
          const out = await res.json();
          if (res.ok && out.ok) {
            msg.textContent = `✅ Published LIVE! Trust AI Score: ${out.report ? out.report.trustScore : '--'}/100`;
            if (window.SG_TRUST_AI && typeof window.SG_TRUST_AI.runAudit === 'function') window.SG_TRUST_AI.runAudit();
          } else {
            msg.textContent = `⚠️ Saved locally (server: ${out.error || res.status})`;
          }
        } catch (_) {
          msg.textContent = '⚠️ Saved locally (backend unreachable).';
        }
      });
    }

    render();
  }

  function injectUserAboutButton() {
    if (typeof document === 'undefined') return;
    if (/developer\.html|welcome\.html/i.test(window.location.pathname || '')) return;
    if (document.body.classList.contains('kids-mode-active')) return;
    const footerActions = document.querySelector('#plansModal .dialog-card');
    if (footerActions && !document.getElementById('sgPlansPayWarn')) {
      const box = document.createElement('div');
      box.id = 'sgPlansPayWarn';
      box.innerHTML = getPaymentWarningHtml(getLang(), { compact: true });
      const note = footerActions.querySelector('.auth-demo-note');
      if (note) footerActions.insertBefore(box, note);
      else footerActions.appendChild(box);
    }
    const navActions = document.querySelector('.topbar-actions');
    if (navActions && !document.getElementById('sgAboutInfoBtn')) {
      const btn = document.createElement('button');
      btn.id = 'sgAboutInfoBtn';
      btn.type = 'button';
      btn.className = 'icon-btn';
      btn.title = 'About Company, Partners & Donor Trust';
      btn.setAttribute('aria-label', 'About Company and Donor Trust');
      btn.textContent = 'ℹ️';
      btn.addEventListener('click', openAboutModal);
      navActions.insertBefore(btn, navActions.lastElementChild || null);
    }
  }

  if (typeof document !== 'undefined') {
    const boot = () => {
      if (/developer\.html/i.test(window.location.pathname || '')) {
        mountDevTab();
      } else if (/welcome\.html/i.test(window.location.pathname || '')) {
        mountWebsiteSections();
      } else {
        mountScamAlertBar();
        injectUserAboutButton();
        pullFromServer().then(() => { mountScamAlertBar(); }).catch(() => {});
      }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 180));
    else setTimeout(boot, 180);
  }

  return {
    DEFAULTS,
    getData,
    saveLocal,
    restoreBackup,
    pullFromServer,
    safeHttpsUrl,
    safeYtEmbed,
    getPaymentWarningText,
    getPaymentWarningHtml,
    speakWarning,
    downloadReceiptPng,
    renderCompanySectionsHtml,
    openAboutModal,
    mountWebsiteSections,
    mountDevTab,
    mountScamAlertBar
  };
})();
