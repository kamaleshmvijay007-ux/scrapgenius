/* ScrapGenius — Multilingual Visual Guide & Genius AI Chatbot (v80)
 * Combines:
 *   1. Complete "How to Use" Visual Guide (Tanglish / Tamil / English)
 *   2. 2-Layer AI Chatbot: Instant Offline FAQ Brain + Live Gemini AI (POST /api/chat/ask)
 *   3. Voice-to-Voice support (Web Speech API, graceful fallback)
 *   4. Action Buttons inside chat bubbles + Anonymous Top-Question stats
 */
(function () {
  'use strict';

  const STATS_KEY = 'sg_bot_stats_v1';

  const GUIDE = {
    tanglish: [
      { icon: '📸', title: 'Scan & Edge Guide', body: 'Waste item or empty space-a camera-la kaattunga. Red/Amber/Green Edge Match % paathu clear photo edunga (no blur, AI pics, or duplicates).' },
      { icon: '🏆', title: 'Levels & Real XP (Lv.1–100)', body: '4-Year journey! Verified task mudichaa mattum thaan XP varum (Visitor Mode-la illa). Year 1: Lv.1–25, Year 2: Pets Lv.26–50.' },
      { icon: '🛒', title: 'Market, Escrow & Delivery', body: 'Min selling price ₹150. 48h Escrow safety. Seller parcel photo, delivery partner & tracking # upload pannanum (12h verification).' },
      { icon: '🌳', title: 'Trees, Pets & Spin', body: 'Daily login + tasks grow your Tree & Year 2 Pet. Real-world check-ins need GPS + Selfie + Audited photo. Mystery Spin: 1/day fun perks!' },
      { icon: '💬', title: 'Help & Tickets', body: 'Bottom-left Help button tap panni complaint/idea anuppalaam (max 3/day, 10-min cooldown) & live status track pannalam.' }
    ],
    tamil: [
      { icon: '📸', title: 'ஸ்கேன் & Edge வழிகாட்டி', body: 'பழைய பொருளை கேமராவில் காட்டுங்க. Red/Amber/Green Edge Match % பார்த்து தெளிவான போட்டோ எடுங்க (மங்கல்/AI/நகல் கூடாது).' },
      { icon: '🏆', title: 'லெவல் & XP (Lv.1–100)', body: '4 ஆண்டு பயணம்! உண்மையான பணி முடித்தால் மட்டுமே XP கிடைக்கும். ஆண்டு 2-ல் (Lv.26) Eco Pets திறக்கும்.' },
      { icon: '🛒', title: 'மார்க்கெட் & டெலிவரி', body: 'குறைந்தபட்ச விலை ₹150. 48 மணி நேர Escrow பாதுகாப்பு. பார்சல் போட்டோ, கூரியர் & Tracking # கட்டாயம்.' },
      { icon: '🌳', title: 'மரம், செல்லப்பிராணி & Spin', body: 'தினமும் login + பணிகள் மூலம் மரம்/செல்லப்பிராணி வளரும். Real check-in-க்கு GPS + Selfie + Audit கட்டாயம்.' },
      { icon: '💬', title: 'உதவி & புகார்', body: 'Help பொத்தானை அழுத்தி புகார்/கருத்து அனுப்பலாம் (நாளிற்கு 3 மட்டுமே, 10 நிமிட இடைவெளி).' }
    ],
    en: [
      { icon: '📸', title: 'Scan & Edge Guide', body: 'Point the camera at any waste item or space. Follow the Red/Amber/Green Edge Match % for a sharp photo (no blur, AI images, or duplicates).' },
      { icon: '🏆', title: 'Levels & Real XP (Lv.1–100)', body: '4-Year journey! XP is earned only by finishing verified real tasks (never Visitor Mode). Year 2 (Lv.26) unlocks Eco Pets.' },
      { icon: '🛒', title: 'Market, Escrow & Delivery', body: 'Minimum price ₹150 with 48h Escrow safety. Sellers upload parcel photo, courier & tracking # (12h verification window).' },
      { icon: '🌳', title: 'Trees, Pets & Spin', body: 'Daily logins and tasks grow your Tree & Pet. Real-world check-ins require live GPS + Selfie + Audited photo. Daily Spin: 1/day fun perks!' },
      { icon: '💬', title: 'Help & Tickets', body: 'Tap Help (bottom-left) to submit complaints or feedback (max 3/day, 10-min cooldown) and track status live.' }
    ]
  };

  const FAQS = [
    { re: /xp|point|score|level|lv/i, action: 'none', ans: {
      tanglish: 'XP earned only from verified real tasks (100 levels across 4 years). Visitor Mode & free buttons-la XP varaadhu!',
      tamil: 'உண்மையான பணிகளை முடித்தால் மட்டுமே XP கிடைக்கும் (100 லெவல்கள், 4 ஆண்டு பயணம்).',
      en: 'XP is earned strictly from verified real tasks across 100 levels (4-year journey). Visitor Mode never grants XP.'
    } },
    { re: /photo|camera|audit|blur|reject|edge/i, action: 'camera', ans: {
      tanglish: 'Bright light-la clear photo edunga! Red/Amber/Green Edge Match % green aagum pothu capture pannunga. Duplicate, blur, AI, or censored photos block aagum.',
      tamil: 'நல்ல வெளிச்சத்தில் தெளிவான போட்டோ எடுங்க. Edge Match % பச்சை நிறம் வரும்போது எடுங்க. நகல்/மங்கல்/AI படங்கள் ஏற்கப்படாது.',
      en: 'Capture in bright light when Edge Match % turns green. Duplicate, blurred, AI-generated, or censored photos are blocked by the 2-Pass Audit.'
    } },
    { re: /buy|sell|market|price|150|cart|delivery|escrow|track/i, action: 'scrap', ans: {
      tanglish: 'Market minimum selling price ₹150. 48h Escrow buyer safety irukku. Seller parcel photo + courier + tracking # upload pannanum (12h verify window).',
      tamil: 'குறைந்தபட்ச விலை ₹150. 48 மணி நேர Escrow பாதுகாப்பு உண்டு. பார்சல் போட்டோ, கூரியர் மற்றும் Tracking # கட்டாயம்.',
      en: 'Minimum selling price is ₹150 with 48h Escrow protection. Sellers must upload parcel photo, courier partner & tracking # (12h verification).'
    } },
    { re: /tree|pet|sparrow|puppy|selfie|gps/i, action: 'none', ans: {
      tanglish: 'Virtual Eco Tree daily tasks-la valarum. Year 2 (Lv.26) la Eco Pets unlock aagum! Real-world monthly check-in-ku Live GPS + Selfie + Photo Audit compulsory.',
      tamil: 'தினசரி பணிகளால் மரம் வளரும். Lv.26-ல் Eco Pets திறக்கும்! மாதாந்திர சரிபார்ப்பிற்கு GPS + Selfie + Audit கட்டாயம்.',
      en: 'Daily tasks grow your virtual Eco Tree, and Eco Pets unlock at Lv.26. Monthly real-world check-ins require live GPS + Selfie + Photo Audit.'
    } },
    { re: /help|complaint|ticket|bug|support|feedback/i, action: 'help', ans: {
      tanglish: 'Bottom-left 💬 Help button tap panni complaint/idea submit pannalam (max 3/day, 10-min cooldown). Live Ticket ID & Dev reply kaattum!',
      tamil: 'இடது கீழ் மூலையில் உள்ள 💬 Help பொத்தானை அழுத்தி புகார்/கருத்து அனுப்பலாம் (நாளிற்கு 3 மட்டுமே).',
      en: 'Tap the bottom-left 💬 Help button to submit a complaint or idea (max 3/day, 10-min cooldown) and track Developer replies live.'
    } }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function getLang() {
    try {
      const l = localStorage.getItem('sg_lang') || 'tanglish';
      return GUIDE[l] ? l : 'tanglish';
    } catch (_) { return 'tanglish'; }
  }

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function trackQuestion(q) {
    try {
      const stats = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      const key = String(q || '').toLowerCase().trim().slice(0, 48);
      if (key) stats[key] = (stats[key] || 0) + 1;
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (_) {}
  }

  function getUserProgress() {
    try {
      if (window.SG_GAME && typeof window.SG_GAME.getScoreLevelInfo === 'function') {
        const info = window.SG_GAME.getScoreLevelInfo();
        const level = (info && info.curr && info.curr.level) || 1;
        const xp = (info && typeof info.xp === 'number') ? info.xp : 0;
        const nextLevelXp = (info && info.next && info.next.minXp) ? info.next.minXp : 0;
        return { level, xp, nextLevelXp, needed: nextLevelXp > xp ? nextLevelXp - xp : 0 };
      }
    } catch (_) {}
    return { level: 1, xp: 0, nextLevelXp: 120, needed: 120 };
  }

  function offlineAnswer(question, lang) {
    const p = getUserProgress();
    if (/xp|point|score|level|lv|next|move|grow|progress/i.test(question)) {
      if (lang === 'tamil') {
        return {
          text: `நீங்க இப்போ Lv.${p.level} (${p.xp} XP). அடுத்த லெவலுக்கு (Lv.${p.level + 1}) இன்னும் ${p.needed} XP தேவை!\n\n1) Scan tab திறந்து தெளிவான பழைய பொருள் போட்டோ எடுங்க.\n2) Edge Match % பச்சை நிறம் வரும்போது எடுங்க.\n3) Photo Audit pass ஆனதும் DIY step-களை முடிச்சு proof upload பண்ணுங்க.\n4) தினமும் login + daily task முடிங்க!`,
          action: 'none'
        };
      }
      if (lang === 'en') {
        return {
          text: `You are at Lv.${p.level} (${p.xp} XP). You need ${p.needed} more XP to reach Lv.${p.level + 1}!\n\n1) Sign in and open the Scan tab.\n2) Capture a clear waste/space photo when Edge Match % turns green.\n3) Pass the 2-Pass Photo Audit (no blur/duplicate/AI).\n4) Finish the DIY steps or GPS clean-up and upload proof.\n5) Keep your daily login streak & missions active!`,
          action: 'none'
        };
      }
      return {
        text: `Neenga ippo Lv.${p.level} (${p.xp} XP). Next level Lv.${p.level + 1}-ku innum ${p.needed} XP venum!\n\n1) Sign in panni Scan tab open pannunga.\n2) Bright light-la Edge Match % green aagum pothu photo edunga.\n3) 2-Pass Photo Audit pass aana udane DIY build mudichu proof upload pannunga.\n4) Live Clean-Up (GPS) & daily tasks complete pannunga.\n5) Daily login streak maintain pannunga!`,
        action: 'none'
      };
    }
    for (const f of FAQS) {
      if (f.re.test(question)) {
        return { text: f.ans[lang] || f.ans.tanglish, action: f.action };
      }
    }
    return {
      text: lang === 'tamil'
        ? `நான் ScrapGenius வழிகாட்டி! நீங்க Lv.${p.level}-ல் இருக்கீங்க. XP, கேமரா, மார்க்கெட், மரம்/செல்லப்பிராணி அல்லது அடுத்த லெவல் பற்றி கேளுங்க.`
        : lang === 'en'
          ? `I am Genius Guide Bot! You are at Lv.${p.level}. Ask me step-by-step about XP, Camera, Market, Trees/Pets, or how to reach Lv.${p.level + 1}.`
          : `Naan Genius Guide Bot! Neenga ippo Lv.${p.level}-la irukkeenga. Step-by-step-aa XP, Camera, Market, Trees/Pets or Lv.${p.level + 1} pathi kelunga!`,
      action: 'none'
    };
  }

  async function askBot(question) {
    const lang = getLang();
    const prog = getUserProgress();
    trackQuestion(question);
    // Try live Gemini Flash backend first with full user progress context
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(`${apiBase()}/api/chat/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          lang,
          userLevel: prog.level,
          userXp: prog.xp,
          nextLevelXp: prog.nextLevelXp
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && json.reply) {
          const hit = FAQS.find((f) => f.re.test(question));
          return { text: json.reply, mode: 'ai', action: hit ? hit.action : 'none' };
        }
      }
    } catch (_) {}
    const fb = offlineAnswer(question, lang);
    return { text: fb.text, mode: 'offline', action: fb.action };
  }

  function speakText(text) {
    try {
      const lang = getLang();
      if (window.SG_VOICE && typeof window.SG_VOICE.speakFriendly === 'function') {
        window.SG_VOICE.speakFriendly(text, lang);
        return;
      }
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const cleaned = String(text || '')
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
        .replace(/[*#`~_]/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      const u = new SpeechSynthesisUtterance(cleaned);
      u.lang = lang === 'tamil' ? 'ta-IN' : 'en-IN';
      u.rate = 0.99;
      u.pitch = 1.03;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function openModal(startTab) {
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('visitor-mode')) return;
    const old = document.getElementById('sgGuideBotBackdrop');
    if (old) old.remove();
    const lang = getLang();
    const wrap = document.createElement('div');
    wrap.id = 'sgGuideBotBackdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.62);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:420px;max-height:86vh;display:flex;flex-direction:column;background:#FFFDF8;color:#1F2421;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.28)">
        <div style="padding:14px 16px;background:#1B6B4A;color:#fff;display:flex;justify-content:space-between;align-items:center">
          <strong style="font-size:1rem">🤖 Genius Guide &amp; AI Chat</strong>
          <button id="sgBotClose" type="button" style="border:none;background:rgba(255,255,255,0.2);color:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
        </div>
        <div style="display:flex;border-bottom:1px solid #E2E8F0;background:#F4F7F4">
          <button id="sgTabChat" type="button" style="flex:1;padding:10px;border:none;background:transparent;font-weight:700;cursor:pointer;color:#1B6B4A">🤖 AI Chat</button>
          <button id="sgTabGuide" type="button" style="flex:1;padding:10px;border:none;background:transparent;font-weight:700;cursor:pointer;color:#475569">📖 How to Use</button>
        </div>
        <div id="sgBotChatPane" style="padding:12px;display:flex;flex-direction:column;gap:8px;flex:1;overflow:auto">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button data-chip="Camera photo audit eppadi?" type="button" style="padding:5px 9px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;font-size:0.74rem;cursor:pointer">📸 Camera</button>
            <button data-chip="XP and Levels eppadi varum?" type="button" style="padding:5px 9px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;font-size:0.74rem;cursor:pointer">🏆 Levels &amp; XP</button>
            <button data-chip="Tree and Pet rules enna?" type="button" style="padding:5px 9px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;font-size:0.74rem;cursor:pointer">🌳 Tree &amp; Pet</button>
            <button data-chip="Market buying and delivery?" type="button" style="padding:5px 9px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;font-size:0.74rem;cursor:pointer">🛒 Market</button>
          </div>
          <div id="sgBotMessages" style="display:flex;flex-direction:column;gap:8px;min-height:150px;max-height:42vh;overflow:auto;padding:4px 0">
            <div style="padding:9px 11px;border-radius:12px;background:#ECFDF5;color:#065F46;font-size:0.84rem">
              Vanakkam! 👋 ScrapGenius pathi ethu venumnaalum kelunga — type or tap 🎙️!
            </div>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button id="sgBotMic" type="button" title="Speak" style="padding:9px 11px;border-radius:10px;border:1px solid #C9D3CE;background:#fff;cursor:pointer;font-size:0.95rem">🎙️</button>
            <input id="sgBotInput" type="text" placeholder="Ask about ScrapGenius..." style="flex:1;padding:9px 11px;border-radius:10px;border:1px solid #C9D3CE;font-size:0.86rem" />
            <button id="sgBotSend" type="button" style="padding:9px 12px;border-radius:10px;border:none;background:#1B6B4A;color:#fff;font-weight:700;cursor:pointer">Send</button>
          </div>
        </div>
        <div id="sgBotGuidePane" style="padding:12px;overflow:auto;display:none;flex-direction:column;gap:8px;flex:1">
          ${(GUIDE[lang] || GUIDE.tanglish).map((g) => `
            <div style="padding:10px 12px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8">
              <strong style="font-size:0.9rem;color:#1B4D36">${g.icon} ${esc(g.title)}</strong>
              <p style="margin:4px 0 0;font-size:0.8rem;color:#334155;line-height:1.38">${esc(g.body)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const chatPane = document.getElementById('sgBotChatPane');
    const guidePane = document.getElementById('sgBotGuidePane');
    const tabChat = document.getElementById('sgTabChat');
    const tabGuide = document.getElementById('sgTabGuide');
    const showTab = (t) => {
      const isChat = t === 'chat';
      chatPane.style.display = isChat ? 'flex' : 'none';
      guidePane.style.display = isChat ? 'none' : 'flex';
      tabChat.style.color = isChat ? '#1B6B4A' : '#475569';
      tabChat.style.borderBottom = isChat ? '2px solid #1B6B4A' : '2px solid transparent';
      tabGuide.style.color = isChat ? '#475569' : '#1B6B4A';
      tabGuide.style.borderBottom = isChat ? '2px solid transparent' : '2px solid #1B6B4A';
    };
    tabChat.addEventListener('click', () => showTab('chat'));
    tabGuide.addEventListener('click', () => showTab('guide'));
    showTab(startTab === 'guide' ? 'guide' : 'chat');

    document.getElementById('sgBotClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });

    const msgs = document.getElementById('sgBotMessages');
    const input = document.getElementById('sgBotInput');
    const appendBubble = (role, text, action) => {
      const div = document.createElement('div');
      div.style.cssText = role === 'user'
        ? 'align-self:flex-end;max-width:85%;padding:8px 11px;border-radius:12px;background:#1B6B4A;color:#fff;font-size:0.83rem;white-space:pre-line;line-height:1.4;'
        : 'align-self:flex-start;max-width:92%;padding:9px 11px;border-radius:12px;background:#ECFDF5;color:#065F46;font-size:0.83rem;white-space:pre-line;line-height:1.45;';
      div.innerHTML = esc(text);
      if (role !== 'user') {
        const bar = document.createElement('div');
        bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px';
        const sp = document.createElement('button');
        sp.type = 'button';
        sp.textContent = '🔊 Listen';
        sp.style.cssText = 'padding:3px 8px;border-radius:8px;border:1px solid #A7F3D0;background:#fff;color:#065F46;font-size:0.72rem;cursor:pointer';
        sp.addEventListener('click', () => speakText(text));
        bar.appendChild(sp);
        if (action === 'help') {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = '💬 Raise Ticket';
          b.style.cssText = 'padding:3px 8px;border-radius:8px;border:none;background:#0F172A;color:#fff;font-size:0.72rem;cursor:pointer';
          b.addEventListener('click', () => { wrap.remove(); window.SG_SUPPORT?.openUserModal?.(); });
          bar.appendChild(b);
        } else if (action === 'scrap') {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = '♻️ Scrap Rate';
          b.style.cssText = 'padding:3px 8px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-size:0.72rem;cursor:pointer';
          b.addEventListener('click', () => { wrap.remove(); window.SG_RECYCLER?.open?.(); });
          bar.appendChild(b);
        }
        div.appendChild(bar);
      }
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    };

    const sendQuestion = async (q) => {
      const text = String(q || input.value || '').trim();
      if (!text) return;
      input.value = '';
      appendBubble('user', text);
      const ans = await askBot(text);
      appendBubble('bot', ans.text, ans.action);
    };

    document.getElementById('sgBotSend').addEventListener('click', () => sendQuestion());
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendQuestion(); });
    wrap.querySelectorAll('button[data-chip]').forEach((b) => {
      b.addEventListener('click', () => sendQuestion(b.getAttribute('data-chip')));
    });

    // Voice input
    document.getElementById('sgBotMic').addEventListener('click', () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { appendBubble('bot', 'Voice input is not supported in this browser. Please type your question!'); return; }
      try {
        const rec = new SR();
        rec.lang = getLang() === 'tamil' ? 'ta-IN' : 'en-IN';
        rec.onresult = (ev) => {
          const t = ev.results?.[0]?.[0]?.transcript || '';
          if (t) sendQuestion(t);
        };
        rec.start();
      } catch (_) {}
    });
  }

  function mountFab() {
    if (document.getElementById('sgGuideBotFab')) return;
    const btn = document.createElement('button');
    btn.id = 'sgGuideBotFab';
    btn.type = 'button';
    btn.textContent = '🤖 Guide';
    btn.style.cssText = 'position:fixed;right:10px;bottom:112px;z-index:44;padding:7px 11px;border-radius:999px;background:#0F766E;color:#fff;border:2px solid #FFFDF8;font-size:0.72rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(15,118,110,0.32);';
    btn.addEventListener('click', () => openModal('chat'));
    document.body.appendChild(btn);
  }

  window.SG_GUIDE_BOT = { openModal, askBot, offlineAnswer };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountFab, 350));
  } else {
    setTimeout(mountFab, 350);
  }
})();
