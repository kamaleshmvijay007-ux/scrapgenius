/* ScrapGenius — Kids Visual Picture Guide, Hands-Free Voice & Table-Top AI Camera Studio (v110)
 * Zero-SPI / Zero-Recording / Parent-PIN-gated live craft studio for Kids Eco Zone:
 *   - Adorable instant-load offline SVG cartoon pictures for every craft step, tree & tripod setup
 *   - Tripod / Stand / Parent-Hold safe angle guide (table/craft only — NO child face!)
 *   - Hands-free real-time voice command loop with echo guard (next/done/repeat/check/help/stop)
 *   - 2-layer Table-Top AI Camera Audit (on-device brightness/motion check + Gemini Vision /api/vision/analyze)
 *   - Automatic face/scissors warnings & auto-off safety timer + Wake Lock on Android Chrome
 */
window.SG_KIDS_LIVE = (function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }

  // ---------- Adorable Offline SVG Cartoon Illustrations ----------
  function wrapSvg(bg1, bg2, body, badgeText) {
    const badge = badgeText
      ? `<g><rect x="12" y="10" rx="11" width="${Math.max(76, badgeText.length * 7.6 + 18)}" height="22" fill="#065f46" opacity="0.88"/><text x="21" y="25" font-family="sans-serif" font-size="11" font-weight="700" fill="#ffffff">${esc(badgeText)}</text></g>`
      : '';
    return `<svg viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;border-radius:16px;border:2px solid #86efac" role="img" aria-label="${esc(badgeText || 'Craft step picture')}">
      <defs>
        <linearGradient id="sgkBg${Math.abs(hashStr(bg1 + bg2 + badgeText)) % 9999}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="320" height="175" fill="url(#sgkBg${Math.abs(hashStr(bg1 + bg2 + badgeText)) % 9999})"/>
      <rect x="0" y="140" width="320" height="35" fill="#fde68a" opacity="0.55"/>
      ${body}${badge}
    </svg>`;
  }

  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return h | 0;
  }

  function getTripodSvg() {
    return wrapSvg('#e0f2fe', '#dcfce7', `
      <!-- Table -->
      <rect x="35" y="116" width="250" height="12" rx="6" fill="#d97706"/>
      <rect x="52" y="128" width="12" height="36" rx="4" fill="#b45309"/>
      <rect x="256" y="128" width="12" height="36" rx="4" fill="#b45309"/>
      <!-- Craft paper on table -->
      <rect x="135" y="106" width="88" height="11" rx="3" fill="#fff" stroke="#10b981" stroke-width="2"/>
      <circle cx="179" cy="96" r="14" fill="#86efac" stroke="#059669" stroke-width="2"/>
      <!-- Tripod + tilted phone -->
      <line x1="90" y1="54" x2="62" y2="145" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <line x1="90" y1="54" x2="112" y2="145" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <line x1="90" y1="54" x2="88" y2="142" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(28 92 48)">
        <rect x="78" y="28" width="26" height="44" rx="5" fill="#0f172a"/>
        <rect x="82" y="33" width="18" height="32" rx="2" fill="#38bdf8"/>
      </g>
      <!-- Camera view cone toward table ONLY -->
      <polygon points="108,52 240,96 224,116 105,66" fill="#10b981" opacity="0.22"/>
      <!-- No face badge -->
      <circle cx="268" cy="48" r="24" fill="#fee2e2" stroke="#ef4444" stroke-width="3"/>
      <text x="268" y="55" text-anchor="middle" font-size="22">😀</text>
      <line x1="252" y1="32" x2="284" y2="64" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
      <text x="268" y="85" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#991b1b">Table only!</text>
    `, 'Tripod / Stand Setup');
  }

  function getStepSvg(craftId, stepIdx, needParent) {
    const parentShield = needParent
      ? `<g><rect x="206" y="10" rx="11" width="102" height="22" fill="#f59e0b"/><text x="257" y="25" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="800" fill="#fff">Call Parent!</text></g>`
      : '';
    const key = `${craftId}:${stepIdx}`;
    const scenes = {
      'paper-boat-box:0': wrapSvg('#fef9c3', '#dcfce7', `
        <rect x="88" y="48" width="144" height="92" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="3" transform="rotate(-6 160 94)"/>
        <line x1="108" y1="74" x2="205" y2="64" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="110" y1="90" x2="208" y2="80" stroke="#cbd5e1" stroke-width="4"/>
        <rect x="112" y="96" width="44" height="24" rx="4" fill="#93c5fd" transform="rotate(-6 134 108)"/>
        <text x="250" y="110" font-size="34">📄</text>
      `, 'Step 1: Old Paper'),
      'paper-boat-box:1': wrapSvg('#e0f2fe', '#fef3c7', `
        <polygon points="90,115 160,55 230,115" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
        <polygon points="105,115 160,72 215,115" fill="#ffffff" stroke="#10b981" stroke-width="3"/>
        <path d="M128,46 Q160,26 192,46" fill="none" stroke="#059669" stroke-width="4" stroke-dasharray="6,5"/>
        <text x="160" y="142" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#065f46">Fold &amp; Press!</text>
      `, 'Step 2: Fold Box'),
      'paper-boat-box:2': wrapSvg('#fce7f3', '#dcfce7', `
        <rect x="92" y="64" width="136" height="72" rx="12" fill="#86efac" stroke="#059669" stroke-width="3"/>
        <circle cx="142" cy="96" r="6" fill="#065f46"/><circle cx="178" cy="96" r="6" fill="#065f46"/>
        <path d="M142,110 Q160,126 178,110" fill="none" stroke="#065f46" stroke-width="4" stroke-linecap="round"/>
        <rect x="115" y="28" width="10" height="44" rx="4" fill="#ef4444" transform="rotate(-14 120 50)"/>
        <rect x="188" y="26" width="10" height="46" rx="4" fill="#3b82f6" transform="rotate(12 193 48)"/>
        <text x="58" y="102" font-size="28">🖍️</text><text x="242" y="98" font-size="28">⭐</text>
      `, 'Step 3: Decorate'),
      'bottle-bird-feeder:0': wrapSvg('#dbeafe', '#dcfce7', `
        <rect x="134" y="42" width="52" height="92" rx="16" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <rect x="148" y="28" width="24" height="16" rx="4" fill="#0369a1"/>
        <text x="92" y="72" font-size="26">💧</text><text x="205" y="68" font-size="26">✨</text>
        <text x="206" y="114" font-size="24">💧</text>
      `, 'Step 1: Wash Bottle'),
      'bottle-bird-feeder:1': wrapSvg('#fef3c7', '#fee2e2', `
        <rect x="134" y="48" width="52" height="88" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <circle cx="160" cy="96" r="14" fill="#0f172a" opacity="0.25" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="80" y="98" font-size="40">👨‍👩‍👧</text><text x="208" y="96" font-size="34">✂️</text>
        ${parentShield}
      `, 'Step 2: Parent Cut'),
      'bottle-bird-feeder:2': wrapSvg('#dcfce7', '#e0f2fe', `
        <line x1="160" y1="0" x2="160" y2="38" stroke="#b45309" stroke-width="3"/>
        <rect x="134" y="38" width="52" height="88" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <ellipse cx="160" cy="112" rx="22" ry="9" fill="#f59e0b"/>
        <text x="84" y="88" font-size="36">🐦</text><text x="212" y="92" font-size="30">🌾</text>
      `, 'Step 3: Hang Safe'),
      'box-pencil-holder:0': wrapSvg('#fef3c7', '#ffedd5', `
        <rect x="108" y="54" width="104" height="84" rx="8" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <line x1="92" y1="96" x2="228" y2="96" stroke="#ef4444" stroke-width="4" stroke-dasharray="7,5"/>
        <text x="54" y="102" font-size="36">👨‍👩‍👧</text><text x="234" y="94" font-size="32">✂️</text>
        ${parentShield}
      `, 'Step 1: Parent Cut'),
      'box-pencil-holder:1': wrapSvg('#fce7f3', '#e0f2fe', `
        <rect x="108" y="76" width="104" height="64" rx="10" fill="#f472b6" stroke="#be185d" stroke-width="3"/>
        <circle cx="136" cy="108" r="10" fill="#fde047"/><circle cx="182" cy="108" r="10" fill="#6ee7b7"/>
        <rect x="128" y="34" width="10" height="44" rx="4" fill="#facc15"/>
        <rect x="155" y="28" width="10" height="50" rx="4" fill="#34d399"/>
        <rect x="180" y="38" width="10" height="40" rx="4" fill="#60a5fa"/>
      `, 'Step 2: Wrap &amp; Smile'),
      'leaf-art-bookmark:0': wrapSvg('#dcfce7', '#fef9c3', `
        <text x="64" y="100" font-size="34">👨‍👩‍👧</text>
        <text x="148" y="128" font-size="40">🍂</text>
        <text x="215" y="120" font-size="30">🍃</text>
        <text x="242" y="72" font-size="28">🌳</text>
        ${parentShield}
      `, 'Step 1: Fallen Leaf'),
      'leaf-art-bookmark:1': wrapSvg('#e0f2fe', '#fce7f3', `
        <rect x="130" y="30" width="60" height="118" rx="10" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
        <text x="160" y="104" text-anchor="middle" font-size="42">🍃</text>
        <circle cx="160" cy="48" r="6" fill="#fff" stroke="#ca8a04" stroke-width="2"/>
        <text x="228" y="98" font-size="32">📘</text>
      `, 'Step 2: Bookmark'),
      'egg-cup-planter:0': wrapSvg('#fef3c7', '#dcfce7', `
        <polygon points="108,82 212,82 198,136 122,136" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <ellipse cx="160" cy="82" rx="52" ry="11" fill="#78350f"/>
        <circle cx="160" cy="78" r="7" fill="#fde047"/>
        <text x="62" y="96" font-size="34">👨‍👩‍👧</text><text x="228" y="88" font-size="28">🌰</text>
        ${parentShield}
      `, 'Step 1: Soil &amp; Seed'),
      'egg-cup-planter:1': wrapSvg('#dbeafe', '#dcfce7', `
        <polygon points="116,86 204,86 192,136 128,136" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <text x="160" y="80" text-anchor="middle" font-size="34">🌱</text>
        <text x="80" y="68" font-size="28">💧</text><text x="224" y="82" font-size="34">🧼</text>
        <text x="234" y="124" font-size="26">👐</text>
      `, 'Step 2: Water &amp; Wash'),
      'sock-puppet-buddy:0': wrapSvg('#fce7f3', '#e0f2fe', `
        <path d="M120,136 L120,66 Q120,40 152,40 L198,40 Q218,40 218,62 Q218,84 198,84 L164,84 L164,136 Z" fill="#a78bfa" stroke="#6d28d9" stroke-width="3"/>
        <circle cx="188" cy="58" r="7" fill="#fff"/><circle cx="190" cy="58" r="3" fill="#0f172a"/>
        <text x="72" y="94" font-size="32">🧦</text>
      `, 'Step 1: Sock Hand'),
      'sock-puppet-buddy:1': wrapSvg('#dcfce7', '#fef9c3', `
        <path d="M110,136 L110,68 Q110,44 142,44 L196,44 Q216,44 216,66 Q216,86 196,86 L156,86 L156,136 Z" fill="#34d399" stroke="#047857" stroke-width="3"/>
        <circle cx="176" cy="58" r="8" fill="#fff"/><circle cx="178" cy="58" r="3.5" fill="#0f172a"/>
        <circle cx="196" cy="58" r="8" fill="#fff"/><circle cx="198" cy="58" r="3.5" fill="#0f172a"/>
        <text x="236" y="72" font-size="26">💬</text><text x="238" y="114" font-size="26">💧</text>
      `, 'Step 2: Eco Story'),
      'spoon-flower-lamp:0': wrapSvg('#fef9c3', '#fce7f3', `
        <rect x="134" y="48" width="52" height="86" rx="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
        <text x="72" y="96" font-size="34">🥄</text><text x="220" y="96" font-size="34">👨‍👩‍👧</text>
        ${parentShield}
      `, 'Step 1: Spoon Petals'),
      'spoon-flower-lamp:1': wrapSvg('#e0f2fe', '#fef3c7', `
        <circle cx="160" cy="84" r="36" fill="#fef08a" stroke="#f59e0b" stroke-width="3"/>
        <text x="160" y="98" text-anchor="middle" font-size="40">🌸</text>
        <text x="232" y="70" font-size="28">✨</text><text x="72" y="76" font-size="28">💡</text>
      `, 'Step 2: Flower Glow'),
      'tin-can-herb:0': wrapSvg('#e0f2fe', '#dcfce7', `
        <rect x="122" y="54" width="76" height="80" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
        <text x="64" y="98" font-size="34">👨‍👩‍👧</text><text x="224" y="98" font-size="30">🎨</text>
        ${parentShield}
      `, 'Step 1: Safe Can Prep'),
      'tin-can-herb:1': wrapSvg('#dcfce7', '#fef9c3', `
        <rect x="122" y="76" width="76" height="62" rx="10" fill="#34d399" stroke="#065f46" stroke-width="3"/>
        <text x="160" y="68" text-anchor="middle" font-size="38">🌿</text>
        <text x="76" y="78" font-size="28">💧</text><text x="230" y="84" font-size="28">☀️</text>
      `, 'Step 2: Herb Planter'),
      'cardboard-eco-house:0': wrapSvg('#ffedd5', '#dcfce7', `
        <rect x="108" y="68" width="104" height="68" rx="6" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <polygon points="94,70 160,26 226,70" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
        <text x="58" y="102" font-size="34">👨‍👩‍👧</text>
        ${parentShield}
      `, 'Step 1: Roof & Walls'),
      'cardboard-eco-house:1': wrapSvg('#dbeafe', '#dcfce7', `
        <rect x="108" y="68" width="104" height="68" rx="6" fill="#fde68a" stroke="#ca8a04" stroke-width="3"/>
        <polygon points="94,70 160,26 226,70" fill="#10b981" stroke="#065f46" stroke-width="3"/>
        <rect x="148" y="98" width="24" height="38" rx="4" fill="#92400e"/>
        <rect x="118" y="84" width="18" height="18" rx="3" fill="#38bdf8"/>
        <text x="232" y="104" font-size="28">🌱</text>
      `, 'Step 2: Eco House!'),
      'bottle-rain-gauge:0': wrapSvg('#dbeafe', '#e0f2fe', `
        <rect x="134" y="42" width="52" height="92" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <line x1="142" y1="70" x2="156" y2="70" stroke="#0f172a" stroke-width="2"/>
        <line x1="142" y1="90" x2="158" y2="90" stroke="#0f172a" stroke-width="2"/>
        <line x1="142" y1="110" x2="156" y2="110" stroke="#0f172a" stroke-width="2"/>
        <text x="72" y="96" font-size="32">📏</text><text x="218" y="96" font-size="32">👨‍👩‍👧</text>
        ${parentShield}
      `, 'Step 1: Ruler Lines'),
      'bottle-rain-gauge:1': wrapSvg('#e0f2fe', '#dcfce7', `
        <rect x="134" y="48" width="52" height="86" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <rect x="136" y="96" width="48" height="36" rx="8" fill="#38bdf8" opacity="0.8"/>
        <text x="90" y="64" font-size="34">🌧️</text><text x="220" y="94" font-size="34">🏆</text>
      `, 'Lv.10 Grand Master!')
    };
    return scenes[key] || wrapSvg('#dcfce7', '#e0f2fe', `
      <circle cx="160" cy="86" r="46" fill="#fff" stroke="#10b981" stroke-width="4"/>
      <text x="160" y="102" text-anchor="middle" font-size="46">${needParent ? '👨‍👩‍👧' : '🎨'}</text>
      ${parentShield}
    `, `Step ${stepIdx + 1}`);
  }

  function getDoDontCardHtml(langKey) {
    const safeTitle = langKey === 'tamil' ? '✅ செய்யலாம் (SAFE)' : (langKey === 'tanglish' ? '✅ Safe (DO)' : '✅ SAFE (DO)');
    const noTitle = langKey === 'tamil' ? '❌ கூடாது (UNSAFE)' : (langKey === 'tanglish' ? '❌ Unsafe (DON\'T)' : '❌ UNSAFE (DON\'T)');
    return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 10px">
      <div style="background:#dcfce7;border:2px solid #22c55e;border-radius:14px;padding:8px;text-align:center;font-size:.75rem;color:#065f46">
        <strong>${safeTitle}</strong>
        <div style="font-size:1.55rem;margin:4px 0">💧 🧼 🤲</div>
        <div>${langKey === 'tamil' ? 'தண்ணீர் • கை கழுவு • மென்மை' : 'Water • Soap wash • Gentle'}</div>
      </div>
      <div style="background:#fee2e2;border:2px solid #ef4444;border-radius:14px;padding:8px;text-align:center;font-size:.75rem;color:#991b1b">
        <strong>${noTitle}</strong>
        <div style="font-size:1.55rem;margin:4px 0">🍫 🧅 🐕‍🦺</div>
        <div>${langKey === 'tamil' ? 'சாக்லேட் • வெங்காயம் • தனியாக' : 'Chocolate • Onion • Alone'}</div>
      </div>
    </div>`;
  }

  // ---------- Hands-Free Live Craft Studio ----------
  let activeStream = null;
  let wakeLock = null;
  let recognition = null;
  let monitorTimer = null;
  let lastAiCheckMs = 0;
  let studioOpen = false;
  let currentCfg = null;
  let aiInFlight = false;

  function speakKid(text, langKey) {
    const bubble = document.getElementById('sgkLiveMsg');
    if (bubble) bubble.textContent = text;
    if (window.SG_VOICE && typeof window.SG_VOICE.speakCute === 'function') {
      pauseMicForEcho();
      window.SG_VOICE.speakCute(text, langKey, 'soft');
      setTimeout(resumeMicAfterEcho, 2200);
      return;
    }
    try {
      if ('speechSynthesis' in window) {
        pauseMicForEcho();
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        u.lang = langKey === 'tamil' ? 'ta-IN' : 'en-IN';
        u.rate = 0.89;
        u.pitch = 1.18;
        u.onend = () => setTimeout(resumeMicAfterEcho, 350);
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  let micWanted = false;
  let micPausedEcho = false;
  function pauseMicForEcho() {
    micPausedEcho = true;
    if (recognition) { try { recognition.stop(); } catch (_) {} }
    setPill('🔊 Speaking...');
  }
  function resumeMicAfterEcho() {
    micPausedEcho = false;
    if (!studioOpen || !micWanted) return;
    startMicLoop();
  }
  function setPill(txt) {
    const p = document.getElementById('sgkLivePill');
    if (p) p.textContent = txt;
  }

  function startMicLoop() {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    if (!Rec || !studioOpen || !micWanted || micPausedEcho) return;
    if (recognition) { try { recognition.onend = null; recognition.stop(); } catch (_) {} }
    try {
      const r = new Rec();
      r.lang = (currentCfg && currentCfg.langKey === 'tamil') ? 'ta-IN' : 'en-IN';
      r.continuous = false;
      r.interimResults = false;
      r.maxAlternatives = 1;
      r.onstart = () => setPill('🎤 Listening...');
      r.onresult = (ev) => {
        const heard = (ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '').trim().toLowerCase();
        if (!heard || !studioOpen) return;
        handleVoiceCmd(heard);
      };
      r.onerror = () => {};
      r.onend = () => {
        if (studioOpen && micWanted && !micPausedEcho) {
          setTimeout(startMicLoop, 380);
        }
      };
      recognition = r;
      r.start();
    } catch (_) {
      setPill('👆 Tap buttons');
    }
  }

  function handleVoiceCmd(raw) {
    const t = String(raw || '').toLowerCase();
    const msgEl = document.getElementById('sgkLiveHeard');
    if (msgEl) msgEl.textContent = `Heard: "${t}"`;
    if (/stop|pothum|close|niruthu|நிறுத்து|போதும்/.test(t)) {
      closeStudio();
      return;
    }
    if (/help|amma|appa|theriyala|parent|உதவி|அம்மா|அப்பா/.test(t)) {
      showHelpAlert();
      return;
    }
    if (/repeat|again|thirumba|sollu|மீண்டும்|சொல்லு/.test(t)) {
      const s = currentCfg.craft.steps[currentCfg.stepIdx];
      speakKid(s.txt[currentCfg.langKey] || s.txt.en, currentCfg.langKey);
      return;
    }
    if (/check|paaru|correct|look|பாரு|சரிபார்/.test(t)) {
      runAiCameraAudit('voice');
      return;
    }
    if (/next|done|mudinjudhu|adutha|finish|ok|முடிஞ்சுச்சு|அடுத்த/.test(t)) {
      advanceStep();
      return;
    }
    speakKid(
      currentCfg.langKey === 'tamil'
        ? 'புரிஞ்சது செல்லம்! "பாரு", "அடுத்தது", அல்லது "உதவி" என்று சொல்லலாம்.'
        : 'Got it chellam! Say "Check", "Next", "Repeat", or "Help"!',
      currentCfg.langKey
    );
  }

  function showHelpAlert() {
    const l = currentCfg.langKey;
    speakKid(
      l === 'tamil'
        ? 'அம்மா / அப்பாவை கூப்பிடுங்கள்! உதவி வரும் வரை காத்திருக்கலாம்.'
        : 'Calling Mom or Dad! Hold tight chellam, let us do this step together!',
      l
    );
    setPill('👨‍👩‍👧 Call Parent!');
  }

  function advanceStep() {
    if (!currentCfg) return;
    const { craft, langKey, onStepComplete } = currentCfg;
    if (currentCfg.stepIdx + 1 < craft.steps.length) {
      currentCfg.stepIdx += 1;
      renderStudioCard();
      const ns = craft.steps[currentCfg.stepIdx];
      const prefix = ns.needParent
        ? (langKey === 'tamil' ? 'அம்மா அல்லது அப்பாவை கூப்பிடுங்கள்! ' : 'Call Mom or Dad for this safety step! ')
        : (langKey === 'tamil' ? 'அருமை! அடுத்த ஸ்டெப்: ' : 'Super star! Next step: ');
      speakKid(prefix + (ns.txt[langKey] || ns.txt.en), langKey);
    } else {
      if (typeof onStepComplete === 'function') onStepComplete(craft);
      speakKid(
        langKey === 'tamil'
          ? `சூப்பர் செல்லம்! ${craft.sticker} ஸ்டிக்கர் கிடைத்தது!`
          : `Yayy! Super star chellam! You finished and earned ${craft.sticker}!`,
        langKey
      );
      closeStudio();
    }
  }

  // Layer 1 (on-device brightness/change) + Layer 2 (Gemini Flash table-top audit)
  function sampleFrameMetrics(video) {
    try {
      const c = document.createElement('canvas');
      c.width = 64; c.height = 48;
      const g = c.getContext('2d');
      if (!g || !video.videoWidth) return null;
      g.drawImage(video, 0, 0, 64, 48);
      const px = g.getImageData(0, 0, 64, 48).data;
      let sum = 0;
      for (let i = 0; i < px.length; i += 4) sum += (px[i] + px[i + 1] + px[i + 2]) / 3;
      const brightness = Math.round(sum / (64 * 48));
      return { brightness };
    } catch (_) { return null; }
  }

  function captureSnapshotDataUrl(video) {
    try {
      const c = document.createElement('canvas');
      const w = 480;
      const h = Math.round((video.videoHeight / Math.max(1, video.videoWidth)) * w) || 360;
      c.width = w; c.height = h;
      const g = c.getContext('2d');
      g.drawImage(video, 0, 0, w, h);
      return c.toDataURL('image/jpeg', 0.68);
    } catch (_) { return ''; }
  }

  async function runAiCameraAudit(trigger = 'button') {
    if (!studioOpen || !currentCfg || aiInFlight) return;
    const video = document.getElementById('sgkLiveVideo');
    const l = currentCfg.langKey;
    if (!video || !activeStream || !video.videoWidth) {
      speakKid(l === 'tamil' ? 'கேமரா இன்னும் தயாராக இல்லை, மீண்டும் முயற்சி செய்!' : 'Camera is still warming up — try in a moment!', l);
      return;
    }
    const now = Date.now();
    if (now - lastAiCheckMs < 4500 && trigger !== 'button') return;
    lastAiCheckMs = now;
    const metrics = sampleFrameMetrics(video);
    if (metrics && metrics.brightness < 42) {
      speakKid(l === 'tamil' ? 'வெளிச்சம் குறைவாக உள்ளது — கொஞ்சம் நல்ல வெளிச்சத்தில் வை!' : 'It is a bit dark — move near a window or turn on a light!', l);
      return;
    }
    if (!currentCfg.aiEnabled) {
      speakKid(l === 'tamil' ? 'நன்றாகத் தெரிகிறது! முடிந்ததும் "அடுத்தது" அழுத்து.' : 'Table looks bright and clear! Tap Next Step when ready.', l);
      return;
    }
    const snap = captureSnapshotDataUrl(video);
    if (!snap) return;
    aiInFlight = true;
    setPill('📷 AI Checking...');
    try {
      const step = currentCfg.craft.steps[currentCfg.stepIdx];
      const res = await fetch(`${apiBase()}/api/vision/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: snap,
          lang: l,
          kidsMode: true,
          goal: currentCfg.craft.title.en,
          step: step.txt.en
        })
      });
      const json = await res.json().catch(() => ({}));
      const r = json && json.ok && json.result ? json.result : null;
      if (!r) {
        speakKid(l === 'tamil' ? 'படம் தெளிவாக உள்ளது! முடிந்தால் அடுத்த ஸ்டெப் போகலாம்!' : 'Looks bright! If your step looks like the picture, say Next!', l);
        return;
      }
      if (r.hasHumanFace) {
        setPill('🛑 Tilt down!');
        speakKid(
          l === 'tamil'
            ? 'கேமராவில் முகம் தெரிகிறது! போனை டேபிள் பக்கம் மட்டும் கீழே சாய்க்கவும்.'
            : 'Oops! I see a face — please tilt the phone down to show only the table and craft!',
          l
        );
        return;
      }
      if (r.hasScissorsOrSharp) {
        speakKid(
          l === 'tamil'
            ? 'கத்தரிக்கோல் தெரிகிறது! அம்மா / அப்பாவுடன் மட்டும் செய்யுங்கள்!'
            : 'I see scissors — please ask Mom or Dad to help safely! ' + (r.reason || ''),
          l
        );
        return;
      }
      const reply = r.auditPass
        ? (`✅ ${r.reason || 'Super work chellam!'} ${r.nextStepTip || ''}`).trim()
        : (`💡 ${r.reason || 'Almost there!'} ${r.nextStepTip || ''}`).trim();
      speakKid(reply, l);
    } catch (_) {
      speakKid(l === 'tamil' ? 'இணையம் மெதுவாக உள்ளது — படத்தை பார்த்து அடுத்த ஸ்டெப் தொடர்!' : 'Network is slow — follow the picture card and tap Next when ready!', l);
    } finally {
      aiInFlight = false;
      if (studioOpen && !micPausedEcho) setPill(micWanted ? '🎤 Listening...' : '📷 Ready');
    }
  }

  function renderStudioCard() {
    if (!currentCfg) return;
    const { craft, stepIdx, langKey } = currentCfg;
    const step = craft.steps[stepIdx];
    const picEl = document.getElementById('sgkLivePic');
    const txtEl = document.getElementById('sgkLiveStepTxt');
    const badgeEl = document.getElementById('sgkLiveStepBadge');
    const nextBtn = document.getElementById('sgkLiveNextBtn');
    if (badgeEl) badgeEl.textContent = `Step ${stepIdx + 1} / ${craft.steps.length}`;
    if (picEl) picEl.innerHTML = getStepSvg(craft.id, stepIdx, step.needParent);
    if (txtEl) txtEl.textContent = step.txt[langKey] || step.txt.en;
    if (nextBtn) nextBtn.textContent = stepIdx + 1 < craft.steps.length ? '✅ Next Step' : '🎉 Finish!';
  }

  let activeCamera = 'user'; // PRIMARY default: Front Camera ('user'). Back Camera ('environment') requires Parent PIN!
  let backCamUnlockedByParent = false;

  function updateCameraControls() {
    const badge = document.getElementById('sgkLiveCamBadge');
    const btn = document.getElementById('sgkLiveFlipCamBtn');
    const v = document.getElementById('sgkLiveVideo');
    if (v) v.style.transform = activeCamera === 'user' ? 'scaleX(-1)' : 'none';
    if (badge) {
      badge.textContent = activeCamera === 'user'
        ? '🤳 Front Camera (Default)'
        : '📷 Back Camera (Parent Unlocked)';
    }
    if (btn) {
      btn.textContent = activeCamera === 'user'
        ? (backCamUnlockedByParent ? '📷 Switch to Back' : '🔒 Back Camera (Parent PIN)')
        : '🤳 Switch to Front';
      btn.className = activeCamera === 'user' ? 'sgk-btn yellow sm' : 'sgk-btn gray sm';
    }
  }

  async function startCamera(facing) {
    if (activeStream) {
      try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      activeStream = null;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setPill('📷 Camera unavailable');
      return false;
    }
    try {
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      activeCamera = facing;
      const v = document.getElementById('sgkLiveVideo');
      if (v) {
        v.srcObject = activeStream;
        try { await v.play(); } catch (_) {}
      }
      updateCameraControls();
      return true;
    } catch (_) {
      setPill('📷 Camera blocked');
      return false;
    }
  }

  async function launchLiveStudio(cfg) {
    currentCfg = cfg;
    studioOpen = true;
    micWanted = Boolean(cfg.voiceEnabled);
    activeCamera = 'user';
    backCamUnlockedByParent = false;

    const old = document.getElementById('sgkLiveStudio');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'sgkLiveStudio';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:10030;background:linear-gradient(160deg,#fefce8,#dcfce7);overflow-y:auto;padding:12px;font-family:"Fredoka","Plus Jakarta Sans",system-ui,sans-serif;color:#1f2937';
    wrap.innerHTML = `
      <div style="max-width:540px;margin:0 auto">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
          <strong id="sgkLiveStepBadge" style="background:#065f46;color:#fff;padding:5px 11px;border-radius:999px;font-size:.82rem">Step 1</strong>
          <span id="sgkLivePill" style="background:#fef3c7;color:#92400e;border:1px solid #fbbf24;padding:5px 10px;border-radius:999px;font-size:.76rem;font-weight:700">📷 Starting...</span>
          <button id="sgkLiveStopBtn" class="sgk-btn red sm" type="button">⏹ Stop</button>
        </div>

        <div id="sgkLivePic" style="cursor:pointer;margin-bottom:8px"></div>
        <div style="background:#fff;border:2px solid #34d399;border-radius:16px;padding:10px;margin-bottom:8px">
          <div id="sgkLiveStepTxt" style="font-size:.96rem;font-weight:700;color:#065f46"></div>
          <div id="sgkLiveMsg" style="font-size:.8rem;color:#334155;margin-top:4px"></div>
          <div id="sgkLiveHeard" style="font-size:.72rem;color:#64748b;margin-top:2px"></div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap">
          <span id="sgkLiveCamBadge" style="font-size:.74rem;font-weight:700;color:#065f46;background:#d1fae5;padding:4px 9px;border-radius:999px">🤳 Front Camera (Default)</span>
          <button id="sgkLiveFlipCamBtn" class="sgk-btn yellow sm" type="button">🔒 Back Camera (Parent PIN)</button>
        </div>

        <div style="position:relative;border-radius:16px;overflow:hidden;border:3px solid #10b981;background:#0f172a;aspect-ratio:4/3;margin-bottom:8px">
          <video id="sgkLiveVideo" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;transform:scaleX(-1)"></video>
          <div style="position:absolute;inset:12%;border:2px dashed #86efac;border-radius:14px;pointer-events:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px">
            <span style="background:rgba(6,95,70,.82);color:#fff;font-size:.7rem;padding:2px 8px;border-radius:999px">Craft / Plant only inside box</span>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
          <button id="sgkLiveCheckBtn" class="sgk-btn blue" type="button">📷 Check Work</button>
          <button id="sgkLiveNextBtn" class="sgk-btn" type="button">✅ Next Step</button>
          <button id="sgkLiveRepeatBtn" class="sgk-btn gray" type="button">🔁 Repeat</button>
          <button id="sgkLiveHelpBtn" class="sgk-btn yellow" type="button">👨‍👩‍👧 Help / Parent</button>
        </div>
        <p style="font-size:.7rem;color:#475569;text-align:center;margin:0">Hands-Free commands: <strong>"Check" • "Next" • "Repeat" • "Help" • "Stop"</strong> • Nothing is recorded or saved.</p>
      </div>
    `;
    document.body.appendChild(wrap);
    renderStudioCard();
    updateCameraControls();

    wrap.querySelector('#sgkLiveStopBtn').addEventListener('click', closeStudio);
    wrap.querySelector('#sgkLiveCheckBtn').addEventListener('click', () => runAiCameraAudit('button'));
    wrap.querySelector('#sgkLiveNextBtn').addEventListener('click', advanceStep);
    wrap.querySelector('#sgkLiveRepeatBtn').addEventListener('click', () => {
      const s = currentCfg.craft.steps[currentCfg.stepIdx];
      speakKid(s.txt[currentCfg.langKey] || s.txt.en, currentCfg.langKey);
    });
    wrap.querySelector('#sgkLiveHelpBtn').addEventListener('click', showHelpAlert);
    wrap.querySelector('#sgkLivePic').addEventListener('click', () => {
      const s = currentCfg.craft.steps[currentCfg.stepIdx];
      speakKid(s.txt[currentCfg.langKey] || s.txt.en, currentCfg.langKey);
    });
    wrap.querySelector('#sgkLiveFlipCamBtn').addEventListener('click', () => {
      if (activeCamera === 'user') {
        const unlockAndSwitch = () => {
          backCamUnlockedByParent = true;
          startCamera('environment');
          speakKid('Back camera unlocked by Parent! Point at the craft table.', currentCfg.langKey);
        };
        if (backCamUnlockedByParent) {
          unlockAndSwitch();
        } else if (typeof cfg.requestParentPin === 'function') {
          pauseMicForEcho();
          cfg.requestParentPin(
            'Parent PIN to Open Back Camera',
            () => { resumeMicAfterEcho(); unlockAndSwitch(); },
            () => { resumeMicAfterEcho(); }
          );
        } else if (window.SG_KIDS && typeof window.SG_KIDS.askParentPin === 'function') {
          pauseMicForEcho();
          window.SG_KIDS.askParentPin(
            'Parent PIN to Open Back Camera',
            () => { resumeMicAfterEcho(); unlockAndSwitch(); },
            () => { resumeMicAfterEcho(); }
          );
        } else {
          speakKid('Ask Mom or Dad to unlock Back Camera!', currentCfg.langKey);
        }
      } else {
        startCamera('user');
        speakKid('Switched back to Front Camera!', currentCfg.langKey);
      }
    });

    // Request Screen Wake Lock (Android Chrome keeps tripod screen awake)
    if (navigator.wakeLock && navigator.wakeLock.request) {
      try { wakeLock = await navigator.wakeLock.request('screen'); } catch (_) {}
    }

    // PRIMARY default: Front Camera ('user')
    await startCamera('user');

    // Layer 1 light check every 3s (zero upload)
    monitorTimer = setInterval(() => {
      const v = document.getElementById('sgkLiveVideo');
      if (!v || !activeStream || aiInFlight) return;
      const m = sampleFrameMetrics(v);
      if (m && m.brightness < 38) setPill('💡 Need light');
    }, 3000);

    const s0 = cfg.craft.steps[cfg.stepIdx];
    speakKid(s0.txt[cfg.langKey] || s0.txt.en, cfg.langKey);
  }

  function closeStudio() {
    studioOpen = false;
    micWanted = false;
    backCamUnlockedByParent = false;
    activeCamera = 'user';
    if (monitorTimer) { clearInterval(monitorTimer); monitorTimer = null; }
    if (recognition) { try { recognition.onend = null; recognition.stop(); } catch (_) {} recognition = null; }
    if (activeStream) {
      try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      activeStream = null;
    }
    if (wakeLock) { try { wakeLock.release(); } catch (_) {} wakeLock = null; }
    if (window.SG_VOICE && window.SG_VOICE.stop) window.SG_VOICE.stop();
    const el = document.getElementById('sgkLiveStudio');
    if (el) el.remove();
  }

  // ---------- Tripod Setup Modal (Before Entering Live Studio) ----------
  function openTripodSetup(opts) {
    const old = document.getElementById('sgkTripodModal');
    if (old) old.remove();
    const m = document.createElement('div');
    m.id = 'sgkTripodModal';
    m.className = 'sgk-modal-bg';
    m.style.zIndex = '10025';
    m.innerHTML = `<div class="sgk-modal">
      <h3 style="margin:0 0 6px">📱 Hands-Free Tripod Setup</h3>
      ${getTripodSvg()}
      <ul style="font-size:.8rem;color:#334155;padding-left:18px;margin:10px 0">
        <li>Place phone on a <strong>tripod / stand</strong> or let <strong>Mom / Dad hold it</strong>.</li>
        <li><strong>Front Camera</strong> opens first by default. <strong>Back Camera</strong> unlocks ONLY with <strong>Parent PIN</strong>!</li>
        <li>Keep safe distance from water, soil &amp; glue!</li>
      </ul>
      <label style="display:flex;gap:8px;align-items:center;font-size:.78rem;margin:5px 0">
        <input id="sgkOptVoice" type="checkbox" checked /> <span>🎤 Hands-Free Voice (auto-OFF on Stop)</span>
      </label>
      <label style="display:flex;gap:8px;align-items:center;font-size:.78rem;margin:5px 0">
        <input id="sgkOptAi" type="checkbox" checked /> <span>🤖 Table-Top AI Check (no photo saved)</span>
      </label>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:.75rem;color:#92400e;background:#fef3c7;padding:8px;border-radius:10px;margin:8px 0">
        <input id="sgkTripodConsent" type="checkbox" style="margin-top:2px" />
        <span><strong>Parent Consent:</strong> I am supervising and approve Front Camera (and Back Camera only with my PIN).</span>
      </label>
      <p id="sgkTripodErr" style="color:#b91c1c;font-size:.76rem;margin:0 0 8px" hidden>Please tick Parent Consent to start!</p>
      <div style="display:flex;gap:8px">
        <button id="sgkTripodCancel" class="sgk-btn gray" type="button">Cancel</button>
        <button id="sgkTripodStart" class="sgk-btn" type="button" style="flex:1">🎥 Start Hands-Free Studio</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    m.querySelector('#sgkTripodCancel').addEventListener('click', () => m.remove());
    m.querySelector('#sgkTripodStart').addEventListener('click', () => {
      if (!m.querySelector('#sgkTripodConsent').checked) {
        m.querySelector('#sgkTripodErr').hidden = false;
        return;
      }
      const voiceEnabled = m.querySelector('#sgkOptVoice').checked;
      const aiEnabled = m.querySelector('#sgkOptAi').checked;
      m.remove();
      launchLiveStudio({ ...opts, voiceEnabled, aiEnabled });
    });
  }

  return {
    getTripodSvg,
    getStepSvg,
    getDoDontCardHtml,
    openTripodSetup,
    closeStudio,
    isOpen: () => studioOpen
  };
})();
