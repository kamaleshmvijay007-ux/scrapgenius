/* ScrapGenius — Verified Referral & Invite Reward System (v102)
 * Anti-cheat safe: Rewards (Rare Seed + ₹20 Market Coupon + Invite Champion Badge)
 * unlock ONLY after the invited friend completes their first verified photo task.
 * Zero self-referral, zero free XP bypass, Tanglish / Tamil / English.
 */
(function () {
  'use strict';

  const KEY = 'sg_referral_v1';
  const APP_URL = 'https://kamaleshmvijay007-ux.github.io/scrapgenius/';
  const REWARD_COUPON_INR = 20;

  const COPY = {
    tanglish: {
      title: '🤝 Invite Friends & Win Eco Rewards',
      sub: 'Un friend join panni first verified task mudicha udane renduperukkum: Rare Seed 🌱 + ₹20 Market Coupon 🎟️ + Badge 🏅!',
      codeLabel: 'Your Invite Code:',
      copyBtn: '📋 Copy',
      shareBtn: '📲 Share Invite',
      copied: 'Invite link copied!',
      stats: (v, p, c) => `Verified: ${v} • Pending: ${p} • Coupons: ₹${c}`,
      applyPh: 'Friend invite code (SG-...)',
      applyBtn: 'Apply',
      selfBlock: 'Un own invite code-a use panna mudiyadhu!',
      badCode: 'Valid invite code enter pannunga (SG-XXXX).',
      applied: (code) => `Code ${code} saved! 1st verified task mudicha udane reward unlock aagum.`,
      unlockedMsg: '🎉 Referral Verified! Rare Seed + ₹20 Coupon unlocked!'
    },
    tamil: {
      title: '🤝 நண்பர்களை அழைத்து பரிசு வெல்லுங்க',
      sub: 'உங்க நண்பர் முதல் சரிபார்க்கப்பட்ட பணியை முடித்ததும் இருவருக்கும்: அரிய விதை 🌱 + ₹20 கூப்பன் 🎟️ + பேட்ஜ் 🏅!',
      codeLabel: 'உங்க அழைப்பு குறியீடு:',
      copyBtn: '📋 நகலெடு',
      shareBtn: '📲 பகிர்க',
      copied: 'அழைப்பு லிங்க் நகலெடுக்கப்பட்டது!',
      stats: (v, p, c) => `உறுதியானவை: ${v} • நிலுவை: ${p} • கூப்பன்: ₹${c}`,
      applyPh: 'நண்பரின் குறியீடு (SG-...)',
      applyBtn: 'சேர்',
      selfBlock: 'உங்க சொந்த குறியீட்டைப் பயன்படுத்த முடியாது!',
      badCode: 'சரியான குறியீட்டை உள்ளிடவும் (SG-XXXX).',
      applied: (code) => `${code} சேமிக்கப்பட்டது! முதல் பணி முடிந்ததும் பரிசு திறக்கும்.`,
      unlockedMsg: '🎉 பரிசு திறந்தது! அரிய விதை + ₹20 கூப்பன் கிடைத்தது!'
    },
    en: {
      title: '🤝 Invite Friends & Earn Eco Rewards',
      sub: 'When your friend completes their first verified task, you both unlock a Rare Seed 🌱 + ₹20 Market Coupon 🎟️ + Badge 🏅!',
      codeLabel: 'Your Invite Code:',
      copyBtn: '📋 Copy',
      shareBtn: '📲 Share Invite',
      copied: 'Invite link copied!',
      stats: (v, p, c) => `Verified: ${v} • Pending: ${p} • Coupons: ₹${c}`,
      applyPh: 'Friend invite code (SG-...)',
      applyBtn: 'Apply',
      selfBlock: 'You cannot use your own invite code.',
      badCode: 'Please enter a valid invite code (SG-XXXX).',
      applied: (code) => `Code ${code} saved! Complete 1 verified task to unlock the reward.`,
      unlockedMsg: '🎉 Referral Verified! Rare Seed + ₹20 Coupon unlocked!'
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

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function genCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'SG-';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.myCode) return raw;
    } catch (_) {}
    const init = {
      myCode: genCode(),
      referredBy: null,
      referredVerified: false,
      verifiedCount: 0,
      pendingCount: 0,
      coupons: [],
      rareSeeds: 0,
      badgeUnlocked: false,
      appliedCodes: []
    };
    save(init);
    return init;
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getInviteUrl() {
    return `${APP_URL}?ref=${encodeURIComponent(load().myCode)}`;
  }

  function applyReferralCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const c = COPY[getLang()];
    if (!/^SG-[A-Z0-9]{4,10}$/.test(code)) {
      return { ok: false, error: c.badCode };
    }
    const st = load();
    if (code === st.myCode) {
      return { ok: false, error: c.selfBlock };
    }
    if (st.referredBy) {
      return { ok: false, error: 'A referral code is already applied on this account.' };
    }
    st.referredBy = code;
    st.referredVerified = false;
    save(st);
    return { ok: true, code, message: c.applied(code) };
  }

  // Called strictly when the user completes a real verified photo/DIY task
  function onVerifiedTask() {
    const st = load();
    if (st.referredBy && !st.referredVerified) {
      st.referredVerified = true;
      st.verifiedCount += 1;
      st.rareSeeds += 1;
      st.badgeUnlocked = true;
      const couponCode = 'ECO20-' + Date.now().toString(36).toUpperCase().slice(-5);
      st.coupons.unshift({
        code: couponCode,
        amountInr: REWARD_COUPON_INR,
        used: false,
        ts: new Date().toISOString()
      });
      save(st);
      try {
        if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
          window.SG_PAY_GUARD.appendLog('REFERRAL_VERIFIED', `Unlocked ₹${REWARD_COUPON_INR} coupon ${couponCode} for ${st.referredBy}`, couponCode);
        }
      } catch (_) {}
      renderCard();
      return { unlocked: true, couponCode, rareSeeds: st.rareSeeds };
    }
    return { unlocked: false };
  }

  function captureUrlRef() {
    try {
      const ref = new URLSearchParams(window.location.search || '').get('ref');
      if (ref) applyReferralCode(ref);
    } catch (_) {}
  }

  function getStats() {
    const st = load();
    const activeCouponInr = st.coupons.filter((x) => !x.used).reduce((s, x) => s + Number(x.amountInr || 0), 0);
    return {
      myCode: st.myCode,
      referredBy: st.referredBy,
      referredVerified: st.referredVerified,
      verifiedCount: st.verifiedCount,
      pendingCount: st.referredBy && !st.referredVerified ? 1 : 0,
      activeCouponInr,
      rareSeeds: st.rareSeeds,
      badgeUnlocked: st.badgeUnlocked,
      coupons: st.coupons
    };
  }

  function renderCard() {
    const host = document.getElementById('viewSaved');
    if (!host) return;
    let card = document.getElementById('sgReferralCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'sgReferralCard';
      card.style.cssText = 'margin:14px 0;padding:15px;border-radius:18px;background:linear-gradient(135deg,#ECFDF5,#FFFBEB);border:1px solid rgba(27,107,74,0.22);color:#1F2421;box-sizing:border-box;width:100%;max-width:100%;';
      host.appendChild(card);
    }
    const c = COPY[getLang()];
    const s = getStats();
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong style="font-size:0.98rem;color:#1B6B4A">${c.title}</strong>
        ${s.badgeUnlocked ? '<span style="font-size:0.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#D97706;color:#fff">🏅 Invite Champion</span>' : ''}
      </div>
      <p style="margin:0 0 10px;font-size:0.8rem;color:#334155;line-height:1.38">${c.sub}</p>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 11px;border-radius:12px;background:#fff;border:1px dashed #1B6B4A;margin-bottom:9px">
        <span style="font-size:0.76rem;color:#475569">${c.codeLabel}</span>
        <strong style="font-size:0.95rem;color:#1B6B4A;letter-spacing:0.6px">${esc(s.myCode)}</strong>
        <div style="display:flex;gap:6px;margin-left:auto">
          <button id="sgRefCopyBtn" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-size:0.74rem;font-weight:700;cursor:pointer">${c.copyBtn}</button>
          <button id="sgRefShareBtn" type="button" style="padding:5px 11px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-size:0.74rem;font-weight:700;cursor:pointer">${c.shareBtn}</button>
        </div>
      </div>
      <div style="font-size:0.76rem;font-weight:700;color:#065F46;margin-bottom:8px">
        ${c.stats(s.verifiedCount, s.pendingCount, s.activeCouponInr)}${s.rareSeeds ? ` • 🌱 ${s.rareSeeds} Seed` : ''}
      </div>
      ${!s.referredBy ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgRefInput" type="text" maxlength="16" placeholder="${c.applyPh}" style="flex:1 1 160px;padding:7px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:0.8rem;background:#fff" />
          <button id="sgRefApplyBtn" type="button" style="padding:7px 14px;border-radius:9px;border:none;background:#0F766E;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">${c.applyBtn}</button>
        </div>
      ` : `<div style="font-size:0.74rem;color:${s.referredVerified ? '#059669' : '#B45309'};font-weight:600">${s.referredVerified ? c.unlockedMsg : `⏳ Referred by ${esc(s.referredBy)} — finish 1 verified task to unlock!`}</div>`}
      <div id="sgRefMsg" style="font-size:0.74rem;color:#0F766E;margin-top:6px"></div>
    `;

    const msgEl = document.getElementById('sgRefMsg');
    document.getElementById('sgRefCopyBtn')?.addEventListener('click', () => {
      const url = getInviteUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      if (msgEl) msgEl.textContent = `✅ ${c.copied}`;
    });
    document.getElementById('sgRefShareBtn')?.addEventListener('click', async () => {
      const url = getInviteUrl();
      const text = `Join me on ScrapGenius & turn waste into useful builds! Use my invite code ${s.myCode} to unlock ₹20 Market Coupon + Rare Seed after your 1st verified task: ${url}`;
      if (navigator.share) {
        try { await navigator.share({ title: 'ScrapGenius Invite', text, url }); return; } catch (_) {}
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
    document.getElementById('sgRefApplyBtn')?.addEventListener('click', () => {
      const val = document.getElementById('sgRefInput')?.value || '';
      const r = applyReferralCode(val);
      if (msgEl) {
        msgEl.style.color = r.ok ? '#059669' : '#DC2626';
        msgEl.textContent = r.ok ? `✅ ${r.message}` : r.error;
      }
      if (r.ok) setTimeout(renderCard, 700);
    });
  }

  window.SG_REFERRAL = {
    getInviteUrl,
    applyReferralCode,
    onVerifiedTask,
    getStats,
    renderCard
  };

  captureUrlRef();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderCard, 550));
  } else {
    setTimeout(renderCard, 550);
  }
})();
