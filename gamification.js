// ScrapGenius — Jolly Gamification Engine
// XP Score Levels, 4 Skill Levels, Daily Challenge, Playful Sounds & Mascot Buddy

window.SG_GAME = (function () {
  const GAME_KEY = 'scrapgenius_game_v2';

  const SCORE_LEVELS = [
    // Band 1: FREE STARTER (Lv.1–Lv.5) — Sign In Compulsory
    { level: 1, minXp: 0, badge: '🌱', band: 'FREE', planReq: 'beginner_free', color: '#39B07C', unlock: { tanglish: 'Quick Flip crafts + Camera scan', tamil: 'எளிய படைப்புகள் + கேமரா ஸ்கேன்', english: 'Quick Flip crafts + Camera scan' }, title: { tanglish: 'Beginner', tamil: 'ஆரம்ப வீரர்', english: 'Beginner' } },
    { level: 2, minXp: 120, badge: '✂️', band: 'FREE', planReq: 'beginner_free', color: '#2FA370', unlock: { tanglish: 'Cut-ratio guides & swaps', tamil: 'அளவு வழிகாட்டி & மாற்று பொருள்', english: 'Cut-ratio guides & swaps' }, title: { tanglish: 'Explorer', tamil: 'ஆர்வலர்', english: 'Explorer' } },
    { level: 3, minXp: 280, badge: '♻️', band: 'FREE', planReq: 'beginner_free', color: '#259666', unlock: { tanglish: 'Waste sorting streak bonus', tamil: 'கழிவு பிரிப்பு போனஸ்', english: 'Waste sorting streak bonus' }, title: { tanglish: 'Sorter', tamil: 'பிரிப்பாளர்', english: 'Sorter' } },
    { level: 4, minXp: 480, badge: '🧩', band: 'FREE', planReq: 'beginner_free', color: '#1F855A', unlock: { tanglish: 'Street Clean-Up Live bonus', tamil: 'தெரு தூய்மை நேரடி போனஸ்', english: 'Street Clean-Up Live bonus' }, title: { tanglish: 'Mini Maker', tamil: 'சின்ன கலைஞர்', english: 'Mini Maker' } },
    { level: 5, minXp: 720, badge: '⭐', band: 'FREE MAX', planReq: 'beginner_free', color: '#19754E', unlock: { tanglish: '4-Angle Showcase + Ready for Pro', tamil: '4-கோண பகிர்வு + ப்ரோ தகுதி', english: '4-Angle Showcase + Pro Ready' }, title: { tanglish: 'Eco Starter', tamil: 'பசுமை ஸ்டார்டர்', english: 'Eco Starter' } },

    // Band 2: PRO MAKER (Lv.6–Lv.12) — ₹99/mo (up to 60% Eco Discount)
    { level: 6, minXp: 1020, badge: '🔧', band: 'PRO', planReq: 'pro', color: '#2B7BB9', unlock: { tanglish: 'Tier 2 Smart Upgrade + Voice Coach', tamil: 'நிலை 2 + குரல் வழிகாட்டி', english: 'Tier 2 Smart Upgrade + Voice Coach' }, title: { tanglish: 'Upcycler', tamil: 'மறுபயன்பாட்டாளர்', english: 'Upcycler' } },
    { level: 7, minXp: 1380, badge: '🎯', band: 'PRO', planReq: 'pro', color: '#2570AC', unlock: { tanglish: 'Weekly Auction Bidding unlocked', tamil: 'வார ஏலத்தில் பங்கேற்பு', english: 'Weekly Auction Bidding unlocked' }, title: { tanglish: 'Craft Scout', tamil: 'கைவினை ஸ்கவுட்', english: 'Craft Scout' } },
    { level: 8, minXp: 1800, badge: '🛠️', band: 'PRO', planReq: 'pro', color: '#1F659E', unlock: { tanglish: '±2 mm precision checks', tamil: '±2 மிமீ துல்லிய சோதனை', english: '±2 mm precision checks' }, title: { tanglish: 'Fix-It Pro', tamil: 'பழுது நீக்கும் ப்ரோ', english: 'Fix-It Pro' } },
    { level: 9, minXp: 2280, badge: '📐', band: 'PRO', planReq: 'pro', color: '#1A5A8F', unlock: { tanglish: 'Load & balance test tasks', tamil: 'எடை & சமநிலை சோதனை', english: 'Load & balance test tasks' }, title: { tanglish: 'Smart Builder', tamil: 'ஸ்மார்ட் பில்டர்', english: 'Smart Builder' } },
    { level: 10, minXp: 2820, badge: '🌍', band: 'PRO', planReq: 'pro', color: '#155080', unlock: { tanglish: '1.5× XP Street Hero boost', tamil: '1.5× XP தெரு நாயகன் ஊக்கம்', english: '1.5× XP Street Hero boost' }, title: { tanglish: 'Street Hero', tamil: 'தெரு நாயகன்', english: 'Street Hero' } },
    { level: 11, minXp: 3420, badge: '🧪', band: 'PRO', planReq: 'pro', color: '#1E88B5', unlock: { tanglish: '2-in-1 modular hacks & swaps', tamil: 'இரட்டை பயன் மாற்று யோசனை', english: '2-in-1 modular hacks & swaps' }, title: { tanglish: 'Design Hacker', tamil: 'டிசைன் ஹேக்கர்', english: 'Design Hacker' } },
    { level: 12, minXp: 4080, badge: '⚡', band: 'PRO MAX', planReq: 'pro', color: '#0F6B94', unlock: { tanglish: 'Pro badge + Auction priority', tamil: 'ப்ரோ பேட்ஜ் + ஏல முன்னுரிமை', english: 'Pro badge + Auction priority' }, title: { tanglish: 'Pro Maker', tamil: 'ப்ரோ கைவினைஞர்', english: 'Pro Maker' } },

    // Band 3: MASTER & SELLER (Lv.13–Lv.19) — ₹199/mo (up to 60% Eco Discount)
    { level: 13, minXp: 4820, badge: '🏷️', band: 'MASTER', planReq: 'master', color: '#E09119', unlock: { tanglish: 'FOR SALE Selling Tag unlocked', tamil: 'விற்பனை டேக் திறந்தது', english: 'FOR SALE Selling Tag unlocked' }, title: { tanglish: 'Eco Artisan', tamil: 'பசுமை கலைஞர்', english: 'Eco Artisan' } },
    { level: 14, minXp: 5640, badge: '🧰', band: 'MASTER', planReq: 'master', color: '#D48212', unlock: { tanglish: 'Tier 3 Mega Vision previews', tamil: 'நிலை 3 மெகா திட்டங்கள்', english: 'Tier 3 Mega Vision previews' }, title: { tanglish: 'Workshop Lead', tamil: 'பட்டறை தலைவர்', english: 'Workshop Lead' } },
    { level: 15, minXp: 6540, badge: '⚙️', band: 'MASTER', planReq: 'master', color: '#C8730B', unlock: { tanglish: 'Money & Green Savings calculator', tamil: 'பசுமை & பண சேமிப்பு கணக்கு', english: 'Money & Green Savings calculator' }, title: { tanglish: 'Green Engineer', tamil: 'பசுமை பொறியாளர்', english: 'Green Engineer' } },
    { level: 16, minXp: 7520, badge: '🎓', band: 'MASTER', planReq: 'master', color: '#D9533D', unlock: { tanglish: 'Mentor tips in comments', tamil: 'வழிகாட்டுதல் குறிப்புகள்', english: 'Mentor tips in comments' }, title: { tanglish: 'Upcycle Mentor', tamil: 'மறுசுழற்சி வழிகாட்டி', english: 'Upcycle Mentor' } },
    { level: 17, minXp: 8580, badge: '🏙️', band: 'MASTER', planReq: 'master', color: '#C9442F', unlock: { tanglish: 'Building & rooftop plans', tamil: 'கட்டிட & மாடி திட்டங்கள்', english: 'Building & rooftop plans' }, title: { tanglish: 'City Renovator', tamil: 'நகர புதுப்பிப்பாளர்', english: 'City Renovator' } },
    { level: 18, minXp: 9720, badge: '🏗️', band: 'MASTER', planReq: 'master', color: '#B83724', unlock: { tanglish: '2.2× XP Architect multiplier', tamil: '2.2× XP திட்டமிடலாளர் ஊக்கம்', english: '2.2× XP Architect multiplier' }, title: { tanglish: 'Eco Architect', tamil: 'பசுமை கட்டிடக்கலைஞர்', english: 'Eco Architect' } },
    { level: 19, minXp: 10940, badge: '🔬', band: 'MASTER', planReq: 'master', color: '#9C4BC9', unlock: { tanglish: 'Safety & Quality Star tasks', tamil: 'தர பாதுகாப்பு சான்றிதழ் பணி', english: 'Safety & Quality Star tasks' }, title: { tanglish: 'Master Maker', tamil: 'மாஸ்டர் கைவினைஞர்', english: 'Master Maker' } },

    // Band 4: GRAND MASTER ELITE (Lv.20–Lv.25) — Included in Master & Seller
    { level: 20, minXp: 12260, badge: '🧭', band: 'ELITE', planReq: 'master', color: '#8A3DB8', unlock: { tanglish: '30-day home idea kit', tamil: '30-நாள் வீட்டு திட்ட கிட்', english: '30-day home idea kit' }, title: { tanglish: 'Eco Strategist', tamil: 'பசுமை திட்டமிடலாளர்', english: 'Eco Strategist' } },
    { level: 21, minXp: 13680, badge: '🛡️', band: 'ELITE', planReq: 'master', color: '#7931A6', unlock: { tanglish: 'Featured Login Showcase priority', tamil: 'முகப்பு காட்சி முன்னுரிமை', english: 'Login Showcase priority' }, title: { tanglish: 'Zero-Waste Chief', tamil: 'ஜீரோ-வேஸ்ட் தலைவர்', english: 'Zero-Waste Chief' } },
    { level: 22, minXp: 15200, badge: '🏅', band: 'ELITE', planReq: 'master', color: '#6A2794', unlock: { tanglish: 'Community clean-up lead tag', tamil: 'சமூக தூய்மை தலைவர் டேக்', english: 'Community clean-up lead tag' }, title: { tanglish: 'Clean-City Icon', tamil: 'தூய்மை நகர அடையாளம்', english: 'Clean-City Icon' } },
    { level: 23, minXp: 16840, badge: '🌏', band: 'LEGEND', planReq: 'master', color: '#B87209', unlock: { tanglish: 'Big space makeover kit', tamil: 'பெரிய இட மறுவடிவமைப்பு', english: 'Big space makeover kit' }, title: { tanglish: 'Planet Builder', tamil: 'பூமி பில்டர்', english: 'Planet Builder' } },
    { level: 24, minXp: 18600, badge: '💎', band: 'LEGEND', planReq: 'master', color: '#A66405', unlock: { tanglish: 'Verified Seller Trust Halo', tamil: 'நம்பகமான விற்பனையாளர் ஒளிவட்டம்', english: 'Verified Seller Trust Halo' }, title: { tanglish: 'Earth Legend', tamil: 'பூமி சாதனையாளர்', english: 'Earth Legend' } },
    { level: 25, minXp: 20500, badge: '👑', band: 'GRAND MASTER', planReq: 'master', color: '#945602', unlock: { tanglish: 'Year 1 Complete • Hall of Fame', tamil: 'ஆண்டு 1 நிறைவு • புகழ் கூடம்', english: 'Year 1 Complete • Hall of Fame' }, title: { tanglish: 'Grand Master', tamil: 'கிராண்ட் மாஸ்டர்', english: 'Grand Master' } }
  ];

  // Expand to 100 Levels (4-Year Long-Term Prestige System)
  // Year 2 (Lv.26–50): City Hero & Eco Pet Companion
  // Year 3 (Lv.51–75): Planet Architect
  // Year 4 (Lv.76–100): Earth Legend
  (function extendTo100Levels() {
    let xp = 20500;
    const y2Badges = ['🐾', '🐕', '🐦', '🐢', '🦊'];
    const y3Badges = ['🌍', '🏛️', '⚡', '🔬', '🌟'];
    const y4Badges = ['💎', '👑', '🏆', '🌈', '☀️'];
    for (let lv = 26; lv <= 100; lv++) {
      const step = lv <= 50 ? 2000 + (lv - 25) * 40 : lv <= 75 ? 3200 + (lv - 50) * 60 : 4800 + (lv - 75) * 80;
      xp += step;
      if (lv <= 50) {
        SCORE_LEVELS.push({
          level: lv,
          minXp: xp,
          badge: y2Badges[lv % y2Badges.length],
          band: 'CITY HERO • PETS',
          planReq: 'master',
          color: '#0F766E',
          unlock: { tanglish: `Year 2 Pet Perk Lv.${lv}`, tamil: `ஆண்டு 2 செல்லப்பிராணி சிறப்பு Lv.${lv}`, english: `Year 2 Pet Perk Lv.${lv}` },
          title: { tanglish: `City Hero ${lv}`, tamil: `நகர நாயகன் ${lv}`, english: `City Hero ${lv}` }
        });
      } else if (lv <= 75) {
        SCORE_LEVELS.push({
          level: lv,
          minXp: xp,
          badge: y3Badges[lv % y3Badges.length],
          band: 'PLANET ARCHITECT',
          planReq: 'master',
          color: '#1D4ED8',
          unlock: { tanglish: `Year 3 Architect Perk Lv.${lv}`, tamil: `ஆண்டு 3 கட்டிடக்கலை சிறப்பு Lv.${lv}`, english: `Year 3 Architect Perk Lv.${lv}` },
          title: { tanglish: `Planet Architect ${lv}`, tamil: `பூமி கலைஞர் ${lv}`, english: `Planet Architect ${lv}` }
        });
      } else {
        SCORE_LEVELS.push({
          level: lv,
          minXp: xp,
          badge: y4Badges[lv % y4Badges.length],
          band: lv === 100 ? 'IMMORTAL LEGEND' : 'EARTH LEGEND',
          planReq: 'master',
          color: '#B45309',
          unlock: { tanglish: lv === 100 ? 'Lv.100 Founder Hall of Fame!' : `Year 4 Legend Perk Lv.${lv}`, tamil: lv === 100 ? 'Lv.100 நிறுவனர் புகழ் கூடம்!' : `ஆண்டு 4 சாதனையாளர் சிறப்பு Lv.${lv}`, english: lv === 100 ? 'Lv.100 Founder Hall of Fame!' : `Year 4 Legend Perk Lv.${lv}` },
          title: { tanglish: lv === 100 ? 'Earth Immortal' : `Earth Legend ${lv}`, tamil: lv === 100 ? 'பூமி சாகாவரம்' : `பூமி சாதனையாளர் ${lv}`, english: lv === 100 ? 'Earth Immortal' : `Earth Legend ${lv}` }
        });
      }
    }
  })();

  // Blueprint tier challenge curve: Beginner (Lv.1–5 Free) -> Pro (Lv.6–12) -> Master (Lv.13–25)
  const TIER_PROGRESSION = [
    {
      tier: 0,
      band: 'FREE • LV.1–5',
      stars: '⭐',
      minLevel: 1,
      xpMult: 1.0,
      stepXp: 15,
      completeXp: 50,
      color: '#1F7A54',
      label: { tanglish: 'Beginner (Free Lv.1–5)', tamil: 'ஆரம்பம் (இலவசம் Lv.1–5)', english: 'Beginner (Free Lv.1–5)' },
      reqs: {
        tanglish: ['Clean cut & safe edges', 'Follow all steps neatly', '1 quick finish photo'],
        tamil: ['சுத்தமான வெட்டு & பாதுகாப்பான விளிம்பு', 'எல்லா படிகளையும் ஒழுங்கா செய்யுங்க', '1 முடிவு போட்டோ'],
        english: ['Clean cut & rounded edges', 'Finish all steps neatly', 'Take 1 completion photo']
      }
    },
    {
      tier: 1,
      band: 'PRO • LV.6–12',
      stars: '⭐⭐⭐',
      minLevel: 6,
      xpMult: 1.5,
      stepXp: 25,
      completeXp: 90,
      color: '#2B7BB9',
      label: { tanglish: 'Pro Maker (Lv.6–12)', tamil: 'ப்ரோ நிலை (Lv.6–12)', english: 'Pro Maker (Lv.6–12)' },
      reqs: {
        tanglish: ['Exact ±2 mm measure check', 'Use 1 smart material swap', 'Run Action Timer challenge', 'Wobble / balance test'],
        tamil: ['±2 மிமீ துல்லிய அளவு செக்', '1 மாற்று பொருள் பயன்பாடு', 'டைமர் சவாலில் முடி', 'ஆடாமல் இருக்கா என சோதனை'],
        english: ['Check exact alignment', 'Apply 1 smart material swap', 'Finish with Action Timer', 'Pass wobble / balance test']
      }
    },
    {
      tier: 2,
      band: 'MASTER • LV.13–25',
      stars: '⭐⭐⭐⭐⭐',
      minLevel: 13,
      xpMult: 2.2,
      stepXp: 35,
      completeXp: 150,
      color: '#C87F0B',
      label: { tanglish: 'Master & Seller (Lv.13–25)', tamil: 'மாஸ்டர் நிலை (Lv.13–25)', english: 'Master & Seller (Lv.13–25)' },
      reqs: {
        tanglish: ['Compare all 3 ideas & pick best', 'Verify load, safety & drainage', 'Check money & green savings', 'Plan a 30-day home set', 'List 360° post on Marketplace'],
        tamil: ['3 நிலைகளையும் ஒப்பிட்டு தேர்வு', 'பாதுகாப்பு & எடை உறுதி ஆய்வு', 'செலவு + பசுமை சேமிப்பு கணக்கு', '30 நாள் வீட்டு திட்டம்', '4-பக்க போஸ்ட் சந்தையில் பகிர்வு'],
        english: ['Compare all 3 ideas & pick best', 'Pass safety & strength check', 'Calculate money & eco savings', 'Plan a 30-day home set', 'Publish 360° post on Market']
      }
    }
  ];

  const SKILL_META = {
    craft: {
      icon: '✂️',
      color: '#1F7A54',
      name: { tanglish: 'Easy Crafts', tamil: 'எளிய கைவினை', english: 'Easy Crafts' },
      desc: { tanglish: 'Paper, bottle & daily items', tamil: 'பேப்பர் & தினசரி பொருட்கள்', english: 'Paper & daily items' }
    },
    fixer: {
      icon: '🛠️',
      color: '#E09119',
      name: { tanglish: 'Fix & Reuse', tamil: 'பழுது பார்த்து பயன்பாடு', english: 'Fix & Reuse' },
      desc: { tanglish: 'Cycle, chair & home items', tamil: 'சைக்கிள், நாற்காலி & வீட்டு பொருள்', english: 'Cycle, chair & home items' }
    },
    architect: {
      icon: '🏗️',
      color: '#D9533D',
      name: { tanglish: 'Space Ideas', tamil: 'இடம் & கட்டிட யோசனை', english: 'Space Ideas' },
      desc: { tanglish: 'Rooftop, house & empty land', tamil: 'மாடி, வீடு & காலி இடம்', english: 'Rooftop, house & empty land' }
    },
    comedy: {
      icon: '😊',
      color: '#2B7BB9',
      name: { tanglish: 'Smile Points', tamil: 'சிரிப்பு & பகிர்வு', english: 'Smile Points' },
      desc: { tanglish: 'Jokes, reactions & sharing', tamil: 'நகைச்சுவை, வாழ்த்து & பகிர்வு', english: 'Jokes, likes & sharing' }
    },
    cleanup: {
      icon: '🌍',
      color: '#1E8A6E',
      name: { tanglish: 'Clean Hero', tamil: 'தூய்மை நாயகன்', english: 'Clean Hero' },
      desc: { tanglish: 'Put street waste in dustbin', tamil: 'தெரு குப்பையை தொட்டியில் போடுங்க', english: 'Put street waste in bins' }
    }
  };

  const SKILL_THRESHOLDS = [
    0, 60, 140, 240, 360,
    520, 700, 910, 1150, 1420, 1720, 2050,
    2420, 2830, 3280, 3770, 4300, 4870, 5480,
    6140, 6850, 7610, 8430, 9310, 10250
  ];

  const MASCOT_QUOTES = {
    tanglish: [
      'Vanakkam boss! Innaiki enna scrap-ah HERO aakkalaam? 😎',
      'Amma "thooki podu" sonna? First ScrapGenius-la kaattu bro! 😂',
      'Idhu second-hand illa macha… "SECOND CHANCE" luxury! 🤣',
      'Broken mug-la pen potta → ₹250 "Vintage Studio Decor"! 💸',
      'Kuppai kooda unga kaila vandha Instagram celeb aagum! ✨',
      'Old chair solradhu: "Enakku rest venum boss, spice shelf pannu!" 🪑',
      'Veetla irukkura chinna paper kooda cash-ah maarum, try pannu! 💰',
      'Fun venuma? 🎲 Surprise Spin azhuthu, sirichu padikkaalaam!',
      'Road-la bottle paartha dustbin-la pottu Live hero aagu! 🌍',
      'Thooki podra munnaadi yosi — naalaiki adhu Weekly Auction star! 🏆',
      'Enna thotta +5 Smile Points! Free laughter therapy boss! 😄',
      'Kudumbathoda serndhu clean, funny & rich-ah irukkalaam! 🏡'
    ],
    tamil: [
      'வணக்கம் பாஸ்! இன்னைக்கு எந்த வேஸ்ட்-ஐ ஹீரோ ஆக்கலாம்? 😎',
      'அம்மா "தூக்கி போடு" சொன்னா? முதல்ல என்கிட்ட காட்டுங்க! 😂',
      'இது செகண்ட்-ஹேண்ட் இல்ல… "செகண்ட் சான்ஸ்" லக்ஷுரி! 🤣',
      'உடைந்த கப்பில் பேனா வச்சா → "வின்டேஜ் டெஸ்க் ஆர்ட்"! 💸',
      'குப்பை கூட உங்க கையில வந்தா இன்ஸ்டாகிராம் ஸ்டார் ஆகும்! ✨',
      'பழைய சேர் சொல்லுது: "என்னை தூக்கி போடாதீங்க, ஷெல்ஃப் பண்ணுங்க!" 🪑',
      'சின்ன பேப்பரும் நம்ம கையில காசா மாறும், ட்ரை பண்ணுங்க! 💰',
      '🎲 சர்ப்ரைஸ் ஸ்பின் அழுத்தி ஜாலியா புது ஐடியா பாருங்க!',
      'தெருவுல குப்பை பார்த்தா தொட்டியில் போட்டு லைவ் ஹீரோ ஆகுங்க! 🌍',
      'தூக்கி போடறதுக்கு முன்னாடி யோசிங்க — நாளைக்கு அது ஏல ஸ்டார்! 🏆',
      'என்னைத் தொட்டா +5 சிரிப்பு புள்ளிகள்! ஃப்ரீ காமெடி கிளப்! 😄'
    ],
    english: [
      'Hey legend! Which lonely scrap are we turning famous today? 😎',
      'Before Mom says "throw it out", show it to ScrapGenius! 😂',
      'It is not second-hand — it is a "SECOND CHANCE" masterpiece! 🤣',
      'Put pens in a chipped mug → instant ₹250 "Vintage Decor"! 💸',
      'Even trash dreams of a glow-up in your hands! ✨',
      'That old chair whispered: "Make me a spice shelf, boss!" 🪑',
      'Tiny scrap paper today, weekly auction star tomorrow! 🏆',
      'Tap 🎲 Surprise Spin for instant eco-comedy & smart ideas!',
      'Toss street litter in a bin and go LIVE as a Clean Hero! 🌍',
      'Tap me anytime for +5 Smile Points — free giggle boost! 😄'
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
    skills: { craft: 0, fixer: 0, architect: 0, comedy: 0, cleanup: 0 },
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
      data.skills = Object.assign({ craft: 0, fixer: 0, architect: 0, comedy: 0, cleanup: 0 }, raw.skills || {});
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

  function playSfx(kind, stepIdx = 0) {
    if (!data.soundOn) return;
    if (kind === 'pop') {
      tone(520, 0.07, 'triangle', 0.05);
    } else if (kind === 'snap') {
      tone(880, 0.04, 'square', 0.04);
      tone(220, 0.07, 'triangle', 0.07, 0.025);
    } else if (kind === 'scan') {
      [440, 587, 784].forEach((f, i) => tone(f, 0.09, 'sine', 0.05, i * 0.07));
    } else if (kind === 'think') {
      tone(520 + (stepIdx % 5) * 95, 0.09, 'sine', 0.045);
      tone(780 + (stepIdx % 5) * 95, 0.07, 'triangle', 0.025, 0.04);
    } else if (kind === 'step') {
      // Ascending joyful chime that climbs higher with every completed step!
      const base = 440 + Math.min(stepIdx, 6) * 65;
      tone(base, 0.1, 'triangle', 0.065);
      tone(base * 1.25, 0.13, 'triangle', 0.06, 0.06);
      tone(base * 1.5, 0.16, 'sine', 0.05, 0.12);
    } else if (kind === 'check') {
      tone(580, 0.09, 'triangle', 0.06);
      tone(780, 0.12, 'triangle', 0.05, 0.07);
    } else if (kind === 'cheer') {
      [523, 659, 784, 987].forEach((f, i) => tone(f, 0.14, 'triangle', 0.055, i * 0.055));
    } else if (kind === 'bonus') {
      tone(988, 0.09, 'sine', 0.06);
      tone(1319, 0.22, 'triangle', 0.06, 0.07);
    } else if (kind === 'roast') {
      tone(360, 0.08, 'sine', 0.05);
      tone(480, 0.1, 'sine', 0.05, 0.08);
      tone(300, 0.14, 'triangle', 0.04, 0.15);
    } else if (kind === 'spin') {
      tone(420 + Math.random() * 260, 0.05, 'square', 0.02);
    } else if (kind === 'win') {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.06, i * 0.08));
    } else if (kind === 'congrats') {
      // Grand cheerful trophy fanfare!
      [523, 523, 659, 784, 659, 1046].forEach((f, i) => tone(f, i === 5 ? 0.42 : 0.13, 'triangle', 0.075, [0, 0.11, 0.22, 0.34, 0.48, 0.6][i]));
      [1319, 1568, 2093].forEach((f, i) => tone(f, 0.25, 'sine', 0.035, 0.66 + i * 0.06));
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
    getTierMeta: (tierIdx) => TIER_PROGRESSION[Math.max(0, Math.min(2, Number(tierIdx) || 0))],
    TIER_PROGRESSION,
    SCORE_LEVELS,
    SKILL_META
  };
})();
