/* ScrapGenius — Daily Mystery Spin Wheel (v70)
 * Anti-cheat safe: 1 spin per day, FUN PERKS ONLY (zero free XP bypass!).
 * Rewards: Rare Sticker, Funny Avatar Frame, Pet Snack, Secret Riddle, Market ₹10 Coupon, Roast Mood.
 */
(function () {
  'use strict';

  const KEY = 'sg_mystery_spin_v1';

  const PRIZES = [
    { id: 'sticker', icon: '🌟', label: 'Rare Eco Sticker' },
    { id: 'frame', icon: '🖼️', label: 'Golden Avatar Frame' },
    { id: 'snack', icon: '🍪', label: 'Eco Pet Snack' },
    { id: 'riddle', icon: '🧩', label: 'Secret Bonus Riddle' },
    { id: 'coupon', icon: '🎟️', label: '₹10 Market Coupon' },
    { id: 'roast', icon: '🤣', label: 'VIP Comedy Roast' }
  ];

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; }
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function canSpin() {
    return load().lastDate !== todayKey();
  }

  function spin() {
    if (!canSpin()) return { ok: false, error: 'Already spun today! Come back tomorrow.' };
    const idx = Math.floor(Math.random() * PRIZES.length);
    const prize = PRIZES[idx];
    const st = load();
    st.lastDate = todayKey();
    st.lastPrize = prize;
    st.history = Array.isArray(st.history) ? st.history : [];
    st.history.unshift({ date: st.lastDate, prizeId: prize.id, label: prize.label });
    if (st.history.length > 30) st.history.length = 30;
    save(st);
    return { ok: true, prize, index: idx };
  }

  function renderSpinCard() {
    const host = document.getElementById('funUnlockedContent');
    if (!host || document.getElementById('sgSpinCard')) return;
    const st = load();
    const avail = canSpin();
    const card = document.createElement('section');
    card.id = 'sgSpinCard';
    card.style.cssText = 'margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#FFFBEB,#FEF3C7);border:1px solid rgba(217,119,6,0.28);color:#78350F;box-sizing:border-box;text-align:center;';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:1rem">🎡 Daily Mystery Spin</strong>
        <span style="font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#D97706;color:#fff">Fun Perks Only</span>
      </div>
      <div id="sgSpinResult" style="padding:12px;border-radius:14px;background:#fff;border:1px dashed #F59E0B;margin-bottom:10px;font-weight:700;font-size:0.95rem;color:#92400E">
        ${avail ? '🎁 Tap below for today’s fun surprise!' : `${st.lastPrize ? st.lastPrize.icon + ' Won Today: ' + st.lastPrize.label : '✅ Done for today!'}`}
      </div>
      <button id="sgSpinBtn" type="button" ${avail ? '' : 'disabled'} style="width:100%;padding:11px 16px;border-radius:12px;border:none;background:${avail ? '#D97706' : '#CBD5E1'};color:#fff;font-weight:700;font-size:0.92rem;cursor:${avail ? 'pointer' : 'not-allowed'}">
        ${avail ? '🎡 Spin Now (1/Day)' : 'Come Back Tomorrow'}
      </button>
    `;
    host.appendChild(card);

    const btn = document.getElementById('sgSpinBtn');
    const out = document.getElementById('sgSpinResult');
    if (btn && avail) {
      btn.addEventListener('click', () => {
        btn.disabled = true;
        out.textContent = '🎡 Spinning...';
        setTimeout(() => {
          const r = spin();
          if (r.ok) {
            out.textContent = `${r.prize.icon} You won: ${r.prize.label}!`;
            btn.textContent = 'Come Back Tomorrow';
            btn.style.background = '#CBD5E1';
            btn.style.cursor = 'not-allowed';
          } else {
            out.textContent = r.error;
          }
        }, 650);
      });
    }
  }

  window.SG_SPIN = { PRIZES, canSpin, spin, renderSpinCard };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderSpinCard, 450));
  } else {
    setTimeout(renderSpinCard, 450);
  }
})();
