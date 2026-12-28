// ScrapGenius — Genius Thinking Engine, Step Hype Coach & Animated SVG Graphics
// Makes every scan, step, and completion feel smart, joyful, and deeply rewarding for all ages!

window.SG_GENIUS = (function () {
  function pick(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.tanglish || obj.english || obj.tamil || '';
  }

  function getThinkingChain(item, lang, cond, goal) {
    const scale = (item && item.scale) || 'micro';
    const scaleWord = scale === 'macro'
      ? { tanglish: 'Building / Space size', tamil: 'கட்டிடம் / இடத்தின் அளவு', english: 'Building / Space scale' }
      : scale === 'midi'
      ? { tanglish: 'Home item balance & load', tamil: 'வீட்டு பொருளின் வலிமை', english: 'Item balance & strength' }
      : { tanglish: 'Shape, fold & cut geometry', tamil: 'வடிவம் & வெட்டும் அளவு', english: 'Shape, fold & cut geometry' };

    const goalWord = goal === 'big'
      ? { tanglish: 'Big smart project match', tamil: 'பெரிய புதுமையான திட்டம்', english: 'Big creative build match' }
      : goal === 'useful'
      ? { tanglish: 'Daily home & garden fit', tamil: 'வீடு / தோட்ட பயன்பாடு', english: 'Home & garden use match' }
      : { tanglish: 'Fastest easy-win blueprint', tamil: 'வேகமான எளிய வழி', english: 'Fastest easy-win blueprint' };

    return [
      { icon: '👁️', text: { tanglish: 'Photo shape & light scan...', tamil: 'படத்தின் வடிவம் & வெளிச்சம் ஆய்வு...', english: 'Scanning shape & light...' } },
      { icon: '📐', text: scaleWord },
      { icon: '🧠', text: { tanglish: `Condition check (${cond || 'empty'}) + smart ideas...`, tamil: `நிலைமை (${cond || 'empty'}) & புத்திசாலி யோசனை...`, english: `Checking condition (${cond || 'empty'}) & durability...` } },
      { icon: '✨', text: goalWord }
    ].map((s) => ({ icon: s.icon, label: pick(s.text, lang) }));
  }

  function getStepHypeReply(stepIdx, totalSteps, lang, itemName) {
    const isFirst = stepIdx === 0;
    const isLast = stepIdx >= totalSteps - 1;
    const pct = totalSteps ? Math.round(((stepIdx + 1) / totalSteps) * 100) : 100;
    const name = itemName || 'this item';

    const pool = isLast ? {
      tanglish: [
        `🏆 CONGRATULATIONS! ${name} project 100% mudichitta! Nee oru true ScrapGenius!`,
        `🎉 MASS! Ella steps-um super-ah finish pannitta! Kudumbathuku kaattu, ellarum shock aaguvanga!`
      ],
      tamil: [
        `🏆 வாழ்த்துக்கள்! ${name} திட்டம் 100% முடிச்சிட்டீங்க! நீங்க ஒரு சூப்பர் ஜீனியஸ்!`,
        `🎉 அருமை! எல்லா படிகளும் அழகா முடிஞ்சது! குடும்பத்தோட பகிர்ந்து மகிழுங்க!`
      ],
      english: [
        `🏆 CONGRATULATIONS! You completed ${name} 100%! You are a true ScrapGenius!`,
        `🎉 AMAZING! Every single step is done! Show this to your friends & family!`
      ]
    } : isFirst ? {
      tanglish: [
        `🚀 Super start! Step 1 done! Arambame semma speed-ah irukku!`,
        `✨ Wah! First step mudichitta — idhu dhaan genius mindset!`
      ],
      tamil: [
        `🚀 சூப்பர் தொடக்கம்! முதல் படி முடிச்சிட்டீங்க! வேகம் அருமை!`,
        `✨ வாவ்! முதல் வெற்றி — இதே உற்சாகத்தோட போங்க!`
      ],
      english: [
        `🚀 Awesome start! Step 1 crushed — your genius streak has begun!`,
        `✨ Boom! First step done! Love that energy!`
      ]
    } : pct >= 70 ? {
      tanglish: [
        `🔥 Almost finished (${pct}%)! Innum konjam dhaan — semma smart-ah pannura!`,
        `🌟 Wow! Finish line pakkathula irukku! Un kai-la magic irukku!`
      ],
      tamil: [
        `🔥 கிட்டத்தட்ட முடிஞ்சது (${pct}%)! இன்னும் கொஞ்சம் தான் — செம்ம திறமை!`,
        `🌟 அபாரம்! வெற்றிக் கோடு பக்கத்துல இருக்கு!`
      ],
      english: [
        `🔥 So close (${pct}%)! You're flying through this like a pro!`,
        `🌟 Almost there! Your hands are making pure magic!`
      ]
    } : pct >= 45 ? {
      tanglish: [
        `⚡ Halfway champion (${pct}%)! Smooth-ah varudhu — keep smiling & building!`,
        `🎯 Correct track! ${stepIdx + 1}/${totalSteps} mudichitta — brain power 100%!`
      ],
      tamil: [
        `⚡ பாதி வழி தாண்டியாச்சு (${pct}%)! ரொம்ப அழகா வருது!`,
        `🎯 சரியான பாதை! ${stepIdx + 1}/${totalSteps} முடிஞ்சது — சூப்பர்!`
      ],
      english: [
        `⚡ Halfway hero (${pct}%)! It's already taking awesome shape!`,
        `🎯 Right on target! Step ${stepIdx + 1}/${totalSteps} unlocked!`
      ]
    } : {
      tanglish: [
        `👏 Nice move! Step ${stepIdx + 1} done! Next step innum easy-ah irukkum!`,
        `💡 Smart work! ${pct}% complete — slow & steady wins big!`
      ],
      tamil: [
        `👏 நல்ல முயற்சி! படி ${stepIdx + 1} முடிஞ்சது! அடுத்த படி இன்னும் ஈஸி!`,
        `💡 புத்திசாலி வேலை! ${pct}% முடிஞ்சது — அருமை!`
      ],
      english: [
        `👏 Great move! Step ${stepIdx + 1} checked off — next one is even cooler!`,
        `💡 Smart thinking! ${pct}% complete — keep that spark going!`
      ]
    };

    const list = pool[lang] || pool.tanglish;
    return list[stepIdx % list.length];
  }

  function getGeniusBlueprint(item, tier, tierIdx, geo, lang, cond, goal, playerLv = 1) {
    const scale = (item && item.scale) || 'micro';
    const pot = Math.min(99, Math.max(62, Number((item && item.potentialScore) || 80)));
    const conf = geo && geo.confidence ? geo.confidence : 82;
    const creativity = Math.min(99, Math.round(70 + tierIdx * 9 + (goal === 'big' ? 8 : 3)));
    const strength = Math.min(98, Math.round((scale === 'macro' ? 86 : scale === 'midi' ? 80 : 74) + (cond === 'broken' ? -4 : 6) + tierIdx * 4));
    const eco = Math.min(99, Math.round(pot * 0.85 + (scale === 'macro' ? 14 : scale === 'midi' ? 9 : 6)));
    const value = Math.min(99, Math.round(62 + tierIdx * 12 + (conf > 80 ? 8 : 2)));
    const isMasterTier = tierIdx === 2;
    const isInterTier = tierIdx === 1;
    const masterUnlocked = playerLv >= 6 || isMasterTier;

    const whyMap = {
      micro: {
        tanglish: `Chinna waste items-la symmetry & lightness romba power. ${cond === 'broken' ? 'Broken edge-ah fold/tape panni lock panna puthusa pola strong aagum!' : 'Cut ratio 35-50% vachaa weight balance super-ah kidaikkum, zero extra cost!'}`,
        tamil: `சின்ன பொருட்களில் வடிவ சமநிலையும் லேசான எடையும் தான் பெரிய பலம். ${cond === 'broken' ? 'உடைந்த விளிம்பை மடித்து/டேப் செய்து வலிமையாக்கலாம்!' : '35–50% அளவுல வெட்டினா உறுதியாகவும் செலவின்றி அழகாகவும் இருக்கும்!'}`,
        english: `Small items shine through symmetry and light weight. ${cond === 'broken' ? 'Reinforcing the broken edge with a clean fold or tape restores strength fast!' : 'Cutting along the 35–50% balance ratio maximizes stability with zero extra spend!'}`
      },
      midi: {
        tanglish: `Home-scale item frame already strong-ah irukku! Puthusa vaangura energy-la 70% save aagum. Loose joints tighten panni weight base-la kuduthaa multi-year use guaranteed!`,
        tamil: `வீட்டு பொருட்களின் அடிப்படை கட்டமைப்பு ஏற்கனவே உறுதியா இருக்கும்! புதியது வாங்குவதை விட 70% ஆற்றல் சேமிப்பாகும். மூட்டுகளை இறுக்கி எடையை கீழே வைத்தால் பல வருஷம் நீடிக்கும்!`,
        english: `Home-scale frames already carry built-in strength, saving ~70% of new manufacturing energy. Tightening joints and keeping weight low gives years of reliable reuse!`
      },
      macro: {
        tanglish: `Existing walls, roof & foundation save 55–65% construction cost & huge CO₂! Sunlight direction, rainwater slope & community footfall plan pannaa dead space money-maker aagum.`,
        tamil: `ஏற்கனவே உள்ள சுவர், கூரை மற்றும் அடித்தளம் 55–65% செலவையும் கார்பன் கழிவையும் சேமிக்கும்! சூரிய ஒளி, மழைநீர் ஓட்டம் மற்றும் மக்கள் பயன்பாட்டை திட்டமிட்டால் காலி இடம் வருமான இடமாக மாறும்.`,
        english: `Reusing existing structure, roof & slab cuts 55–65% of build cost and massive CO₂! Pairing daylight flow, drainage slope & community access turns idle space into value.`
      }
    };

    const hackMap = {
      micro: {
        tanglish: tierIdx === 2
          ? `3–4 matching pieces serthu modular set pannu — gift box / desk organizer combo pola semma premium look kidaikkum!`
          : `Edges-ah smooth pannitu water-proof sticker allathu clear tape thin layer potta look double clean & washable!`,
        tamil: tierIdx === 2
          ? `3–4 ஒரே மாதிரி பொருட்களை சேர்த்து செட் பண்ணினா பரிசுப் பெட்டி / மேசை அமைப்பாளர் மாதிரி பிரீமியம் லுக் கிடைக்கும்!`
          : `விளிம்பை மென்மையாக்கி மேல் லேயர் டேப் / ஸ்டிக்கர் போட்டா கழுவி பயன்படுத்தலாம், ரொம்ப நாள் நீடிக்கும்!`,
        english: tierIdx === 2
          ? `Combine 3–4 matching pieces into a modular set — instant premium desk organizer or gift combo!`
          : `Smooth the edges and add a thin clear-tape seal to make it splash-proof and super durable!`
      },
      midi: {
        tanglish: `Modular clip/wheel/hook add pannunga — single-use item instantly 2-in-1 space saver-ah maarum!`,
        tamil: `சின்ன கொக்கி, சக்கரம் அல்லது கிளிப் சேர்த்தால் 1 பொருள் 2 விதமா பயன்படும் சூப்பர் இட-சேமிப்பாளர் ஆகும்!`,
        english: `Add simple hooks, wheels, or removable clips to turn one item into a smart 2-in-1 space saver!`
      },
      macro: {
        tanglish: `Solar shade roof + QR community booking board + rainwater barrel serthu launch pannaa maintenance cost almost zero!`,
        tamil: `சோலார் நிழல் கூரை + மழைநீர் சேகரிப்பு + சமூக முன்பதிவு பலகை சேர்த்தா பராமரிப்பு செலவு ரொம்ப குறையும்!`,
        english: `Pair solar roof shading with rainwater capture and a simple local booking board for near-zero running costs!`
      }
    };

    const altMap = {
      micro: {
        tanglish: `Glue illana: Rice paste / double tape / thick thread knot. Scissors sharp illana: Ruler edge fold + tear!`,
        tamil: `பசை இல்லையா: சாதப் பசை / டபுள் டேப் / நூல் முடிச்சு. கத்தரிக்கோல் இல்லையா: ஸ்கேல் வச்சு மடித்து கிழிக்கலாம்!`,
        english: `No glue? Try rice paste, double-sided tape, or tight twine. No scissors? Fold sharply along a ruler edge!`
      },
      midi: {
        tanglish: `Paint illana: Newspaper decoupage / cloth wrap / rope winding. Power drill illana: Heavy-duty zip ties + L-brackets!`,
        tamil: `பெயிண்ட் இல்லையா: நியூஸ்பேப்பர் ஒட்டல் / துணி சுற்றல் / கயிறு டிசைன். ட்ரில் இல்லையா: வலுவான ஜிப்-டை + எல்-கிளாம்பு!`,
        english: `No paint? Wrap with colorful fabric, twine, or paper collage. No drill? Use heavy-duty zip ties & clamps!`
      },
      macro: {
        tanglish: `Cost tight-ah irundhaa Phase-1 ah bamboo/shade-net + recycled pallet furniture vachu 30 days-la pilot test pannunga!`,
        tamil: `பட்ஜெட் குறைவா இருந்தா முதல்ல மூங்கில் நிழல் வலை + பழைய மரப் பலகை ஃபர்னிச்சர் வச்சு 30 நாள் சோதனை ஓட்டம் பண்ணலாம்!`,
        english: `On a tight budget? Launch Phase-1 with bamboo shade netting and pallet seating as a low-risk 30-day pilot!`
      }
    };

    const earnMap = {
      micro: {
        tanglish: `Kids school science project, homemade return-gift pack (₹30–₹80/piece), illana neighborhood eco-craft stall!`,
        tamil: `பள்ளி அறிவியல் ப்ராஜெக்ட், அழகான ரிட்டர்ன் கிஃப்ட் (₹30–₹80/ஒன்று), அல்லது தெரு கண்காட்சியில் வைக்கலாம்!`,
        english: `Great for school science fairs, handmade return gifts (₹30–₹80 each), or weekend eco-craft stalls!`
      },
      midi: {
        tanglish: `Before/After photo eduthu local resale/community group-la list panna ₹300–₹2,500 value kidaikkum + zero landfill!`,
        tamil: `முன்/பின் போட்டோ எடுத்து உள்ளூர் குழுவில் பகிர்ந்தால் ₹300–₹2,500 வரை மதிப்பும் கிடைக்கும், குப்பையும் குறையும்!`,
        english: `Snap a before/after photo and share locally — easily worth ₹300–₹2,500 in savings or resale value!`
      },
      macro: {
        tanglish: `Evening study hub, mini weekend cafe, indoor plant nursery, illana solar roof sharing model — steady monthly income!`,
        tamil: `மாலை படிப்பு மையம், வார இறுதி மினி கஃபே, செடி நர்சரி அல்லது சோலார் கூரை பகிர்வு — நிலையான மாத வருமானம்!`,
        english: `Evening study hub, weekend micro-cafe, urban plant nursery, or rooftop solar share — steady monthly income!`
      }
    };

    const safetyMap = {
      micro: {
        tanglish: `Sharp corners round-ah trim pannunga. Chinna kids pannும்போது elders pakkathula irundhaa safe & fun!`,
        tamil: `கூர்மையான மூலைகளை வட்டமா வெட்டுங்க. குழந்தைகள் செய்யும்போது பெரியவங்க அருகில் இருந்தால் பாதுகாப்பும் சந்தோஷமும்!`,
        english: `Round off sharp corners cleanly. Kids + parents/elders crafting together makes it extra safe and fun!`
      },
      midi: {
        tanglish: `Heavy load vakkurathukku munnadi 1 quick wobble test pannunga. Dust mask / gloves irundhaa clean sanding easy!`,
        tamil: `அதிக எடை வைக்குறதுக்கு முன்னாடி ஆடாம இருக்கானு 1 முறை செக் பண்ணுங்க. கையுறை போட்டா இன்னும் பாதுகாப்பு!`,
        english: `Do one quick wobble test before loading weight. Light gloves make cleaning and sanding super comfy!`
      },
      macro: {
        tanglish: `Actual construction-ku munnadi licensed civil engineer check, fire exit path & local panchayat/city permission must!`,
        tamil: `வேலை ஆரம்பிக்கும் முன் சிவில் இன்ஜினியர் ஆய்வு, அவசர வழி மற்றும் உள்ளூர் அனுமதி பெறுவது மிகவும் அவசியம்!`,
        english: `Always get a licensed engineer check, clear fire exits, and local permit approval before real building work.`
      }
    };

    const masterBrief = isMasterTier
      ? {
          title: pick({ tanglish: '👑 Master Challenge Brief (Pro Level)', tamil: '👑 மாஸ்டர் சவால் குறிப்பு', english: '👑 Master Challenge Brief' }, lang),
          body: pick({
            tanglish: scale === 'macro'
              ? 'Phase 1 pilot (30 days) → measure footfall, drainage slope & payback months. Compare cost vs fresh construction before scaling!'
              : 'Build a repeatable modular system (min 2–3 units). Verify load stability, edge finish tolerance (±1.5 mm) & cost payback!',
            tamil: scale === 'macro'
              ? '30 நாள் சோதனை ஓட்டம் → மக்கள் பயன்பாடு, மழைநீர் ஓட்டம் & முதலீட்டு திரும்பல் மாதங்களை கணக்கிட்டு விரிவாக்கம் செய்யுங்க!'
              : 'மீண்டும் உருவாக்கக்கூடிய 2–3 யூனிட் செட் பண்ணுங்க. ±1.5 மிமீ துல்லியம், எடை உறுதி & சேமிப்பை சரிபாருங்க!',
            english: scale === 'macro'
              ? 'Run a 30-day low-cost pilot first: track footfall, drainage slope, and payback months before scaling up.'
              : 'Design a repeatable 2–3 unit modular system. Check ±1.5 mm edge tolerance, load stability, and cost payback!'
          }, lang)
        }
      : isInterTier
      ? {
          title: pick({ tanglish: '📐 Intermediate Precision Target', tamil: '📐 இடைநிலை துல்லிய இலக்கு', english: '📐 Intermediate Precision Target' }, lang),
          body: pick({
            tanglish: 'Measure twice before cutting (±2 mm). Add at least 1 smart swap material and test durability before marking complete!',
            tamil: 'வெட்டுவதற்கு முன் 2 முறை அளவிடுங்க (±2 மிமீ). 1 மாற்று பொருள் சேர்த்து உறுதியை சோதனை பண்ணுங்க!',
            english: 'Measure twice before cutting (±2 mm). Use 1 smart material swap and run a quick durability test before finishing!'
          }, lang)
        }
      : null;

    return {
      iqScore: Math.round((creativity + strength + eco + value) / 4),
      precisionTarget: isMasterTier ? '±1.5 mm / QA Verified' : isInterTier ? '±2.0 mm / Balanced' : 'Neat & Safe Finish',
      masterUnlocked,
      masterBrief,
      meters: [
        { key: 'creativity', icon: '💡', label: { tanglish: 'Smart Idea', tamil: 'புத்திசாலி யோசனை', english: 'Genius Idea' }, val: creativity, color: '#F5A623' },
        { key: 'strength', icon: '🧱', label: { tanglish: 'Strength', tamil: 'உறுதி', english: 'Durability' }, val: strength, color: '#2B7BB9' },
        { key: 'eco', icon: '🌍', label: { tanglish: 'Eco Power', tamil: 'பசுமை பலம்', english: 'Eco Impact' }, val: eco, color: '#1F7A54' },
        { key: 'value', icon: '💰', label: { tanglish: 'Value Gain', tamil: 'சேமிப்பு மதிப்பு', english: 'Value Score' }, val: value, color: '#D9533D' }
      ].map((m) => ({ ...m, name: pick(m.label, lang) })),
      cards: [
        { icon: '🧠', title: pick({ tanglish: 'Why This Works', tamil: 'ஏன் இது வேலை செய்யும்', english: 'Why This Works' }, lang), body: pick(whyMap[scale], lang) },
        { icon: '⚡', title: pick({ tanglish: 'Genius Upgrade', tamil: 'ஜீனியஸ் அப்கிரேட்', english: 'Genius Upgrade' }, lang), body: pick(hackMap[scale], lang) },
        { icon: '🔄', title: pick({ tanglish: 'Easy Swap Idea', tamil: 'மாற்று பொருள் யோசனை', english: 'Easy Material Swap' }, lang), body: pick(altMap[scale], lang) },
        { icon: '💼', title: pick({ tanglish: 'Share / Earn Idea', tamil: 'பகிர்வு / வருமானம்', english: 'Share & Earn Spark' }, lang), body: pick(earnMap[scale], lang) }
      ],
      safetyTip: pick(safetyMap[scale], lang),
      geniusLabel: conf >= 88
        ? pick({ tanglish: 'High-Confidence Blueprint', tamil: 'உயர் நம்பகத் திட்டம்', english: 'High-Confidence Blueprint' }, lang)
        : pick({ tanglish: 'Smart Adaptive Blueprint', tamil: 'ஸ்மார்ட் திட்டம்', english: 'Smart Adaptive Blueprint' }, lang)
    };
  }

  function getTrophySvg() {
    return `
      <svg viewBox="0 0 140 140" class="trophy-svg" role="img" aria-label="Winner Trophy">
        <defs>
          <linearGradient id="sgGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE680"/>
            <stop offset="50%" stop-color="#F5A623"/>
            <stop offset="100%" stop-color="#C87F0B"/>
          </linearGradient>
        </defs>
        <g class="trophy-rays">
          <line x1="70" y1="8" x2="70" y2="22" stroke="#F5A623" stroke-width="5" stroke-linecap="round"/>
          <line x1="22" y1="28" x2="34" y2="38" stroke="#39B07C" stroke-width="4" stroke-linecap="round"/>
          <line x1="118" y1="28" x2="106" y2="38" stroke="#39B07C" stroke-width="4" stroke-linecap="round"/>
          <line x1="14" y1="68" x2="26" y2="68" stroke="#F5A623" stroke-width="4" stroke-linecap="round"/>
          <line x1="114" y1="68" x2="126" y2="68" stroke="#F5A623" stroke-width="4" stroke-linecap="round"/>
        </g>
        <path d="M40 36 C24 36 22 66 44 68" fill="none" stroke="url(#sgGold)" stroke-width="7" stroke-linecap="round"/>
        <path d="M100 36 C116 36 118 66 96 68" fill="none" stroke="url(#sgGold)" stroke-width="7" stroke-linecap="round"/>
        <path d="M42 28 H98 V56 C98 76 85 88 70 88 C55 88 42 76 42 56 Z" fill="url(#sgGold)" stroke="#9A5F04" stroke-width="3"/>
        <rect x="62" y="86" width="16" height="18" rx="4" fill="url(#sgGold)" stroke="#9A5F04" stroke-width="3"/>
        <rect x="46" y="102" width="48" height="12" rx="6" fill="#1F7A54" stroke="#155A3D" stroke-width="3"/>
        <rect x="38" y="114" width="64" height="10" rx="5" fill="#155A3D"/>
        <polygon points="70,40 74,51 86,51 76,58 80,69 70,62 60,69 64,58 54,51 66,51" fill="#FFFDF5"/>
        <circle cx="30" cy="48" r="4" fill="#FF7043"/>
        <circle cx="112" cy="46" r="4.5" fill="#2B7BB9"/>
      </svg>`;
  }

  function getBrainSvg(scorePct = 90) {
    return `
      <svg viewBox="0 0 80 80" class="brain-svg" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="rgba(57,176,124,0.16)"/>
        <circle cx="40" cy="40" r="30" fill="none" stroke="#1F7A54" stroke-width="5" stroke-dasharray="188" stroke-dashoffset="${Math.round(188 * (1 - scorePct / 100))}" stroke-linecap="round" transform="rotate(-90 40 40)"/>
        <text x="40" y="39" text-anchor="middle" font-size="19" font-weight="800" fill="#1F7A54">${scorePct}</text>
        <text x="40" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#58635C">GENIUS IQ</text>
      </svg>`;
  }

  function getCongratsCopy(lang, itemName, tierTitle, xpGain, savedTxt) {
    if (lang === 'tamil') {
      return {
        kicker: '🏆 சாதனை வெற்றி! வாழ்த்துக்கள்!',
        title: `அடடா! ${tierTitle} தயார்!`,
        sub: `${itemName} பொருளை பயனுள்ள படைப்பா மாத்திட்டீங்க! +${xpGain} Bonus XP & ${savedTxt} சேமிப்பு! நீங்க ஒரு உண்மையான ScrapGenius!`
      };
    }
    if (lang === 'english') {
      return {
        kicker: '🏆 GRAND CONGRATULATIONS!',
        title: `Woohoo! ${tierTitle} is Ready!`,
        sub: `You turned ${itemName} into something truly awesome! Earned +${xpGain} Bonus XP and saved ${savedTxt}. Genius energy unlocked!`
      };
    }
    return {
      kicker: '🏆 GRAND CONGRATULATIONS!',
      title: `Semma Mass! ${tierTitle} Ready!`,
      sub: `${itemName}-ah oru super useful thing-ah maathitta! +${xpGain} Bonus XP & ${savedTxt} save! Nee oru true ScrapGenius!`
    };
  }

  return {
    getThinkingChain,
    getStepHypeReply,
    getGeniusBlueprint,
    getTrophySvg,
    getBrainSvg,
    getCongratsCopy
  };
})();
