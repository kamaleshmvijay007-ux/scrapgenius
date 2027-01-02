/* ScrapGenius — User Mode (13+) Hands-Free Live Studio (v115)
 * Brings Kids-style Hands-Free Live Studio to adult/teen Eco Makers:
 *   - Back Camera ('environment') PRIMARY default + 1-tap Front Camera flip
 *   - Fluent Friend Voice (SG_VOICE.speakFriendly) + echo guard
 *   - Hands-free commands: "Check", "Next", "Repeat", "Swap", "Why", "Stop"
 *   - Tripod / Phone-Stand guide + Screen Wake Lock
 *   - 2-Layer AI Camera Audit (on-device brightness + Gemini Flash /api/vision/analyze)
 *   - Gated via SG_GATE: FREE preview on Lv.1–Lv.3, Pro/Master Subscription required on Lv.4+!
 */
window.SG_USER_LIVE = (function () {
  'use strict';

  let studioOpen = false;
  let activeStream = null;
  let activeCamera = 'environment'; // Back Camera PRIMARY for 13+ makers
  let recognition = null;
  let wakeLock = null;
  let monitorTimer = null;
  let micWanted = true;
  let micPausedEcho = false;
  let aiInFlight = false;
  let currentSession = null;

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  function getLang() {
    try {
      const s = JSON.parse(localStorage.getItem('scrapgenius_state_v2') || '{}');
      return s.lang || 'tanglish';
    } catch (_) { return 'tanglish'; }
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showUpgradePrompt(gateInfo) {
    const old = document.getElementById('sgUserLiveUpgrade');
    if (old) old.remove();
    const m = document.createElement('div');
    m.id = 'sgUserLiveUpgrade';
    m.style.cssText = 'position:fixed;inset:0;z-index:10040;background:rgba(15,23,42,.66);display:flex;align-items:center;justify-content:center;padding:16px';
    m.innerHTML = `<div style="background:#fff;border-radius:20px;padding:20px;max-width:390px;width:100%;text-align:center;color:#0f172a;font-family:'Plus Jakarta Sans',system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)">
      <div style="font-size:2.6rem">🎥🔒</div>
      <h3 style="margin:6px 0">Pro Hands-Free Live Studio</h3>
      <p style="font-size:.86rem;color:#475569;line-height:1.45">${esc(gateInfo.reason || 'Free preview ended at Lv.3. Upgrade to Pro Maker to keep Hands-Free Live Studio, Voice Coach & AI Audit ON!')}</p>
      <div style="background:#ecfdf5;border:1px solid #86efac;border-radius:12px;padding:10px;font-size:.8rem;color:#065f46;margin:10px 0">
        Your Level: <strong>Lv.${gateInfo.level || 4}</strong> • Free Preview: <strong>Lv.1–Lv.${gateInfo.maxFreeLv || 3}</strong>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="sgUlUpClose" type="button" style="flex:1;padding:10px;border-radius:12px;border:1px solid #cbd5e1;background:#f1f5f9;font-weight:700;cursor:pointer">Later</button>
        <button id="sgUlUpPlans" type="button" style="flex:1;padding:10px;border-radius:12px;border:none;background:#10b981;color:#fff;font-weight:700;cursor:pointer">💎 View Plans</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    m.querySelector('#sgUlUpClose').addEventListener('click', () => m.remove());
    m.querySelector('#sgUlUpPlans').addEventListener('click', () => {
      m.remove();
      const btn = document.getElementById('openPlansNavBtn');
      if (btn) btn.click();
    });
  }

  function setPill(txt) {
    const p = document.getElementById('sgUlPill');
    if (p) p.textContent = txt;
  }

  function speakFriend(text) {
    const msg = document.getElementById('sgUlMsg');
    if (msg) msg.textContent = text;
    const lang = getLang();
    if (window.SG_VOICE && typeof window.SG_VOICE.speakFriendly === 'function') {
      micPausedEcho = true;
      if (recognition) try { recognition.stop(); } catch (_) {}
      setPill('🔊 Speaking...');
      window.SG_VOICE.speakFriendly(text, lang);
      setTimeout(() => {
        micPausedEcho = false;
        if (studioOpen && micWanted) startMic();
      }, 2200);
    }
  }

  function startMic() {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    if (!Rec || !studioOpen || !micWanted || micPausedEcho) return;
    if (recognition) { try { recognition.onend = null; recognition.stop(); } catch (_) {} }
    try {
      const r = new Rec();
      r.lang = getLang() === 'tamil' ? 'ta-IN' : 'en-IN';
      r.continuous = false;
      r.interimResults = false;
      r.onstart = () => setPill('🎤 Listening...');
      r.onresult = (ev) => {
        const heard = (ev.results?.[0]?.[0]?.transcript || '').trim().toLowerCase();
        if (!heard || !studioOpen) return;
        const hEl = document.getElementById('sgUlHeard');
        if (hEl) hEl.textContent = `Heard: "${heard}"`;
        handleCmd(heard);
      };
      r.onerror = () => {};
      r.onend = () => { if (studioOpen && micWanted && !micPausedEcho) setTimeout(startMic, 380); };
      recognition = r;
      r.start();
    } catch (_) {
      setPill('👆 Tap controls');
    }
  }

  function handleCmd(t) {
    if (/stop|pothum|close|exit|நிறுத்து/.test(t)) { closeStudio(); return; }
    if (/repeat|again|thirumba|sollu|மீண்டும்/.test(t)) {
      speakFriend(currentSession.steps[currentSession.stepIdx]);
      return;
    }
    if (/swap|tool|alternative|maathu|மாற்று/.test(t)) {
      speakFriend('No stress friend! You can substitute hot glue with double-sided tape or strong craft glue — keep edges neat!');
      return;
    }
    if (/why|yen|reason|ஏன்/.test(t)) {
      speakFriend('This step keeps your build sturdy and clean so it lasts longer and scores higher in Marketplace!');
      return;
    }
    if (/check|paaru|audit|look|பாரு/.test(t)) {
      runAudit();
      return;
    }
    if (/next|done|mudinjudhu|adutha|ok|அடுத்த/.test(t)) {
      advanceStep();
      return;
    }
    speakFriend('Got it friend! Say "Check", "Next", "Repeat", "Swap", or "Stop".');
  }

  function advanceStep() {
    if (!currentSession) return;
    if (currentSession.stepIdx + 1 < currentSession.steps.length) {
      currentSession.stepIdx += 1;
      renderStep();
      speakFriend('Awesome! Next step: ' + currentSession.steps[currentSession.stepIdx]);
    } else {
      speakFriend('Boom! Build complete friend! Take your 4-angle showcase photos when ready!');
      closeStudio();
    }
  }

  async function startCamera(facing) {
    if (activeStream) {
      try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      activeStream = null;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setPill('📷 No camera');
      return;
    }
    try {
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      activeCamera = facing;
      const v = document.getElementById('sgUlVideo');
      if (v) {
        v.srcObject = activeStream;
        v.style.transform = facing === 'user' ? 'scaleX(-1)' : 'none';
        try { await v.play(); } catch (_) {}
      }
      const b = document.getElementById('sgUlCamBtn');
      if (b) b.textContent = facing === 'environment' ? '🤳 Flip Front' : '📷 Flip Back';
    } catch (_) {
      setPill('📷 Cam blocked');
    }
  }

  function sampleBrightness(video) {
    try {
      const c = document.createElement('canvas');
      c.width = 64; c.height = 48;
      const g = c.getContext('2d');
      if (!g || !video.videoWidth) return null;
      g.drawImage(video, 0, 0, 64, 48);
      const px = g.getImageData(0, 0, 64, 48).data;
      let sum = 0;
      for (let i = 0; i < px.length; i += 4) sum += (px[i] + px[i + 1] + px[i + 2]) / 3;
      return Math.round(sum / (64 * 48));
    } catch (_) { return null; }
  }

  async function runAudit() {
    if (!studioOpen || aiInFlight) return;
    const v = document.getElementById('sgUlVideo');
    if (!v || !activeStream || !v.videoWidth) {
      speakFriend('Camera is still warming up — try again in a second!');
      return;
    }
    const br = sampleBrightness(v);
    if (br !== null && br < 40) {
      speakFriend('Lighting is a bit low friend — move closer to bright light for a crisp check!');
      return;
    }
    const c = document.createElement('canvas');
    const w = 640;
    c.width = w;
    c.height = Math.round((v.videoHeight / Math.max(1, v.videoWidth)) * w) || 480;
    c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    const snap = c.toDataURL('image/jpeg', 0.72);
    aiInFlight = true;
    setPill('🤖 Checking...');
    try {
      const res = await fetch(`${apiBase()}/api/vision/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: snap,
          lang: getLang(),
          goal: currentSession.title,
          step: currentSession.steps[currentSession.stepIdx]
        })
      });
      const json = await res.json().catch(() => ({}));
      const r = json && json.ok && json.result ? json.result : null;
      if (!r) {
        speakFriend('Frame looks clear! Double-check alignment and say Next when ready.');
        return;
      }
      const score = Number.isFinite(Number(r.edgeScore)) ? ` (Match ${r.edgeScore}%)` : '';
      speakFriend(`${r.auditPass ? 'Solid!' : 'Tip:'}${score} ${r.reason || ''} ${r.nextStepTip || ''}`.trim());
    } catch (_) {
      speakFriend('Offline right now — check your step visually and tap Next when ready!');
    } finally {
      aiInFlight = false;
      if (studioOpen && !micPausedEcho) setPill(micWanted ? '🎤 Listening...' : '📷 Ready');
    }
  }

  function renderStep() {
    if (!currentSession) return;
    const idx = currentSession.stepIdx;
    const total = currentSession.steps.length;
    const badge = document.getElementById('sgUlStepBadge');
    const txt = document.getElementById('sgUlStepTxt');
    const nextBtn = document.getElementById('sgUlNextBtn');
    if (badge) badge.textContent = `Step ${idx + 1} / ${total}`;
    if (txt) txt.textContent = currentSession.steps[idx];
    if (nextBtn) nextBtn.textContent = idx + 1 < total ? '✅ Next Step' : '🎉 Finish Build';
  }

  async function openStudio(opts = {}) {
    if (document.body && (document.body.classList.contains('visitor-mode') || document.body.classList.contains('kids-mode-active'))) {
      return { ok: false, reason: 'Unavailable in this mode.' };
    }
    const gate = (window.SG_GATE && typeof window.SG_GATE.canUseUserAdvanced === 'function')
      ? window.SG_GATE.canUseUserAdvanced('Hands-Free Live Studio', 1)
      : { allowed: true, isPreview: false, level: 1, maxFreeLv: 3 };
    if (!gate.allowed) {
      showUpgradePrompt(gate);
      return { ok: false, needsUpgrade: true, gate };
    }

    const steps = Array.isArray(opts.steps) && opts.steps.length
      ? opts.steps
      : [
          'Place your scrap item flat on a bright table with tools ready.',
          'Measure and mark clean lines before cutting or folding.',
          'Assemble neatly, press firmly, and check stability.',
          'Take a crisp final check — ready for your 4-angle showcase!'
        ];
    currentSession = {
      title: String(opts.title || 'DIY Eco Build'),
      steps,
      materials: Array.isArray(opts.materials) ? opts.materials : [],
      safetyWarning: String(opts.safetyWarning || ''),
      stepIdx: Math.max(0, Math.min(steps.length - 1, Number(opts.stepIdx || 0)))
    };
    studioOpen = true;
    micWanted = true;
    activeCamera = 'environment';

    const old = document.getElementById('sgUserLiveOverlay');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'sgUserLiveOverlay';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:10035;background:#0c1411;color:#f1f5f9;overflow-y:auto;padding:12px;font-family:"Plus Jakarta Sans",system-ui,sans-serif';
    wrap.innerHTML = `
      <div style="max-width:560px;margin:0 auto">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
          <strong id="sgUlStepBadge" style="background:#059669;color:#fff;padding:5px 11px;border-radius:999px;font-size:.8rem">Step 1</strong>
          ${gate.isPreview ? `<span style="background:#fef3c7;color:#92400e;padding:4px 9px;border-radius:999px;font-size:.72rem;font-weight:700">🎁 Free Preview: Lv.${gate.level}/${gate.maxFreeLv}</span>` : `<span style="background:#10b981;color:#052e16;padding:4px 9px;border-radius:999px;font-size:.72rem;font-weight:700">⭐ Pro Active</span>`}
          <span id="sgUlPill" style="background:#1e293b;color:#a7f3d0;padding:4px 9px;border-radius:999px;font-size:.72rem;font-weight:700">📷 Starting...</span>
          <button id="sgUlStopBtn" type="button" style="border:none;border-radius:10px;padding:6px 10px;background:#ef4444;color:#fff;font-weight:700;cursor:pointer">⏹ Stop</button>
        </div>
        <div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid #10b981;background:#020617;aspect-ratio:4/3;margin-bottom:10px">
          <video id="sgUlVideo" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover"></video>
          <button id="sgUlCamBtn" type="button" style="position:absolute;top:10px;right:10px;border:none;border-radius:999px;padding:6px 11px;background:rgba(15,23,42,.82);color:#fff;font-size:.75rem;font-weight:700;cursor:pointer">🤳 Flip Front</button>
        </div>
        <div style="background:#13201b;border:1px solid #10b981;border-radius:14px;padding:12px;margin-bottom:10px">
          <div style="font-size:.74rem;color:#6ee7b7;font-weight:700">${esc(currentSession.title)} • Tripod/Stand Recommended</div>
          ${currentSession.safetyWarning ? `<div style="margin-top:5px;padding:6px 8px;border-radius:8px;background:#451a03;color:#fed7aa;font-size:.73rem">⚠️ ${esc(currentSession.safetyWarning)}</div>` : ''}
          ${currentSession.materials.length ? `<div style="margin-top:5px;font-size:.72rem;color:#a7f3d0"><strong>Materials:</strong> ${currentSession.materials.map((x) => esc(x)).join(' • ')}</div>` : ''}
          <div id="sgUlStepTxt" style="font-size:.95rem;font-weight:700;margin-top:6px"></div>
          <div id="sgUlMsg" style="font-size:.82rem;color:#cbd5e1;margin-top:6px"></div>
          <div id="sgUlHeard" style="font-size:.72rem;color:#94a3b8;margin-top:3px"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
          <button id="sgUlCheckBtn" type="button" style="padding:11px;border-radius:12px;border:none;background:#2563eb;color:#fff;font-weight:700;cursor:pointer">🤖 AI Check</button>
          <button id="sgUlNextBtn" type="button" style="padding:11px;border-radius:12px;border:none;background:#10b981;color:#fff;font-weight:700;cursor:pointer">✅ Next Step</button>
          <button id="sgUlRepeatBtn" type="button" style="padding:10px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#fff;font-weight:700;cursor:pointer">🔁 Repeat</button>
          <button id="sgUlMicBtn" type="button" style="padding:10px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#a7f3d0;font-weight:700;cursor:pointer">🎤 Mic ON</button>
        </div>
        <p style="font-size:.7rem;color:#94a3b8;text-align:center;margin:0">Hands-Free Voice: <strong>"Check" • "Next" • "Repeat" • "Swap" • "Why" • "Stop"</strong></p>
      </div>
    `;
    document.body.appendChild(wrap);
    renderStep();

    wrap.querySelector('#sgUlStopBtn').addEventListener('click', closeStudio);
    wrap.querySelector('#sgUlCheckBtn').addEventListener('click', runAudit);
    wrap.querySelector('#sgUlNextBtn').addEventListener('click', advanceStep);
    wrap.querySelector('#sgUlRepeatBtn').addEventListener('click', () => speakFriend(currentSession.steps[currentSession.stepIdx]));
    wrap.querySelector('#sgUlCamBtn').addEventListener('click', () => startCamera(activeCamera === 'environment' ? 'user' : 'environment'));
    wrap.querySelector('#sgUlMicBtn').addEventListener('click', (e) => {
      micWanted = !micWanted;
      e.target.textContent = micWanted ? '🎤 Mic ON' : '🔇 Mic OFF';
      if (micWanted) startMic();
      else if (recognition) try { recognition.stop(); } catch (_) {}
    });

    if (navigator.wakeLock && navigator.wakeLock.request) {
      try { wakeLock = await navigator.wakeLock.request('screen'); } catch (_) {}
    }
    await startCamera('environment');
    monitorTimer = setInterval(() => {
      const v = document.getElementById('sgUlVideo');
      if (!v || !activeStream || aiInFlight) return;
      const br = sampleBrightness(v);
      if (br !== null && br < 36) setPill('💡 Need light');
    }, 3000);
    speakFriend(`Hey friend! Live Studio ready. ${currentSession.steps[currentSession.stepIdx]}`);
    return { ok: true, gate };
  }

  function closeStudio() {
    studioOpen = false;
    micWanted = false;
    if (monitorTimer) { clearInterval(monitorTimer); monitorTimer = null; }
    if (recognition) { try { recognition.onend = null; recognition.stop(); } catch (_) {} recognition = null; }
    if (activeStream) { try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {} activeStream = null; }
    if (wakeLock) { try { wakeLock.release(); } catch (_) {} wakeLock = null; }
    if (window.SG_VOICE && window.SG_VOICE.stop) window.SG_VOICE.stop();
    const el = document.getElementById('sgUserLiveOverlay');
    if (el) el.remove();
  }

  async function openCustomDiyPrompt() {
    if (document.body && (document.body.classList.contains('visitor-mode') || document.body.classList.contains('kids-mode-active'))) {
      return { ok: false, reason: 'Unavailable in this mode.' };
    }
    const gate = (window.SG_GATE && typeof window.SG_GATE.canUseUserAdvanced === 'function')
      ? window.SG_GATE.canUseUserAdvanced('Hands-Free Live Studio', 1)
      : { allowed: true, isPreview: false, level: 1, maxFreeLv: 3 };
    if (!gate.allowed) {
      showUpgradePrompt(gate);
      return { ok: false, needsUpgrade: true, gate };
    }
    const old = document.getElementById('sgCustomDiyModal');
    if (old) old.remove();
    const lang = getLang();
    const m = document.createElement('div');
    m.id = 'sgCustomDiyModal';
    m.style.cssText = 'position:fixed;inset:0;z-index:10038;background:rgba(15,23,42,.68);display:flex;align-items:center;justify-content:center;padding:16px';
    m.innerHTML = `<div style="background:#0c1411;border:1.5px solid #10b981;border-radius:20px;padding:18px;max-width:420px;width:100%;color:#f1f5f9;font-family:'Plus Jakarta Sans',system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.45)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <strong style="font-size:1rem;color:#6ee7b7">✨ Ask Any DIY Item</strong>
        <button id="sgCdClose" type="button" style="border:none;background:#1e293b;color:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
      </div>
      <p style="font-size:.8rem;color:#cbd5e1;margin:0 0 10px">Type or speak ANY item you want to build — AI creates a step-by-step guide &amp; opens Live Studio with your existing plan rules!</p>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <input id="sgCdInput" type="text" maxlength="100" placeholder="e.g. Cardboard phone stand, Jeans laptop bag" style="flex:1;padding:10px 12px;border-radius:12px;border:1px solid #334155;background:#13201b;color:#fff;font-size:.88rem" />
        <button id="sgCdMic" type="button" style="padding:10px 12px;border-radius:12px;border:none;background:#f59e0b;color:#111827;font-weight:800;cursor:pointer">🎤</button>
      </div>
      <div id="sgCdStatus" style="font-size:.75rem;color:#94a3b8;margin-bottom:10px">Same ${gate.isPreview ? `Free Preview (Lv.${gate.level}/${gate.maxFreeLv})` : 'Pro/Master'} &amp; safety rules apply.</div>
      <button id="sgCdGo" type="button" style="width:100%;padding:11px;border-radius:12px;border:none;background:#10b981;color:#052e16;font-weight:800;cursor:pointer">🚀 Generate Guide &amp; Open Live Studio</button>
    </div>`;
    document.body.appendChild(m);
    const inp = m.querySelector('#sgCdInput');
    const st = m.querySelector('#sgCdStatus');
    const go = m.querySelector('#sgCdGo');
    m.querySelector('#sgCdClose').addEventListener('click', () => m.remove());
    m.querySelector('#sgCdMic').addEventListener('click', () => {
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
      if (!Rec) { st.textContent = 'Voice input unavailable — please type the item name.'; return; }
      const r = new Rec();
      r.lang = lang === 'tamil' ? 'ta-IN' : 'en-IN';
      r.continuous = false;
      r.interimResults = false;
      st.textContent = '🎤 Listening... say the item you want to make!';
      r.onresult = (ev) => {
        const heard = (ev.results?.[0]?.[0]?.transcript || '').trim();
        if (heard) { inp.value = heard; st.textContent = `Heard: "${heard}"`; }
      };
      r.onerror = () => { st.textContent = 'Could not hear clearly — try typing!'; };
      try { r.start(); } catch (_) {}
    });
    go.addEventListener('click', async () => {
      const wanted = inp.value.trim();
      if (!wanted) { st.textContent = 'Please type or speak an item first!'; return; }
      go.disabled = true;
      st.textContent = '🤖 Building your custom DIY blueprint...';
      try {
        const res = await fetch(`${apiBase()}/api/diy/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ item: wanted, kidsMode: false, lang, level: gate.level || 1 })
        });
        const data = await res.json().catch(() => ({}));
        const bp = data && data.blueprint;
        if (!res.ok || !bp || !Array.isArray(bp.steps) || !bp.steps.length) {
          st.textContent = (data && data.error) || 'Could not generate blueprint. Try again!';
          go.disabled = false;
          return;
        }
        m.remove();
        openStudio({
          title: `${bp.icon || '🛠️'} ${bp.title}`,
          steps: bp.steps.map((s) => `${s.visualCue || '•'} ${s.text}`),
          materials: bp.materials || [],
          safetyWarning: bp.safetyWarning || ''
        });
      } catch (_) {
        st.textContent = 'Network error — check internet and retry.';
        go.disabled = false;
      }
    });
    return { ok: true };
  }

  function mountLauncherButton() {
    if (typeof document === 'undefined') return;
    const guideBtn = document.getElementById('openGuideBtn');
    if (guideBtn && guideBtn.parentElement && !document.getElementById('sgOpenUserLiveBtn')) {
      const b = document.createElement('button');
      b.id = 'sgOpenUserLiveBtn';
      b.type = 'button';
      b.className = 'btn btn-secondary btn-sm';
      b.textContent = '🎥 Live Studio';
      b.style.marginLeft = '6px';
      b.addEventListener('click', () => {
        const title = (document.getElementById('bpTitle')?.textContent || 'DIY Eco Build').trim();
        openStudio({ title });
      });
      guideBtn.parentElement.appendChild(b);

      const cb = document.createElement('button');
      cb.id = 'sgOpenCustomDiyBtn';
      cb.type = 'button';
      cb.className = 'btn btn-secondary btn-sm';
      cb.textContent = '✨ Custom DIY';
      cb.style.marginLeft = '6px';
      cb.addEventListener('click', openCustomDiyPrompt);
      guideBtn.parentElement.appendChild(cb);
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountLauncherButton);
    else mountLauncherButton();
  }

  return {
    openStudio,
    openCustomDiyPrompt,
    closeStudio,
    showUpgradePrompt,
    isOpen: () => studioOpen
  };
})();
