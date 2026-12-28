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

  function langCodeFor(lang) {
    if (lang === 'tamil') return 'ta-IN';
    return 'en-IN';
  }

  function pickVoice(lang) {
    if (!hasTts) return null;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const target = langCodeFor(lang).toLowerCase();
    return (
      voices.find((v) => String(v.lang).toLowerCase() === target) ||
      voices.find((v) => String(v.lang).toLowerCase().startsWith(target.split('-')[0])) ||
      voices.find((v) => String(v.lang).toLowerCase().includes('in')) ||
      voices[0] ||
      null
    );
  }

  function emitState(st, extra = {}) {
    if (onStateCb) {
      try { onStateCb({ active, speaking, state: st, ...extra }); } catch (_) {}
    }
  }

  function speak(text, lang = langMode) {
    if (!hasTts || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.lang = langCodeFor(lang);
      u.rate = 1.0;
      u.pitch = 1.06;
      u.onstart = () => {
        speaking = true;
        emitState('speaking', { reply: text });
      };
      u.onend = () => {
        speaking = false;
        emitState(active ? 'listening' : 'idle', { reply: text });
      };
      u.onerror = () => {
        speaking = false;
        emitState(active ? 'listening' : 'idle');
      };
      window.speechSynthesis.speak(u);
    } catch (_) {}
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
    parseCommand,
    speak,
    start,
    stop,
    setLang
  };
})();
