// ScrapGenius — Paid-Only Real-Time Two-Way Voice Coach (TTS + Hands-Free Speech Recognition)
// Unlocked strictly for Pro Maker & Master & Seller subscribers via SG_BILLING.canUseVoiceCoach().
// Supports English, Tanglish (en-IN), and Tamil (ta-IN) commands & spoken Q&A during Live Guidelines!

window.SG_VOICE = (function () {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const hasTts = typeof window.speechSynthesis !== 'undefined';

  let recognition = null;
  let active = false;
  let speaking = false;
  let restartTimer = null;
  let langMode = 'tanglish';
  let onCommandCb = null;
  let onStateCb = null;

  let cachedVoices = [];
  function loadVoices() {
    if (!hasTts || !window.speechSynthesis.getVoices) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) cachedVoices = list;
    return cachedVoices;
  }
  if (hasTts) {
    loadVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    } catch (_) {}
  }

  function langCodeFor(lang) {
    if (lang === 'tamil') return 'ta-IN';
    return 'en-IN';
  }

  function scoreVoice(v, targetLang, mode) {
    const lang = String(v.lang || '').toLowerCase();
    const name = String(v.name || '').toLowerCase();
    const prefix = targetLang.split('-')[0];
    let s = 0;
    if (lang === targetLang) s += 50;
    else if (lang.startsWith(prefix)) s += 35;
    else if (lang.includes('in')) s += 20;
    else if (prefix === 'en' && lang.startsWith('en')) s += 12;

    // Prefer modern natural / neural voices over stiff robotic ones
    if (/natural|neural|wavenet|enhanced|premium|online|google/.test(name)) s += 26;
    if (/microsoft|samantha|aria|jenny|neerja|heera|pallavi|vani|kavya|swara|aditi|raveena|tessa|karen|veena/.test(name)) s += 14;
    if (/compact|espeak|festival|robot/.test(name)) s -= 30;
    if (mode === 'kids') {
      if (/female|woman|girl|child|neerja|heera|pallavi|vani|kavya|aditi|veena|samantha|jenny|aria|google/.test(name)) s += 16;
      if (/male|man|rishi|prabhat|valluvar|daniel|david/.test(name)) s -= 6;
    } else {
      if (/neerja|rishi|prabhat|pallavi|valluvar|heera|veena|google|natural|neural/.test(name)) s += 10;
    }
    return s;
  }

  function pickVoice(lang, mode = 'friend') {
    if (!hasTts) return null;
    const voices = loadVoices();
    if (!voices.length) return null;
    const target = langCodeFor(lang).toLowerCase();
    let best = voices[0];
    let bestScore = -999;
    for (const v of voices) {
      const sc = scoreVoice(v, target, mode);
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    return best;
  }

  function cleanForSpeech(raw) {
    return String(raw || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/https?:\/\/\S+/g, ' link ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
      .replace(/\*\*|__|[*#`~]/g, '')
      .replace(/₹\s*(\d+(?:\.\d+)?)/g, '$1 rupees')
      .replace(/\bLv\.\s*(\d+)/gi, 'Level $1')
      .replace(/\s*->\s*|→/g, ', then ')
      .replace(/\s*\/\s*/g, ' or ')
      .replace(/\s*•\s*/g, '. ')
      .replace(/\s*\|\s*/g, ', ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function splitChunks(text, maxLen = 170) {
    const clean = cleanForSpeech(text);
    if (!clean) return [];
    const parts = clean.split(/(?<=[.!?।])\s+/);
    const out = [];
    let buf = '';
    for (const p of parts) {
      const piece = p.trim();
      if (!piece) continue;
      if ((buf + ' ' + piece).trim().length <= maxLen) {
        buf = (buf ? buf + ' ' : '') + piece;
      } else {
        if (buf) out.push(buf);
        buf = piece.length <= maxLen ? piece : piece.slice(0, maxLen);
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  let speakToken = 0;
  function emitState(st, extra = {}) {
    if (onStateCb) {
      try { onStateCb({ active, speaking, state: st, ...extra }); } catch (_) {}
    }
  }

  // Free Neural Open-Source Voice Player (msedge-tts via Render backend -> instant browser fallback)
  let currentAudio = null;
  const neuralCache = new Map(); // cacheKey -> blobUrl (max 25)
  let neuralDownUntil = 0;

  function stopNeuralAudio() {
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {}
      currentAudio = null;
    }
  }

  function ttsEndpoint() {
    const base = (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
    return base + '/api/tts/speak';
  }

  async function tryNeuralSpeak(cleanText, lang, mode, style, myToken) {
    if (typeof fetch !== 'function' || typeof Audio === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
      return false;
    }
    if (Date.now() < neuralDownUntil) return false;
    const clipped = cleanText.slice(0, 320);
    const cacheKey = `${lang}|${mode}|${style}|${clipped}`;
    try {
      let url = neuralCache.get(cacheKey);
      if (!url) {
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
        let res;
        try {
          res = await fetch(ttsEndpoint(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: clipped, lang, mode, style }),
            signal: ctrl ? ctrl.signal : undefined
          });
        } finally {
          if (timer) clearTimeout(timer);
        }
        if (!res || !res.ok || !String(res.headers.get('content-type') || '').includes('audio')) {
          if (res && (res.status === 503 || res.status === 404)) {
            // Avoid hitting server repeatedly when neural TTS isn't enabled yet
            neuralDownUntil = Date.now() + 5 * 60 * 1000;
          }
          return false;
        }
        const blob = await res.blob();
        if (!blob || blob.size < 200) return false;
        url = URL.createObjectURL(blob);
        neuralCache.set(cacheKey, url);
        if (neuralCache.size > 25) {
          const oldKey = neuralCache.keys().next().value;
          const oldUrl = neuralCache.get(oldKey);
          neuralCache.delete(oldKey);
          try { URL.revokeObjectURL(oldUrl); } catch (_) {}
        }
      }
      if (myToken !== speakToken) return true; // superseded by newer speak()
      stopNeuralAudio();
      if (hasTts) try { window.speechSynthesis.cancel(); } catch (_) {}
      const audio = new Audio(url);
      audio.volume = mode === 'kids' ? 0.92 : 1.0;
      currentAudio = audio;
      audio.onplay = () => {
        if (myToken !== speakToken) return;
        speaking = true;
        emitState('speaking', { reply: cleanText, engine: 'neural' });
      };
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        speaking = false;
        emitState(active ? 'listening' : 'idle', { reply: cleanText });
      };
      audio.onerror = () => {
        if (currentAudio === audio) currentAudio = null;
        speaking = false;
        speakBrowserFallback(cleanText, lang, { mode, style }, myToken);
      };
      await audio.play();
      return true;
    } catch (_) {
      return false;
    }
  }

  function speakBrowserFallback(text, lang, opts, myToken) {
    if (!hasTts) return;
    const mode = opts.mode === 'kids' ? 'kids' : 'friend';
    const chunks = splitChunks(text);
    if (!chunks.length) return;
    try {
      window.speechSynthesis.cancel();
      const v = pickVoice(lang, mode);
      const targetLang = langCodeFor(lang);
      const rate = opts.rate !== undefined ? opts.rate : (mode === 'kids' ? 0.89 : 0.99);
      const pitch = opts.pitch !== undefined ? opts.pitch : (mode === 'kids' ? 1.18 : 1.03);
      const volume = opts.volume !== undefined ? opts.volume : (mode === 'kids' ? 0.90 : 1.0);

      let idx = 0;
      const playNext = () => {
        if (myToken !== speakToken) return;
        if (idx >= chunks.length) {
          speaking = false;
          emitState(active ? 'listening' : 'idle', { reply: text });
          return;
        }
        const u = new SpeechSynthesisUtterance(chunks[idx]);
        if (v) u.voice = v;
        u.lang = targetLang;
        u.rate = rate;
        u.pitch = pitch;
        u.volume = volume;
        if (idx === 0) {
          u.onstart = () => {
            if (myToken !== speakToken) return;
            speaking = true;
            emitState('speaking', { reply: text, engine: 'browser' });
          };
        }
        u.onend = () => {
          idx += 1;
          setTimeout(playNext, mode === 'kids' ? 150 : 90);
        };
        u.onerror = () => {
          speaking = false;
          emitState(active ? 'listening' : 'idle');
        };
        window.speechSynthesis.speak(u);
      };
      playNext();
    } catch (_) {}
  }

  function speak(text, lang = langMode, opts = {}) {
    if (!text) return;
    const mode = opts.mode === 'kids' ? 'kids' : 'friend';
    const style = opts.style === 'playful' ? 'playful' : 'soft';
    const cleaned = cleanForSpeech(text);
    if (!cleaned) return;
    speakToken += 1;
    const myToken = speakToken;
    stopNeuralAudio();

    if (opts.forceBrowser) {
      speakBrowserFallback(text, lang, opts, myToken);
      return;
    }

    // Try free Neural MP3 (ta-IN-PallaviNeural / en-IN-NeerjaNeural) first when available
    if (typeof fetch === 'function' && typeof Audio !== 'undefined' && Date.now() >= neuralDownUntil) {
      tryNeuralSpeak(cleaned, lang, mode, style, myToken).then((ok) => {
        if (!ok && myToken === speakToken) {
          speakBrowserFallback(text, lang, opts, myToken);
        }
      });
      return;
    }
    speakBrowserFallback(text, lang, opts, myToken);
  }

  function speakFriendly(text, lang = langMode) {
    return speak(text, lang, { mode: 'friend', style: 'soft', rate: 0.99, pitch: 1.03, volume: 1.0 });
  }

  function speakCute(text, lang = langMode, style = 'soft') {
    const playful = style === 'playful';
    return speak(text, lang, {
      mode: 'kids',
      style: playful ? 'playful' : 'soft',
      rate: playful ? 0.94 : 0.89,
      pitch: playful ? 1.24 : 1.18,
      volume: 0.90
    });
  }

  function parseCommand(rawTranscript) {
    const t = String(rawTranscript || '').trim().toLowerCase();
    if (!t) return { intent: 'empty', raw: t };
    if (/\b(next|adutha|aduthu|forward|skip|go next)\b|அடுத்த|முன்னே/.test(t)) return { intent: 'next', raw: t };
    if (/\b(prev|previous|back|munnadi|behind)\b|முந்தைய|பின்னாடி/.test(t)) return { intent: 'prev', raw: t };
    if (/\b(repeat|again|sollu|read|padi)\b|மீண்டும்|சொல்லு/.test(t)) return { intent: 'repeat', raw: t };
    if (/\b(audit|check|verify|done|confirm|finish|mudinjuchu|mudichitten|ok)\b|முடிஞ்சுச்சு|சரிபார்/.test(t)) return { intent: 'audit', raw: t };
    if (/\b(status|light|frame|steady|tilt|ready|help)\b|வெளிச்சம்|நிலை/.test(t)) return { intent: 'status', raw: t };
    if (/\b(swap|replace|alternative|glue|tape|scissors|illana)\b|மாற்று|பசை/.test(t)) return { intent: 'swap', raw: t };
    if (/\b(why|reason|how|yen|eppadi)\b|ஏன்|எப்படி/.test(t)) return { intent: 'why', raw: t };
    if (/\b(safe|safety|careful|danger)\b|பாதுகாப்பு/.test(t)) return { intent: 'safety', raw: t };
    if (/\b(stop|quiet|mute|silence|off|pothum)\b|நிறுத்து|போதும்/.test(t)) return { intent: 'stop', raw: t };
    return { intent: 'chat', raw: t };
  }

  function createRecognizer() {
    if (!Rec) return null;
    const r = new Rec();
    r.lang = langCodeFor(langMode);
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;

    r.onstart = () => emitState('listening');
    r.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const txt = res[0] ? res[0].transcript : '';
        if (res.isFinal) finalText += txt + ' ';
        else interim += txt;
      }
      if (interim.trim() && !speaking) {
        emitState('hearing', { heard: interim.trim() });
      }
      if (finalText.trim() && !speaking) {
        const parsed = parseCommand(finalText.trim());
        emitState('command', { heard: finalText.trim(), parsed });
        if (onCommandCb) {
          try { onCommandCb(parsed); } catch (_) {}
        }
      }
    };

    r.onerror = (ev) => {
      const code = ev && ev.error ? ev.error : '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        active = false;
        emitState('denied', { error: 'Mic permission denied. Allow microphone in browser settings.' });
        return;
      }
      emitState(active ? 'listening' : 'idle');
    };

    r.onend = () => {
      if (active) {
        if (restartTimer) clearTimeout(restartTimer);
        restartTimer = setTimeout(() => {
          if (!active) return;
          try { r.start(); } catch (_) {}
        }, 450);
      } else {
        emitState('idle');
      }
    };

    return r;
  }

  function start({ lang = 'tanglish', onCommand, onState }) {
    langMode = lang;
    onCommandCb = onCommand || null;
    onStateCb = onState || null;
    active = true;

    if (!Rec) {
      emitState('tts_only', { error: 'Live mic recognition not supported on this browser — spoken guide is ON!' });
      return { ok: true, mode: 'tts_only' };
    }

    stopRecognitionOnly();
    recognition = createRecognizer();
    try {
      recognition.start();
      return { ok: true, mode: 'two_way' };
    } catch (_) {
      emitState('tts_only', { error: 'Could not open mic right now — tap again to retry.' });
      return { ok: false, mode: 'tts_only' };
    }
  }

  function stopRecognitionOnly() {
    if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
    if (recognition) {
      try {
        recognition.onend = null;
        recognition.stop();
      } catch (_) {}
      recognition = null;
    }
  }

  function stop() {
    active = false;
    speakToken += 1;
    stopNeuralAudio();
    stopRecognitionOnly();
    if (hasTts) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    speaking = false;
    emitState('idle');
  }

  function setLang(lang) {
    langMode = lang;
    if (active && recognition) {
      recognition.lang = langCodeFor(lang);
    }
  }

  return {
    supportsSpeech: () => hasTts,
    supportsMic: () => Boolean(Rec),
    isActive: () => active,
    pickVoice,
    cleanForSpeech,
    parseCommand,
    speak,
    speakFriendly,
    speakCute,
    start,
    stop,
    setLang
  };
})();
