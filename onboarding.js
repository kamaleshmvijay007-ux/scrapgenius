/* ScrapGenius — 30-Second First-Time Onboarding Guide (v61)
 * Simple, joyful 3-step intro: Photo -> DIY -> +XP
 * Zero jargon, mobile-first, skippable, Tanglish / Tamil / English.
 */
(function () {
  'use strict';
  const KEY = 'sg_onboard_done_v1';

  const COPY = {
    tanglish: {
      title: 'Welcome to ScrapGenius!',
      sub: '30 seconds-la app eppadi use panradhu nu paakkalam:',
      steps: [
        { icon: '📸', head: '1. Photo Edu', body: 'Veetla irukkura waste item or empty space-a camera-la kaattunga.' },
        { icon: '🛠️', head: '2. DIY Idea Paaru', body: 'Funny roast-oda easy step-by-step useful build idea kidaikkum.' },
        { icon: '🏆', head: '3. +XP & Real Value', body: 'Task finish panni proof upload pannina XP, Trees & Market income!' }
      ],
      skip: 'Skip',
      start: 'Start Scanning 🚀'
    },
    tamil: {
      title: 'ScrapGenius-க்கு வரவேற்கிறோம்!',
      sub: '30 விநாடியில் பயன்படுத்துவது எப்படி என்று பாருங்கள்:',
      steps: [
        { icon: '📸', head: '1. போட்டோ எடுங்க', body: 'வீட்டில் இருக்கும் பழைய பொருள் அல்லது இடத்தை கேமராவில் காட்டுங்க.' },
        { icon: '🛠️', head: '2. DIY ஐடியா பாருங்க', body: 'நகைச்சுவையுடன் எளிய பயனுள்ள தயாரிப்பு ஐடியாக்கள் கிடைக்கும்.' },
        { icon: '🏆', head: '3. +XP & வருமானம்', body: 'பணியை முடித்து ஆதாரம் பதிவேற்றினால் XP, மரங்கள் & மார்க்கெட் வருமானம்!' }
      ],
      skip: 'தவிர்க்கவும்',
      start: 'ஸ்கேன் தொடங்கலாம் 🚀'
    },
    en: {
      title: 'Welcome to ScrapGenius!',
      sub: 'Learn how it works in 30 seconds:',
      steps: [
        { icon: '📸', head: '1. Snap a Photo', body: 'Show any household waste item or empty space to the camera.' },
        { icon: '🛠️', head: '2. Get DIY Ideas', body: 'Get a fun roast plus easy step-by-step ideas to turn it useful.' },
        { icon: '🏆', head: '3. Earn +XP & Value', body: 'Finish the task, upload proof, and unlock XP, Trees & Market sales!' }
      ],
      skip: 'Skip',
      start: 'Start Scanning 🚀'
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

  function injectStyles() {
    if (document.getElementById('sgOnboardStyles')) return;
    const st = document.createElement('style');
    st.id = 'sgOnboardStyles';
    st.textContent = `
      #sgOnboardBackdrop {
        position: fixed; inset: 0; z-index: 9998;
        background: rgba(12, 20, 17, 0.62);
        display: flex; align-items: center; justify-content: center;
        padding: 16px; backdrop-filter: blur(4px);
      }
      #sgOnboardCard {
        width: 100%; max-width: 390px;
        background: #FFFDF8; color: #1F2421;
        border-radius: 20px; padding: 22px 18px 18px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.28);
        border: 1px solid rgba(27, 107, 74, 0.16);
        box-sizing: border-box;
      }
      #sgOnboardCard h2 {
        margin: 0 0 4px; font-size: 1.25rem; color: #1B6B4A;
      }
      #sgOnboardCard .ob-sub {
        margin: 0 0 14px; font-size: 0.88rem; color: #526059;
      }
      .ob-step {
        display: flex; gap: 12px; align-items: flex-start;
        background: #F4F7F4; border-radius: 14px;
        padding: 11px 12px; margin-bottom: 10px;
      }
      .ob-icon { font-size: 1.45rem; line-height: 1.1; flex-shrink: 0; }
      .ob-step strong { display: block; font-size: 0.94rem; margin-bottom: 2px; color: #1B4D36; }
      .ob-step p { margin: 0; font-size: 0.82rem; color: #4A5750; line-height: 1.35; }
      .ob-actions {
        display: flex; gap: 10px; margin-top: 14px;
      }
      .ob-skip {
        flex: 0 0 auto; padding: 11px 16px;
        border-radius: 12px; border: 1px solid #C9D3CE;
        background: #FFFFFF; color: #4A5750; font-weight: 600;
        cursor: pointer; font-size: 0.88rem;
      }
      .ob-start {
        flex: 1 1 auto; padding: 11px 16px;
        border-radius: 12px; border: none;
        background: #1B6B4A; color: #FFFFFF; font-weight: 700;
        cursor: pointer; font-size: 0.92rem;
      }
    `;
    document.head.appendChild(st);
  }

  function close() {
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    const el = document.getElementById('sgOnboardBackdrop');
    if (el) el.remove();
  }

  function open(force) {
    if (!force) {
      try { if (localStorage.getItem(KEY) === '1') return; } catch (_) {}
    }
    if (document.getElementById('sgOnboardBackdrop')) return;
    injectStyles();
    const c = COPY[getLang()];
    const wrap = document.createElement('div');
    wrap.id = 'sgOnboardBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', c.title);
    wrap.innerHTML = `
      <div id="sgOnboardCard">
        <h2>${c.title}</h2>
        <p class="ob-sub">${c.sub}</p>
        ${c.steps.map((s) => `
          <div class="ob-step">
            <span class="ob-icon">${s.icon}</span>
            <div>
              <strong>${s.head}</strong>
              <p>${s.body}</p>
            </div>
          </div>
        `).join('')}
        <div class="ob-actions">
          <button type="button" class="ob-skip" id="sgObSkip">${c.skip}</button>
          <button type="button" class="ob-start" id="sgObStart">${c.start}</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    document.getElementById('sgObSkip').addEventListener('click', close);
    document.getElementById('sgObStart').addEventListener('click', () => {
      close();
      const scanNav = document.querySelector('[data-nav="home"], [data-view="home"]');
      if (scanNav) scanNav.click();
    });
  }

  function reset() {
    try { localStorage.removeItem(KEY); } catch (_) {}
  }

  window.SG_ONBOARD = { open, close, reset };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(() => open(false), 700));
  } else {
    setTimeout(() => open(false), 700);
  }
})();
