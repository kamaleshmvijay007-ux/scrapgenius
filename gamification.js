// ScrapGenius — Jolly Gamification Engine
// XP Score Levels, 4 Skill Levels, Daily Challenge, Playful Sounds & Mascot Buddy

window.SG_GAME = (function () {
  const GAME_KEY = 'scrapgenius_game_v2';

  const SCORE_LEVELS = [
    { level: 1, minXp: 0, badge: '📄', title: { tanglish: 'Paper Mappillai', tamil: 'பேப்பர் மாப்பிள்ளை', english: 'Rookie Picker' } },
    { level: 2, minXp: 100, badge: '✂️', title: { tanglish: 'Tape & Scissor Bro', tamil: 'டேப் & கத்திரி புரோ', english: 'Jugaad Junior' } },
    { level: 3, minXp: 240, badge: '📦', title: { tanglish: 'Dabba Architect', tamil: 'டப்பா ஆர்க்கிடெக்ட்', english: 'Balcony Engineer' } },
    { level: 4, minXp: 450, badge: '🧪', title: { tanglish: 'Kuppai Scientist', tamil: 'குப்பை விஞ்ஞானி', english: 'Waste Wizard' } },
    { level: 5, minXp: 780, badge: '🏗️', title: { tanglish: 'Building Boss', tamil: 'பில்டிங் பாஸ்', english: 'Urban Reviver' } },
    { level: 6, minXp: 1250, badge: '👑', title: { tanglish: 'Thalaivar of Reuse', tamil: 'ரீயூஸ் தலைவர்', english: 'Eco Legend' } }
  ];

  const SKILL_META = {
    craft: {
      icon: '✂️',
      color: '#1F7A54',
      name: { tanglish: 'Craft Skill', tamil: 'கைவினை திறன்', english: 'Tiny Craft' },
      desc: { tanglish: 'Paper, bottle & daily hacks', tamil: 'பேப்பர் & தினசரி பொருட்கள்', english: 'Paper & daily hacks' }
    },
    fixer: {
      icon: '🛠️',
      color: '#E09119',
      name: { tanglish: 'Fixer Skill', tamil: 'பழுது திறன்', english: 'Home Fixer' },
      desc: { tanglish: 'Cycle, chair, jeans & gear', tamil: 'சைக்கிள், நாற்காலி & ஜீன்ஸ்', english: 'Bulky home items' }
    },
    architect: {
      icon: '🏗️',
      color: '#D9533D',
      name: { tanglish: 'Architect Skill', tamil: 'கட்டிட திறன்', english: 'Space Architect' },
      desc: { tanglish: 'Rooftops, houses & factories', tamil: 'மாடி, வீடு & தொழிற்சாலை', english: 'Buildings & plots' }
    },
    comedy: {
      icon: '😂',
      color: '#2B7BB9',
      name: { tanglish: 'Vibe Skill', tamil: 'காமெடி வைப்', english: 'Roast & Vibe' },
      desc: { tanglish: 'Roasts, reactions & shares', tamil: 'ரோஸ்ட், ரியாக்ஷன் & ஷேர்', english: 'Roasts, spins & shares' }
    }
  };

  const SKILL_THRESHOLDS = [0, 40, 100, 190, 320, 500];

  const MASCOT_QUOTES = {
    tanglish: [
      'Vanakkam bro! Innaiki edha mass-ah maathalaam? 😎',
      'Kuppai-nu nenaikkadha — adhu un next ₹500 hack!',
      'Bore adicha 🎲 Surprise Spin azhuthu!',
      'Pei irukkura building-a kooda café aakidalam!',
      'Click me again… free +5 Vibe XP tharren! 😂',
      'Amma-va impress panna ready-ah?'
    ],
    tamil: [
      'வணக்கம்! இன்னைக்கு எதை மாஸா மாத்தலாம்? 😎',
      'சின்ன பேப்பரோ பெரிய பில்டிங்கோ — எல்லாம் நம்ம கையில!',
      'போர் அடிச்சா 🎲 சர்ப்ரைஸ் ஸ்பின் அழுத்துங்க!',
      'என்னைத் தொட்டா சின்னதா +5 வைப் XP கிடைக்கும்! 😂',
      'அம்மாவை அசத்த ரெடியா?'
    ],
    english: [
      'Hey maker! What forgotten gem are we rescuing today? 😎',
      'Nothing is trash — just an upgrade in disguise!',
      'Bored? Hit 🎲 Surprise Spin for instant laughs!',
      'Tap me anytime for a cheeky vibe boost (+5 XP)! 😂',
      'From torn paper to abandoned factories — bring it on!'
    ]
  };

  const CHALLENGES = [
    { id: 'spin', target: 1, reward: 30, label: { tanglish: 'Surprise Spin 1 time try pannu!', tamil: '1 முறை சர்ப்ரைஸ் ஸ்பின் ட்ரை பண்ணுங்க!', english: 'Try 1 Surprise Spin' } },
    { id: 'macro', target: 1, reward: 50, label: { tanglish: '1 Building / Space idea scan pannu!', tamil: '1 கட்டிடம் / இடம் ஐடியா ஸ்கேன் பண்ணுங்க!', english: 'Scan 1 Building or Space' } },
    { id: 'react', target: 2, reward: 35, label: { tanglish: 'Roast-ku 2 emoji reaction kodu!', tamil: 'ரோஸ்ட்டுக்கு 2 ரியாக்ஷன் கொடுங்க!', english: 'React to 2 roasts' } },
    { id: 'save', target: 1, reward: 60, label: { tanglish: 'Oru useful blueprint Save pannu!', tamil: '1 பயனுள்ள திட்டத்தை சேமிக்கவும்!', english: 'Save 1 reuse blueprint' } }
  ];

  const defaultData = () => ({
    xp: 0,
    score: 0,
    streak: 1,
    lastDay: new Date().toISOString().slice(0, 10),
    soundOn: true,
    skills: { craft: 0, fixer: 0, architect: 0, comedy: 0 },
    reactions: {},
    challengeIdx: 0,
    challengeProg: 0,
    challengeClaimed: false,
    mascotTaps: 0
  });

  let data = defaultData();
  try {
    const raw = JSON.parse(localStorage.getItem(GAME_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      data = Object.assign(defaultData(), raw);
      data.skills = Object.assign({ craft: 0, fixer: 0, architect: 0, comedy: 0 }, raw.skills || {});
      data.reactions = raw.reactions || {};
    }
  } catch (_) {}

  // Update daily streak
  (function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (data.lastDay !== today) {
      const prev = new Date(data.lastDay);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      data.streak = diffDays === 1 ? (data.streak || 0) + 1 : 1;
      data.lastDay = today;
      data.challengeIdx = (data.challengeIdx + 1) % CHALLENGES.length;
      data.challengeProg = 0;
      data.challengeClaimed = false;
      save();
    }
  })();

  function save() {
    try { localStorage.setItem(GAME_KEY, JSON.stringify(data)); } catch (_) {}
  }

  // Soft playful Web Audio sounds (optional & muteable)
  let audioCtx = null;
  function tone(freq, dur, type = 'sine', vol = 0.06, delay = 0) {
    if (!data.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(vol, audioCtx.currentTime + delay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + delay);
      osc.stop(audioCtx.currentTime + delay + dur + 0.02);
    } catch (_) {}
  }

  function playSfx(kind) {
    if (!data.soundOn) return;
    if (kind === 'pop') { tone(520, 0.08, 'triangle', 0.05); }
    else if (kind === 'check') { tone(580, 0.09, 'triangle', 0.06); tone(780, 0.12, 'triangle', 0.05, 0.07); }
    else if (kind === 'roast') { tone(360, 0.08, 'sine', 0.05); tone(480, 0.1, 'sine', 0.05, 0.08); tone(300, 0.14, 'triangle', 0.04, 0.15); }
    else if (kind === 'spin') { tone(420 + Math.random() * 260, 0.05, 'square', 0.02); }
    else if (kind === 'win') {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.06, i * 0.08));
    } else if (kind === 'levelup') {
      [440, 554, 659, 880, 1108].forEach((f, i) => tone(f, 0.22, 'triangle', 0.07, i * 0.09));
    }
  }

  function getScoreLevelInfo(xp = data.xp) {
    let curr = SCORE_LEVELS[0];
    let next = SCORE_LEVELS[1] || null;
    for (let i = 0; i < SCORE_LEVELS.length; i++) {
      if (xp >= SCORE_LEVELS[i].minXp) {
        curr = SCORE_LEVELS[i];
        next = SCORE_LEVELS[i + 1] || null;
      }
    }
    const span = next ? next.minXp - curr.minXp : 1;
    const pct = next ? Math.min(100, Math.round(((xp - curr.minXp) / span) * 100)) : 100;
    return { curr, next, pct, xp };
  }

  function getSkillInfo(skillKey) {
    const val = data.skills[skillKey] || 0;
    let lv = 1;
    let currMin = 0;
    let nextMin = SKILL_THRESHOLDS[1];
    for (let i = 0; i < SKILL_THRESHOLDS.length; i++) {
      if (val >= SKILL_THRESHOLDS[i]) {
        lv = i + 1;
        currMin = SKILL_THRESHOLDS[i];
        nextMin = SKILL_THRESHOLDS[i + 1] || null;
      }
    }
    const pct = nextMin ? Math.min(100, Math.round(((val - currMin) / (nextMin - currMin)) * 100)) : 100;
    return {
      key: skillKey,
      xp: val,
      level: lv,
      pct,
      nextMin,
      meta: SKILL_META[skillKey]
    };
  }

  function spawnFloatXp(text, anchorEl) {
    const el = document.createElement('div');
    el.className = 'float-xp';
    el.textContent = text;
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      el.style.left = Math.min(window.innerWidth - 90, Math.max(16, r.left + r.width / 2 - 28)) + 'px';
      el.style.top = Math.max(20, r.top - 8) + 'px';
    } else {
      el.style.left = '50%';
      el.style.top = '90px';
    }
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function addXp(amount, skillKey, anchorEl, scoreMult = 2) {
    const prevLv = getScoreLevelInfo().curr.level;
    data.xp += amount;
    data.score += amount * scoreMult;
    if (skillKey && data.skills[skillKey] !== undefined) {
      data.skills[skillKey] += amount;
    }
    save();
    spawnFloatXp(`+${amount} XP`, anchorEl);
    const newInfo = getScoreLevelInfo();
    return {
      leveledUp: newInfo.curr.level > prevLv,
      newLevel: newInfo.curr,
      xpInfo: newInfo
    };
  }

  function progressChallenge(type) {
    const ch = CHALLENGES[data.challengeIdx % CHALLENGES.length];
    if (!ch || data.challengeClaimed || ch.id !== type) return null;
    data.challengeProg = Math.min(ch.target, data.challengeProg + 1);
    let completed = false;
    if (data.challengeProg >= ch.target && !data.challengeClaimed) {
      data.challengeClaimed = true;
      completed = true;
      save();
      return { completed: true, challenge: ch };
    }
    save();
    return { completed: false, challenge: ch };
  }

  function getChallenge() {
    const ch = CHALLENGES[data.challengeIdx % CHALLENGES.length];
    return {
      ...ch,
      progress: data.challengeProg,
      claimed: data.challengeClaimed
    };
  }

  function addReaction(itemId, emoji) {
    const k = `${itemId}_${emoji}`;
    data.reactions[k] = (data.reactions[k] || 0) + 1;
    save();
    return data.reactions[k];
  }

  function getReactionCount(itemId, emoji) {
    return data.reactions[`${itemId}_${emoji}`] || 0;
  }

  function getMascotQuote(lang) {
    const arr = MASCOT_QUOTES[lang] || MASCOT_QUOTES.tanglish;
    const q = arr[data.mascotTaps % arr.length];
    data.mascotTaps += 1;
    save();
    return q;
  }

  function getMascotSvg(mood = 'happy') {
    const eyes = mood === 'wink'
      ? `<circle cx="38" cy="48" r="4" fill="#1F2421"/><path d="M56 48 Q62 43 68 48" stroke="#1F2421" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
      : mood === 'cool'
      ? `<rect x="29" y="42" width="18" height="11" rx="4" fill="#1F2421"/><rect x="53" y="42" width="18" height="11" rx="4" fill="#1F2421"/><path d="M47 47 H53" stroke="#1F2421" stroke-width="3"/>`
      : mood === 'wow'
      ? `<circle cx="38" cy="48" r="5" fill="#1F2421"/><circle cx="62" cy="48" r="5" fill="#1F2421"/><circle cx="40" cy="46" r="1.6" fill="#fff"/><circle cx="64" cy="46" r="1.6" fill="#fff"/>`
      : `<circle cx="38" cy="48" r="4" fill="#1F2421"/><circle cx="62" cy="48" r="4" fill="#1F2421"/><circle cx="39.5" cy="46.5" r="1.4" fill="#fff"/><circle cx="63.5" cy="46.5" r="1.4" fill="#fff"/>`;

    const mouth = mood === 'wow'
      ? `<ellipse cx="50" cy="61" rx="6" ry="7" fill="#D9533D"/>`
      : mood === 'cool'
      ? `<path d="M42 61 Q51 64 59 59" stroke="#1F2421" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
      : `<path d="M40 58 Q50 68 60 58" stroke="#1F2421" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

    const cheeks = mood === 'cool' ? '' : `<circle cx="30" cy="56" r="4.5" fill="#F29E8E" opacity="0.7"/><circle cx="70" cy="56" r="4.5" fill="#F29E8E" opacity="0.7"/>`;

    return `
      <svg viewBox="0 0 100 100" class="scrapy-svg mood-${mood}" role="img" aria-label="Scrapy mascot">
        <!-- Little sprout -->
        <path d="M50 18 Q50 6 42 5" stroke="#1F7A54" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="38" cy="8" rx="9" ry="5" transform="rotate(-24 38 8)" fill="#34A876"/>
        <ellipse cx="59" cy="11" rx="8" ry="4.5" transform="rotate(20 59 11)" fill="#58C48E"/>
        <!-- Sparkles -->
        <circle cx="16" cy="28" r="3" fill="#F5A623"/>
        <circle cx="85" cy="24" r="3.5" fill="#F5A623"/>
        <circle cx="86" cy="70" r="2.5" fill="#34A876"/>
        <!-- Bulb Head -->
        <path d="M24 47 C24 30 35 18 50 18 C65 18 76 30 76 47 C76 59 68 67 65 73 L35 73 C32 67 24 59 24 47 Z" fill="#FFF7DF" stroke="#1F7A54" stroke-width="4"/>
        <!-- Screw Base -->
        <rect x="36" y="73" width="28" height="7" rx="3" fill="#E89B2D" stroke="#1F2421" stroke-width="2.5"/>
        <rect x="39" y="81" width="22" height="6" rx="3" fill="#C9D3CB" stroke="#1F2421" stroke-width="2.5"/>
        <path d="M44 87 H56 L53 93 H47 Z" fill="#1F7A54"/>
        ${cheeks}
        ${eyes}
        ${mouth}
      </svg>`;
  }

  return {
    getData: () => data,
    getScoreLevelInfo,
    getSkillInfo,
    getAllSkills: () => Object.keys(SKILL_META).map(getSkillInfo),
    addXp,
    progressChallenge,
    getChallenge,
    addReaction,
    getReactionCount,
    getMascotQuote,
    getMascotSvg,
    playSfx,
    toggleSound: () => { data.soundOn = !data.soundOn; save(); return data.soundOn; },
    skillForScale: (scale) => scale === 'macro' ? 'architect' : scale === 'midi' ? 'fixer' : 'craft',
    SCORE_LEVELS,
    SKILL_META
  };
})();
