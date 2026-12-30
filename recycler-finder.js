/* ScrapGenius — Local Scrap Pickup & Recycler Finder (v63)
 * Helps users who have bulk waste that cannot be DIY'd:
 *   1. Estimate approximate scrap value (₹/kg)
 *   2. Open nearby recycling centers / scrap buyers on Google Maps
 * Mobile-first, zero jargon, Tanglish / Tamil / English.
 */
(function () {
  'use strict';

  const RATES = [
    { key: 'paper', icon: '📦', rate: 12, label: { tanglish: 'Paper / Cardboard', tamil: 'காகிதம் / அட்டை', en: 'Paper / Cardboard' } },
    { key: 'plastic', icon: '🧴', rate: 18, label: { tanglish: 'Hard Plastic', tamil: 'பிளாஸ்டிக்', en: 'Hard Plastic' } },
    { key: 'metal', icon: '🔩', rate: 32, label: { tanglish: 'Iron / Metal', tamil: 'இரும்பு / உலோகம்', en: 'Iron / Metal' } },
    { key: 'glass', icon: '🍾', rate: 6, label: { tanglish: 'Glass Bottles', tamil: 'கண்ணாடி பாட்டில்', en: 'Glass Bottles' } },
    { key: 'ewaste', icon: '🔌', rate: 45, label: { tanglish: 'E-Waste / Cables', tamil: 'மின் கழிவு', en: 'E-Waste / Cables' } }
  ];

  const COPY = {
    tanglish: {
      fab: '♻️ Scrap Rate',
      title: 'Nearby Scrap & Recycler Finder',
      sub: 'DIY panna mudiyadha bulk waste-ku rough value paathu, pakkathula irukkura recycler-a find pannunga.',
      weightLabel: 'Estimated Weight (kg)',
      estLabel: 'Rough Value:',
      note: '*Rates vary by city & quality.',
      findBtn: '📍 Find Recycler Near Me',
      close: 'Close'
    },
    tamil: {
      fab: '♻️ கழிவு விலை',
      title: 'அருகிலுள்ள ரீசைக்ளர் தேடல்',
      sub: 'DIY செய்ய முடியாத பொருட்களுக்கு தோராய விலையை பார்த்து, அருகிலுள்ள ரீசைக்ளரை கண்டறியுங்கள்.',
      weightLabel: 'தோராய எடை (கிலோ)',
      estLabel: 'தோராய மதிப்பு:',
      note: '*விலை நகரம் மற்றும் தரத்தைப் பொருத்து மாறும்.',
      findBtn: '📍 அருகிலுள்ள ரீசைக்ளரை தேடு',
      close: 'மூடு'
    },
    en: {
      fab: '♻️ Scrap Rate',
      title: 'Nearby Scrap & Recycler Finder',
      sub: 'Estimate rough value for bulk waste that cannot be DIY’d, then find nearby recycling centers.',
      weightLabel: 'Estimated Weight (kg)',
      estLabel: 'Estimated Value:',
      note: '*Actual rates vary by city and quality.',
      findBtn: '📍 Find Recycler Near Me',
      close: 'Close'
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
    if (document.getElementById('sgRecyclerStyles')) return;
    const st = document.createElement('style');
    st.id = 'sgRecyclerStyles';
    st.textContent = `
      #sgRecyclerFab {
        position: fixed; right: 10px; bottom: 72px; z-index: 40;
        padding: 7px 11px; border-radius: 999px;
        background: #1B6B4A; color: #FFFFFF; border: 2px solid #FFFDF8;
        font-size: 0.72rem; font-weight: 700; cursor: pointer;
        box-shadow: 0 4px 12px rgba(27, 107, 74, 0.3);
      }
      #sgRecyclerBackdrop {
        position: fixed; inset: 0; z-index: 9997;
        background: rgba(12, 20, 17, 0.62);
        display: flex; align-items: center; justify-content: center;
        padding: 16px; backdrop-filter: blur(4px);
      }
      #sgRecyclerCard {
        width: 100%; max-width: 390px;
        background: #FFFDF8; color: #1F2421;
        border-radius: 20px; padding: 20px 18px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.28);
        box-sizing: border-box;
      }
      #sgRecyclerCard h2 { margin: 0 0 4px; font-size: 1.15rem; color: #1B6B4A; }
      #sgRecyclerCard .rc-sub { margin: 0 0 12px; font-size: 0.84rem; color: #526059; line-height: 1.35; }
      .rc-select, .rc-input {
        width: 100%; box-sizing: border-box; padding: 10px 12px;
        border-radius: 12px; border: 1px solid #C9D3CE;
        font-size: 0.92rem; margin-bottom: 10px; background: #FFFFFF;
      }
      .rc-label { display: block; font-size: 0.82rem; font-weight: 600; margin-bottom: 4px; color: #36453E; }
      .rc-est {
        background: #EEF6F1; border: 1px solid rgba(27,107,74,0.2);
        border-radius: 14px; padding: 12px; text-align: center; margin: 10px 0 6px;
      }
      .rc-est strong { font-size: 1.3rem; color: #1B6B4A; display: block; }
      .rc-note { font-size: 0.75rem; color: #6B7872; margin: 0 0 12px; text-align: center; }
      .rc-actions { display: flex; gap: 8px; }
      .rc-close {
        padding: 11px 14px; border-radius: 12px; border: 1px solid #C9D3CE;
        background: #FFFFFF; color: #4A5750; font-weight: 600; cursor: pointer;
      }
      .rc-find {
        flex: 1 1 auto; text-align: center; text-decoration: none;
        padding: 11px 14px; border-radius: 12px;
        background: #1B6B4A; color: #FFFFFF; font-weight: 700; font-size: 0.88rem;
      }
    `;
    document.head.appendChild(st);
  }

  function close() {
    const el = document.getElementById('sgRecyclerBackdrop');
    if (el) el.remove();
  }

  function getLiveRates() {
    let custom = {};
    try {
      if (window.SG_DEV_RATES && typeof window.SG_DEV_RATES.getScrapRates === 'function') {
        custom = window.SG_DEV_RATES.getScrapRates() || {};
      } else {
        const raw = JSON.parse(localStorage.getItem('sg_dev_rates_v1') || 'null');
        if (raw && raw.scrapRates) custom = raw.scrapRates;
      }
    } catch (_) {}
    return RATES.map((r) => {
      const override = Number(custom[r.key]);
      return Object.assign({}, r, {
        rate: (Number.isFinite(override) && override >= 0) ? override : r.rate
      });
    });
  }

  function open() {
    if (document.getElementById('sgRecyclerBackdrop')) return;
    injectStyles();
    const lang = getLang();
    const c = COPY[lang];
    const liveRates = getLiveRates();
    const wrap = document.createElement('div');
    wrap.id = 'sgRecyclerBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `
      <div id="sgRecyclerCard">
        <h2>${c.title}</h2>
        <p class="rc-sub">${c.sub}</p>
        <select id="rcType" class="rc-select" aria-label="Scrap type">
          ${liveRates.map((r) => `<option value="${r.rate}">${r.icon} ${r.label[lang]} (~₹${r.rate}/kg)</option>`).join('')}
        </select>
        <label class="rc-label" for="rcKg">${c.weightLabel}</label>
        <input id="rcKg" class="rc-input" type="number" min="1" max="500" step="0.5" value="5" />
        <div class="rc-est">
          <span>${c.estLabel}</span>
          <strong id="rcValue">₹${Math.round((liveRates[0]?.rate || 0) * 5).toLocaleString('en-IN')}</strong>
        </div>
        <p class="rc-note">${c.note}</p>
        <div class="rc-actions">
          <button type="button" class="rc-close" id="rcClose">${c.close}</button>
          <a class="rc-find" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/recycling+center+scrap+buyer+near+me">${c.findBtn}</a>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const update = () => {
      const rate = Number(document.getElementById('rcType').value || 0);
      const kg = Math.max(0, Number(document.getElementById('rcKg').value || 0));
      document.getElementById('rcValue').textContent = `₹${Math.round(rate * kg).toLocaleString('en-IN')}`;
    };
    document.getElementById('rcType').addEventListener('change', update);
    document.getElementById('rcKg').addEventListener('input', update);
    document.getElementById('rcClose').addEventListener('click', close);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    update();
  }

  function mountFab() {
    if (document.getElementById('sgRecyclerFab')) return;
    injectStyles();
    const btn = document.createElement('button');
    btn.id = 'sgRecyclerFab';
    btn.type = 'button';
    btn.textContent = COPY[getLang()].fab;
    btn.addEventListener('click', open);
    document.body.appendChild(btn);
  }

  window.SG_RECYCLER = { open, close };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFab);
  } else {
    mountFab();
  }
})();
