/* ScrapGenius Core Bundle (v104) — 47 modules */

;
/* === data.js === */
// ScrapGenius — Multilingual Waste-to-Useful DIY Database
// Supports: tanglish | tamil | english

window.SG_I18N = {
  tanglish: {
    tagline: 'Paper mudhal periya building varai — yellame Mass-ah maathu!',
    heroTitle: 'Paper-ah irundhaalum, periya building-ah irundhaalum — zero waste.',
    heroSub: 'Camera-la kaattu illa type pannu: chinna paper, old gadget, empty rooftop, illa abandoned building — roast panni useful blueprint kuduppom!',
    scanCamera: 'Live Camera Scan',
    uploadPhoto: 'Photo Upload',
    orType: 'Paper, bottle, cycle, old house, factory, empty plot... edhuvenaa type pannu!',
    searchBtn: 'Genius Idea Kudu',
    quickPickTitle: 'Paper to Buildings — One Tap Try',
    scaleAll: 'All Scales',
    scaleMicro: 'Tiny / Daily',
    scaleMidi: 'Home & Big Items',
    scaleMacro: 'Buildings & Spaces',
    navScan: 'Scan',
    navSaved: 'My Saves',
    navGuide: 'AI Ready',
    modeComedy: 'Roast Mode',
    modeSerious: 'Serious Plan',
    roastAgain: 'Innoru Roast',
    shareCard: 'Share Meme Card',
    rescan: 'Vera Item Scan',
    kuppaiRating: 'Waste Level',
    potential: 'Potential',
    estSavings: 'Est. Value / Saved',
    ecoSaved: 'Impact Scale',
    tierQuick: 'Quick Flip',
    tierSmart: 'Smart Upgrade',
    tierMass: 'Mega Vision',
    materials: 'Resources / Materials',
    steps: 'Step-by-Step Blueprint',
    timerTitle: 'Action Timer',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    markBuilt: 'Idha Save Pannu!',
    builtDone: 'Saved! Mass vision bro!',
    safetyLabel: 'Safety First',
    seriousNote: 'Smart adaptive reuse — waste material-um unused space-um real value create pannum.',
    matchNote: 'Demo Smart Match — Real photo AI Phase 2-la connect panna ready!',
    savedTitle: 'Ennoda Reimaginations',
    savedEmpty: 'Innum onnum save pannala bro! Oru paper illa oru building scan panni start pannu.',
    itemsRescued: 'Items & Spaces',
    totalSaved: 'Est. Value Saved',
    wasteDiverted: 'Waste Diverted',
    badgesTitle: 'Scrap Badges',
    deleteItem: 'Remove',
    cameraTitle: 'Camera Scanner',
    cameraHint: 'Waste porul illa building/space-a frame-la vechu click pannu',
    captureBtn: 'Snap & Roast',
    flipCam: 'Flip',
    cameraFallback: 'Indha device/browser-la live camera block aagirukku — Photo Upload use pannunga!',
    uploadInstead: 'Photo Upload Pannu',
    shareTitle: 'Shareable Roast Card',
    downloadPng: 'Download PNG',
    copyCaption: 'Copy Text',
    copied: 'Copy aaiduchu!',
    shareNative: 'Share',
    aiRoadmapTitle: 'Phase 2: Real AI Vision Roadmap',
    aiRoadmapSub: 'Ippo paper mudhal periya building varai 23+ curated examples + scale-aware custom generator offline-la run aagudhu.',
    installApp: 'Install App',
    loadingLines: [
      'Paper-ah illa 10-floor building-ah nu measure panrom...',
      'Amma / Architect kitta kekaama scan panrom...',
      'Pei irukkaa illa business potential irukkaa check panrom...',
      'Roast punch ready aagudhu...',
      '₹ Value & blueprint calculate panrom...'
    ],
    uploadPickPrompt: 'Photo Super! Indha photo-la enna item / building irukku? Select illa type pannunga (Phase 2-la AI automatic-ah kandupidikkum!):',
    confirmItemBtn: 'Confirm & Generate Blueprint',
    cancelBtn: 'Cancel',
    customPlaceholder: 'eg: torn paper, broken sofa, old cinema hall, empty plot...',
    minutesLabel: 'min',
    daysLabel: 'days',
    weeksLabel: 'wks',
    difficultyEasy: 'Easy',
    difficultyMed: 'Medium',
    difficultyPro: 'Mega Build'
  },
  tamil: {
    tagline: 'பேப்பர் முதல் பெரிய பில்டிங் வரை — எல்லாமே மாஸா மாத்து!',
    heroTitle: 'சின்ன பேப்பரா இருந்தாலும், பெரிய கட்டிடமா இருந்தாலும் — புது உயிர் கொடுக்கலாம்.',
    heroSub: 'கேமரால காட்டுங்க அல்லது டைப் பண்ணுங்க: கழிவுப் பொருள், பழைய சைக்கிள், காலி மாடி, பாழடைந்த தொழிற்சாலை — செமையா ரோஸ்ட் பண்ணி பயனுள்ள ஐடியா கொடுப்போம்!',
    scanCamera: 'கேமரா ஸ்கேன்',
    uploadPhoto: 'போட்டோ அப்லோட்',
    orType: 'பேப்பர், பாட்டில், சைக்கிள், பழைய வீடு, தொழிற்சாலை, காலி இடம்... எதுவேணாலும் டைப் பண்ணுங்க!',
    searchBtn: 'ஐடியா கொடு',
    quickPickTitle: 'பேப்பர் முதல் பில்டிங் வரை — உடனடி ட்ரை',
    scaleAll: 'அனைத்தும்',
    scaleMicro: 'சிறியது / தினசரி',
    scaleMidi: 'பெரிய பொருட்கள்',
    scaleMacro: 'கட்டிடம் & இடங்கள்',
    navScan: 'ஸ்கேன்',
    navSaved: 'சேமித்தவை',
    navGuide: 'AI திட்டம்',
    modeComedy: 'காமெடி ரோஸ்ட்',
    modeSerious: 'சீரியஸ் பிளான்',
    roastAgain: 'இன்னொரு ரோஸ்ட்',
    shareCard: 'மீம் கார்டு ஷேர்',
    rescan: 'வேற பொருள்',
    kuppaiRating: 'வீணாகும் அளவு',
    potential: 'பயன்பாட்டு திறன்',
    estSavings: 'மதிப்பு / சேமிப்பு',
    ecoSaved: 'தாக்கம்',
    tierQuick: 'உடனடி ஹேக்',
    tierSmart: 'ஸ்மார்ட் அப்கிரேட்',
    tierMass: 'மெகா திட்டம்',
    materials: 'தேவையான வளங்கள்',
    steps: 'செயல் திட்டம்',
    timerTitle: 'டைமர்',
    startTimer: 'தொடங்கு',
    pauseTimer: 'நிறுத்து',
    resetTimer: 'மீட்டமை',
    markBuilt: 'இதை சேமி!',
    builtDone: 'சேமிக்கப்பட்டது! சூப்பர்!',
    safetyLabel: 'பாதுகாப்பு குறிப்பு',
    seriousNote: 'கழிவுப் பொருளையும் காலியான இடத்தையும் பயனுள்ளதாக மாற்றுவது பெரும் மதிப்பை உருவாக்கும்.',
    matchNote: 'டெமோ ஸ்மார்ட் மேட்ச் — ரியல் AI விஷன் Phase 2-ல இணைக்கலாம்!',
    savedTitle: 'என் திட்டங்கள்',
    savedEmpty: 'இன்னும் எதுவும் சேமிக்கவில்லை! ஒரு பேப்பர் அல்லது கட்டிடத்தை ஸ்கேன் செய்து தொடங்குங்க.',
    itemsRescued: 'காப்பாற்றியவை',
    totalSaved: 'மொத்த மதிப்பு',
    wasteDiverted: 'குறைத்த குப்பை',
    badgesTitle: 'ஸ்கிராப் பேட்ஜ்கள்',
    deleteItem: 'நீக்கு',
    cameraTitle: 'கேமரா ஸ்கேனர்',
    cameraHint: 'பொருள் அல்லது கட்டிடத்தை கட்டத்திற்குள் வைத்து படம் எடுங்க',
    captureBtn: 'படம் எடு',
    flipCam: 'மாற்று',
    cameraFallback: 'இந்த சாதனத்தில் நேரடி கேமரா அனுமதி இல்லை — போட்டோ அப்லோட் பயன்படுத்துங்க!',
    uploadInstead: 'போட்டோ அப்லோட் செய்',
    shareTitle: 'ஷேர் மீம் கார்டு',
    downloadPng: 'PNG பதிவிறக்கம்',
    copyCaption: 'காப்பி செய்',
    copied: 'காப்பி ஆச்சு!',
    shareNative: 'ஷேர்',
    aiRoadmapTitle: 'Phase 2: ரியல் AI விஷன் திட்டம்',
    aiRoadmapSub: 'இப்போது பேப்பர் முதல் பெரிய கட்டிடங்கள் வரை 23+ மாதிரிகள் + ஸ்மார்ட் ஜெனரேட்டருடன் ஆஃப்லைனில் இயங்குகிறது.',
    installApp: 'App இன்ஸ்டால்',
    loadingLines: [
      'பேப்பரா இல்ல பெரிய பில்டிங்கானு அளக்குறோம்...',
      'அம்மா / இன்ஜினியர்கிட்ட கேக்காம ஸ்கேன் பண்றோம்...',
      'பயன்பாட்டு திறனை கணக்கிடுறோம்...',
      'காமெடி ரோஸ்ட் தயாராகுது...',
      '₹ மதிப்பு மற்றும் திட்டம் ரெடி!'
    ],
    uploadPickPrompt: 'போட்டோ சூப்பர்! இதில் என்ன பொருள் / கட்டிடம் இருக்கு என்று தேர்வு செய்யுங்க (Phase 2-ல AI தானாக கண்டுபிடிக்கும்!):',
    confirmItemBtn: 'உறுதி செய்து திட்டம் காட்டு',
    cancelBtn: 'ரத்து',
    customPlaceholder: 'எ.கா: பழைய பேப்பர், உடைந்த சோபா, காலி கடை, பழைய தியேட்டர்...',
    minutesLabel: 'நிமி',
    daysLabel: 'நாள்',
    weeksLabel: 'வாரம்',
    difficultyEasy: 'எளிது',
    difficultyMed: 'நடுத்தரம்',
    difficultyPro: 'மெகா திட்டம்'
  },
  english: {
    tagline: 'From a scrap of paper to giant abandoned buildings.',
    heroTitle: 'Reimagine anything wasted — tiny paper to entire buildings.',
    heroSub: 'Point your camera or type any neglected object or unused space. Get a witty roast first, then actionable reuse blueprints across every scale.',
    scanCamera: 'Live Camera Scan',
    uploadPhoto: 'Upload Photo',
    orType: 'Type anything: paper, bottle, old bike, rooftop, abandoned factory...',
    searchBtn: 'Generate Blueprint',
    quickPickTitle: 'Paper to Buildings — Try Instantly',
    scaleAll: 'All Scales',
    scaleMicro: 'Tiny / Daily',
    scaleMidi: 'Home & Big Items',
    scaleMacro: 'Buildings & Spaces',
    navScan: 'Scan',
    navSaved: 'My Saves',
    navGuide: 'AI Ready',
    modeComedy: 'Roast Mode',
    modeSerious: 'Serious Plan',
    roastAgain: 'Roast Again',
    shareCard: 'Share Card',
    rescan: 'Scan Another',
    kuppaiRating: 'Neglect Level',
    potential: 'Potential',
    estSavings: 'Est. Value / Saved',
    ecoSaved: 'Impact Scale',
    tierQuick: 'Quick Flip',
    tierSmart: 'Smart Upgrade',
    tierMass: 'Mega Vision',
    materials: 'Resources / Materials',
    steps: 'Step-by-Step Blueprint',
    timerTitle: 'Action Timer',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    markBuilt: 'Save This Plan!',
    builtDone: 'Saved to your collection!',
    safetyLabel: 'Safety First',
    seriousNote: 'Adaptive reuse converts forgotten materials and idle structures into high-value community or personal assets.',
    matchNote: 'Smart Demo Engine — plug in real Vision AI in Phase 2!',
    savedTitle: 'My Reimaginations',
    savedEmpty: 'Nothing saved yet! Scan anything from a torn receipt to an abandoned warehouse.',
    itemsRescued: 'Items & Spaces',
    totalSaved: 'Est. Value / Saved',
    wasteDiverted: 'Waste Diverted',
    badgesTitle: 'Scrap Badges',
    deleteItem: 'Remove',
    cameraTitle: 'Live Camera Scanner',
    cameraHint: 'Frame the scrap item, furniture, or building',
    captureBtn: 'Snap & Roast',
    flipCam: 'Flip',
    cameraFallback: 'Live camera is unavailable or blocked in this preview — use Photo Upload instead!',
    uploadInstead: 'Upload a Photo',
    shareTitle: 'Shareable Result Card',
    downloadPng: 'Download PNG',
    copyCaption: 'Copy Caption',
    copied: 'Copied!',
    shareNative: 'Share',
    aiRoadmapTitle: 'Phase 2: Real AI Vision Roadmap',
    aiRoadmapSub: 'Now spans 23+ curated examples across tiny paper, bulky household scrap, and full-scale abandoned buildings — plus a scale-aware fallback generator.',
    installApp: 'Install App',
    loadingLines: [
      'Checking if this is a scrap of paper or a 10-story building...',
      'Consulting the Department of Jugaad & Architecture...',
      'Measuring hidden genius potential...',
      'Drafting a certified roast...',
      'Calculating value & reuse blueprint...'
    ],
    uploadPickPrompt: 'Great photo! Confirm what item or building is in the frame (Phase 2 Vision AI will auto-detect it!):',
    confirmItemBtn: 'Confirm & Generate Blueprint',
    cancelBtn: 'Cancel',
    customPlaceholder: 'e.g. scrap paper, broken sofa, old cinema hall, empty plot...',
    minutesLabel: 'min',
    daysLabel: 'days',
    weeksLabel: 'wks',
    difficultyEasy: 'Easy',
    difficultyMed: 'Medium',
    difficultyPro: 'Mega Build'
  }
};

window.SG_BADGES = [
  {
    id: 'first_save',
    icon: '🌱',
    req: (stats) => stats.count >= 1,
    name: { tanglish: 'First Save', tamil: 'முதல் முயற்சி', english: 'First Rescue' },
    desc: { tanglish: 'First DIY build mudichaachhu!', tamil: 'முதல் DIY செஞ்சுட்டீங்க!', english: 'Completed your first upcycle.' }
  },
  {
    id: 'amma_proud',
    icon: '🏆',
    req: (stats) => stats.count >= 3,
    name: { tanglish: "Amma's Proud Child", tamil: 'அம்மாவின் செல்லம்', english: "Mom's Proud Child" },
    desc: { tanglish: '3 waste items save panni veetla respect vaangiyachu.', tamil: '3 பொருட்களை மறுபயன்பாடு செய்தீங்க!', english: 'Rescued 3 items from the bin.' }
  },
  {
    id: 'kuppai_scientist',
    icon: '🧪',
    req: (stats) => stats.savedRs >= 500,
    name: { tanglish: 'Kuppai Scientist', tamil: 'குப்பை விஞ்ஞானி', english: 'Scrap Scientist' },
    desc: { tanglish: '₹500+ save panna living legend.', tamil: '₹500+ சேமித்த மாஸ் மனிதர்!', english: 'Saved over ₹500 by building instead of buying.' }
  },
  {
    id: 'jugaad_legend',
    icon: '⚡',
    req: (stats) => stats.count >= 5,
    name: { tanglish: 'Jugaad Legend', tamil: 'ஜுகாட் லெஜண்ட்', english: 'Jugaad Legend' },
    desc: { tanglish: '5 builds! Hardware shop uncle bayapaduvaaru.', tamil: '5 படைப்புகள்! செம திறமை!', english: '5 completed builds and counting.' }
  },
  {
    id: 'eco_thalaivar',
    icon: '🌍',
    req: (stats) => stats.count >= 10,
    name: { tanglish: 'Eco Thalaivar', tamil: 'இயற்கை தலைவர்', english: 'Eco Champion' },
    desc: { tanglish: '10+ builds — planet ungalukku salute adikkum!', tamil: '10+ படைப்புகள் — பூமி வாழ்த்துது!', english: '10 items diverted from landfills.' }
  }
];

window.SG_ITEMS = [
  {
    id: 'plastic_bottle',
    emoji: '🧴',
    category: 'Plastic',
    keywords: ['bottle', 'plastic', 'sprite', 'coke', 'pepsi', 'water bottle', 'pet', 'soda', 'cola', 'bisleri', 'பாட்டில்', 'பிளாஸ்டிக்'],
    name: { tanglish: 'Plastic Bottle', tamil: 'பிளாஸ்டிக் பாட்டில்', english: 'Plastic Bottle' },
    kuppaiScore: 8,
    potentialScore: 95,
    weightKg: 0.08,
    maxSavings: 240,
    roasts: {
      tanglish: [
        'Idhu 2022-la kudicha Sprite bottle maadhiri irukke bro… Amma innum thooki podalaiya?',
        'Indha bottle-la water fill panna fridge-la oru legend-ah vaazhum. Aana namma idha hero aakkalaam!',
        'Kuppai thotti-la 450 varusham thoongura plan-la irundhuchu. Nalla velai neenga kaappaathiteenga.'
      ],
      tamil: [
        'இது 2022-ல குடிச்ச பாட்டில் மாதிரி இருக்கே… அம்மா இன்னும் தூக்கிப் போடலையா?',
        'இந்த பாட்டில் குப்பைத் தொட்டியில 450 வருஷம் தூங்கப் போச்சு. நல்ல வேளை காப்பாத்திட்டீங்க!',
        'இதைத் தூக்கிப் போடறதுக்கு பதிலா ஒரு மாஸ் ஜுகாட் பண்ணி வீட்ல எல்லாரையும் அசத்தலாம்.'
      ],
      english: [
        'This bottle has been haunting your kitchen counter longer than your gym resolution.',
        'It was planning a 450-year vacation in a landfill. Good thing you intercepted it.',
        'Peak “I will totally reuse this someday” energy—and today is finally someday.'
      ]
    },
    safety: {
      tanglish: 'Plastic cut pannumbodhu smooth edge poda tape/sandpaper use pannunga. Sharp edges kaila kuthadha!',
      tamil: 'வெட்டிய ஓரங்களில் டேப் ஒட்டி கூர்மையைக் குறையுங்கள்.',
      english: 'Cover freshly cut edges with masking tape or lightly smooth with an iron rim/sandpaper.'
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 60,
        title: { tanglish: 'Instant Kitchen Funnel & Bag Sealer', tamil: 'உடனடி ஃபனல் & பேக் சீலர்', english: 'Instant Funnel & Snack Bag Sealer' },
        materials: {
          tanglish: ['1 plastic bottle + cap', 'Scissors / cutter'],
          tamil: ['1 பிளாஸ்டிக் பாட்டில் + மூடி', 'கத்திரிக்கோல்'],
          english: ['1 plastic bottle with cap', 'Scissors or utility knife']
        },
        steps: {
          tanglish: [
            'Bottle-oda top neck portion (about 4 inches from cap) cut pannunga.',
            'Oil, rice, or masala fill panna upside-down funnel-ah use pannunga.',
            'Bonus: Snack/mixture packet top-a bottle neck vazhiya eduthu, cap close panna air-tight sealer ready!'
          ],
          tamil: [
            'பாட்டிலின் மேல் பகுதியை (மூடியிலிருந்து 4 இன்ச்) சுத்தமாக வெட்டுங்கள்.',
            'எண்ணெய், அரிசி, மசாலா கொட்ட இதை ஃபனலாகப் பயன்படுத்துங்கள்.',
            'கூடுதல் ஹேக்: மிக்சர்/ஸ்நாக்ஸ் பாக்கெட்டை கழுத்து வழியாக விட்டு மூடினால் ஏர்-டைட் சீலர் ரெடி!'
          ],
          english: [
            'Wash, dry, and cut off the top 4 inches of the bottle neck.',
            'Use it upside-down as a clean funnel for oil, grains, or spices.',
            'Bonus: Pull an open snack bag through the neck, fold over the lip, and screw the cap on for an airtight seal.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 12,
        difficulty: 'easy',
        savings: 140,
        title: { tanglish: 'Self-Watering Mini Plant Pot', tamil: 'தானே நீர் பாய்ச்சும் செடி தொட்டி', english: 'Self-Watering Herb Planter' },
        materials: {
          tanglish: ['1L–2L plastic bottle', 'Cotton thread / old cloth strip', 'Soil & mint/money plant', 'Nail or screwdriver'],
          tamil: ['1L–2L பாட்டில்', 'பருத்தி நூல் / பழைய துணி துண்டு', 'மண் & புதினா / மணி பிளாண்ட்'],
          english: ['1L–2L plastic bottle', 'Cotton wick/shoelace strip', 'Potting soil & small herb', 'Scissors']
        },
        steps: {
          tanglish: [
            'Bottle-a center-la 2 halves-ah cut pannunga.',
            'Cap-la chinna hole pottu cotton wick (nool/cloth) ulla thread pannunga.',
            'Bottom half-la thanni fill pannunga; top half-a upside down vechu soil + plant podunga.',
            'Wick automatic-ah mela thanni pull pannum — 4-5 days water ootha vendaam!'
          ],
          tamil: [
            'பாட்டிலை நடுவில் இரண்டு துண்டுகளாக வெட்டுங்கள்.',
            'மூடியில் சின்ன துளை போட்டு பருத்தி துணியை உள்ளே கோர்க்கவும்.',
            'கீழ் பாதியில் தண்ணீர் ஊற்றி, மேல் பாதியை தலைகீழாக வைத்து மண் மற்றும் செடி நடவும்.',
            'துணி வழியாக தானாகவே தண்ணீர் செடிக்குப் போகும்!'
          ],
          english: [
            'Cut the bottle cleanly in half around the middle.',
            'Poke a small hole in the cap and thread a 15 cm cotton strip through it.',
            'Fill the bottom half with water, invert the top half into it, and pack with soil and a plant.',
            'The wick draws water upward—keeping herbs watered automatically for days.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 240,
        title: { tanglish: 'Hanging Balcony Vertical Garden / Bird Feeder', tamil: 'பால்கனி தொங்கும் செடி / பறவை உணவகம்', english: 'Balcony Hanging Planter or Bird Feeder' },
        materials: {
          tanglish: ['1–3 bottles', 'Strong jute/nylon rope', 'Acrylic paint (optional)', '2 wooden spoons (bird feeder-ku)'],
          tamil: ['1–3 பாட்டில்கள்', 'வலுவான கயிறு', 'பெயிண்ட் (விருப்பம்)', '2 மர ஸ்பூன்'],
          english: ['1–3 clean bottles', 'Strong twine or nylon cord', 'Paint (optional)', '2 old wooden spoons (feeder)']
        },
        steps: {
          tanglish: [
            'Bottle side-la rectangle window cut pannunga, drainage-ku bottom-la 3 tiny holes podunga.',
            'Two side holes pottu rope pass panni knot podunga — balcony grill-la hang pannalaam.',
            'Bird feeder venumna window-ku badhila spoon handle-a bottle across pierce panni seeds fill pannunga.',
            'Solid pastel paint adicha ₹240+ Amazon planter look kidaikkum!'
          ],
          tamil: [
            'பாட்டிலின் பக்கவாட்டில் செவ்வக ஜன்னல் போல வெட்டி, அடியில் நீர் வடிய 3 சிறு துளைகள் போடவும்.',
            'இரு பக்கமும் துளை போட்டு கயிறு கட்டி பால்கனியில் தொங்கவிடவும்.',
            'பறவை உணவகம் வேண்டுமென்றால் இரண்டு ஸ்பூன்களை குறுக்காக சொருகி தானியம் நிரப்பவும்.'
          ],
          english: [
            'Cut a side rectangle window for soil (plus 3 bottom drainage holes), or small opposing holes for wooden-spoon perches.',
            'Thread twine through top side holes and tie secure balance knots.',
            'Fill with trailing plants or birdseed and hang on your balcony.',
            'Add a matte coat of paint for a clean boutique planter finish.'
          ]
        }
      }
    ]
  },
  {
    id: 'cardboard_box',
    emoji: '📦',
    category: 'Paper',
    keywords: ['cardboard', 'box', 'amazon', 'flipkart', 'carton', 'delivery', 'parcel', 'atta petti', 'petti', 'dabba', 'அட்டைப்பெட்டி', 'பாக்ஸ்'],
    name: { tanglish: 'Cardboard Delivery Box', tamil: 'அட்டைப்பெட்டி (Delivery Box)', english: 'Cardboard Box' },
    kuppaiScore: 7,
    potentialScore: 96,
    weightKg: 0.35,
    maxSavings: 450,
    roasts: {
      tanglish: [
        'Amazon delivery van unga veetuku VIP parking podudha bro? Indha box-um adha evidence!',
        '“Future-la use aagum” nu store room-la 8 box vechirukka — adhu oru museum illa, bedroom!',
        'Poonai irundha 0.2 seconds-la 5-star hotel aakidum. Illana namma workspace organizer aakuvom!'
      ],
      tamil: [
        'டெலிவரி பாக்ஸ் சேர்த்து வச்சு வீட்ல அமேசான் குடோன் ஓபன் பண்ற ஐடியாவா?',
        '“எப்பவாவது உதவும்”னு ஒளிச்சு வச்ச பெட்டி இதுதானே? இன்னைக்கு அதை மாஸா மாத்தலாம்!',
        'இந்த அட்டைப்பெட்டியில கொஞ்சம் க்ரியேட்டிவிட்டி சேர்த்தா ₹400 ஆர்கனைசர் ரெடி.'
      ],
      english: [
        'Your delivery box pile is one parcel away from qualifying as a studio apartment.',
        'Every house keeps “one really good box” for three years. Congrats, this is the chosen one.',
        'Give it 15 minutes and it graduates from hallway clutter to custom desk furniture.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 120,
        title: { tanglish: 'Cable & Charger Chaos Tray', tamil: 'சார்ஜர் & கேபிள் தட்டு', english: 'Charging Station Cable Box' },
        materials: {
          tanglish: ['1 medium box', 'Scissors / cutter'],
          tamil: ['1 நடுத்தர அட்டைப்பெட்டி', 'கத்திரிக்கோல்'],
          english: ['1 medium box', 'Scissors']
        },
        steps: {
          tanglish: [
            'Box top flaps cut pannunga illa ulla fold pannunga.',
            'Front edge-la 3–4 U-shaped notches cut pannunga chargers/wires varadhukku.',
            'Extension board ulla vechu wires neat-ah notches vazhiya edu — zero spaghetti desk!'
          ],
          tamil: [
            'பெட்டியின் மேல் மூடிகளை வெட்டி எடுங்கள் அல்லது உள்ளே மடியுங்கள்.',
            'முன்பக்கத்தில் 3-4 ‘U’ வடிவ வெட்டுகள் போட்டு சார்ஜர் வயர்களை வெளியில விடுங்கள்.',
            'எக்ஸ்டென்ஷன் பாக்ஸை உள்ளே வைத்தால் மேஜை சுத்தமாக இருக்கும்!'
          ],
          english: [
            'Cut or fold down the top flaps cleanly.',
            'Snip 3–4 small U-slots along one front edge for charging cables.',
            'Drop your power strip inside and route cords neatly through the slots.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 15,
        difficulty: 'easy',
        savings: 280,
        title: { tanglish: 'Slanted Desk Book & File Holder', tamil: 'மேஜை புத்தகம் & ஃபைல் ஸ்டாண்ட்', english: 'Magazine & Notebook Organizer' },
        materials: {
          tanglish: ['1 sturdy box', 'Ruler & pen', 'Glue / tape', 'Brown paper or old cloth to wrap'],
          tamil: ['உறுதியான அட்டைப்பெட்டி', 'ஸ்கேல், பேனா', 'டேப் / பசை', 'கவர் பேப்பர் / துணி'],
          english: ['1 sturdy box', 'Ruler & marker', 'Packing tape', 'Gift wrap or fabric scrap']
        },
        steps: {
          tanglish: [
            'Two side walls-la diagonal slant line mark pannunga (back tall, front short).',
            'Front top-la 4 inches high vechu diagonal cut pannunga.',
            'Inner flaps glue panni strengthen pannunga; outer cover paper / fabric wrap pannunga.',
            'Notebooks, files, laptop sleeves neat-ah stand aagum!'
          ],
          tamil: [
            'இரு பக்க சுவர்களிலும் சாய்வுக் கோடு (பின்பக்கம் உயரம், முன்பக்கம் குறைவு) வரையுங்கள்.',
            'அந்தக் கோட்டில் கவனமாக வெட்டுங்கள்.',
            'வெளிப்புறம் பழைய துணி அல்லது கலர் பேப்பர் ஒட்டினால் கடை ஸ்டாண்ட் போல இருக்கும்!'
          ],
          english: [
            'Mark a diagonal slope across both wide sides (full height at back, 4 inches at front).',
            'Cut along the marks so notebooks slide in effortlessly.',
            'Tape edges firmly and wrap with kraft paper, newspaper, or scrap fabric.',
            'Group multiple boxes together for a matching shelf library.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 450,
        title: { tanglish: 'Foldable Bedside Organizer / Drawer Dividers', tamil: 'அலமாரி & டிராயர் பிரிப்பான்கள்', english: 'Fabric-Wrapped Shelf Bin & Dividers' },
        materials: {
          tanglish: ['Cardboard box', 'Old bedsheet/T-shirt fabric', 'Fevicol / hot glue', 'Cut rope handles'],
          tamil: ['அட்டைப்பெட்டி', 'பழைய பெட்ஷீட் / துணி', 'ஃபெவிகால் / பசை', 'கயிறு கைப்பிடி'],
          english: ['Cardboard box', 'Old T-shirt or sheet', 'Craft glue', 'Short rope for handles']
        },
        steps: {
          tanglish: [
            'Flaps ulla fold panni double-thick rim create pannunga.',
            'Extra cardboard strips cut panni cross-grid drawer dividers ready pannunga.',
            'Outer surface-la old fabric glue panni, side holes-la rope handle knot podunga.',
            'IKEA-style ₹450 wardrobe basket zero cost-la ready!'
          ],
          tamil: [
            'பெட்டியின் மூடிகளை உள்ளே மடித்து ஓரங்களை உறுதியாக்குங்கள்.',
            'கூடுதல் அட்டைகளை குறுக்கு நெடுக்காக வைத்து உள்ளே பிரிப்பு (dividers) அமைக்கவும்.',
            'வெளியில் பழைய துணி ஒட்டி, இரு பக்கமும் கயிறு கைப்பிடி போட்டால் ₹450 பாஸ்கெட் ரெடி!'
          ],
          english: [
            'Fold flaps inward and glue them to double the wall strength.',
            'Slot extra cardboard strips together inside to make socks/gadget compartments.',
            'Wrap exterior in an old tee/sheet using craft glue and knot two rope handles on the sides.',
            'Looks like a minimalist store-bought storage bin.'
          ]
        }
      }
    ]
  },
  {
    id: 'old_jeans',
    emoji: '👖',
    category: 'Textile',
    keywords: ['jeans', 'denim', 'pant', 'trouser', 'clothes', 'cloth', 'torn pant', 'ஜீன்ஸ்', 'பேண்ட்', 'துணி'],
    name: { tanglish: 'Old Denim Jeans', tamil: 'பழைய ஜீன்ஸ் பேண்ட்', english: 'Old Denim Jeans' },
    kuppaiScore: 7,
    potentialScore: 98,
    weightKg: 0.55,
    maxSavings: 600,
    roasts: {
      tanglish: [
        '“Weight koranja apram podalaam” nu 2021-la irundhu cupboard-la vechirukka jeans-a idhu?',
        'Indha denim-oda lifespan unga laptop charger vida 10x strong. Thooki potta crime bro!',
        'Knee kitta kizhinja udane fashion nu solradhu vera… aana idhu sofa-va clean panna kooda pogum!'
      ],
      tamil: [
        '“உடம்பு குறைஞ்சா மறுபடியும் போடலாம்”னு 2 வருஷமா அலமாரியில் இருக்குற ஜீன்ஸா இது?',
        'இந்த டெனிம் துணி செம ஸ்ட்ராங் — இதைத் தூக்கிப் போடறது பெரிய தப்பு!',
        'கால் பாக்கெட் மட்டும் வச்சே சூப்பர் யூஸ்புல்லான ஆர்கனைசர் செய்யலாம்.'
      ],
      english: [
        'Still keeping these for “when I hit my goal weight”? Let’s give them a new career instead.',
        'Heavy-duty denim outlives most appliances. Tossing it is practically illegal.',
        'Those back pockets alone are begging to organize your life.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'No-Sew Pocket Phone & Remote Holder', tamil: 'தையலில்லா பாக்கெட் ரிமோட் ஹோல்டர்', english: 'No-Sew Pocket Organizer' },
        materials: {
          tanglish: ['Old jeans back pocket', 'Sharp scissors', 'Double-sided tape / command hook'],
          tamil: ['பழைய ஜீன்ஸ் பின் பாக்கெட்', 'கத்திரிக்கோல்', 'கொக்கி / டேப்'],
          english: ['Jeans back pocket', 'Scissors', 'Hook or strong mounting strip']
        },
        steps: {
          tanglish: [
            'Back pocket-a around border (seam outer edge) cut pannunga, loop-oda sethu.',
            'Bedside wall illa desk edge-la hook-la hang pannunga.',
            'Earbuds, AC remote, glasses, charger plug ellaam pocket-la safe!'
          ],
          tamil: [
            'பின் பாக்கெட்டை ஓரத் தையலுடன் சேர்த்து சுத்தமாக வெட்டுங்கள்.',
            'படுக்கை பக்கத்தில் அல்லது மேஜை அருகே கொக்கியில் மாட்டுங்கள்.',
            'ரிமோட், இயர்பட்ஸ், கண்ணாடி வைக்க செம வசதியா இருக்கும்!'
          ],
          english: [
            'Cut carefully around the outer stitching of a back pocket, keeping a small top margin.',
            'Punch a small hanging hole or use a belt loop above it.',
            'Hang beside your bed or desk for remotes, glasses, chargers, or pens.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 20,
        difficulty: 'med',
        savings: 380,
        title: { tanglish: 'Rugged Tool / Makeup Roll-Up Pouch', tamil: 'டூல் / மேக்கப் ரோல்-அப் பவுச்', english: 'Denim Tool or Art Brush Roll' },
        materials: {
          tanglish: ['1 jeans leg', 'Scissors', 'Fabric glue / needle & thread', 'Old shoelace to tie'],
          tamil: ['1 ஜீன்ஸ் கால் பகுதி', 'கத்திரிக்கோல்', 'துணி பசை / ஊசி நூல்', 'பழைய ஷூலேஸ்'],
          english: ['1 jeans leg panel', 'Scissors', 'Fabric glue or needle/thread', 'Shoelace or ribbon']
        },
        steps: {
          tanglish: [
            'Jeans leg open panni rectangle cut pannunga (approx 30cm × 40cm).',
            'Bottom edge-a 12cm up fold panni vertical slots stitch/glue pannunga.',
            'Side-la shoelace tie attach pannunga — roll panni knot pota pro tool kit ready!'
          ],
          tamil: [
            'ஜீன்ஸ் கால் பகுதியை செவ்வகமாக வெட்டுங்கள்.',
            'கீழ் ஓரத்தை மேலே மடித்து வரிசையாக பாக்கெட் பிரிவுகள் தையுங்கள் அல்லது ஒட்டுங்கள்.',
            'பக்கவாட்டில் ஷூலேஸ் கட்டினால் சுருட்டி எடுத்துச் செல்லும் டூல் கிட் ரெடி!'
          ],
          english: [
            'Slit one pant leg flat into a tidy rectangle.',
            'Fold the bottom third upward and glue or stitch vertical dividers every 4–5 cm.',
            'Attach a shoelace at one edge so you can roll and tie screwdrivers, pens, or brushes securely.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 30,
        difficulty: 'pro',
        savings: 600,
        title: { tanglish: 'Heavy-Duty Grocery Tote Bag', tamil: 'உறுதியான ஷாப்பிங் டோட் பேக்', english: 'Heavy-Duty Market Tote Bag' },
        materials: {
          tanglish: ['Upper jeans section', 'Needle & strong thread / machine', 'Belt / strap from waistband'],
          tamil: ['ஜீன்ஸ் மேல் பகுதி', 'ஊசி & கெட்டி நூல்', 'பழைய பெல்ட் / ஸ்ட்ராப்'],
          english: ['Top half of jeans', 'Heavy needle & thread (or machine)', 'Two waistbands or old belt straps']
        },
        steps: {
          tanglish: [
            'Legs cut panni inside-out turn pannunga; bottom seam straight-ah stitch pannunga.',
            'Corners flat-ah pinch panni 4cm stitch panna box bottom shape kidaikkum.',
            'Waistband / old straps handles-ah stitch pannunga — 10 kg kaaykari thaangum!'
          ],
          tamil: [
            'கால் பகுதியை வெட்டி உள்ளே திருப்பி அடிப்பகுதியை உறுதியாக தையுங்கள்.',
            'மூலைகளை மடித்து தைத்தால் பேக் நன்றாக விரிந்து நிற்கும்.',
            'பழைய பெல்ட் அல்லது துணியை கைப்பிடியாக தைத்தால் 10 கிலோ காய்கறி தாங்கும்!'
          ],
          english: [
            'Trim legs just below the pockets, flip inside-out, and double-stitch the bottom shut.',
            'Pinch bottom corners into flat triangles and sew 4 cm across to give depth.',
            'Turn right-side out and attach strong handles—handles heavy grocery hauls for years.'
          ]
        }
      }
    ]
  },
  {
    id: 'biscuit_tin',
    emoji: '🍪',
    category: 'Metal',
    keywords: ['tin', 'biscuit', 'cookie', 'dabba', 'metal box', 'can', 'cake tin', 'steel box', 'டப்பா', 'பிஸ்கட்'],
    name: { tanglish: 'Metal Biscuit / Cookie Tin', tamil: 'பிஸ்கட் மெட்டல் டப்பா', english: 'Metal Cookie / Biscuit Tin' },
    kuppaiScore: 6,
    potentialScore: 94,
    weightKg: 0.25,
    maxSavings: 350,
    roasts: {
      tanglish: [
        'Indian veetla biscuit tin open panni biscuit irundha adhu international miracle bro — ulla eppovume oosi nool thaan!',
        'Unga Amma idha sewing kit aaka before neenga rescue pannidunga!',
        'Indha tin-la irukkura trust issues-ku degree kodukkalaam. Let’s actually organize it.'
      ],
      tamil: [
        'பிஸ்கட் டப்பாவ திறந்து பிஸ்கட் இருந்தா அது அதிசயம்… உள்ளே எப்பவுமே ஊசி நூல்தான் இருக்கும்!',
        'அம்மா இதை தையல் பெட்டியா மாத்துறதுக்கு முன்னாடி நாம ஸ்மார்ட்டா ரீயூஸ் பண்ணலாம்!',
        'மெட்டல் டப்பா ரொம்ப ஸ்ட்ராங் — இதை பல வழியில மாத்தலாம்.'
      ],
      english: [
        'We both know this tin hasn’t seen an actual biscuit since 2019.',
        '99% chance it already contains tangled thread, mystery keys, and three safety pins.',
        'Heavy-duty steel deserves better than random loose buttons.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 100,
        title: { tanglish: 'First-Aid & Medicine Vault', tamil: 'முதலுதவி & மருந்து பெட்டி', english: 'Compact First-Aid & Travel Kit' },
        materials: {
          tanglish: ['Clean dry tin', 'White paper label + red marker'],
          tamil: ['சுத்தமான டப்பா', 'வெள்ளை லேபிள் + சிவப்பு மார்க்கர்'],
          english: ['Clean dry tin', 'Adhesive label & red marker']
        },
        steps: {
          tanglish: [
            'Tin-a clean & completely dry pannunga (moisture = rust).',
            'Top lid-la bold Red Cross sticker / paper label ottunga — no biscuit confusion!',
            'Band-aids, pain balm, safety pins, thermometer neatly store pannunga.'
          ],
          tamil: [
            'டப்பாவை ஈரமில்லாமல் நன்றாக துடைத்து உலர்த்தவும்.',
            'மூடி மேல் சிவப்பு + குறி போடுங்கள் (பிஸ்கட்னு ஏமாந்து திறக்க மாட்டாங்க!).',
            'பேண்டேஜ், தைலம், அவசர மருந்துகளை அடுக்கவும்.'
          ],
          english: [
            'Wash and dry thoroughly to prevent rust.',
            'Label clearly on the lid with a cross so nobody gets disappointed looking for cookies.',
            'Pack bandages, antiseptic wipes, balm, and thermometer inside.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 220,
        title: { tanglish: 'DIY Tech & Travel Cable Vault', tamil: 'கேபிள் & கேட்ஜெட் பாக்ஸ்', english: 'Anti-Crush Tech Organizer' },
        materials: {
          tanglish: ['Metal tin', 'Small piece of foam / sponge / cloth', 'Rubber bands'],
          tamil: ['மெட்டல் டப்பா', 'ஸ்பாஞ்ச் / பழைய துணி', 'ரப்பர் பேண்ட்'],
          english: ['Metal tin', 'Thin cloth or packaging foam', 'Rubber bands']
        },
        steps: {
          tanglish: [
            'Base & lid inside-la thin cloth/foam line pannunga (zero rattle noise).',
            'Earbuds, USB drives, adapters, SD cards rubber band-la tie panni place pannunga.',
            'Bag-la potta crush aagadhu — proper rugged travel case!'
          ],
          tamil: [
            'உள்ளே மெல்லிய துணி அல்லது ஸ்பாஞ்ச் வைத்தால் பொருட்கள் சத்தம் போடாது.',
            'பென் டிரைவ், இயர்பட்ஸ், சார்ஜர் பின் போன்றவற்றை ஒழுங்காக வைக்கவும்.',
            'பையில் வைத்தாலும் நசுங்காமல் பாதுகாப்பாக இருக்கும்.'
          ],
          english: [
            'Line the bottom with scrap foam or felt so gadgets don’t rattle.',
            'Coil cables neatly and store adapters, USB drives, and SIM pins.',
            'Hard metal walls protect gear inside any backpack.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 20,
        difficulty: 'med',
        savings: 350,
        title: { tanglish: 'Wall-Mounted Magnetic Spice / Desk Pod', tamil: 'சமையலறை மசாலா / டெஸ்க் ஆர்கனைசர்', english: 'Decorative Wall or Magnetic Organizer' },
        materials: {
          tanglish: ['Round tin', 'Paint or washi tape', 'Strong magnet strip or adhesive pad', 'Paper dividers'],
          tamil: ['வட்ட டப்பா', 'பெயிண்ட் / கலர் டேப்', 'காந்த ஸ்டிரிப் / ஒட்டும் பேட்'],
          english: ['Tin with lid', 'Matte spray/acrylic paint', 'Strong magnet strips', 'Cardboard divider']
        },
        steps: {
          tanglish: [
            'Lid outer surface clean panni matte paint / printed tape wrap pannunga.',
            'Back-la strong neodymium magnet strip stick panni fridge-la attach pannunga.',
            'Use for tea bags, clips, masala sachets, or spare screws!'
          ],
          tamil: [
            'டப்பாவை சுத்தம் செய்து விரும்பிய நிற பெயிண்ட் அல்லது டேப் ஒட்டுங்கள்.',
            'பின்பக்கம் வலுவான காந்த ஸ்டிரிப் ஒட்டி ஃப்ரிட்ஜில் பொருத்துங்கள்.',
            'மசாலா பாக்கெட்டுகள், டீ பேக், கிளிப்புகள் வைக்க சூப்பரா இருக்கும்.'
          ],
          english: [
            'Paint or wrap the tin with crisp contact paper.',
            'Secure strong magnet strips across the back.',
            'Stick to your fridge, metal desk, or pegboard for clips, spices, or batteries.'
          ]
        }
      }
    ]
  },
  {
    id: 'tangled_cables',
    emoji: '🔌',
    category: 'E-Waste',
    keywords: ['cable', 'wire', 'charger', 'earphone', 'headphone', 'usb', 'cord', 'tangled', 'dead wire', 'வயர்', 'சார்ஜர்', 'கேபிள்'],
    name: { tanglish: 'Dead Cables & Old Wires', tamil: 'பழைய சார்ஜர் / வயர்கள்', english: 'Old Cables & Dead Wires' },
    kuppaiScore: 9,
    potentialScore: 84,
    weightKg: 0.15,
    maxSavings: 250,
    roasts: {
      tanglish: [
        'Indha drawer-la irukkura wires-a 2011 Nokia phone kooda remember pannaadhu bro!',
        'Oru cable edutha motha kudumbamum snake fight madhiri serndhu varum!',
        '“Oru naal indha mini-USB thevapadum” — indha 10 varushathula oru naal kooda thevapadalai!'
      ],
      tamil: [
        'இந்த வயரை எந்த போனுக்கு போட்டீங்கனு அந்த போனே மறந்து போயிருக்கும்!',
        'ஒரே ஒரு கேபிளை இழுத்தா டிராயர்ல இருக்குற அத்தனை வயரும் பாம்பு போல சேர்ந்து வருது!',
        'வீணான வயர்களை சரியாகப் பயன்படுத்தலாம் அல்லது பொறுப்பாக e-waste-ல கொடுக்கலாம்.'
      ],
      english: [
        'You are holding a mysterious cable from a gadget that went extinct in 2014.',
        'Pull one wire from your drawer and you summon an entire electrical hydra.',
        'Turn those stubborn cords into useful ties—or responsibly e-waste the copper.'
      ]
    },
    safety: {
      tanglish: 'Power plugged-in cables eppovume cut pannaadhinga! 100% unplugged & dead low-voltage USB wires mattum use pannunga.',
      tamil: 'மின்சாரத்தில் இணைக்கப்படாத, பழுதான சின்ன USB வயர்களை மட்டுமே வெட்டவும்.',
      english: 'Only reuse unplugged, dead low-voltage cords (USB/aux). Recycle high-voltage power cords safely at an e-waste bin.'
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 80,
        title: { tanglish: 'Heavy-Duty Plant & Garden Tie', tamil: 'செடி கொடி கட்டும் கயிறு', english: 'Weatherproof Plant & Cord Ties' },
        materials: {
          tanglish: ['Dead USB/aux cable', 'Scissors'],
          tamil: ['பழுதான USB வயர்', 'கத்திரிக்கோல்'],
          english: ['Dead USB/aux cable', 'Scissors']
        },
        steps: {
          tanglish: [
            'Plug ends safely cut panni discard pannunga.',
            'Rubber-coated wire-a 15cm pieces-ah cut panni tomato/money plant vine tie panna use pannunga.',
            'Plastic zip-tie vida durable — mazhai-la kooda damage aagadhu!'
          ],
          tamil: [
            'பிளக் முனைகளை வெட்டி தனியாக e-waste-ல் போடவும்.',
            'வயரை 15 செ.மீ துண்டுகளாக வெட்டி செடி கொடிகளைக் கட்டப் பயன்படுத்தவும்.',
            'மழை வெயிலிலும் அறுந்து போகாமல் நீடித்து உழைக்கும்!'
          ],
          english: [
            'Snip off metal connector heads (set aside for e-waste drop-off).',
            'Cut flexible cable into 15 cm ties for balcony vines, rolled yoga mats, or curtain tie-backs.',
            'Waterproof coating outlasts cheap twist-ties.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 160,
        title: { tanglish: 'Braided Tough Keychain / Bag Pull', tamil: 'பின்னிய கீசெயின் / ஜிப் புல்', english: 'Braided Lanyard or Keychain' },
        materials: {
          tanglish: ['3 colored dead cables', 'Keyring', 'Electrical tape'],
          tamil: ['3 பழைய வயர்கள்', 'கீரிங்', 'இன்சுலேஷன் டேப்'],
          english: ['3 colorful dead cords', 'Keyring', 'Tape']
        },
        steps: {
          tanglish: [
            'Connector heads remove panni 3 equal lengths cut pannunga.',
            'Simple 3-strand braid (jadai maadhiri) pinni top-la keyring lock pannunga.',
            'Strong wrist strap / backpack zip pull ready — colour contrast romba cool-ah irukkum!'
          ],
          tamil: [
            'முனைகளை வெட்டி 3 சம நீள வயர்கள் எடுக்கவும்.',
            'மூன்றையும் சேர்த்து பின்னி மேலே கீரிங் இணைக்கவும்.',
            'பேக் ஜிப் புல் அல்லது உறுதியான கீசெயின் ரெடி!'
          ],
          english: [
            'Cut three matching strips from colorful dead cords.',
            'Tape one end down, braid tightly into a sleek 3-strand cord, and loop around a keyring.',
            'Heat-shrink or tape the ends cleanly for a rugged keychain.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'med',
        savings: 250,
        title: { tanglish: 'DIY Cable Protector Spiral (Working Cords-ku!)', tamil: 'சார்ஜர் பாதுகாப்பு ஸ்பைரல்', english: 'Working Charger Strain-Relief Wrap' },
        materials: {
          tanglish: ['Outer sleeve / dead thin wire', 'Tape', 'Active laptop/phone cable'],
          tamil: ['பழைய மெல்லிய வயர்', 'டேப்', 'நல்ல சார்ஜர் கேபிள்'],
          english: ['Thin flexible dead cord or stripped sleeve', 'Tape']
        },
        steps: {
          tanglish: [
            'Healthy charger-oda weak bending neck near-la dead wire spiral-ah tightly wrap pannunga.',
            'Both ends-la tiny tape/heat-shrink vechu secure pannunga.',
            'Puthiya cable break aagadha — ₹250+ new cable cost saved!'
          ],
          tamil: [
            'நல்ல சார்ஜரின் உடைந்து போகும் முனையில் பழைய வயரை சுருள் போல சுற்றவும்.',
            'இரு முனைகளையும் டேப் போட்டு இறுக்கவும்.',
            'புதிய சார்ஜர் அறுந்து போகாமல் பாதுகாக்கும்!'
          ],
          english: [
            'Tightly coil a flexible scrap wire or jacket around the vulnerable neck of your working phone charger.',
            'Anchor both ends neatly with a narrow wrap of electrical tape.',
            'Reinforces the bend point so your daily cable lasts way longer.'
          ]
        }
      }
    ]
  },
  {
    id: 'dead_bulb',
    emoji: '💡',
    category: 'Glass/E-Waste',
    keywords: ['bulb', 'led', 'light', 'lamp', 'fused bulb', 'tube', 'பல்பு', 'விளக்கு'],
    name: { tanglish: 'Dead LED / Old Bulb', tamil: 'பழுதான LED பல்பு', english: 'Dead LED Bulb' },
    kuppaiScore: 8,
    potentialScore: 88,
    weightKg: 0.1,
    maxSavings: 320,
    roasts: {
      tanglish: [
        'Indha bulb off aana udane unga idea supply-um cut aaiducha bro?',
        'Electrician kitta kudukkaadha… namma idha cute aesthetic planter-ah maathidalam!',
        'Lights out, creativity ON!'
      ],
      tamil: [
        'இந்த பல்பு ஃபியூஸ் போன மாதிரி ஐடியா இல்லாம இருக்காதீங்க!',
        'இதைக் குப்பையில போடாம அழகான டெஸ்க் பிளாண்டரா மாத்தலாம்.',
        'பாதுகாப்பாக திறந்து பயன்படுத்தினால் ₹300 டெக்கர் ஐட்டம் ரெடி!'
      ],
      english: [
        'This bulb had one bright idea and retired immediately.',
        'Dim energy right now—but serious desk-decor potential.',
        'Keep the globe, ditch the gloom.'
      ]
    },
    safety: {
      tanglish: 'LED plastic dome bulb romba safe! Glass filament bulb use panna gloves & goggles podunga; CFL tube bulb eppovume recycle bin-la podunga (mercury risk!).',
      tamil: 'பிளாஸ்டிக் டோம் கொண்ட LED பல்பு பாதுகாப்பானது. CFL பல்பை உடைக்க வேண்டாம் (பாதரச அபாயம்!).',
      english: 'Only open plastic-dome LED bulbs. Never break CFL tubes (mercury hazard)—recycle CFLs safely.'
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 4,
        difficulty: 'easy',
        savings: 120,
        title: { tanglish: 'Mini Desk Paperweight / Ring Stand', tamil: 'மேஜை பேப்பர் வெயிட் / மோதிர ஸ்டாண்ட்', english: 'Minimalist Ring & Paperclip Dome' },
        materials: {
          tanglish: ['Plastic-dome LED bulb', 'Small washer/bottle cap base', 'Super glue'],
          tamil: ['பழுதான LED பல்பு', 'பாட்டில் மூடி', 'பசை'],
          english: ['Dead plastic LED bulb', 'Bottle cap base', 'Strong glue']
        },
        steps: {
          tanglish: [
            'LED bulb screw base-a bottle cap center-la glue panni balance base ready pannunga.',
            'Dome surface-la marker doodle / minimalist face varaiyunga.',
            'Funny desk paperweight or scrunchies/ring holder ready!'
          ],
          tamil: [
            'பல்பின் அடிப்பகுதியை பாட்டில் மூடியில் ஒட்டி நிற்க வையுங்கள்.',
            'மேல் பகுதியில் அழகான டிசைன் அல்லது படம் வரையுங்கள்.',
            'பேப்பர் வெயிட் அல்லது மோதிரம் மாட்டும் ஸ்டாண்டாகப் பயன்படும்!'
          ],
          english: [
            'Glue the metal screw base into a flat bottle cap so it stands upright.',
            'Draw a simple line-art face or paint matte cream/sage.',
            'Use as a quirky paperweight or jewelry stand.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 15,
        difficulty: 'med',
        savings: 220,
        title: { tanglish: 'Hanging Air-Plant / Money Plant Globe', tamil: 'தொங்கும் மணி பிளாண்ட் குளோப்', english: 'Mini Propagation Planter' },
        materials: {
          tanglish: ['Plastic LED bulb dome (remove circuit safely)', 'Thin wire / jute twine', 'Water & money plant cutting'],
          tamil: ['LED பல்பு டோம்', 'கயிறு / கம்பி', 'தண்ணீர் & மணி பிளாண்ட்'],
          english: ['Popped-off plastic LED dome', 'Twine', 'Small cutting & pebbles']
        },
        steps: {
          tanglish: [
            'Plastic LED dome-a twist/pry panni safely remove pannunga (drop inner circuit to e-waste).',
            'Clean dome ulla pebbles + konjam water + money plant stem podunga.',
            'Base collar-la twine tie panni window near hang pannunga — ₹220 boutique planter!'
          ],
          tamil: [
            'LED பல்பின் பிளாஸ்டிக் மூடியை கவனமாகத் திறந்து உள்ளே உள்ள எலக்ட்ரானிக்ஸை e-waste-ல் போடவும்.',
            'வெளிப்பகுதியில் சிறிய கற்கள், தண்ணீர் மற்றும் மணி பிளாண்ட் தண்டு வைக்கவும்.',
            'கயிறு கட்டி ஜன்னல் அருகே தொங்கவிடலாம்!'
          ],
          english: [
            'Twist off the plastic diffuser dome and recycle the internal LED board at e-waste.',
            'Clean the hollow dome, add decorative pebbles, water, and a pothos cutting.',
            'Wrap twine around the rim and hang beside a sunlit window.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 320,
        title: { tanglish: 'Fairy-Light Warm Night Lamp', tamil: 'நைட் லாம்ப் டெக்கர்', english: 'Warm Fairy-Light Accent Orb' },
        materials: {
          tanglish: ['Frosted LED dome', 'Cheap ₹50 battery fairy string', 'Wooden/cardboard ring base'],
          tamil: ['LED டோம்', 'பேட்டரி ஃபேரி லைட்', 'கார்ட்போர்டு அடித்தளம்'],
          english: ['Frosted plastic LED dome', 'Battery micro fairy lights', 'Ring base']
        },
        steps: {
          tanglish: [
            'Hollow plastic dome ulla battery fairy lights coil pannunga.',
            'Battery pack base ring-la hide pannunga.',
            'On panna frosted dome soft warm moon lamp glow tharum!'
          ],
          tamil: [
            'காலியான பல்பு டோம் உள்ளே ஃபேரி லைட்ஸ் சுற்றி வைக்கவும்.',
            'பேட்டரி பாக்ஸை அடிப்பகுதியில் மறைக்கவும்.',
            'ஆன் செய்தால் மிருதுவான நிலவு போல நைட் லாம்ப் ஒளிரும்!'
          ],
          english: [
            'Tuck coiled micro fairy lights inside the frosted diffuser dome.',
            'Seat the tiny battery box inside a cardboard ring collar.',
            'Switch on for a warm, dreamy bedside ambient globe.'
          ]
        }
      }
    ]
  },
  {
    id: 'glass_jar',
    emoji: '🫙',
    category: 'Glass',
    keywords: ['jar', 'glass', 'pickle', 'oorugai', 'jam', 'honey', 'coffee jar', 'bru', 'nescafe', 'mason', 'ஊறுகாய்', 'கண்ணாடி'],
    name: { tanglish: 'Oorugai / Jam Glass Jar', tamil: 'ஊறுகாய் / ஜாம் கண்ணாடி பாட்டில்', english: 'Glass Pickle / Jam Jar' },
    kuppaiScore: 5,
    potentialScore: 99,
    weightKg: 0.3,
    maxSavings: 400,
    roasts: {
      tanglish: [
        'Indha jar-a 7 thadava soap pottu kazhuvinaalum innum mango oorugai smell varudha?',
        'Coffee jar-la idhu vara coffee thaan illa — milagai thool illa elakkai thaan irukkum!',
        'Plastic dabba vida glass jar 100x class — idhu straight Pinterest material!'
      ],
      tamil: [
        'ஏழு தடவை கழுவினாலும் இன்னும் மாங்காய் ஊறுகாய் வாசனை போகுலையா?',
        'இது பாக்க வேஸ்ட்டா இருந்தாலும் பிளாஸ்டிக் டப்பாவை விட 100 மடங்கு தரமானது!',
        'கொஞ்சம் சுத்தம் பண்ணினா ₹400 பிரீமியம் ஸ்டோரேஜ் ஜார் ரெடி.'
      ],
      english: [
        'Washed six times, still faintly smells like spicy mango pickle.',
        'Honestly, glass jars are basically free Pinterest decor in disguise.',
        'Upgrade this once and you’ll never buy overpriced storage canisters again.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 5,
        difficulty: 'easy',
        savings: 140,
        title: { tanglish: 'Smell-Free Spice & Dry Fruit Jar', tamil: 'வாசனையற்ற மசாலா & நட்ஸ் ஜார்', english: 'Odor-Free Pantry Canister' },
        materials: {
          tanglish: ['Glass jar', 'Warm water + baking soda + lemon', 'Chalk/paper label'],
          tamil: ['கண்ணாடி ஜார்', 'சூடு நீர் + பேக்கிங் சோடா + எலுமிச்சை', 'லேபிள்'],
          english: ['Glass jar', 'Warm water, baking soda & vinegar/lemon', 'Minimal label']
        },
        steps: {
          tanglish: [
            'Warm soapy water + 1 tsp baking soda pottu overnight soak panna sticker & oorugai smell vanish!',
            'Lid-la solid matte paint coat or black tape strip ottunga.',
            'Badam, oats, coffee, spices airtight-ah store pannunga.'
          ],
          tamil: [
            'சூடு தண்ணீரில் பேக்கிங் சோடா போட்டு ஊற வைத்தால் ஊறுகாய் வாசனை மற்றும் ஸ்டிக்கர் எளிதில் போகும்.',
            'நன்றாக உலர்த்தி லேபிள் ஒட்டி நட்ஸ், ஓட்ஸ், காபி தூள் சேமிக்கலாம்.'
          ],
          english: [
            'Soak in warm soapy water with baking soda (rub glue residue with a drop of cooking oil).',
            'Dry completely and label neatly.',
            'Store oats, roasted nuts, spices, or tea leaves airtight.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 240,
        title: { tanglish: 'Overnight Oats / Cold Coffee Tumbler', tamil: 'கோல்ட் காபி / ஓட்ஸ் ஜார்', english: 'Overnight Oats or Cold Coffee Jar' },
        materials: {
          tanglish: ['Wide-mouth jar', 'Tight lid', 'Metal straw (optional)'],
          tamil: ['அகல வாய் ஜார்', 'இறுக்கமான மூடி'],
          english: ['Clean wide-mouth jar', 'Tight lid', 'Steel straw (optional)']
        },
        steps: {
          tanglish: [
            'Cafe-la ₹250 kuduthu glass jar-la cold coffee kudikkaradhukku badhila veetlaye ready!',
            'Coffee, milk, ice podu lid close panni shake pannu — instant foam cold coffee!',
            'Overnight oats & chia pudding prep panna ideal portion size.'
          ],
          tamil: [
            'கஃபேல ₹250 கொடுக்குற கோல்ட் காபியை வீட்லயே இந்த ஜார்ல கலக்கி குடிக்கலாம்!',
            'காபி, பால், ஐஸ் போட்டு மூடி குலுக்கினால் சூப்பர் ஃபோம் காபி ரெடி.'
          ],
          english: [
            'Add instant coffee, chilled milk, sweetener, and ice—shake hard for café foam.',
            'Also ideal for grab-and-go overnight oats or infused lemon water.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 20,
        difficulty: 'med',
        savings: 400,
        title: { tanglish: 'Cozy Lantern / Desk Herb Terrarium', tamil: 'விளக்கு கூண்டு / டெஸ்க் செடி ஜார்', english: 'Twine Lantern or Mini Terrarium' },
        materials: {
          tanglish: ['Clear jar', 'Pebbles + charcoal + moss/soil', 'OR jute twine + tealight candle'],
          tamil: ['கண்ணாடி ஜார்', 'கற்கள், மண், சின்ன செடி அல்லது மெழுகுவர்த்தி'],
          english: ['Clear jar', 'Pebbles, soil & tiny fern (or tealight + twine)']
        },
        steps: {
          tanglish: [
            'Terrarium: Bottom pebbles → tiny charcoal layer → potting soil → mini fern/succulent.',
            'Lantern: Neck-la jute rope wrap panni inside battery tealight vechha balcony aesthetic vibe!',
            'Gift-ah kooda kudukkalaam — nobody believes it was oorugai bottle!'
          ],
          tamil: [
            'அடியில் சிறிய கற்கள், மண் இட்டு சின்ன செடி நடவும் (டெராரியம்).',
            'அல்லது கழுத்தில் சணல் கயிறு கட்டி உள்ளே LED டீ-லைட் வைத்தால் அழகான பால்கனி லேண்டர்ன்!'
          ],
          english: [
            'Layer 2 cm pebbles, a pinch of charcoal, damp soil, and a tiny moss/fern clipping.',
            'Or wrap jute twine around the rim and place a battery tealight inside for balcony lighting.'
          ]
        }
      }
    ]
  },
  {
    id: 'old_slipper',
    emoji: '🩴',
    category: 'Rubber',
    keywords: ['slipper', 'chappal', 'flip flop', 'sandal', 'footwear', 'shoe', 'rubber', 'செருப்பு', 'சப்பல்'],
    name: { tanglish: 'Worn-Out Rubber Chappal', tamil: 'பழைய ரப்பர் செருப்பு', english: 'Old Rubber Flip-Flop' },
    kuppaiScore: 10,
    potentialScore: 76,
    weightKg: 0.2,
    maxSavings: 180,
    roasts: {
      tanglish: [
        'Indha chappal-la ethana thadava “Amma Weapon” role nadichirukku bro? Oscar kudukkalame!',
        'Strap cut aana udane thooki podadha — idha kooda house hero aakkalaam!',
        'Sole flat aana enna, cushion power innum strong-ah irukku.'
      ],
      tamil: [
        'இந்த செருப்பு எத்தனை தடவை “அம்மா ஆயுதம்” ரோல் நடிச்சிருக்கு தெரியுமா?',
        'வார் அறுந்து போனாலும் இந்த ரப்பர் சோல் ரொம்பவே யூஸ்புல்!',
        'சின்னதா வெட்டினா வீட்ல இருக்குற மேஜை நாற்காலி கீறல் விழாம காக்கும்.'
      ],
      english: [
        'This flip-flop has seen more hallway sprints than a track star.',
        'The strap retired early, but that spongy rubber sole still has hustle.',
        'Clean it well and turn it into silent furniture protectors.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 5,
        difficulty: 'easy',
        savings: 120,
        title: { tanglish: 'Anti-Scratch Chair & Table Foot Pads', tamil: 'நாற்காலி & மேஜை கால் ரப்பர் பேட்', english: 'Silent Furniture Floor Pads' },
        materials: {
          tanglish: ['Clean sole', 'Scissors', 'Strong glue / double-sided tape'],
          tamil: ['சுத்தமான செருப்பு அடிப்பகுதி', 'கத்திரிக்கோல்', 'பசை'],
          english: ['Clean rubber sole', 'Scissors', 'Strong adhesive']
        },
        steps: {
          tanglish: [
            'Strap remove panni sole-a soap pottu clean wash & dry pannunga.',
            'Chair leg size-ku circles/squares cut pannunga.',
            'Bottom-la glue panni stuck pannunga — zero floor scratches & midnight dragging sound!'
          ],
          tamil: [
            'வாரை எடுத்துவிட்டு அடிப்பகுதியை சோப்பு போட்டு சுத்தமாகக் கழுவி உலர்த்தவும்.',
            'நாற்காலி கால் அளவிற்கு வட்டமாக வெட்டி ஒட்டுங்கள்.',
            'தரையில் கீறல் மற்றும் சத்தம் வராமல் தடுக்கும்!'
          ],
          english: [
            'Wash the sole thoroughly and cut off broken straps.',
            'Trace and cut circles matching your chair or bed frame legs.',
            'Glue underneath to stop floor scratches and screeching noises.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Sturdy Door Stopper Wedge', tamil: 'கதவு நழுவாமல் தடுக்கும் ஸ்டாப்பர்', english: 'Heavy-Grip Door Stopper' },
        materials: {
          tanglish: ['Thick sole section', 'Cutter', 'Rope loop (optional)'],
          tamil: ['தடிமனான ரப்பர் பகுதி', 'கட்டர்'],
          english: ['Thick heel end of sole', 'Utility knife']
        },
        steps: {
          tanglish: [
            'Heel end-la angled wedge slice cut pannunga (one side thick, one thin).',
            'Door bottom gap-la slide pannunga — kaathu adicha door slam aagadhu!'
          ],
          tamil: [
            'குதிகால் பகுதியை ஒரு பக்கம் தடிமனாகவும் மறுபக்கம் மெல்லியதாகவும் வெட்டவும்.',
            'கதவு அடியில் வைத்தால் காற்றில் கதவு அடித்துக் கொள்ளாது!'
          ],
          english: [
            'Trim the thickest heel section into a slight wedge shape.',
            'Slide under any rattling door for an instant slip-free bumper.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'med',
        savings: 180,
        title: { tanglish: 'Hand-Cut Eco Stamps for Craft / Kids', tamil: 'குழந்தைகளுக்கான ரப்பர் ஸ்டாம்ப்', english: 'DIY Printmaking Stamps' },
        materials: {
          tanglish: ['Flat foam sole piece', 'Pen & cutter', 'Ink pad / acrylic paint'],
          tamil: ['தட்டையான ரப்பர் துண்டு', 'பேனா, கட்டர்', 'பெயிண்ட் / இங்க்'],
          english: ['Flat foam section', 'Pen & craft blade', 'Paint or ink pad']
        },
        steps: {
          tanglish: [
            'Flat rubber piece-la leaf/star/letter shape draw pannunga.',
            'Outer background lightly trim panni raised pattern உருவாக்குங்க.',
            'Paint dip panni gift wrap, canvas tote bag, kids notebook decorate pannunga!'
          ],
          tamil: [
            'இலை, நட்சத்திரம் போன்ற வடிவத்தை வரைந்து பின்புறத்தை லேசாக வெட்டவும்.',
            'பெயிண்ட்டில் தொட்டு கிஃப்ட் பேப்பர், துணிப்பைகளில் டிசைன் அச்சிடலாம்!'
          ],
          english: [
            'Sketch a simple leaf or geometric icon onto the smooth rubber foam.',
            'Carefully trim away 2 mm around the shape so it stands raised.',
            'Stamp custom wrapping paper, cotton totes, or greeting cards.'
          ]
        }
      }
    ]
  },
  {
    id: 'cracked_mug',
    emoji: '☕',
    category: 'Ceramic',
    keywords: ['mug', 'cup', 'coffee mug', 'tea cup', 'handle broken', 'ceramic', 'broken cup', 'கப்', 'மக்', 'டீ கப்'],
    name: { tanglish: 'Cracked / Broken-Handle Mug', tamil: 'கைப்பிடி உடைந்த கப் / மக்', english: 'Chipped / Broken-Handle Mug' },
    kuppaiScore: 7,
    potentialScore: 90,
    weightKg: 0.3,
    maxSavings: 300,
    roasts: {
      tanglish: [
        'Handle pona udane heart-um break aaiducha? Adhu unga favourite chai mug thane?',
        'Inime idhula hot tea kudikkadha (lip cut risk!), aana desk-la boss-ah vaazhum!',
        'Oru pen stand vaanga ₹200 waste pannadha — indha mug already ready!'
      ],
      tamil: [
        'கைப்பிடி உடைஞ்ச உடனே மனசும் உடைஞ்சு போச்சா? அது உங்க ஃபேவரைட் டீ கப் தானே!',
        'இனிமே இதுல சூடு டீ குடிக்க வேண்டாம் — மேஜையில் சூப்பர் பென் ஸ்டாண்டா மாத்தலாம்!'
      ],
      english: [
        'Retiring a beloved coffee mug hurts—especially when it survived four jobs with you.',
        'Unsafe for hot chai now, elite for desk organization forever.'
      ]
    },
    safety: {
      tanglish: 'Sharp ceramic broken stubs-la light sandpaper / masking tape pottu cover pannunga. Drinking use pannadha!',
      tamil: 'உடைந்த கூர்மையான பகுதியை டேப் கொண்டு மறைக்கவும். குடிக்கப் பயன்படுத்த வேண்டாம்.',
      english: 'Sand down or cover sharp handle stubs with tape/air-dry clay. Do not drink from cracked mugs.'
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 160,
        title: { tanglish: 'Desk Pen / Makeup Brush Stand', tamil: 'பேனா / பிரஷ் ஸ்டாண்ட்', english: 'Desk Pen or Brush Caddy' },
        materials: {
          tanglish: ['Clean mug', 'Washi tape or ribbon (broken stub cover)'],
          tamil: ['சுத்தமான மக்', 'டேப் / ரிப்பன்'],
          english: ['Clean mug', 'Washi tape or ribbon']
        },
        steps: {
          tanglish: [
            'Sharp edge area-la fabric/washi tape neat band-ah wrap pannunga.',
            'Broken side wall facing-ah vechu pens, scissors, toothbrush, makeup brush fill pannunga.'
          ],
          tamil: [
            'உடைந்த இடத்தில் டேப் அல்லது ரிப்பன் சுற்றி மறைக்கவும்.',
            'பேனா, கத்திரிக்கோல், பிரஷ்கள் வைக்க பயன்படுத்தலாம்!'
          ],
          english: [
            'Smooth sharp edges and wrap a stylish tape band over any chipped spot.',
            'Turn the damaged side toward the wall and store pens, scissors, or brushes.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 220,
        title: { tanglish: 'Pebble Succulent Planter', tamil: 'சிறிய செடி தொட்டி', english: 'Drainage-Safe Succulent Planter' },
        materials: {
          tanglish: ['Broken mug', 'Small gravel/pebbles', 'Succulent or cactus', 'Soil'],
          tamil: ['உடைந்த மக்', 'சிறிய கற்கள்', 'சிறு செடி / கற்றாழை', 'மண்'],
          english: ['Chipped mug', 'Bottom pebbles', 'Cactus soil & succulent']
        },
        steps: {
          tanglish: [
            'Hole illaatha mug-la drainage-ku bottom 2–3 cm pebbles layer podunga.',
            'Dry soil + succulent/snake plant pup plant pannunga.',
            'Over-water pannaama week-ku once light spray podunga!'
          ],
          tamil: [
            'அடியில் 2-3 செ.மீ சிறு கற்கள் நிரப்பவும் (வேர் அழுகாது).',
            'மண் மற்றும் சின்ன கற்றாழை/மணி பிளாண்ட் நடவும்.'
          ],
          english: [
            'Add a 3 cm bottom layer of pebbles to protect roots since there is no drain hole.',
            'Top with potting mix and a drought-tolerant succulent; water sparingly.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 300,
        title: { tanglish: 'DIY Scented Candle Mug', tamil: 'வாசனை மெழுகுவர்த்தி கப்', english: 'Homemade Scented Candle' },
        materials: {
          tanglish: ['Un-cracked (broken handle only) mug', 'Wax scraps / old candles', 'Cotton wick', 'Drop of essential oil'],
          tamil: ['கீறல் இல்லாத கப்', 'பழைய மெழுகு', 'திரி', 'வாசனை எண்ணெய்'],
          english: ['Handle-less mug (no inner cracks)', 'Old candle wax', 'Cotton wick', 'Essential oil']
        },
        steps: {
          tanglish: [
            'Pazhaya half-burnt candles melt panni essential oil/vanilla drop add pannunga.',
            'Center-la wick hold panni melted wax pour pannunga; 3 hours cool aagattum.',
            '₹300 café-style candle ready!'
          ],
          tamil: [
            'பழைய மீதமான மெழுகை உருக்கி சிறிது வாசனை எண்ணெய் சேர்க்கவும்.',
            'நடுவில் திரி நிறுத்தி மெழுகை ஊற்றி 3 மணி நேரம் ஆற விடவும்!'
          ],
          english: [
            'Melt leftover candle stubs in a double-boiler and stir in a few drops of essential oil.',
            'Anchor a wick inside the dry mug, pour wax slowly, and cure for 3 hours.'
          ]
        }
      }
    ]
  },
  {
    id: 'newspaper',
    emoji: '📰',
    category: 'Paper',
    keywords: ['newspaper', 'paper', 'magazine', 'old paper', 'raddi', 'sheets', 'செய்தித்தாள்', 'பேப்பர்'],
    name: { tanglish: 'Old Newspaper Stack', tamil: 'பழைய செய்தித்தாள்', english: 'Old Newspaper Stack' },
    kuppaiScore: 6,
    potentialScore: 92,
    weightKg: 1.0,
    maxSavings: 220,
    roasts: {
      tanglish: [
        'Raddi kaarar vandha ₹15 kudupaaru — aana namma idha ₹200 value-ku use pannalaam!',
        'Unga veetla glass clean pannum podhum, vada oil absorb pannum podhum idhu dhaan VIP.',
        'Actual news palasaayiruchu, aana utility brand new!'
      ],
      tamil: [
        'பழைய பேப்பர் போட்டா ₹15 தான் கிடைக்கும் — ஆனா இதை ₹200 மதிப்புக்கு பயன்படுத்தலாம்!',
        'கண்ணாடி துடைக்கிறதுல இருந்து கிஃப்ட் பேக்கிங் வரைக்கும் இது சூப்பர்!'
      ],
      english: [
        'Yesterday’s headlines are today’s best household multi-tool.',
        'Worth pennies at the scrap yard, worth way more in your kitchen and closet.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 90,
        title: { tanglish: 'Streak-Free Mirror & Shoe Odor Fix', tamil: 'கண்ணாடி சுத்தம் & ஷூ வாசனை நீக்கி', english: 'Streak-Free Glass & Shoe Deodorizer' },
        materials: {
          tanglish: ['2 crumpled newspaper pages', 'Water/vinegar spray'],
          tamil: ['2 செய்தித்தாள்', 'தண்ணீர் / வினிகர்'],
          english: ['Crumpled newspaper sheets', 'Glass spray']
        },
        steps: {
          tanglish: [
            'Mirror/window-la spray adichu crumpled newspaper vechu wipe panna zero lint shine!',
            'Wet or smelly shoes ulla tight newspaper balls overnight vechha moisture & smell gone!'
          ],
          tamil: [
            'கண்ணாடியில் தண்ணீர் தெளித்து சுருட்டிய பேப்பரால் துடைத்தால் பளபளப்பாகும்.',
            'ஈரமான ஷூ உள்ளே பேப்பர் உருண்டை வைத்தால் ஈரமும் வாசனையும் நீங்கும்!'
          ],
          english: [
            'Buff mirrors and windows with crumpled newsprint for zero-streak shine.',
            'Stuff tight paper balls into damp shoes overnight to absorb odor and moisture.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Biodegradable Seed Starter Pots', tamil: 'விதை முளைக்கும் பேப்பர் தொட்டி', english: 'Folded Origami Seedling Pots' },
        materials: {
          tanglish: ['Newspaper strips', 'Small glass cup (mold)', 'Soil & seeds'],
          tamil: ['செய்தித்தாள்', 'சிறிய டம்ளர்', 'மண் & விதைகள்'],
          english: ['Newspaper strips', 'Small glass tumbler', 'Soil & seeds']
        },
        steps: {
          tanglish: [
            'Strip-a tumbler around roll panni bottom fold in pannunga.',
            'Cup veliya edutha sturdy eco pot ready — soil & coriander/chili seeds podunga.',
            'Sapling valandha udane pot-oda mannu-la plant pannalaam (natural compost!).'
          ],
          tamil: [
            'டம்ளரைச் சுற்றி பேப்பரை மடித்து அடிப்பகுதியை அழுத்தி மூடவும்.',
            'மண் மற்றும் கொத்தமல்லி/மிளகாய் விதை போட்டு செடி வளர்க்கலாம்.'
          ],
          english: [
            'Wrap strips around a glass, fold the bottom tightly, and slip the cup out.',
            'Fill with soil and seeds; transplant the entire pot directly into soil later.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 20,
        difficulty: 'med',
        savings: 220,
        title: { tanglish: 'Aesthetic Vintage Gift Bags & Wrap', tamil: 'அழகான கிஃப்ட் பேக்', english: 'Minimalist Vintage Gift Bags' },
        materials: {
          tanglish: ['2 thick newspaper sheets', 'Glue stick', 'Jute twine/ribbon', 'Small cardboard base strip'],
          tamil: ['2 செய்தித்தாள்', 'பசை', 'சணல் கயிறு', 'அட்டை துண்டு'],
          english: ['Double newsprint sheets', 'Glue', 'Twine handles', 'Cardboard base insert']
        },
        steps: {
          tanglish: [
            'Double sheet-a bag shape fold panni bottom-la cardboard rectangle glue pannunga.',
            'Punch 2 holes at top, twine handles knot podunga.',
            'Brown aesthetic ribbon tie panna ₹150 boutique gift bag look!'
          ],
          tamil: [
            'பேப்பரை இரட்டையாக மடித்து பை வடிவில் ஒட்டி, அடியில் அட்டை துண்டு வைக்கவும்.',
            'மேலே துளை போட்டு சணல் கயிறு கட்டினால் பிரீமியம் கிஃப்ட் பேக் ரெடி!'
          ],
          english: [
            'Fold double-layered pages into a flat pouch, reinforce the bottom with cardboard.',
            'Punch top holes and knot twine handles for chic zero-cost gift bags.'
          ]
        }
      }
    ]
  },
  {
    id: 'shampoo_bottle',
    emoji: '🧴',
    category: 'Plastic',
    keywords: ['shampoo', 'lotion', 'conditioner', 'pump', 'handwash', 'soap bottle', 'ஷாம்பூ', 'பாட்டில்'],
    name: { tanglish: 'Empty Shampoo / Lotion Bottle', tamil: 'காலி ஷாம்பூ பாட்டில்', english: 'Empty Shampoo / Lotion Bottle' },
    kuppaiScore: 7,
    potentialScore: 91,
    weightKg: 0.12,
    maxSavings: 260,
    roasts: {
      tanglish: [
        'Bathroom-la irukkura indha bottle-la 14 thadava thanni oothi shake pannirukka thane?',
        'Inime squeeze panna onnum varaadhu bro — let it retire into something genuinely genius!',
        'Thick HDPE plastic — ordinary water bottle vida 5x solid.'
      ],
      tamil: [
        'இந்த பாட்டில்ல 10 தடவை தண்ணி ஊத்தி குலுக்கி யூஸ் பண்ணியிருப்பீங்கனு தெரியும்!',
        'இதைக் கட் பண்ணி செமையா சார்ஜிங் ஸ்டாண்ட் செய்யலாம்.'
      ],
      english: [
        'We know you already added water three times trying to unlock bonus shampoo.',
        'Thick matte plastic makes this way stronger than flimsy soda bottles.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 5,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Hanging Wall Phone Charging Pocket', tamil: 'போன் சார்ஜிங் ஹோல்டர்', english: 'Plug-In Wall Charging Dock' },
        materials: {
          tanglish: ['Flat shampoo bottle', 'Marker & scissors'],
          tamil: ['தட்டையான ஷாம்பூ பாட்டில்', 'மார்க்கர், கத்திரிக்கோல்'],
          english: ['Flat shampoo/lotion bottle', 'Marker & scissors']
        },
        steps: {
          tanglish: [
            'Front lower half pocket-ah vechu back wall tall-ah curve cut pannunga.',
            'Back tall flap-la charger plug pin size square cut pannunga.',
            'Socket-la plug insert panna phone safe-ah bottle pocket-la ukkandhirukkum!'
          ],
          tamil: [
            'முன்பக்கம் தாழ்வாகவும், பின்பக்கம் உயரமாகவும் வளைத்து வெட்டவும்.',
            'பின்பக்கத்தில் சார்ஜர் பிளக் நுழையும் அளவிற்கு சதுர துளை போடவும்.',
            'பிளக்கில் மாட்டினால் போன் பாதுகாப்பாக சார்ஜ் ஆகும்!'
          ],
          english: [
            'Cut a low front scoop and leave a tall back flap.',
            'Trace and cut a plug-sized hole in the back flap.',
            'Hang directly behind your charger plug so the phone rests safely off the floor.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 8,
        difficulty: 'easy',
        savings: 180,
        title: { tanglish: 'Sink Sponge & Scrubber Caddy', tamil: 'பாத்திரம் தேய்க்கும் ஸ்பாஞ்ச் ஹோல்டர்', english: 'Sink Sponge & Brush Holder' },
        materials: {
          tanglish: ['Empty wide bottle', 'Nail for drain holes'],
          tamil: ['பாட்டில்', 'துளை போட ஆணி'],
          english: ['Wide empty bottle', 'Scissors & small nail']
        },
        steps: {
          tanglish: [
            'Bottom 10 cm cup-ah cut panni base-la 4 drain holes podunga.',
            'Dish soap bottle pakkathula sponge, scrubber & brush neat-ah dry aagum.'
          ],
          tamil: [
            'கீழ் பகுதியை 10 செ.மீ அளவிற்கு வெட்டி அடியில் நீர் வடிய 4 துளை போடவும்.',
            'ஸ்பாஞ்ச் மற்றும் பிரஷ் வைக்க சுத்தமான ஹோல்டர் ரெடி.'
          ],
          english: [
            'Trim to a 10 cm cup and add 4 drain holes along the bottom.',
            'Keeps wet sponges and dish brushes dry instead of soggy on the counter.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'med',
        savings: 260,
        title: { tanglish: 'Refillable Dish/Handwash Pump Dispenser', tamil: 'மீண்டும் நிரப்பும் சோப் டிஸ்பென்சர்', english: 'Minimalist Refill Dispenser' },
        materials: {
          tanglish: ['Pump bottle', 'Warm water + oil (label removal)', 'Waterproof minimalist label'],
          tamil: ['பம்ப் பாட்டில்', 'லேபிள் நீக்க வெந்நீர் & எண்ணெய்'],
          english: ['Good pump bottle', 'Cooking oil to dissolve glue', 'Minimal sticker']
        },
        steps: {
          tanglish: [
            'Label peel panni stickiness cooking oil vechu rub pannunga — clean blank matte bottle!',
            'Kitchen dish liquid / floor cleaner refill panni pump use pannunga.',
            'Refill pouches buy panna year-ku 70% plastic & money save aagum.'
          ],
          tamil: [
            'ஸ்டிக்கரை உரித்து சமையல் எண்ணெயால் பசை நீக்கினால் சுத்தமான பாட்டில் கிடைக்கும்.',
            'ரீஃபில் பாக்கெட் வாங்கி நிரப்பிப் பயன்படுத்தினால் பணமும் பிளாஸ்டிக்கும் சேமிப்பு!'
          ],
          english: [
            'Strip labels and rub sticky residue off with a dab of oil and soap.',
            'Add a clean minimalist label and refill with bulk dish/hand soap pouches.'
          ]
        }
      }
    ]
  },
  {
    id: 'old_tshirt',
    emoji: '👕',
    category: 'Textile',
    keywords: ['tshirt', 't-shirt', 'shirt', 'banian', 'cotton', 'cloth', 'rag', 'dress', 'டீசர்ட்', 'சட்டை'],
    name: { tanglish: 'Faded / Old T-Shirt', tamil: 'பழைய / நிறம் போன டீ-ஷர்ட்', english: 'Old / Faded T-Shirt' },
    kuppaiScore: 6,
    potentialScore: 95,
    weightKg: 0.25,
    maxSavings: 380,
    roasts: {
      tanglish: [
        'Every Indian veetla oru T-shirt journey: Outing → Home wear → Night wear → Holika → Bike thodaikra thuni!',
        'Hold on bro — thodaikra thuni aagurathukku munnadi idha super tote bag aakkalam!',
        'Zero sewing machine required!'
      ],
      tamil: [
        'ஒரு டீ-ஷர்ட் வாழ்க்கை: வெளியில போட → வீட்ல போட → நைட் டிரஸ் → கடைசியா வண்டி துடைக்க!',
        'வண்டி துடைக்குற துணியா மாறுறதுக்கு முன்னாடி இதை சூப்பர் பையா மாத்தலாம்.'
      ],
      english: [
        'The classic lifecycle: going-out tee → gym tee → sleep tee → bike-cleaning rag.',
        'Intercept it before the rag stage and make a surprisingly stylish no-sew tote.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 100,
        title: { tanglish: 'Microfiber Hair-Dry Wrap / Dust Cloths', tamil: 'முடி உலர்த்தும் டவல் / டஸ்டிங் துணி', english: 'Zero-Frizz Hair Towel & Dusting Cloth' },
        materials: {
          tanglish: ['Clean cotton T-shirt', 'Scissors'],
          tamil: ['சுத்தமான காட்டன் டீ-ஷர்ட்', 'கத்திரிக்கோல்'],
          english: ['Soft cotton tee', 'Scissors']
        },
        steps: {
          tanglish: [
            'Regular rough towel badhila soft cotton tee use panni hair dry panna frizz 50% kammi!',
            'Small squares cut panni electronics/TV/specs clean panna lint-free cloths!'
          ],
          tamil: [
            'சாதாரண டவலுக்கு பதிலாக காட்டன் டீ-ஷர்ட்டால் தலை துவட்டினால் முடி சிக்கு குறையும்.',
            'சிறிய துண்டுகளாக வெட்டி டிவி, லேப்டாப் துடைக்கப் பயன்படுத்தலாம்!'
          ],
          english: [
            'Use a soft cotton tee body to gently wrap wet hair—reduces frizz and breakage.',
            'Cut sleeves into lint-free cloths for screens, bikes, and furniture.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'easy',
        savings: 250,
        title: { tanglish: 'No-Sew Fringe Grocery Tote Bag', tamil: 'தையலில்லா ஷாப்பிங் பை', english: '10-Minute No-Sew Tote Bag' },
        materials: {
          tanglish: ['Old T-shirt', 'Sharp scissors'],
          tamil: ['பழைய டீ-ஷர்ட்', 'கத்திரிக்கோல்'],
          english: ['Crew-neck T-shirt', 'Sharp fabric scissors']
        },
        steps: {
          tanglish: [
            'Both sleeves & wide neckline scoop cut pannunga (handles ready!).',
            'Bottom hem-la 7cm deep vertical fringe strips cut pannunga (front + back together).',
            'Every front+back strip pair tight double-knot podunga — zero needle, super strong bag!'
          ],
          tamil: [
            'இரு கைகளையும் கழுத்து பகுதியையும் அகலமாக வெட்டுங்கள் (கைப்பிடி ரெடி!).',
            'கீழ் ஓரத்தை 7 செ.மீ ஆழத்திற்கு வரிசையாக வெட்டுங்கள்.',
            'முன்பின் துண்டுகளை சேர்த்து இறுக்கமாக முடிச்சு போட்டால் தையலில்லா பை ரெடி!'
          ],
          english: [
            'Cut off both sleeves and scoop a wider neck opening to form handles.',
            'Slice 7 cm vertical fringe strips along the bottom hem through both layers.',
            'Double-knot each front/back pair tightly—no sewing needed!'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 20,
        difficulty: 'med',
        savings: 380,
        title: { tanglish: 'Stretchy Headbands / Plant Hanger Yarn', tamil: 'ஹேர்பேண்ட் / செடி தொங்கும் கயிறு', english: 'T-Shirt Yarn Macramé Plant Hanger' },
        materials: {
          tanglish: ['T-shirt lower torso', 'Scissors'],
          tamil: ['டீ-ஷர்ட் கீழ் பகுதி', 'கத்திரிக்கோல்'],
          english: ['Lower cotton tee tube', 'Scissors']
        },
        steps: {
          tanglish: [
            'Fabric-a 2.5cm loops/spiral strip-ah cut panni tug pannunga — instant soft yarn roll!',
            '4–8 long strips knot panni macramé balcony pot hanger pannunga.',
            'Bonus: Single wide loop works as comfy workout headband!'
          ],
          tamil: [
            'டீ-ஷர்ட்டை நீளமான பட்டைகளாக வெட்டி இழுத்தால் மென்மையான கயிறு போல சுருளும்.',
            'அதைக் கொண்டு அழகான பால்கனி செடி தொங்கும் மேக்ரமே செய்யலாம்!'
          ],
          english: [
            'Cut the body into long 2.5 cm strips and stretch firmly—they curl into soft jersey yarn.',
            'Tie simple alternating square knots to cradle a balcony pot.'
          ]
        }
      }
    ]
  },
  {
    id: 'egg_carton',
    emoji: '🥚',
    category: 'Paper',
    keywords: ['egg', 'carton', 'tray', 'muttai', 'முட்டை', 'டிரே'],
    name: { tanglish: 'Egg Carton / Muttai Tray', tamil: 'முட்டை டிரே / கார்டன்', english: 'Egg Carton / Tray' },
    kuppaiScore: 8,
    potentialScore: 82,
    weightKg: 0.08,
    maxSavings: 180,
    roasts: {
      tanglish: [
        'Gym bro-va neenga? Veetla egg tray tower build pannura level stock irukku pola!',
        'Sunday omelette mudinju pona udane tray-a thooki podadha — garden & drawer king idhu!'
      ],
      tamil: [
        'உங்க வீட்ல டெய்லி ஆம்லெட் போடுறதால முட்டை டிரே குவியலா இருக்கு போல!',
        'இதைத் தூக்கிப் போடாம விதை முளைக்க வைக்கவோ, டிராயர் ஆர்கனைசராகவோ பயன்படுத்தலாம்!'
      ],
      english: [
        'Somebody takes their Sunday omelette and protein goals seriously.',
        'Those molded pockets are basically tiny ready-made organizers.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 80,
        title: { tanglish: 'Screws, Nails & Earring Sorting Tray', tamil: 'ஆணி, ஸ்க்ரூ & கம்மல் தட்டு', english: 'Hardware & Jewelry Divider Tray' },
        materials: {
          tanglish: ['Dry clean egg carton'],
          tamil: ['சுத்தமான உலர்ந்த முட்டை டிரே'],
          english: ['Clean dry egg carton']
        },
        steps: {
          tanglish: [
            'Drawer-la place pannunga — buttons, SIM pins, safety pins, small screws neatly separate aagum!',
            'Repair work pannumbodhu loose screws tholaiyama pocket-la vechukkalaam.'
          ],
          tamil: [
            'டிராயருக்குள் வைத்தால் ஆணி, ஸ்க்ரூ, பட்டன், சேஃப்டி பின் தனித்தனியாக வைக்கலாம்!'
          ],
          english: [
            'Drop inside a utility drawer to sort screws, washers, buttons, coins, or earrings instantly.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 8,
        difficulty: 'easy',
        savings: 140,
        title: { tanglish: 'Zero-Cost Seed Germination Tray', tamil: 'விதை முளைப்பு தட்டு', english: 'Biodegradable Seed Starter' },
        materials: {
          tanglish: ['Paper egg carton', 'Soil & seeds (coriander/chili/tulsi)', 'Plate underneath'],
          tamil: ['அட்டை முட்டை டிரே', 'மண், விதை', 'அடியில் ஒரு தட்டு'],
          english: ['Paper pulp carton', 'Soil & herb seeds', 'Waterproof tray underneath']
        },
        steps: {
          tanglish: [
            'Each cup-la small drain poke panni soil + 2 seeds podunga.',
            'Daily water mist pannunga — sprouts vandha udane single cup tear panni direct-ah big pot-la plant pannunga!'
          ],
          tamil: [
            'ஒவ்வொரு குழியிலும் மண் மற்றும் விதை போட்டு லேசாக நீர் தெளிக்கவும்.',
            'முளை வந்தவுடன் அந்தக் குழியை மட்டும் கிழித்து பெரிய தொட்டியில் நேரடியாக நடலாம்!'
          ],
          english: [
            'Fill each pulp cup with soil, add seeds, and place on a plate to catch water.',
            'Once sprouted, snip individual cups apart and plant directly into soil.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'easy',
        savings: 180,
        title: { tanglish: 'Kids Paint Palette & Sorting Toy', tamil: 'குழந்தைகள் வண்ணத் தட்டு', english: 'Washable Craft Paint Palette' },
        materials: {
          tanglish: ['Clean paper/plastic carton', 'Poster/acrylic paints'],
          tamil: ['சுத்தமான முட்டை டிரே', 'வண்ணப் பெயிண்ட்'],
          english: ['Clean egg tray', 'Poster or acrylic paints']
        },
        steps: {
          tanglish: [
            'Plastic tray-a mini color mixing cups-ah use pannunga — separate wells so zero mud colors!',
            'Paper tray-la craft mudinju pona zero-wash cleanup.'
          ],
          tamil: [
            'ஒவ்வொரு குழியிலும் தனித்தனி வண்ண பெயிண்ட் ஊற்றி ஓவியம் வரைய பயன்படுத்தலாம்!'
          ],
          english: [
            'Pour different paint colors into individual wells—deep pockets prevent messy mixing and easy cleanup.'
          ]
        }
      }
    ]
  },
  {
    id: 'toothbrush',
    emoji: '🪥',
    category: 'Plastic',
    keywords: ['toothbrush', 'brush', 'old brush', 'bristle', 'பிரஷ்', 'டூத்பிரஷ்'],
    name: { tanglish: 'Old Toothbrush', tamil: 'பழைய டூத்பிரஷ்', english: 'Old Toothbrush' },
    kuppaiScore: 9,
    potentialScore: 86,
    weightKg: 0.03,
    maxSavings: 160,
    roasts: {
      tanglish: [
        'Indha bristles paatha corona lockdown-la irundhu use pannura maadhiri irukku bro!',
        'Palku dhaan dangerous — aana keyboard, shoe, & mixer corner-ku idhu superhero!'
      ],
      tamil: [
        'பற்கள் கதறி அழ ஆரம்பிச்சிருக்கும்… இந்த பிரஷ் இனிமே சுத்தம் பண்ணத்தான் உதவும்!',
        'கீபோர்டு, ஷூ ஓரங்கள், மிக்ஸி இடுக்கு சுத்தம் பண்ண இதுக்கு ஈடு இணை இல்லை.'
      ],
      english: [
        'Those bristles are pointing in 14 different zip codes. Retire it from your mouth immediately.',
        'Its second life as the ultimate precision cleaning tool starts now.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 100,
        title: { tanglish: 'Pro Detail Cleaning Brush', tamil: 'துல்லிய சுத்தப்படுத்தும் பிரஷ்', english: 'Precision Cleaning Tool' },
        materials: {
          tanglish: ['Old brush (boiled water sanitize)', 'Dish soap / toothpaste'],
          tamil: ['பழைய பிரஷ் (வெந்நீரில் கழுவவும்)'],
          english: ['Sanitized old toothbrush']
        },
        steps: {
          tanglish: [
            'Boiling hot water-la 2 mins dip panni clean pannunga.',
            'Handle-a permanent marker-la “CLEANING ONLY” mark podunga (don’t mix up!).',
            'Keyboard keys, bathroom tap grout, jewelry, & white sneaker edges scrub pannunga!'
          ],
          tamil: [
            'வெந்நீரில் 2 நிமிடம் முக்கி சுத்தம் செய்து “CLEANING ONLY” என குறிக்கவும்.',
            'கீபோர்டு, குழாய் ஓரங்கள், ஷூ வெள்ளை ஓரம், நகை இடுக்கு சுத்தம் செய்ய சூப்பர்!'
          ],
          english: [
            'Sanitize in hot water and mark the handle clearly so nobody mistakes it!',
            'Scrub tap corners, white sneaker soles, laptop vents, and intricate jewelry.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 5,
        difficulty: 'easy',
        savings: 120,
        title: { tanglish: '90° Bent Bottle & Corner Scrubber', tamil: 'வளைத்த மூலை ஸ்க்ரப்பர்', english: 'Bent-Neck Corner Scrubber' },
        materials: {
          tanglish: ['Old brush', 'Warm/hot water cup'],
          tamil: ['பழைய பிரஷ்', 'சூடு நீர்'],
          english: ['Old brush', 'Mug of very hot water']
        },
        steps: {
          tanglish: [
            'Brush head-ku keela neck area-a 1 minute hot water-la soften pannunga.',
            'Gently 90° angle bend panni hold pannunga cool aagura varaikkum.',
            'Mixer lid groove, sink rim & window tracks super easy reach!'
          ],
          tamil: [
            'பிரஷின் கழுத்துப் பகுதியை வெந்நீரில் 1 நிமிடம் ஊற வைத்து 90° வளைக்கவும்.',
            'மிக்ஸி மூடி, ஜன்னல் தண்டவாளம் போன்ற இடங்களை எளிதில் தேய்க்கலாம்.'
          ],
          english: [
            'Dip just the neck below the bristles in very hot water for 60 seconds.',
            'Bend cleanly to 90° and let cool—reaches tight sink rims and tracks effortlessly.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 10,
        difficulty: 'easy',
        savings: 160,
        title: { tanglish: 'Splatter Art Texture Brush', tamil: 'ஸ்பிளாட்டர் ஓவிய பிரஷ்', english: 'Galaxy Splatter Art Brush' },
        materials: {
          tanglish: ['Dry old toothbrush', 'Watered-down acrylic paint', 'Paper/notebook cover'],
          tamil: ['உலர்ந்த பிரஷ்', 'வண்ண பெயிண்ட்', 'நோட்டு கவர்'],
          english: ['Dry brush', 'Slightly thinned paint', 'Notebook/cardstock']
        },
        steps: {
          tanglish: [
            'White/pastel paint tip-la dip panni thumb-la bristles flick pannunga.',
            'Dark blue/black notebook cover-la realistic star galaxy sky instant-ah ready!'
          ],
          tamil: [
            'வெள்ளை பெயிண்டில் தொட்டு கட்டைவிரலால் தெளித்தால் அழகான நட்சத்திர வானம் போல ஓவியம் வரும்!'
          ],
          english: [
            'Flick thinned white paint off the bristles with your thumb over dark paper for crisp galaxy stars.'
          ]
        }
      }
    ]
  },
  {
    id: 'broken_bucket',
    emoji: '🪣',
    category: 'Plastic',
    keywords: ['bucket', 'tub', 'mug bucket', 'broken bucket', 'cracked bucket', 'mug', 'பக்கெட்', 'டப்'],
    name: { tanglish: 'Cracked Plastic Bucket', tamil: 'உடைந்த பிளாஸ்டிக் பக்கெட்', english: 'Cracked Plastic Bucket' },
    kuppaiScore: 9,
    potentialScore: 93,
    weightKg: 0.65,
    maxSavings: 500,
    roasts: {
      tanglish: [
        'Bottom-la crack vandha udane idhu water bucket illa — bathroom-la mood swing showpiece!',
        'Namma idha zero-leak grow bag illa heavy-duty dustbin-ah promote pannalaam!'
      ],
      tamil: [
        'ஓட்டை விழுந்த பக்கெட் தண்ணி பிடிக்க உதவாது — ஆனா செடி வளர்க்க இதைவிட சிறந்த தொட்டி இல்லை!',
        'தண்ணி வடிய ஓட்டை போட வேண்டிய வேலையையும் மிச்சப்படுத்திடுச்சு!'
      ],
      english: [
        'A leaky bucket is just a plant pot that already figured out drainage.',
        'Upgrade it from bathroom tragedy to balcony garden MVP.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 220,
        title: { tanglish: 'Dry Trash / Laundry Sorting Bin', tamil: 'உலர் குப்பை / துணி கூடை', english: 'Dry Waste or Laundry Bin' },
        materials: {
          tanglish: ['Cracked bucket', 'Bin liner bag (optional)'],
          tamil: ['உடைந்த பக்கெட்', 'பை (விருப்பம்)'],
          english: ['Clean cracked bucket', 'Optional liner']
        },
        steps: {
          tanglish: [
            'Dry wash panni bedroom/study corner-la dry paper waste, recyclable bottles, or dirty socks bin-ah use pannunga.',
            'Handle strong irundha carry panna romba easy!'
          ],
          tamil: [
            'சுத்தமாக துடைத்து உலர் குப்பை, பிளாஸ்டிக் பாட்டில் அல்லது அழுக்கு துணி சேமிக்க பயன்படுத்தவும்.'
          ],
          english: [
            'Use dry indoors for recyclables, paper waste, toys, or gym gear—free heavy-duty bin.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 15,
        difficulty: 'easy',
        savings: 350,
        title: { tanglish: 'Big Terrace Tomato / Hibiscus Grow Pot', tamil: 'மொட்டை மாடி செடி தொட்டி', english: 'Large Balcony Veggie Planter' },
        materials: {
          tanglish: ['Cracked bucket', 'Few extra drain holes + gravel', 'Soil & compost', 'Tomato/curry leaf/hibiscus plant'],
          tamil: ['உடைந்த பக்கெட்', 'கற்கள், மண், உரம்', 'தக்காளி / கறிவேப்பிலை / செம்பருத்தி'],
          english: ['Cracked bucket', 'Gravel & soil', 'Tomato, chili or herb plant']
        },
        steps: {
          tanglish: [
            'Crack edge-a tape or cloth wrap panni widen aagadha maadhiri stop pannunga.',
            'Bottom-la pebbles layer panni soil + compost fill pannunga.',
            '₹350 big nursery pot look-oda home-grown vegetables!'
          ],
          tamil: [
            'விரிசல் பெரிதாகாமல் இருக்க வெளிப்பக்கம் டேப் ஒட்டி, அடியில் கற்கள் போடவும்.',
            'மண், உரம் நிரப்பி தக்காளி/மிளகாய்/கறிவேப்பிலை செடி நட்டால் சூப்பர் அறுவடை!'
          ],
          english: [
            'Add a bottom pebble layer over the crack (built-in drainage!), fill with rich potting mix, and grow tomatoes, chilies, or curry leaves.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 500,
        title: { tanglish: 'Home Kitchen Compost Bin', tamil: 'வீட்டு உரம் தயாரிக்கும் பின்', english: 'Balcony Compost Tumbler Bin' },
        materials: {
          tanglish: ['Bucket + lid (optional plate)', 'Dry leaves + kitchen veg peels', 'Extra air holes on sides'],
          tamil: ['பக்கெட் + மூடி', 'காய்ந்த இலைகள் + காய்கறி கழிவு'],
          english: ['Bucket + cover', 'Dry leaves & veggie scraps']
        },
        steps: {
          tanglish: [
            'Side-la 6–8 small air holes podunga (oxygen for fast compost).',
            'Layer dry leaves/cardboard scraps + wet veggie peels weekly.',
            '45–60 days-la free black gold organic fertilizer ready!'
          ],
          tamil: [
            'பக்கவாட்டில் காற்றோட்டத்திற்கு 6-8 துளைகள் போடவும்.',
            'காய்ந்த இலை, காய்கறி தோல் என அடுக்காக போட்டு மூடி வைக்கவும்.',
            '45 நாட்களில் செடிகளுக்கு இலவச இயற்கை உரம் ரெடி!'
          ],
          english: [
            'Poke small aeration holes along the sides.',
            'Alternate dry shredded cardboard/leaves with kitchen veggie scraps; stir weekly for rich homemade compost.'
          ]
        }
      }
    ]
  },
  {
    id: 'old_keyboard',
    emoji: '⌨️',
    category: 'E-Waste',
    keywords: ['keyboard', 'cd', 'dvd', 'mouse', 'keys', 'tech', 'computer', 'laptop', 'கீபோர்டு', 'சிடி'],
    name: { tanglish: 'Dead Keyboard / Old CD', tamil: 'பழுதான கீபோர்டு / பழைய CD', english: 'Dead Keyboard / Old CD' },
    kuppaiScore: 9,
    potentialScore: 89,
    weightKg: 0.45,
    maxSavings: 340,
    roasts: {
      tanglish: [
        'Spacebar & Enter button evlo kova patturukku nu paathale theriyudhu bro!',
        'CD paatha 2005 MP3 song collection nyabagam varudhu. Indha nostalgia-va cool craft aakuvom!'
      ],
      tamil: [
        'இந்த கீபோர்டு உங்க கோபத்தை ரொம்பவே தாங்கிருக்கு போல! இனிமே அதை ஆர்ட் பீஸா மாத்தலாம்!'
      ],
      english: [
        'That worn-out Enter key has witnessed thousands of late-night commits and rage clicks.',
        'Repurpose the iconic keycaps and recycle the circuit board responsibly!'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 5,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Custom Initial Keycap Magnets / Keychain', tamil: 'எழுத்து கீகேப் காந்தம் / கீசெயின்', english: 'Retro Keycap Fridge Magnets' },
        materials: {
          tanglish: ['Popped-off keycaps', 'Mini magnets / keyring', 'Super glue'],
          tamil: ['கீபோர்டு எழுத்து பட்டன்கள்', 'சிறிய காந்தம்', 'பசை'],
          english: ['Popped keycaps', 'Tiny magnets', 'Strong glue']
        },
        steps: {
          tanglish: [
            'Old keys gently pop out & soap wash pannunga.',
            'Back-la tiny magnet glue panna geeky fridge magnets (spell your name or “CHAI”!).',
            'Remaining PCB safe-ah e-waste center-la handover pannunga.'
          ],
          tamil: [
            'பழைய எழுத்து பட்டன்களை கவனமாக எடுத்து கழுவவும்.',
            'பின்பக்கம் சின்ன காந்தம் ஒட்டி ஃப்ரிட்ஜில் உங்க பெயரை எழுதலாம்!'
          ],
          english: [
            'Pop off clean keycaps, wash well, and glue small magnets behind them to spell names or funny notes on your fridge.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 15,
        difficulty: 'med',
        savings: 220,
        title: { tanglish: 'Shiny Mosaic Tea Coasters (Old CD)', tamil: 'பளபளக்கும் டீ கோஸ்டர் (CD)', english: 'Reflective Coasters (Old CD/Keys)' },
        materials: {
          tanglish: ['Old CDs (or flat keyboard back)', 'Felt/cloth circle bottom', 'Craft glue'],
          tamil: ['பழைய CD', 'துணி வட்டம்', 'பசை'],
          english: ['Old CDs', 'Bottom cloth/cork circle', 'Craft glue']
        },
        steps: {
          tanglish: [
            'CD bottom side-la soft cloth glue pannunga so table scratch aagadhu.',
            'Top shiny/painted side-la hot chai/coffee cup place pannunga — retro desk vibe!'
          ],
          tamil: [
            'CD-யின் ஒரு பக்கத்தில் மெல்லிய துணி ஒட்டி டீ கோஸ்டராகப் பயன்படுத்தலாம்!'
          ],
          english: [
            'Glue fabric or cork underneath old CDs so they protect your desk while serving as retro coasters.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 340,
        title: { tanglish: 'DIY Geek Wall Art / Key Nameplate', tamil: 'பெயர் பலகை / டெஸ்க் ஆர்ட்', english: 'Framed Initial Nameplate' },
        materials: {
          tanglish: ['Keycaps spelling your name/desk motto', 'Cardboard backing + frame', 'Glue'],
          tamil: ['பெயர் எழுத்து கீகேப்ஸ்', 'அட்டை + ஃபிரேம்', 'பசை'],
          english: ['Selected keycaps', 'Cardstock & frame', 'Strong glue']
        },
        steps: {
          tanglish: [
            '“CTRL + ALT + CHAI” or your name keys arrange pannunga.',
            'Matte cardstock board-la straight align panni glue podunga.',
            'Desk/room wall-la hang panna instant tech-lover decor!'
          ],
          tamil: [
            'உங்க பெயர் அல்லது “CTRL + ALT + CHAI” போன்ற வாசகத்தை அட்டைப் பலகையில் ஒட்டி ஃபிரேம் போடலாம்!'
          ],
          english: [
            'Arrange keys to spell a motto like “CTRL + ALT + CHAI” or your name on matte cardstock, glue down, and frame for your desk.'
          ]
        }
      }
    ]
  },
  {
    id: 'paper_cup',
    emoji: '🥤',
    category: 'Paper',
    keywords: ['paper cup', 'coffee cup', 'disposable', 'cup', 'tea cup', 'glass cup', 'டீ கப்'],
    name: { tanglish: 'Disposable Paper / Tea Cup', tamil: 'பேப்பர் டீ கப்', english: 'Disposable Paper Cup' },
    kuppaiScore: 8,
    potentialScore: 78,
    weightKg: 0.02,
    maxSavings: 120,
    roasts: {
      tanglish: [
        'Innaiki office tea break count evlo bro? Indha cup oru witness!',
        'Oru 5 mins chai-ku 20 mins plastic lining waste — next time steel tumbler ok, ippo idha smart-ah use pannalam!'
      ],
      tamil: [
        'இன்னைக்கு ஆபீஸ்ல எத்தனை டீ குடிச்சீங்க? இந்த கப் சாட்சி சொல்லுது!',
        'தூக்கிப் போடுறதுக்கு பதிலா சின்ன பொருட்கள் வைக்க பயன்படுத்தலாம்.'
      ],
      english: [
        'A 5-minute chai break shouldn’t turn into instant clutter. Let’s give this cup an encore.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 60,
        title: { tanglish: 'Instant Desk Clip & Coin Cup', tamil: 'கிளிப் & சில்லறை கப்', english: 'Paperclip & Coin Cup' },
        materials: {
          tanglish: ['Dry clean paper cup'],
          tamil: ['உலர்ந்த பேப்பர் கப்'],
          english: ['Dry rinsed cup']
        },
        steps: {
          tanglish: [
            'Rinse & dry thoroughly; wrap with tape if floppy.',
            'Hold rubber bands, safety pins, hair ties, coins, or small snacks on your desk.'
          ],
          tamil: [
            'நன்றாக கழுவி உலர்த்தி சில்லறை காசுகள், ரப்பர் பேண்ட், கிளிப்புகள் வைக்கப் பயன்படுத்தவும்.'
          ],
          english: [
            'Rinse, dry, and drop spare coins, hair ties, or paperclips inside.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 8,
        difficulty: 'easy',
        savings: 90,
        title: { tanglish: 'DIY Mini Speaker Amplifier', tamil: 'போன் மினி ஸ்பீக்கர் ஆம்ப்', english: 'Acoustic Phone Amplifier' },
        materials: {
          tanglish: ['2 dry paper cups', '1 cardboard toilet-paper roll', 'Scissors'],
          tamil: ['2 பேப்பர் கப்', '1 அட்டை ரோல்', 'கத்திரிக்கோல்'],
          english: ['2 dry paper cups', '1 cardboard tube', 'Scissors']
        },
        steps: {
          tanglish: [
            'Tube top-la unga phone bottom speaker fit aagura rectangle slot cut pannunga.',
            'Both tube ends-ku side-facing circle cut panni cups attach pannunga.',
            'Music play panni slot-la phone vechha zero-battery stereo boost!'
          ],
          tamil: [
            'அட்டை ரோலில் போன் நுழையும் அளவு வெட்டி, இரு பக்கமும் பேப்பர் கப்பை பொருத்தினால் பேட்டரி இல்லா ஸ்பீக்கர் ரெடி!'
          ],
          english: [
            'Cut a phone-width slot in a cardboard tube, fit a paper cup onto each end pointing forward, and play music for instant passive amplification.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 12,
        difficulty: 'easy',
        savings: 120,
        title: { tanglish: 'String Cup Lantern / Party Decor', tamil: 'அலங்கார விளக்கு சரம்', english: 'Cup Garland / Mini Seed Cup' },
        materials: {
          tanglish: ['Clean cups', 'Pattern paper wrap', 'Fairy light string'],
          tamil: ['பேப்பர் கப்புகள்', 'கலர் பேப்பர்', 'சிறிய லைட் சரம்'],
          english: ['Clean cups', 'Wrapping paper', 'LED fairy lights']
        },
        steps: {
          tanglish: [
            'Cup bottom-la tiny X-cut panni warm LED bulb push pannunga.',
            'Outer wrap colorful paper — cozy evening balcony string lamp!'
          ],
          tamil: [
            'அடியில் சின்ன துளை போட்டு LED சர விளக்கு சொருகினால் அழகான பார்ட்டி விளக்கு ரெடி!'
          ],
          english: [
            'Snip a tiny X in each cup base, pop in cool LED fairy lights, and wrap in patterned paper for soft lanterns.'
          ]
        }
      }
    ]
  },
  {
    id: 'shoe_box',
    emoji: '👟',
    category: 'Paper',
    keywords: ['shoe box', 'shoebox', 'sneaker box', 'box lid', 'ஷூ பாக்ஸ்'],
    name: { tanglish: 'Shoe Box', tamil: 'ஷூ பாக்ஸ்', english: 'Shoe Box' },
    kuppaiScore: 6,
    potentialScore: 95,
    weightKg: 0.3,
    maxSavings: 400,
    roasts: {
      tanglish: [
        'Sneaker-a vida indha box dhaan romba pristine condition-la irukku bro!',
        'Unga veetla documents, warranty cards, secret snacks hide panna number-1 bank locker idhu!'
      ],
      tamil: [
        'ஷூவை விட இந்த பாக்ஸ் புதுசா இருக்கு போல! இதை சூப்பர் ஆர்கனைசரா மாத்தலாம்.'
      ],
      english: [
        'The shoes got scuffed in week one, yet the box still looks brand new.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Warranty & Document Vault', tamil: 'பில் & ஆவணப் பெட்டி', english: 'Important Papers & Receipt Box' },
        materials: {
          tanglish: ['Shoe box + lid', 'Envelope dividers'],
          tamil: ['ஷூ பாக்ஸ் + மூடி', 'கவர்கள்'],
          english: ['Shoe box + lid', 'Envelopes or sticky labels']
        },
        steps: {
          tanglish: [
            'Envelopes-la Warranty, Bills, Medical, Bike papers label panni upright stack pannunga.',
            'Emergency time-la 2 seconds-la edukkalaam!'
          ],
          tamil: [
            'பில், வாரண்டி கார்டு, வண்டி ஆவணங்களை தனித்தனி கவர்களில் அடுக்கி வையுங்கள்.'
          ],
          english: [
            'Label envelopes for warranties, manuals, and receipts and stand them vertically inside.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 12,
        difficulty: 'easy',
        savings: 260,
        title: { tanglish: 'Tidy Power-Strip Hider', tamil: 'வயர் & பிளக் பாக்ஸ்', english: 'Clean Extension-Board Hider' },
        materials: {
          tanglish: ['Shoe box', 'Scissors', 'Marker'],
          tamil: ['ஷூ பாக்ஸ்', 'கத்திரிக்கோல்'],
          english: ['Shoe box', 'Scissors']
        },
        steps: {
          tanglish: [
            'Side-la main cable slot + front-la 3 charger notches cut pannunga.',
            'Power strip ulla vechu lid close pannunga — kids & dust-safe desk!'
          ],
          tamil: [
            'பக்கவாட்டில் வயர் வர வெட்டு போட்டு எக்ஸ்டென்ஷன் பாக்ஸை உள்ளே வைத்து மூடவும்.'
          ],
          english: [
            'Cut a side notch for the main cord and front slots for device cables, drop the power strip inside, and close the lid.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 400,
        title: { tanglish: 'Mini Phone Cinema Projector / Wall Shelf', tamil: 'சிறிய சுவர் ஷெல்ஃப்', english: 'Stylish Closet Drawer Organizer' },
        materials: {
          tanglish: ['Shoe box', 'Decorative wrap paper', 'Inner divider strips'],
          tamil: ['ஷூ பாக்ஸ்', 'அலங்கார பேப்பர்', 'அட்டை பிரிப்பான்கள்'],
          english: ['Shoe box', 'Contact paper', 'Cardboard divider strips']
        },
        steps: {
          tanglish: [
            'Box lid base-ku keela glue panni rigid frame உருவாக்குங்க.',
            'Inner grid slots vechu innerwear, socks, belts, or makeup neat-ah separate pannunga.',
            'Wrapped lid extra clean look tharum!'
          ],
          tamil: [
            'அலங்கார பேப்பர் ஒட்டி உள்ளே அட்டை பிரிப்பான்கள் வைத்தால் சாக்ஸ், பெல்ட், மேக்கப் அடுக்க சூப்பரா இருக்கும்!'
          ],
          english: [
            'Cover in crisp contact paper and add slotted inner cardboard dividers for socks, accessories, or stationery.'
          ]
        }
      }
    ]
  },
  {
    id: 'coconut_shell',
    emoji: '🥥',
    category: 'Natural',
    keywords: ['coconut', 'shell', 'thengai', 'kodai', 'dega', 'தேங்காய்', 'ஓடு'],
    name: { tanglish: 'Coconut Shell (Thengai Odu)', tamil: 'தேங்காய் ஓடு', english: 'Coconut Shell' },
    kuppaiScore: 5,
    potentialScore: 97,
    weightKg: 0.15,
    maxSavings: 450,
    roasts: {
      tanglish: [
        'Sambar-ku thengai arachaachu — indha shell online-la ₹499 “Organic Artisan Bowl” nu vikkudhu bro!',
        'Namma Tamil Nadu-oda OG eco material idhu!'
      ],
      tamil: [
        'இதைத் தூக்கிப் போடறீங்களா? இதே தேங்காய் ஓட்டை ஆன்லைன்ல ₹499 “ஆர்கானிக் பவுல்”னு விக்குறாங்க!',
        'கொஞ்சம் தேய்ச்சு பாலிஷ் பண்ணினா செம கிஃப்ட் ஐட்டம்!'
      ],
      english: [
        'You just cracked open something boutique stores sell online for ₹499 as “artisan bowls”.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 5,
        difficulty: 'easy',
        savings: 150,
        title: { tanglish: 'Desk Key & Coin Bowl', tamil: 'சாவி & சில்லறை கிண்ணம்', english: 'Natural Key & Ring Bowl' },
        materials: {
          tanglish: ['Clean coconut half', 'Small bottle-cap ring base (balance-ku)'],
          tamil: ['சுத்தமான தேங்காய் ஓடு', 'மூடி அடித்தளம்'],
          english: ['Clean half shell', 'Ring base (or jute coil)']
        },
        steps: {
          tanglish: [
            'Scrape & sun-dry cleanly.',
            'Glue a flat ring under the curve so it sits steady at your front door for keys & coins.'
          ],
          tamil: [
            'உள்ளே சுத்தம் செய்து வெயிலில் காய வைத்து, அடியில் சின்ன ரிங் ஒட்டி சாவி வைக்க பயன்படுத்தவும்.'
          ],
          english: [
            'Scrape clean, dry in the sun, and set on a small coiled rope ring to hold keys or rings.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 20,
        difficulty: 'med',
        savings: 350,
        title: { tanglish: 'Polished Artisan Smoothie / Snack Bowl', tamil: 'பாலிஷ் செய்த இயற்கை பவுல்', english: 'Polished Artisan Serving Bowl' },
        materials: {
          tanglish: ['Half shell', 'Coarse + fine sandpaper', '1 tsp coconut oil'],
          tamil: ['தேங்காய் ஓடு', 'சாண்ட் பேப்பர்', 'தேங்காய் எண்ணெய்'],
          english: ['Half shell', 'Medium & fine sandpaper', 'Food-safe coconut oil']
        },
        steps: {
          tanglish: [
            'Outer fibres sandpaper vechu smooth-ah rub pannunga.',
            'Food-safe coconut oil rub panni dry panna mirror-gloss dark wood finish!',
            'Cold desserts, dry fruits, & salads serve panna mass look.'
          ],
          tamil: [
            'வெளிப்புற நார்களை சாண்ட் பேப்பரால் வழுவழுப்பாக்கி தேங்காய் எண்ணெய் தேய்த்தால் அழகான மர பவுல் போல மின்னும்!'
          ],
          english: [
            'Sand away coarse outer fibers until silky smooth, wipe clean, and buff with coconut oil for a deep natural luster.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 450,
        title: { tanglish: 'Hanging Coconut Bird Feeder / Planter', tamil: 'தொங்கும் தேங்காய் செடி / பறவை கூண்டு', english: 'Hanging Shell Planter' },
        materials: {
          tanglish: ['Cleaned shell', '3 small holes at rim', 'Jute twine', 'Soil & trailing plant / seeds'],
          tamil: ['ஓடு', 'சணல் கயிறு', 'மண் & சிறு செடி / தானியம்'],
          english: ['Cleaned shell', 'Jute twine', 'Succulent/trailing plant or birdseed']
        },
        steps: {
          tanglish: [
            'Rim around 3 even holes pottu twine hanger tie pannunga.',
            'Money plant / succulent or birdseed fill panni tree/balcony-la hang pannunga!'
          ],
          tamil: [
            'விளிம்பில் 3 துளை போட்டு சணல் கயிறு கட்டி செடி அல்லது பறவை தானியம் நிரப்பி தொங்கவிடவும்!'
          ],
          english: [
            'Drill 3 small rim holes, tie balanced twine cords, and hang on your balcony with a trailing plant or birdseed.'
          ]
        }
      }
    ]
  },
  {
    id: 'milk_cover',
    emoji: '🥛',
    category: 'Plastic',
    keywords: ['milk', 'aavin', 'packet', 'cover', 'pouch', 'bag', 'plastic bag', 'பால் கவர்', 'பாலிதீன்'],
    name: { tanglish: 'Empty Milk Cover / Pouch', tamil: 'காலி பால் கவர்', english: 'Empty Milk / Oil Pouch' },
    kuppaiScore: 9,
    potentialScore: 80,
    weightKg: 0.02,
    maxSavings: 150,
    roasts: {
      tanglish: [
        'Corner triangle cut panni tholaiyadha? Idha clean-ah wash panni vecha romba useful!',
        'Plastic pouch thooki podama smart-ah use panna earth romba happy!'
      ],
      tamil: [
        'கட் பண்ணின மூலை துண்டை எங்கயோ தொலைச்சிட்டீங்க தானே? சுத்தமா கழுவினால் இது நல்ல க்ரோ-பேக் ஆகும்!'
      ],
      english: [
        'Cut cleanly along the top (no floating mini corner triangles!) and it becomes an awesome seedling pouch.'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 60,
        title: { tanglish: 'Leak-Free Piping / Icing / Batter Cone', tamil: 'மாவு / ஐசிங் பிழியும் கோன்', english: 'DIY Batter or Icing Piping Bag' },
        materials: {
          tanglish: ['Washed & dried thick pouch'],
          tamil: ['சுத்தமாக கழுவி உலர்த்திய கவர்'],
          english: ['Clean thick pouch']
        },
        steps: {
          tanglish: [
            'Thoroughly soap wash & dry inside-out.',
            'Fill cake frosting, pancake batter, or rangoli paste; snip a tiny bottom corner!'
          ],
          tamil: [
            'நன்றாக கழுவி உலர்த்தி கேக் க்ரீம் அல்லது தோசை மாவு ஊற்றி சின்ன முனை வெட்டி டிசைன் போடலாம்!'
          ],
          english: [
            'Wash well and dry completely, fill with pancake batter or icing, and snip a tiny nozzle corner.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 6,
        difficulty: 'easy',
        savings: 110,
        title: { tanglish: 'Kitchen Grow Bag for Greens & Chilies', tamil: 'கீரை & மிளகாய் வளர்ப்பு பை', english: 'Free Balcony Grow Bags' },
        materials: {
          tanglish: ['Clean milk/oil pouches', 'Nail for tiny bottom holes', 'Potting soil & seeds'],
          tamil: ['சுத்தமான பால் கவர்கள்', 'மண் & விதை'],
          english: ['Clean pouches', 'Drain holes', 'Soil & seeds']
        },
        steps: {
          tanglish: [
            'Bottom edge-la 4 tiny drain holes poke pannunga.',
            'Top fold panni stand stable aakkunga; soil + palak/coriander/chili plant pannunga.'
          ],
          tamil: [
            'அடியில் 4 சிறு துளை போட்டு, மண் நிரப்பி கீரை, மிளகாய், துளசி வளர்க்கலாம்!'
          ],
          english: [
            'Poke 4 drainage holes at the base, fold the top rim outward for stability, and grow greens or chilies.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'med',
        savings: 150,
        title: { tanglish: 'Eco-Brick (Stuff Dry Wrappers Inside Bottle)', tamil: 'ஈகோ-பிரிக் (பிளாஸ்டிக் சேமிப்பு)', english: 'Community Eco-Brick Builder' },
        materials: {
          tanglish: ['Clean dry pouches/wrappers', '1 plastic bottle', 'Wooden stick'],
          tamil: ['உலர்ந்த கவர்கள்', '1 பிளாஸ்டிக் பாட்டில்', 'மர குச்சி'],
          english: ['Clean dry wrappers', 'Plastic bottle', 'Long stick']
        },
        steps: {
          tanglish: [
            'All clean dry pouches & snack wrappers thin strips cut panni empty bottle ulla tightly pack pannunga.',
            'Solid rock-hard brick aana udane garden border / stool base / recycling drive-ku use pannalaam!'
          ],
          tamil: [
            'கழுவி உலர்த்திய கவர்களை பாட்டிலுக்குள் இறுக்கமாக அடைத்தால் உறுதியான ஈகோ-பிரிக் ரெடி!'
          ],
          english: [
            'Cut clean dry plastic film into strips and pack tightly inside a dry PET bottle with a stick to keep microplastics out of landfills.'
          ]
        }
      }
    ]
  },
  {
    id: 'broken_spoon',
    emoji: '🥄',
    category: 'Kitchen',
    keywords: ['spoon', 'fork', 'utensil', 'steel', 'ladle', 'broken spoon', 'ஸ்பூன்', 'கரண்டி'],
    name: { tanglish: 'Bent / Spare Old Spoon', tamil: 'வளைந்த / பழைய ஸ்பூன்', english: 'Spare / Bent Metal Spoon' },
    kuppaiScore: 6,
    potentialScore: 87,
    weightKg: 0.05,
    maxSavings: 200,
    roasts: {
      tanglish: [
        'Frozen ice cream edukkumbodhu bend aana legendary warrior spoon idhu thane?',
        'Indha spoon-oda retirement life romba bright-ah irukku!'
      ],
      tamil: [
        'கெட்டியான ஐஸ்கிரீம் எடுக்கும்போது வளைஞ்சு போன ஸ்பூன் தானே இது?'
      ],
      english: [
        'Lost a brave battle against rock-hard freezer ice cream, didn’t it?'
      ]
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 2,
        difficulty: 'easy',
        savings: 70,
        title: { tanglish: 'Mini Garden Soil Trowel & Plant Marker', tamil: 'செடி மண் தோண்டும் கரண்டி', english: 'Succulent Soil Scoop' },
        materials: {
          tanglish: ['Old spoon', 'Permanent marker (optional)'],
          tamil: ['பழைய ஸ்பூன்'],
          english: ['Old spoon']
        },
        steps: {
          tanglish: [
            'Small indoor pots soil scoop & repot panna best precision tool.',
            'Handle flat-ah hammer panni plant name write panna cute garden label!'
          ],
          tamil: [
            'சிறிய செடி தொட்டிகளில் மண் கிளறவும், உரம் போடவும் இது சூப்பர் டூல்.'
          ],
          english: [
            'Use as a tidy soil scoop for indoor pots, or write herb names on the handle to stick into soil.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 10,
        difficulty: 'med',
        savings: 150,
        title: { tanglish: 'Curved Wall Key Hook', tamil: 'சுவர் சாவி கொக்கி', english: 'Upcycled Metal Key Hook' },
        materials: {
          tanglish: ['Bendable spoon', 'Strong mounting tape or small nail'],
          tamil: ['வளையக்கூடிய ஸ்பூன்', 'ஆணி / வலுவான டேப்'],
          english: ['Old metal spoon', 'Pliers', 'Strong mounting adhesive']
        },
        steps: {
          tanglish: [
            'Handle tip upward curve-ah bend pannunga (J-hook shape).',
            'Spoon bowl flat wall-la mount pannunga — instant vintage café key hook!'
          ],
          tamil: [
            'ஸ்பூனின் கைப்பிடியை J-வடிவத்தில் வளைத்து சுவரில் ஒட்டினால் அழகான சாவி கொக்கி ரெடி!'
          ],
          english: [
            'Bend the handle upward into a smooth J-hook and mount the flat bowl onto a wooden board by the door.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 15,
        difficulty: 'med',
        savings: 200,
        title: { tanglish: 'Balcony Chime / Clink Decor', tamil: 'பால்கனி காற்று மணி', english: 'Breeze Wind Chime' },
        materials: {
          tanglish: ['3–5 spare spoons', 'Jute/nylon string', 'Small wooden stick or hoop'],
          tamil: ['3-5 பழைய ஸ்பூன்கள்', 'கயிறு', 'சிறிய வளையம்'],
          english: ['3–5 old spoons', 'Fishing line/twine', 'Twig or bangle hoop']
        },
        steps: {
          tanglish: [
            'Handles top-la tie panni bangle/hoop around hang pannunga.',
            'Center-la heavier spoon vechha breeze adikkum podhu soothing musical sound!'
          ],
          tamil: [
            'வளையத்தில் 3-5 ஸ்பூன்களை கயிறு கட்டித் தொங்கவிட்டால் காற்றில் இனிமையான சத்தம் வரும்!'
          ],
          english: [
            'Suspend spare spoons from a ring or twig at staggered heights so gentle breezes create soft metallic chimes.'
          ]
        }
      }
    ]
  }
];

// Procedural fallback generator for ANY custom item not in the curated 16
window.SG_buildCustomItem = function (rawName) {
  const clean = (rawName || 'Mystery Scrap').trim();
  const title = clean.charAt(0).toUpperCase() + clean.slice(1);
  return {
    id: 'custom_' + clean.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
    emoji: '✨',
    category: 'Custom Scrap',
    isCustom: true,
    keywords: [],
    name: { tanglish: title, tamil: title, english: title },
    kuppaiScore: 7,
    potentialScore: 88,
    weightKg: 0.25,
    maxSavings: 280,
    roasts: {
      tanglish: [
        `“${title}” ah? Idha paatha ScrapGenius lab kooda 2 seconds stun aaiduchu bro!`,
        `Amma indha “${title}” ah veetla paartha question paper maadhiri 10 kelvi kekkum — adhukku munnadi useful thing aakidalaam!`,
        `Oru second kuppai nu nenachen, appuram therinjadhu “${title}” ku hidden superpower irukku!`
      ],
      tamil: [
        `“${title}” அப்டினு காட்டுனதும் எங்க ஆய்வகமே 2 நொடி ஆச்சரியப்பட்டுடுச்சு!`,
        `இதைத் தூக்கிப் போடுறதுக்கு முன்னாடி கொஞ்சம் கற்பனை சேர்த்தா சூப்பர் பயனுள்ள பொருளா மாத்தலாம்!`
      ],
      english: [
        `A “${title}”? Our Department of Jugaad actually paused to admire this curveball.`,
        `Half the neighborhood would toss it; you’re about to turn it into something clever.`
      ]
    },
    safety: {
      tanglish: `Clean & dry pannitu sharp edges/wires irukkaa nu check pannunga. Electrical part irundha unplugged-ah irukkattum!`,
      tamil: `சுத்தம் செய்து கூர்மையான விளிம்புகள் இருக்கிறதா என பார்த்துப் பயன்படுத்தவும்.`,
      english: `Clean and dry first, smooth any sharp edges, and ensure electrical items are unplugged.`
    },
    tiers: [
      {
        tier: 'quick',
        minutes: 3,
        difficulty: 'easy',
        savings: 80,
        title: {
          tanglish: `${title} — Instant Organizer / Holder Hack`,
          tamil: `${title} — உடனடி ஆர்கனைசர்`,
          english: `${title} — Instant Organizer / Prop Hack`
        },
        materials: {
          tanglish: [title, 'Tape or cloth strip', 'Scissors'],
          tamil: [title, 'டேப் / துணி துண்டு'],
          english: [title, 'Tape or rubber band', 'Scissors']
        },
        steps: {
          tanglish: [
            `${title}-a clean dry wipe panni sharp edges tape-la cover pannunga.`,
            'Strong flat base / wall spot choose panni keys, cables, pens, or small accessories organize panna use pannunga.',
            'Daily clutter point-la place panna immediate usefulness!'
          ],
          tamil: [
            `${title}-ஐ சுத்தம் செய்து கூர்மையான இடங்களில் டேப் ஒட்டுங்கள்.`,
            'சாவி, சார்ஜர் வயர் அல்லது சின்ன பொருட்களை ஒழுங்காக வைக்க உடனடியாகப் பயன்படுத்தலாம்!'
          ],
          english: [
            `Clean and dry the ${title}; pad any rough spots with tape.`,
            'Place near your desk, kitchen, or door to hold cables, clips, tools, or small everyday clutter.'
          ]
        }
      },
      {
        tier: 'smart',
        minutes: 15,
        difficulty: 'med',
        savings: 180,
        title: {
          tanglish: `${title} — Custom Desk / Balcony Utility Upgrade`,
          tamil: `${title} — மேஜை / பால்கனி பயன்பாட்டு அப்கிரேட்`,
          english: `${title} — Desk or Balcony Utility Build`
        },
        materials: {
          tanglish: [title, 'Glue or twine', 'Small scrap cardboard/fabric', 'Soil (if hollow)'],
          tamil: [title, 'பசை / சணல் கயிறு', 'துணி அல்லது அட்டை'],
          english: [title, 'Strong glue or twine', 'Scrap fabric/paint', 'Optional pebbles & soil']
        },
        steps: {
          tanglish: [
            `Hollow space irundha pebbles + soil pottu mini planter-ah maathunga; solid frame irundha hook/twine add panni wall organizer aakunga.`,
            'Color mismatch-a hide panna matte paint or jute rope wrap pannunga.',
            'Quick ₹180 custom home accessory ready!'
          ],
          tamil: [
            'உள்ளே இடம் இருந்தால் கற்கள் + மண் போட்டு செடி தொட்டியாக மாற்றலாம்; தட்டையாக இருந்தால் கயிறு கட்டி சுவர் ஹோல்டராக மாற்றலாம்.',
            'சணல் கயிறு அல்லது பெயிண்ட் செய்தால் கடை பொருள் போல அழகாக இருக்கும்!'
          ],
          english: [
            'If hollow, add bottom pebbles and turn into a quirky planter; if flat or sturdy, attach twine or hooks for wall storage.',
            'Unify the look with matte paint, kraft paper, or wrapped twine.'
          ]
        }
      },
      {
        tier: 'mass',
        minutes: 25,
        difficulty: 'med',
        savings: 280,
        title: {
          tanglish: `${title} — Statement Decor / Repair Spare Parts`,
          tamil: `${title} — அலங்கார படைப்பு / உதிரி பாகம்`,
          english: `${title} — Statement Decor or Spare-Part Donor`
        },
        materials: {
          tanglish: [title, 'Paint / rope / fairy light (optional)', 'Glue gun or strong tape'],
          tamil: [title, 'பெயிண்ட் / கயிறு / பசை'],
          english: [title, 'Accent twine/lights', 'Strong adhesive']
        },
        steps: {
          tanglish: [
            'Usable components (screws, straps, lid, flat panel, handle) carefully detach panni spare kit-la store pannunga.',
            'Main body-a clean matte coat + twine/label detail kuduthu shelf/balcony showcase piece-ah upgrade pannunga.',
            'Phase 2 real Vision AI connect panna odane exact custom blueprint kidaikkum!'
          ],
          tamil: [
            'இதில் உள்ள ஸ்க்ரூ, மூடி, ஸ்ட்ராப் போன்ற நல்ல பாகங்களை பிரித்து எதிர்கால ரிப்பேருக்கு சேமியுங்கள்.',
            'முக்கிய பகுதியை பெயிண்ட் செய்து அழகான அலங்கார பொருளாக மாற்றுங்கள்.'
          ],
          english: [
            'Harvest any reusable hardware (straps, lids, magnets, screws) into a repair kit.',
            'Finish the main body with clean paint or twine for a one-of-a-kind shelf piece. (Real Vision AI in Phase 2 will generate hyper-specific blueprints!)'
          ]
        }
      }
    ]
  };
};


;
/* === data-scales.js === */
// ScrapGenius — Full Scale Expansion (Tiny Paper -> Big Items -> Giant Buildings & Spaces)
(function () {
  // Tag existing items with appropriate scale
  const MIDI_IDS = new Set(['broken_bucket', 'old_keyboard', 'old_jeans']);
  if (Array.isArray(window.SG_ITEMS)) {
    window.SG_ITEMS.forEach((item) => {
      if (!item.scale) {
        item.scale = MIDI_IDS.has(item.id) ? 'midi' : 'micro';
      }
      if (!item.impactText) {
        item.impactText = `${item.weightKg} kg`;
      }
      if (!item.savingsLabel) {
        item.savingsLabel = `₹${item.maxSavings}`;
      }
    });
  }

  // Add Tiny Paper + Big Household Items + Giant Abandoned Buildings & Spaces
  const NEW_ITEMS = [
    {
      id: 'scrap_paper',
      scale: 'micro',
      emoji: '📄',
      category: 'Paper',
      impactText: '0.02 kg',
      savingsLabel: '₹120',
      keywords: ['scrap paper', 'torn paper', 'single paper', 'receipt', 'bill', 'note', 'sheet', 'a4', 'notebook', 'paper', 'பேப்பர்', 'காகிதம்'],
      name: { tanglish: 'Scrap / Torn Paper', tamil: 'பழைய / கிழிந்த பேப்பர்', english: 'Scrap / Torn Paper' },
      kuppaiScore: 6,
      potentialScore: 90,
      weightKg: 0.02,
      maxSavings: 120,
      roasts: {
        tanglish: [
          'Oru chinna paper thaan… aana indha oru sheet-la NASA rocket plan-um podalaam, phone stand-um pannalaam!',
          'Back side clean-ah irukku bro — waste paper nu solradhu crime, adhu free sticky-note goldmine!'
        ],
        tamil: [
          'சின்ன கிழிந்த பேப்பர்னு சாதாரணமா நினைக்காதீங்க — பின்பக்கம் இன்னும் வெள்ளையா இருக்கு!',
          'இதை மடிச்சா போதும், 60 வினாடில சூப்பர் யூஸ்புல்லான பொருளா மாறும்!'
        ],
        english: [
          'Half the world crumples a one-sided sheet and forgets the other side is basically a free notebook.',
          'Give it 60 seconds of smart folds and it beats buying plastic desk junk.'
        ]
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 1,
          difficulty: 'easy',
          savings: 40,
          title: { tanglish: '60-Sec Origami Phone Stand / Bookmark', tamil: '1-நிமிட போன் ஸ்டாண்ட் / புக்மார்க்', english: 'Origami Bookmark or Desk Note Pad' },
          materials: { tanglish: ['1 scrap paper sheet'], tamil: ['1 பேப்பர் தாள்'], english: ['1 scrap sheet'] },
          steps: {
            tanglish: [
              'Paper-a quarter pieces-ah neatly cut/fold panni desktop to-do scratchpad ready pannunga.',
              'Corner-la triangular fold panna zero-cost page bookmark ready!'
            ],
            tamil: [
              'நான்கு துண்டுகளாக மடித்து அன்றாட குறிப்பு அட்டையாகவும், மூலை மடிப்பு புக்மார்க்காகவும் பயன்படுத்துங்கள்.'
            ],
            english: [
              'Quarter clean one-sided sheets into a tidy daily desk scratchpad.',
              'Fold a crisp corner pocket bookmark for books or notebooks.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 5,
          difficulty: 'easy',
          savings: 80,
          title: { tanglish: 'Mini Table Dustbin / Peel Box', tamil: 'மேஜை குப்பைப் பெட்டி', english: 'Folded Origami Desk Trash Box' },
          materials: { tanglish: ['1–2 A4 scrap sheets'], tamil: ['1–2 பழைய பேப்பர்'], english: ['1–2 scrap A4 sheets'] },
          steps: {
            tanglish: [
              'Square paper-a classic Japanese origami box-ah fold pannunga (zero glue!).',
              'Peanuts/pencil shavings/desk crumbs collector — full aana udane compost/recycle pannidunga.'
            ],
            tamil: [
              'சதுர பேப்பரை பசை இல்லாமல் ஒரிகாமி பெட்டியாக மடித்து மேஜையில் குட்டி குப்பைப் பெட்டியாக வையுங்கள்!'
            ],
            english: [
              'Fold a glue-free origami tray box to catch pencil shavings, nutshells, or snack wrappers right on your desk.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 20,
          difficulty: 'med',
          savings: 120,
          title: { tanglish: 'Handmade Recycled Seed Paper', tamil: 'விதை கலந்த மறுசுழற்சி பேப்பர்', english: 'DIY Plantable Seed Paper' },
          materials: { tanglish: ['Scrap torn paper', 'Water + blender', 'Small strainer/mesh', 'Tulsi or mustard seeds'], tamil: ['கிழிந்த பேப்பர்', 'தண்ணீர்', 'வடிகட்டி', 'துளசி / கடுகு விதை'], english: ['Torn scrap paper', 'Water & mesh screen', 'Tiny herb seeds'] },
          steps: {
            tanglish: [
              'Paper pieces warm water-la 1 hour soak panni blend/mash panni pulp ready pannunga.',
              'Thin layer-ah mesh cloth-la spread panni flower/tulsi seeds sprinkle pannunga.',
              'Sun-dry panna gift tag ready — receiver mannu-la nadumbodhu chedi valarum!'
            ],
            tamil: [
              'ஊறவைத்து அரைத்த பேப்பர் கூழை வலைத்துணியில் பரப்பி விதை தூவி காயவைத்தால் செடி முளைக்கும் கிஃப்ட் கார்டு ரெடி!'
            ],
            english: [
              'Soak and blend torn scraps into smooth pulp, spread thinly on a mesh cloth, press flower/herb seeds on top, and sun-dry into plantable greeting cards.'
            ]
          }
        }
      ]
    },
    {
      id: 'old_cycle',
      scale: 'midi',
      emoji: '🚲',
      category: 'Vehicle / Metal',
      impactText: '14 kg',
      savingsLabel: '₹3,500',
      keywords: ['cycle', 'bicycle', 'bike', 'rusted cycle', 'tyre', 'wheel', 'pedal', 'scooter', 'சைக்கிள்', 'வண்டி'],
      name: { tanglish: 'Rusted / Old Bicycle', tamil: 'பழைய / துருப்பிடித்த சைக்கிள்', english: 'Old / Rusted Bicycle' },
      kuppaiScore: 8,
      potentialScore: 95,
      weightKg: 14,
      maxSavings: 3500,
      roasts: {
        tanglish: [
          'School days memory-la irundhu balcony-la rust pidikka start pannirukka bro indha cycle!',
          'Chain-ku oil podama kooda idhu oru ₹3,500 vintage café décor piece!'
        ],
        tamil: [
          'பள்ளிப் பருவ நினைவா பால்கனில துருப் பிடிக்குது! ஒரு கோட் பெயிண்ட் அடிச்சா ₹3,500 விண்டேஜ் ஷோபீஸ்!',
          'இல்லனா டியூன்-அப் பண்ணி ஃபிட்னஸ் வண்டியாகவே ஓட்டலாம்!'
        ],
        english: [
          'Currently serving as a very expensive balcony spiderweb holder.',
          'Restore it for daily rides—or turn it into an iconic patio centerpiece.'
        ]
      },
      safety: {
        tanglish: 'Sharp rusted chain/spokes handle pannumbodhu thick gloves podunga. Ride panna brakes & frame cracks mechanic kitta check pannunga.',
        tamil: 'துருப்பிடித்த செயின்/கம்பிகளைத் தொடும்போது கையுறை அணியவும். ஓட்டுவதற்கு முன் பிரேக் சரிபார்க்கவும்.',
        english: 'Wear gloves around rusted spokes/chains. Always verify frame cracks and brakes before riding.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 15,
          difficulty: 'easy',
          savings: 800,
          title: { tanglish: 'Back-to-Life Commute / Errand Tune-Up', tamil: 'மீண்டும் ஓடும் ஃபிட்னஸ் சைக்கிள்', english: 'Budget Restoration & Local Commute' },
          materials: { tanglish: ['WD-40 / kerosene + rag', 'Chain oil', 'Tyre pump', '₹300 local cycle-shop tune'], tamil: ['துரு நீக்கி எண்ணெய்', 'காற்று பம்ப்', 'சிறு சர்வீஸ்'], english: ['Chain lubricant', 'Wire brush', 'Basic pump & tube patch'] },
          steps: {
            tanglish: [
              'Rust scrub panni chain lubricate + tyres air fill pannunga.',
              'Grocery / gym / tea shop rides-ku zero petrol cost daily commute!'
            ],
            tamil: [
              'துருவை சுத்தம் செய்து, செயினில் எண்ணெய் போட்டு, பிரேக் சரிசெய்தால் பெட்ரோல் செலவில்லாத பயணம்!'
            ],
            english: [
              'Brush loose rust, lube chain, inspect brake pads, and pump tires to cut short-trip fuel costs.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 25,
          difficulty: 'med',
          savings: 1800,
          title: { tanglish: 'Vintage Balcony / Garden Flower Stand', tamil: 'விண்டேஜ் தோட்ட செடி ஸ்டாண்ட்', english: 'Vintage Garden Planter Bike' },
          materials: { tanglish: ['Matte spray paint (pastel/teal)', 'Wire front basket + seat pot', 'Money plant / bougainvillea'], tamil: ['பாஸ்டல் பெயிண்ட்', 'கூடை & பூந்தொட்டி', 'கொடி செடி'], english: ['Exterior spray paint', 'Wicker basket & trailing plants'] },
          steps: {
            tanglish: [
              'Frame clean panni single bright matte coat spray pannunga (teal/cream/terracotta).',
              'Handlebar basket & rear carrier-la potted flowering plants vechha café entrance vibe!'
            ],
            tamil: [
              'பிரைட் பெயிண்ட் அடித்து முன் கூடை மற்றும் கேரியரில் பூந்தொட்டிகள் வைத்தால் கஃபே லுக் கிடைக்கும்!'
            ],
            english: [
              'Coat the frame in crisp matte teal or terracotta, then mount trailing planters on the basket and rear rack.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          difficulty: 'pro',
          savings: 3500,
          title: { tanglish: 'Cycle-Wheel Wall Clock / Hanging Pot Rack', tamil: 'சக்கர சுவர் கடிகாரம் / தொங்கும் ரேக்', english: 'Bicycle Rim Clock or Kitchen Rack' },
          materials: { tanglish: ['Detached cycle wheel rim', 'Clock mechanism OR S-hooks + chains', 'Clean paint'], tamil: ['சைக்கிள் சக்கரம்', 'கடிகார மெஷின் அல்லது S-கொக்கி'], english: ['Cleaned wheel rim', 'Clock kit or hanging S-hooks'] },
          steps: {
            tanglish: [
              'Detached rim spokes-a hanging ceiling pot/pan rack OR oversized loft wall clock-ah mount pannunga.',
              'Design stores-la ₹3,500+ sell aagura industrial centerpiece!'
            ],
            tamil: [
              'சக்கரத்தை சுத்தம் செய்து பெயிண்ட் அடித்து பெரிய சுவர் கடிகாரமாக அல்லது சமையலறை பாத்திரம் மாட்டும் ரேக்காக மாற்றலாம்!'
            ],
            english: [
              'Repurpose a clean rim as a suspended kitchen utensil rack with S-hooks or fit a central clock kit for industrial wall art.'
            ]
          }
        }
      ]
    },
    {
      id: 'broken_chair',
      scale: 'midi',
      emoji: '🪑',
      category: 'Furniture',
      impactText: '6.5 kg',
      savingsLabel: '₹2,800',
      keywords: ['chair', 'table', 'sofa', 'stool', 'bench', 'furniture', 'wood', 'broken chair', 'desk', 'நாற்காலி', 'மேஜை', 'சோபா'],
      name: { tanglish: 'Broken Wooden Chair / Old Table', tamil: 'உடைந்த நாற்காலி / பழைய மேஜை', english: 'Broken Chair / Old Furniture' },
      kuppaiScore: 8,
      potentialScore: 93,
      weightKg: 6.5,
      maxSavings: 2800,
      roasts: {
        tanglish: [
          'Indha chair-la guest okkaara sollumbodhu ungaluku thaan heart attack varudha bro?',
          'Oru leg wobble aana enna — solid wood-ku₹2,800 furniture second life ready!'
        ],
        tamil: [
          'விருந்தாளி உட்காரும்போது ஆடும் நாற்காலிதானே இது? இனிமே பயப்பட வேண்டாம்!',
          'நல்ல மரத்தை தூக்கிப் போடாம சூப்பர் செடி ஸ்டாண்ட் அல்லது பெஞ்சா மாத்தலாம்.'
        ],
        english: [
          'The “please don’t lean back on that one” chair every household secretly owns.',
          'Solid wood is gold—never let one wobbly leg send it to the curb.'
        ]
      },
      safety: {
        tanglish: 'Exposed nails/splinters sand & remove first. Heavy seat loads test before using for sitting.',
        tamil: 'துருப்பிடித்த ஆணிகள் மற்றும் மர சிதறல்களை முதலில் அகற்றவும்.',
        english: 'Remove protruding nails and sand splinters before handling or loading weight.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 10,
          difficulty: 'easy',
          savings: 600,
          title: { tanglish: 'Corner Bedside / Plant Display Stool', tamil: 'பூந்தொட்டி / புத்தக ஸ்டாண்ட்', english: 'Plant Stand or Bedside Caddy' },
          materials: { tanglish: ['Chair frame', 'Dry wipe + sandpaper'], tamil: ['நாற்காலி', 'சாண்ட் பேப்பர்'], english: ['Frame', 'Sandpaper'] },
          steps: {
            tanglish: [
              'Backrest loose irundha neat-ah unscrew panni remove pannunga.',
              'Sand & use sturdy seat surface as bedside book lamp stand or indoor plant pedestal!'
            ],
            tamil: [
              'ஆடும் பின்புறத்தை அகற்றி, இருக்கையை மேஜை அருகே புத்தகம்/செடி ஸ்டாண்டாகப் பயன்படுத்தவும்.'
            ],
            english: [
              'Remove a broken backrest and level the feet for a clean minimalist plant pedestal or nightstand.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 25,
          difficulty: 'med',
          savings: 1500,
          title: { tanglish: 'Wall-Mounted Entryway Coat & Shelf Rack', tamil: 'சுவர் கோட் & ஷெல்ஃப் ரேக்', english: 'Split-Back Wall Shelf & Hooks' },
          materials: { tanglish: ['Chair backrest', 'Paint/wood polish', '3–4 hooks', 'Wall anchors'], tamil: ['நாற்காலி பின்புறம்', 'கொக்கிகள்', 'பெயிண்ட்'], english: ['Chair backrest', 'Wall hooks & anchors'] },
          steps: {
            tanglish: [
              'Good backrest clean-ah saw/unscrew panni wall-la mount pannunga.',
              'Add brass hooks — bags, keys, helmet & scarf hanging rack ready!'
            ],
            tamil: [
              'நல்ல பின்புறத்தை சுவரில் பொருத்தி கொக்கிகள் இணைத்தால் பை, சாவி மாட்டும் அழகான ரேக் ரெடி!'
            ],
            english: [
              'Mount the salvaged backrest horizontally on an entryway wall and screw in coat/key hooks.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          difficulty: 'pro',
          savings: 2800,
          title: { tanglish: 'Two-Chair Balcony Reading Bench', tamil: 'பால்கனி மர பெஞ்ச்', english: 'Twin-Chair Garden Bench' },
          materials: { tanglish: ['2 mismatched chairs', '1 wooden plank', 'Screws & cushion'], tamil: ['2 பழைய நாற்காலிகள்', 'மரப் பலகை', 'மெத்தை'], english: ['2 old chairs', 'Wood plank & screws', 'Foam cushion'] },
          steps: {
            tanglish: [
              'Seats remove panni 2 chairs side-by-side bridge wooden plank screw pannunga.',
              'Coat with exterior varnish + throw cushion — ₹2,800 patio bench!'
            ],
            tamil: [
              'இரண்டு நாற்காலிகளையும் ஒரு நீள பலகையால் இணைத்து குஷன் வைத்தால் அழகான பால்கனி பெஞ்ச் ரெடி!'
            ],
            english: [
              'Connect two chair frames with a long sanded plank across their seats, seal for weather, and top with cushions.'
            ]
          }
        }
      ]
    },
    {
      id: 'empty_rooftop',
      scale: 'macro',
      emoji: '🏙️',
      category: 'Building / Space',
      impactText: '1,200+ sq.ft',
      savingsLabel: '₹25k+/mo',
      keywords: ['rooftop', 'terrace', 'roof', 'mottai maadi', 'maadi', 'மொட்டை மாடி', 'மாடி'],
      name: { tanglish: 'Empty Terrace / Mottai Maadi', tamil: 'காலி மொட்டை மாடி (Rooftop)', english: 'Empty Rooftop / Terrace' },
      kuppaiScore: 8,
      potentialScore: 99,
      weightKg: 0,
      maxSavings: 25000,
      roasts: {
        tanglish: [
          'Unakkaga 1,200 sq.ft sky-view penthouse free-ah irukku — aana anga 3 plastic chairs & oru broken mop thaan irukka?',
          'Friends meetup, cinema, organic farm, solar money-maker… mottai maadi goldmine bro!'
        ],
        tamil: [
          'வெயில்ல காய்வதற்காக மட்டும் 1,200 சதுர அடி மொட்டை மாடியா? இது தங்கச் சுரங்கம் மாதிரி!',
          'சூரிய மின்சக்தி முதல் ஓபன்-ஏர் சினிமா வரை பல வழியில வருமானம் & மகிழ்ச்சி பெறலாம்!'
        ],
        english: [
          'Sitting on prime open-sky real estate while using it exclusively for one lonely drying rack.',
          'Your terrace could be cooling the building, growing food, and paying your power bill.'
        ]
      },
      safety: {
        tanglish: 'Parapet wall height (min 3.5 ft), waterproofing & structural load limit engineer kitta verify pannunga heavy tanks/soil pods add panna munnadi!',
        tamil: 'அதிக எடை உள்ள தொட்டிகள் அல்லது சோலார் பேனல்கள் வைக்கும் முன் கட்டிடத்தின் தாங்கும் திறன் மற்றும் கைப்பிடி சுவர் உயரத்தை உறுதி செய்யவும்.',
        english: 'Check structural load capacity, roof waterproofing, and parapet height safety before adding heavy planters, pergolas, or solar arrays.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 3,
          timeLabel: '1–2 Days',
          difficulty: 'easy',
          savings: 4000,
          title: { tanglish: 'Open-Air Movie Night & Cool Hangout', tamil: 'ஓபன்-ஏர் சினிமா & நண்பர்கள் இடம்', english: 'Weekend Open-Air Cinema Terrace' },
          materials: { tanglish: ['Warm LED string lights', 'White bedsheet screen', 'Floor mats & cushions', 'Mini projector'], tamil: ['ஃபேரி லைட்ஸ்', 'வெள்ளை துணி திரை', 'பாய் & குஷன்', 'ப்ரொஜெக்டர்'], english: ['Outdoor string lights', 'White sheet screen', 'Floor rugs & pillows'] },
          steps: {
            tanglish: [
              'Sweep & hose clean; string warm weatherproof LED lights across corners.',
              'Blank wall or white sheet-a projector screen-ah hang pannunga.',
              'Floor mats + chai flask — café rooftop vibe zero rent!'
            ],
            tamil: [
              'சுத்தம் செய்து வார்ம் லைட்ஸ் கட்டி, வெள்ளை துணி திரையாகப் போட்டு வீக்கெண்ட் சினிமா நைட் நடத்தலாம்!'
            ],
            english: [
              'Clear clutter, hang warm outdoor festoon lights, drape a white projection sheet, and arrange floor cushions for sunset hangouts.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '2–3 Weeks',
          difficulty: 'med',
          savings: 15000,
          title: { tanglish: 'Terrace Organic Farm + Cool Roof Paint', tamil: 'மாடி தோட்டம் & கூல் ரூஃப்', english: 'Heat-Beating Cool Roof + Kitchen Garden' },
          materials: { tanglish: ['White reflective cool-roof coat', 'Lightweight grow bags/buckets', 'Drip irrigation line', 'Leafy greens & veggies'], tamil: ['கூல் ரூஃப் வெள்ளை பெயிண்ட்', 'க்ரோ பேக்ஸ்', 'சொட்டு நீர் பாசனம்', 'கீரை & காய்கறி விதை'], english: ['Reflective roof paint', 'Lightweight grow bags', 'Drip line', 'Native veggies'] },
          steps: {
            tanglish: [
              'High-reflectance white lime/cool-roof coat adicha floor temperature 3–5°C drop aagum (AC bill saved!).',
              'Lightweight grow bags corners/beams mela place pannunga — veggies, curry leaves, pudina free!',
              'Rainwater harvest pipe divert panni sump-la save pannunga.'
            ],
            tamil: [
              'வெள்ளை கூல்-ரூஃப் பெயிண்ட் அடித்தால் வீட்டின் வெப்பம் 3–5°C குறையும்!',
              'எடை குறைந்த க்ரோ-பேக் வைத்து கீரை, தக்காளி, புதினா வளர்க்கலாம்.'
            ],
            english: [
              'Coat exposed concrete in reflective cool-roof paint to lower indoor temps and AC bills.',
              'Arrange lightweight grow bags along load-bearing edges with a simple drip kit for year-round herbs and veggies.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          timeLabel: '4–8 Weeks',
          difficulty: 'pro',
          savings: 25000,
          title: { tanglish: 'Solar Micro-Grid + Co-Work / Yoga Deck', tamil: 'சோலார் + யோகா / கோ-வொர்க் டெக்', english: 'Solar Power Hub + Shaded Event Deck' },
          materials: { tanglish: ['Rooftop solar panel array (net-metering)', 'Shaded pergola', 'Wooden/composite deck tiles', 'Permits'], tamil: ['சோலார் பேனல்கள்', 'நிழல் பந்தல்', 'மரத் தளம்'], english: ['Grid-tied solar array', 'Shaded pergola frame', 'Interlocking deck tiles'] },
          steps: {
            tanglish: [
              'Elevated solar canopy install panna shade + power bill ₹0 / monthly income!',
              'Keela weatherproof deck/yoga/remote-work coworking corner create pannunga.',
              'Evening workshops, fitness batches, or weekend flea pop-ups host panni revenue earn pannalaam!'
            ],
            tamil: [
              'உயர்த்திய சோலார் பேனல் நிழல் கூரை அமைத்தால் மின் கட்டணம் மிச்சம் + கீழே யோகா / கோ-வொர்க் / பயிற்சி வகுப்பு நடத்தலாம்!'
            ],
            english: [
              'Install an elevated solar pergola that generates clean electricity while shading an open-air yoga, tutoring, or co-working deck below.'
            ]
          }
        }
      ]
    },
    {
      id: 'abandoned_house',
      scale: 'macro',
      emoji: '🏚️',
      category: 'Building / Space',
      impactText: '2,000+ sq.ft',
      savingsLabel: '₹60k+/mo',
      keywords: ['abandoned house', 'old house', 'old building', 'building', 'bungalow', 'haunted', 'empty house', 'ruin', 'veedu', 'kattadam', 'வீடு', 'கட்டிடம்', 'பழைய வீடு'],
      name: { tanglish: 'Abandoned House / Old Building', tamil: 'பழைய / பாழடைந்த வீடு / கட்டிடம்', english: 'Abandoned House / Old Building' },
      kuppaiScore: 9,
      potentialScore: 99,
      weightKg: 0,
      maxSavings: 60000,
      roasts: {
        tanglish: [
          'Indha building-la pei kooda “No AC, No Wi-Fi” nu vacate panni poirukum pola bro!',
          'Horror movie shooting rent kekkuradhukku munnadi namma idha iconic café/community hub-ah reimagine pannalaam!'
        ],
        tamil: [
          'இங்க பேய் கூட “Wi-Fi இல்ல”னு காலி பண்ணி போயிருக்கும் போல!',
          'இதை இடிச்சுப் போடறதுக்கு முன்னாடி கொஞ்சம் ஸ்மார்ட்டா யோசிச்சா ₹60k+/மாதம் மதிப்புள்ள இடமா மாத்தலாம்!'
        ],
        english: [
          'Even the neighborhood ghosts moved out waiting for someone with a renovation budget.',
          'Demolishing wastes embodied carbon—adaptive reuse turns character-rich bones into a landmark.'
        ]
      },
      safety: {
        tanglish: 'IMPORTANT: Licensed structural engineer check, moisture/mold remediation, electrical rewiring & local municipal permits illaama ulla renovation start pannaadhinga!',
        tamil: 'முக்கியம்: கட்டிடப் பொறியாளர் (structural engineer) ஆய்வு, மின்சார பாதுகாப்பு மற்றும் உள்ளாட்சி அனுமதி பெற்ற பின்னரே சீரமைப்பைத் தொடங்கவும்!',
        english: 'CRITICAL: Never enter or remodel an abandoned structure without a licensed structural inspection, electrical assessment, and municipal permits.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 5,
          timeLabel: '1–2 Weeks',
          difficulty: 'easy',
          savings: 15000,
          title: { tanglish: 'Heritage Mural Wall + Weekend Photo Studio', tamil: 'ஆர்ட் சுவர் & போட்டோ ஸ்டுடியோ', english: 'Vintage Courtyard & Photo Shoot Spot' },
          materials: { tanglish: ['Deep debris clearance', 'Structural check', 'Limewash & murals', 'Basic lighting'], tamil: ['சுத்தம் செய்தல்', 'பொறியாளர் ஆய்வு', 'ஓவியம் & லைட்டிங்'], english: ['Safety clearing & audit', 'Artistic wall mural', 'Portable lighting'] },
          steps: {
            tanglish: [
              'Engineer safe-clearance vangitu overgrowth & debris sort pannunga (salvage old wood beams/tiles!).',
              'Intact outer courtyard/weathered wall-la local artists mural painted panna instant Instagram / pre-wedding shoot venue!'
            ],
            tamil: [
              'பாதுகாப்பு ஆய்வுக்குப் பின் சுத்தம் செய்து பழைய மரங்கள்/ஓடுகளைப் பாதுகாத்து, வெளி சுவரில் ஓவியம் வரைந்தால் போட்டோஷூட் & கலை நிகழ்வு இடமாக மாற்றலாம்!'
            ],
            english: [
              'After safety clearance, salvage intact wood/brickwork and turn safe courtyard zones into natural-light photography or pop-up art spaces.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '1–3 Months',
          difficulty: 'med',
          savings: 35000,
          title: { tanglish: 'Boutique Courtyard Café / Creator Hub', tamil: 'கஃபே / கிரியேட்டர் ஸ்டுடியோ', english: 'Courtyard Café & Co-Working Hub' },
          materials: { tanglish: ['Rewiring & plumbing', 'Preserved exposed brick/wood', 'Thrift furniture', 'Commercial license'], tamil: ['மின்/குழாய் சீரமைப்பு', 'பழைய செங்கல் லுக்', 'உரிமங்கள்'], english: ['MEP retrofit', 'Salvaged timber seating', 'Local permits'] },
          steps: {
            tanglish: [
              'Old Madras/heritage mosaic tiles & exposed brick keep pannunga (₹10L interior look free!).',
              'Rooms-a podcast rooms / study pods / mini café nooks-ah convert panni steady rental & F&B revenue earn pannunga!'
            ],
            tamil: [
              'பழைய ஓடுகள் மற்றும் செங்கல் சுவரை பாதுகாத்து நவீன விளக்குகளுடன் அமைத்தால் செம ரெட்ரோ கஃபே / கோ-வொர்கிங் மையம் ரெடி!'
            ],
            english: [
              'Preserve weathered brick, mosaic tiles, and tall windows—modern cafés pay fortunes to fake this authentic patina. Partition rooms into creator pods or a garden café.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          timeLabel: '4–6 Months',
          difficulty: 'pro',
          savings: 60000,
          title: { tanglish: 'Community Library / Homestay / Startup House', tamil: 'ஹோம்ஸ்டே / நூலகம் / ஸ்டார்ட்அப் மையம்', english: 'Boutique Homestay or Cultural Center' },
          materials: { tanglish: ['Retrofitting blueprint', 'Solar + rainwater tank', 'Hospitality permits', 'Brand partnership'], tamil: ['கட்டிட வடிவமைப்பு', 'சோலார் & மழைநீர் சேகரிப்பு', 'அனுமதிகள்'], english: ['Architectural retrofit', 'Solar + rainwater system', 'Hospitality licensing'] },
          steps: {
            tanglish: [
              'Full seismic/structural retrofit + natural cross-ventilation courtyard restore pannunga.',
              'Launch as boutique eco-homestay, youth skill center, or local makerspace library — job creation + landmark revival!'
            ],
            tamil: [
              'சூரிய மின்சக்தி, மழைநீர் சேகரிப்புடன் புதுப்பித்து எக்கோ ஹோம்ஸ்டே, நூலகம் அல்லது திறன் மேம்பாட்டு மையமாக மாற்றினால் சமூகத்திற்கு பெரும் பயன்!'
            ],
            english: [
              'Complete full structural retrofitting with solar and rainwater harvesting to launch a heritage homestay, cultural library, or startup residency.'
            ]
          }
        }
      ]
    },
    {
      id: 'old_factory',
      scale: 'macro',
      emoji: '🏭',
      category: 'Building / Space',
      impactText: '10,000+ sq.ft',
      savingsLabel: '₹2L+/mo',
      keywords: ['factory', 'warehouse', 'mill', 'godown', 'plant', 'industrial', 'shed', 'giant building', 'periya building', 'தொழிற்சாலை', 'குடோன்', 'மில்'],
      name: { tanglish: 'Abandoned Factory / Warehouse', tamil: 'மூடப்பட்ட தொழிற்சாலை / குடோன்', english: 'Abandoned Factory / Warehouse' },
      kuppaiScore: 10,
      potentialScore: 99,
      weightKg: 0,
      maxSavings: 200000,
      roasts: {
        tanglish: [
          'Action hero climax fight shooting edukka ready-ah irukka warehouse idhu — villain eppo enter aavaaru?',
          'Idha demolish panni concrete waste poduradhukku badhila oru entire town hangout / startup park aakkidalam!'
        ],
        tamil: [
          'சினிமா கிளைமாக்ஸ் ஃபைட் எடுக்குற மாதிரி இருக்கு இந்த குடோன்! இதை ஒரு நகரத்தின் அடையாளமா மாத்தலாம்!',
          'உயரமான கூரை இருக்கிறதால ஸ்போர்ட்ஸ் அரீனா, மார்க்கெட், கிளவுட் கிச்சன் எதுவேணாலும் அமைக்கலாம்.'
        ],
        english: [
          'Looks like the final boss arena of an action movie—minus the dramatic slow-motion explosions.',
          'Massive steel trusses and clear-span floors are an adaptive-reuse goldmine.'
        ]
      },
      safety: {
        tanglish: 'CRITICAL: Industrial chemical/asbestos/soil contamination testing, fire NOC, structural steel certification & zoning approvals 100% mandatory before reuse!',
        tamil: 'அவசியம்: ரசாயன/அஸ்பெஸ்டாஸ் சோதனை, தீயணைப்பு NOC, கட்டிட உறுதிச் சான்று மற்றும் மண்டல அனுமதி கட்டாயம்!',
        english: 'CRITICAL: Mandatory environmental testing (asbestos/soil contamination), structural certification, fire exits, and industrial-to-commercial zoning approvals.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 5,
          timeLabel: '2–4 Weeks',
          difficulty: 'med',
          savings: 45000,
          title: { tanglish: 'Weekend Flea Market / EV Charging Depot', tamil: 'வீக்கெண்ட் சந்தை / EV சார்ஜிங் மையம்', english: 'Pop-Up Flea Market & EV Hub' },
          materials: { tanglish: ['Safety inspection', 'Power upgrades', 'Modular stalls & signage', 'Fire extinguishers'], tamil: ['பாதுகாப்பு ஆய்வு', 'தற்காலிக ஸ்டால்கள்', 'தீயணைப்பு கருவிகள்'], english: ['Inspection & egress lighting', 'Modular stalls', 'EV fast chargers'] },
          steps: {
            tanglish: [
              'Clear safe zones & convert outer bay into overnight EV fleet charging / parking.',
              'Host weekend farmers market, thrift swap, or local food-truck nights inside the high-roof shed!'
            ],
            tamil: [
              'வெளிப் பகுதியை EV சார்ஜிங் / பார்க்கிங்காகவும், உள்ளரங்கை வீக்கெண்ட் விவசாய சந்தை மற்றும் கலை விழா இடமாகவும் பயன்படுத்தலாம்.'
            ],
            english: [
              'Activate safe bays for weekend farmers markets, thrift pop-ups, or overnight electric fleet charging while planning larger phases.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '2–4 Months',
          difficulty: 'pro',
          savings: 120000,
          title: { tanglish: 'Indoor Pickleball / Futsal / Skate Arena', tamil: 'உள்ளரங்க விளையாட்டு அரங்கம்', english: 'Indoor Sports & Climbing Arena' },
          materials: { tanglish: ['Shock-absorbing sports turf/flooring', 'LED high-bay floodlights', 'Nets & locker rooms'], tamil: ['விளையாட்டு தரை', 'LED விளக்குகள்', 'வலைகள் & ஓய்வறை'], english: ['Turf/court flooring', 'High-bay LEDs', 'Safety netting'] },
          steps: {
            tanglish: [
              'High ceiling steel roof sports courts-ku perfect match (rain/heat proof!).',
              'Add turf futsal, badminton/pickleball, or bouldering wall — huge hourly booking revenue!'
            ],
            tamil: [
              'உயரமான கூரை இருப்பதால் பேட்மிண்டன், பிக்கிள்பால், புட்சால் மற்றும் ஜிம் அமைத்தால் மழை வெயிலிலும் நல்ல வருமானம்!'
            ],
            english: [
              'Clear-span warehouse ceilings are tailor-made for climate-sheltered pickleball, futsal, badminton, or bouldering gyms.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          timeLabel: '6–12 Months',
          difficulty: 'pro',
          savings: 200000,
          title: { tanglish: 'Hardware Makerspace + Solar Food Hub', tamil: 'ஸ்டார்ட்அப் மேக்கர்ஸ்பேஸ் + உணவு மையம்', english: 'Creative District & Makerspace Campus' },
          materials: { tanglish: ['Rooftop solar plant', 'Modular shipping-container studios', 'Hydroponics + cloud kitchens'], tamil: ['கூரை சோலார் பிளாண்ட்', 'மாடுலர் ஸ்டுடியோக்கள்', 'கிளவுட் கிச்சன்'], english: ['Solar rooftop', 'Modular studio pods', 'Ventilation & fire-code systems'] },
          steps: {
            tanglish: [
              'Roof full-ah commercial solar panels pottu tenants-ku low-cost green electricity supply pannunga.',
              'Inside zones: cloud kitchens, woodworking/3D-printing makerspace, hydroponic vertical farm & live indie venue!'
            ],
            tamil: [
              'கூரை முழுவதும் சோலார் மின்சக்தி அமைத்து, உள்ளே கிளவுட் கிச்சன், 3D பிரிண்டிங்/ஸ்டார்ட்அப் கூடம், ஹைட்ரோபோனிக்ஸ் பண்ணை அமைக்கலாம்!'
            ],
            english: [
              'Power the complex with rooftop solar and subdivide into cloud kitchens, hardware makerspaces, vertical hydroponics, and design studios.'
            ]
          }
        }
      ]
    },
    {
      id: 'vacant_plot',
      scale: 'macro',
      emoji: '🌾',
      category: 'Land / Space',
      impactText: '4,000+ sq.ft',
      savingsLabel: '₹40k+/mo',
      keywords: ['plot', 'land', 'empty land', 'vacant', 'field', 'ground', 'site', 'kali idam', 'nilam', 'காலி இடம்', 'நிலம்', 'மைதானம்'],
      name: { tanglish: 'Vacant Plot / Empty Land', tamil: 'காலி இடம் / பயன்படுத்தாத நிலம்', english: 'Vacant Plot / Unused Land' },
      kuppaiScore: 7,
      potentialScore: 98,
      weightKg: 0,
      maxSavings: 40000,
      roasts: {
        tanglish: [
          'Ippo indha plot-la local cricket team ball theduvaanga illa neighbors waste dump pannuvaanga!',
          'Compound potu sethu vekkuradhukku badhila passive income + green lungs create pannalaam.'
        ],
        tamil: [
          'இப்போ இது கிரிக்கெட் பால் தொலைஞ்சு போற இடமாவும் குப்பை கொட்டுற இடமாவும் இருக்கு — மாத்தி யோசிச்சா செம வருமானம்!'
        ],
        english: [
          'Currently moonlighting as an unofficial neighborhood parking lot and weed sanctuary.',
          'Low-commitment temporary uses turn idle dirt into community value immediately.'
        ]
      },
      safety: {
        tanglish: 'Clear title/boundary ownership, fencing & local municipal land-use rules confirm pannunga permanent structure podurathukku munnadi.',
        tamil: 'உரிமை ஆவணங்கள் மற்றும் உள்ளாட்சி விதிகளை சரிபார்த்த பின் திட்டங்களைச் செயல்படுத்தவும்.',
        english: 'Verify ownership boundaries, drainage slope, and local zoning regulations before building permanent fixtures.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 5,
          timeLabel: '1–2 Weeks',
          difficulty: 'easy',
          savings: 10000,
          title: { tanglish: 'Miyawaki Mini-Forest & Compost Corner', tamil: 'மியாவாகி குட்டி காடு', english: 'Native Mini-Forest & Rain Recharge' },
          materials: { tanglish: ['Fencing', 'Native saplings (neem/pungai/tulsi)', 'Mulch & recharge pit'], tamil: ['வேலி', 'நாட்டு மரக்கன்றுகள்', 'மழைநீர் குழி'], english: ['Simple fencing', 'Native saplings', 'Mulch & percolation pit'] },
          steps: {
            tanglish: [
              'Illegal dumping stop panna clear boundary + rainwater recharge pit dig pannunga.',
              'Dense native saplings plant pannunga — 2 years-la self-sustaining shade park & skyrocketing ground water!'
            ],
            tamil: [
              'வேலி அமைத்து மழைநீர் சேகரிப்பு குழி மற்றும் நாட்டு மரக்கன்றுகள் நட்டால் 2 வருஷத்துல நிலத்தடி நீரும் நிழலும் உயரும்!'
            ],
            english: [
              'Stop illegal dumping with clean edging, dig a rainwater percolation pit, and cluster native saplings to cool the block.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '2–6 Weeks',
          difficulty: 'med',
          savings: 25000,
          title: { tanglish: 'Box Cricket / Community Garden Plots', tamil: 'பாக்ஸ் கிரிக்கெட் / சமூக தோட்டம்', english: 'Box Cricket Turf or Rentable Garden Beds' },
          materials: { tanglish: ['Chain-link nets / raised beds', 'Solar floodlights', 'Water tank'], tamil: ['வலை / செடி பாத்திகள்', 'சோலார் விளக்குகள்'], english: ['Netting or timber beds', 'Solar lights', 'Irrigation tank'] },
          steps: {
            tanglish: [
              'Town/city-la box cricket turf or evening badminton net podunga — zero permanent concrete required!',
              'Or divide into rented organic kitchen-garden beds for nearby apartment families!'
            ],
            tamil: [
              'கான்கிரீட் இல்லாமல் பாக்ஸ் கிரிக்கெட் வலை அல்லது அபார்ட்மெண்ட் குடும்பங்களுக்கு வாடகை காய்கறி தோட்டப் பாத்திகள் அமைக்கலாம்!'
            ],
            english: [
              'Set up removable box-cricket netting or lease raised organic garden beds to nearby apartment residents.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          timeLabel: '2–3 Months',
          difficulty: 'pro',
          savings: 40000,
          title: { tanglish: 'Modular Container Food Court / Night Market', tamil: 'கண்டெய்னர் ஃபுட் கோர்ட்', english: 'Shipping-Container Café & Night Market' },
          materials: { tanglish: ['Upcycled shipping containers', 'Solar canopy', 'Permeable paver blocks', 'Permits'], tamil: ['கண்டெய்னர் கடைகள்', 'சோலார் நிழல்', 'அனுமதிகள்'], english: ['Refurbished containers', 'Permeable paving', 'Solar shade canopy'] },
          steps: {
            tanglish: [
              'Relocatable container kiosks + outdoor seating + EV bike parking create pannunga.',
              'Plot value grow aagura varaikkum high monthly lease income — later easy to shift!'
            ],
            tamil: [
              'மாற்றிக்கொள்ளக்கூடிய கண்டெய்னர் கடைகள் + திறந்தவெளி இருக்கை + EV பார்க்கிங் அமைத்தால் நிலம் வீணாகாமல் மாத வருமானம் வரும்!'
            ],
            english: [
              'Place relocatable upcycled container kiosks around a shaded courtyard with permeable paving—earns revenue without locking the land forever.'
            ]
          }
        }
      ]
    },
    {
      id: 'closed_shop',
      scale: 'macro',
      emoji: '🏪',
      category: 'Building / Space',
      impactText: '400+ sq.ft',
      savingsLabel: '₹30k+/mo',
      keywords: ['shop', 'store', 'garage', 'shutter', 'closed shop', 'room', 'shed', 'parking', 'கடை', 'ஷட்டர்', 'கேரேஜ்'],
      name: { tanglish: 'Unused Shop / Empty Garage', tamil: 'பூட்டிய கடை / காலி கேரேஜ்', english: 'Closed Shop / Idle Garage' },
      kuppaiScore: 7,
      potentialScore: 96,
      weightKg: 0,
      maxSavings: 30000,
      roasts: {
        tanglish: [
          'Indha rolling shutter 2 varushama open aagala — ulla spider community elections nadakkudhu bro!',
          'Street-facing small space thaan India-la highest ROI machine!'
        ],
        tamil: [
          'இந்த ஷட்டர் திறந்து ரொம்ப நாளாச்சு போல! சின்ன சந்து கடைதான் செம வருமானம் தரும்!'
        ],
        english: [
          'That locked shutter has been collecting dust longer than your unread emails.',
          'A compact street-level box is prime territory for clever neighborhood services.'
        ]
      },
      safety: {
        tanglish: 'Ventilation, shutter lock servicing, electrical load limit & commercial license verify pannunga.',
        tamil: 'காற்றோட்டம், மின் இணைப்பு திறன் மற்றும் கடை உரிமத்தைச் சரிபார்க்கவும்.',
        english: 'Verify electrical load capacity, fire/ventilation safety, and local business permits before opening.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 5,
          timeLabel: '1 Week',
          difficulty: 'easy',
          savings: 10000,
          title: { tanglish: 'E-Commerce Pickup / Micro Self-Storage', tamil: 'பார்சல் & மினி ஸ்டோரேஜ் மையம்', english: 'Parcel Drop Point / Bike Storage' },
          materials: { tanglish: ['Clean shelving', 'CCTV + sturdy lock', 'QR signboard'], tamil: ['ரேக்குகள்', 'CCTV & பூட்டு', 'போர்டு'], english: ['Wall racks', 'Smart lock & camera'] },
          steps: {
            tanglish: [
              'Heavy shelving add panni nearby courier drop/pickup hub or monthly student luggage storage run pannunga!'
            ],
            tamil: [
              'அலமாரிகள் அமைத்து பார்சல் பிக்கப் பாயிண்ட் அல்லது மாணவர்/வீட்டு பொருள் ஸ்டோரேஜ் இடமாக வாடகைக்கு விடலாம்.'
            ],
            english: [
              'Install shelving and security to partner as a neighborhood parcel hub or short-term luggage/bike storage locker.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '2–3 Weeks',
          difficulty: 'med',
          savings: 22000,
          title: { tanglish: 'Repair Bar / Zero-Waste Refill Station', tamil: 'ரிப்பேர் மையம் / ரீஃபில் கடை', english: 'Repair Café or Refill Station' },
          materials: { tanglish: ['Workbench & pegboard', 'Bulk dispensers or repair tools', 'Bright paint'], tamil: ['வொர்க்பெஞ்ச்', 'பொருட்கள் / டூல்ஸ்'], english: ['Workbench & tools', 'Fresh signage'] },
          steps: {
            tanglish: [
              'Local repair kiosk (phones, mixers, laptops, cycles) OR zero-waste oil/soap/grain refill station open pannunga — high repeat customers!'
            ],
            tamil: [
              'மிக்ஸி/போன்/லேப்டாப் ரிப்பேர் மையம் அல்லது பிளாஸ்டிக் இல்லாத எண்ணெய்/சோப்/தானிய ரீஃபில் கடை தொடங்கலாம்!'
            ],
            english: [
              'Launch an electronics/appliance repair bench or a zero-waste pantry refill station that brings steady weekly foot traffic.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 25,
          timeLabel: '1 Month',
          difficulty: 'pro',
          savings: 30000,
          title: { tanglish: 'Compact Podcast / Study Booth / Micro-Café', tamil: 'பாட்காஸ்ட் / ஸ்டடி ரூம் / மைக்ரோ கஃபே', english: 'Soundproof Creator Studio or Takeaway Bar' },
          materials: { tanglish: ['Acoustic foam / insulation', 'Ventilation fan + AC', 'Takeaway window counter'], tamil: ['ஒலி தடுப்பு பேனல்', 'AC & காற்றோட்டம்'], english: ['Acoustic panels', 'Ventilation', 'Counter window'] },
          steps: {
            tanglish: [
              'Acoustic foam + ring lights pottu hourly podcast/YouTube recording booth rent pannunga — OR shutter half-lift coffee counter!'
            ],
            tamil: [
              'சவுண்ட்ப்ரூஃப் செட்டப் போட்டு பாட்காஸ்ட்/யூடியூப் ஸ்டுடியோ அல்லது சிறிய காபி டேக்-அவே பார் அமைக்கலாம்.'
            ],
            english: [
              'Treat walls acoustically for an hourly podcast/streaming studio—or frame a street-facing specialty coffee pickup window.'
            ]
          }
        }
      ]
    },
    {
      id: 'old_theatre',
      scale: 'macro',
      emoji: '🎭',
      category: 'Building / Space',
      impactText: '12,000+ sq.ft',
      savingsLabel: '₹3L+/mo',
      keywords: ['theatre', 'theater', 'cinema', 'mall', 'auditorium', 'school', 'hall', 'college', 'mandapam', 'தியேட்டர்', 'மண்டபம்', 'பள்ளி', 'சினிமா'],
      name: { tanglish: 'Closed Cinema Hall / Auditorium', tamil: 'மூடப்பட்ட தியேட்டர் / ஆடிட்டோரியம்', english: 'Closed Cinema / Old Auditorium' },
      kuppaiScore: 10,
      potentialScore: 100,
      weightKg: 0,
      maxSavings: 300000,
      roasts: {
        tanglish: [
          'Last-ah inga mass hero intro-ku whistle adicha satham innum wall-la echo aagudhu bro!',
          'OTT vandha odane moodinaalum, live comedy / esports / town-hall demand peak-la irukku!'
        ],
        tamil: [
          'கடைசியா விசில் சத்தம் கேட்ட தியேட்டரா இது? OTT காலத்துல இதை லைவ் காமெடி, இ-ஸ்போர்ட்ஸ், கலை அரங்கமா மாத்தலாம்!'
        ],
        english: [
          'Built for roaring crowds and giant screens—now silently dreaming of its comeback tour.',
          'Acoustic walls + tiered seating are practically impossible to rebuild cheaply today.'
        ]
      },
      safety: {
        tanglish: 'CRITICAL: Public assembly venues require certified fire exits, structural safety NOC, acoustic/HVAC checks & occupancy licensing.',
        tamil: 'அவசியம்: பொதுக்கூட்ட இடங்களுக்கு தீயணைப்பு வழிகள், கட்டிட உறுதி NOC மற்றும் அரசு அனுமதிகள் கட்டாயம்!',
        english: 'CRITICAL: Public venues require certified fire egress, structural inspection, ventilation/HVAC upgrades, and occupancy permits.'
      },
      tiers: [
        {
          tier: 'quick',
          minutes: 5,
          timeLabel: '2–3 Weeks',
          difficulty: 'med',
          savings: 60000,
          title: { tanglish: 'Stand-Up Comedy / Open-Mic & Classic Screenings', tamil: 'ஸ்டாண்ட்-அப் காமெடி & கிளாசிக் ஷோ', english: 'Stand-Up Comedy & Retro Film Club' },
          materials: { tanglish: ['Basic stage mic/PA', 'Safety lighting', 'Seating inspection'], tamil: ['மைக்/ஸ்பீக்கர்', 'பாதுகாப்பு லைட்டிங்'], english: ['Stage mic & PA', 'Certified exit lighting'] },
          steps: {
            tanglish: [
              'Weekend indie film screenings, regional stand-up tours & college fest open-mics host pannunga!'
            ],
            tamil: [
              'வீக்கெண்ட் பழைய கிளாசிக் திரைப்படங்கள், ஸ்டாண்ட்-அப் காமெடி மற்றும் கல்லூரி நிகழ்ச்சிகளுக்கு வாடகைக்கு விடலாம்!'
            ],
            english: [
              'Host weekend retro film nights, local stand-up comedy, indie theater, and community town halls.'
            ]
          }
        },
        {
          tier: 'smart',
          minutes: 15,
          timeLabel: '2–4 Months',
          difficulty: 'pro',
          savings: 150000,
          title: { tanglish: 'Esports Tournament Arena / Live Music Venue', tamil: 'இ-ஸ்போர்ட்ஸ் & இசை அரங்கம்', english: 'Esports & Live Concert Hall' },
          materials: { tanglish: ['Upgraded LED wall / projector', 'Fiber internet', 'Acoustic tuning', 'Lobby café'], tamil: ['LED ஸ்கிரீன்', 'ஹை-ஸ்பீட் இணையம்', 'சிறிய கஃபே'], english: ['LED stage backdrop', 'Gigabit fiber', 'Refreshment lobby'] },
          steps: {
            tanglish: [
              'Tiered seating + dark acoustics = dream arena for gaming tournaments, college concerts & tech launch keynotes!'
            ],
            tamil: [
              'சாய்வு இருக்கைகள் மற்றும் சவுண்ட் எஃபெக்ட் கேமிங் போட்டி, இசை கச்சேரி மற்றும் டெக் மாநாடுகளுக்கு சூப்பரா பொருந்தும்!'
            ],
            english: [
              'Existing stadium seating and acoustics make an unbeatable esports arena, keynote auditorium, or live music hall.'
            ]
          }
        },
        {
          tier: 'mass',
          minutes: 30,
          timeLabel: '6–12 Months',
          difficulty: 'pro',
          savings: 300000,
          title: { tanglish: 'Mixed-Use Cultural Center & Indoor Market', tamil: 'பண்பாட்டு மையம் & உட்புற சந்தை', english: 'Cultural Hub + Indie Food Hall' },
          materials: { tanglish: ['Full fire/structural upgrade', 'Lobby food stalls', 'Workshop classrooms', 'Rooftop solar'], tamil: ['முழு பாதுகாப்பு சீரமைப்பு', 'ஃபுட் ஸ்டால்கள்', 'பயிற்சி அறைகள்'], english: ['Full code retrofit', 'Lobby food vendors', 'Solar roof'] },
          steps: {
            tanglish: [
              'Main hall-a performances-ku keep panni lobby/balcony spaces-a artisan shops, library & food court-ah activate pannunga!'
            ],
            tamil: [
              'முக்கிய அரங்கை நிகழ்ச்சிகளுக்கும், லாபி பகுதியை நூலகம், கைவினை கடைகள் மற்றும் ஃபுட் கோர்ட்டாகவும் மாற்றி நகரின் பெருமையாக ஆக்கலாம்!'
            ],
            english: [
              'Anchor the main hall for civic/arts events while turning the lobby and balcony wings into a bustling food hall, bookstore, and workshops.'
            ]
          }
        }
      ]
    }
  ];

  if (Array.isArray(window.SG_ITEMS)) {
    // Put scrap_paper right at the front so users immediately see "Paper to Buildings!"
    const paper = NEW_ITEMS.shift();
    window.SG_ITEMS.unshift(paper);
    window.SG_ITEMS.push(...NEW_ITEMS);
  }

  // Upgrade custom fallback generator to detect tiny / midi / macro scale!
  const MACRO_WORDS = [
    'building', 'house', 'home', 'factory', 'warehouse', 'godown', 'plot', 'land', 'terrace', 'rooftop', 'roof',
    'mall', 'school', 'college', 'hospital', 'shop', 'store', 'garage', 'theatre', 'theater', 'cinema', 'hall',
    'auditorium', 'stadium', 'bridge', 'tower', 'apartment', 'villa', 'bungalow', 'shed', 'farm', 'ground',
    'park', 'station', 'kattadam', 'veedu', 'maadi', 'nilam', 'idam', 'kadai', 'mandapam', 'mill',
    'கட்டிடம்', 'வீடு', 'தொழிற்சாலை', 'நிலம்', 'கடை', 'பள்ளி', 'மாடி', 'மண்டபம்'
  ];
  const MIDI_WORDS = [
    'sofa', 'fridge', 'refrigerator', 'tv', 'washing machine', 'ac', 'mattress', 'bed', 'cupboard', 'almirah',
    'wardrobe', 'door', 'window', 'tyre', 'tire', 'bike', 'scooter', 'car', 'auto', 'bicycle', 'cycle',
    'fan', 'cooler', 'tank', 'drum', 'barrel', 'bench', 'cabinet', 'mirror', 'ladder', 'suitcase',
    'சோபா', 'பிரிட்ஜ்', 'கட்டில்', 'பீரோ', 'வண்டி', 'சைக்கிள்', 'கதவு'
  ];

  const origCustom = window.SG_buildCustomItem;
  window.SG_buildCustomItem = function (rawName) {
    const clean = (rawName || 'Mystery Scrap').trim();
    const low = clean.toLowerCase();
    const title = clean.charAt(0).toUpperCase() + clean.slice(1);

    if (MACRO_WORDS.some((w) => low.includes(w))) {
      return {
        id: 'custom_macro_' + low.replace(/[^a-z0-9]+/g, '_'),
        scale: 'macro',
        emoji: '🏗️',
        category: 'Building / Space',
        isCustom: true,
        impactText: 'Full Space',
        savingsLabel: '₹50k+/mo',
        keywords: [],
        name: { tanglish: title, tamil: title, english: title },
        kuppaiScore: 9,
        potentialScore: 98,
        weightKg: 0,
        maxSavings: 50000,
        roasts: {
          tanglish: [
            `“${title}” ah? Bro idhu small craft illa — city-level Shark Tank pitch material!`,
            `Empty-ah vittu dust serkkuradhukku badhila neighbourhood landmark-ah maathidalam!`
          ],
          tamil: [
            `“${title}” அப்டினா இது சின்ன ஜுகாட் இல்ல — ஒரு ஊருக்கே பயனுள்ள மெகா திட்டம்!`
          ],
          english: [
            `A whole “${title}”? We just switched from craft scissors to architect mode.`,
            'Idle spaces bleed value—adaptive reuse turns them into living assets.'
          ]
        },
        safety: {
          tanglish: 'CRITICAL: Periya structure / land reuse pannum munnadi licensed structural engineer check, fire NOC & local permits mandatory!',
          tamil: 'முக்கியம்: கட்டிட உறுதிச் சான்று, தீயணைப்பு பாதுகாப்பு மற்றும் உள்ளாட்சி அனுமதி கட்டாயம்!',
          english: 'CRITICAL: Always secure structural engineering checks, environmental/fire clearances, and zoning permits before reusing any building or site.'
        },
        tiers: [
          {
            tier: 'quick',
            minutes: 5,
            timeLabel: '1–2 Weeks',
            difficulty: 'easy',
            savings: 12000,
            title: { tanglish: `${title} — Safe Clean-Up & Pop-Up Zone`, tamil: `${title} — தற்காலிக பாப்-அப் தளம்`, english: `${title} — Pop-Up Community Activation` },
            materials: { tanglish: ['Safety audit', 'Clearing crew', 'Temporary lighting & signage'], tamil: ['பாதுகாப்பு ஆய்வு', 'சுத்தம் & விளக்குகள்'], english: ['Safety clearance', 'Lighting & modular seating'] },
            steps: {
              tanglish: [
                'Safety clearance eduthu usable zones mark pannunga; salvaged wood/brick/metal reuse pannunga.',
                'Host weekend flea markets, art murals, open-mic nights, or photo shoots to prove demand immediately!'
              ],
              tamil: [
                'பாதுகாப்பு ஆய்வுக்குப் பின் சுத்தம் செய்து வீக்கெண்ட் சந்தை, ஓவியக் கண்காட்சி அல்லது போட்டோஷூட் இடமாக இயக்கலாம்.'
              ],
              english: [
                'Clear debris safely, salvage usable materials, and test demand with weekend pop-up markets, art nights, or photography bookings.'
              ]
            }
          },
          {
            tier: 'smart',
            minutes: 15,
            timeLabel: '1–3 Months',
            difficulty: 'med',
            savings: 30000,
            title: { tanglish: `${title} — Co-Work / Sports / Café Hub`, tamil: `${title} — கோ-வொர்க் / கஃபே / விளையாட்டு மையம்`, english: `${title} — Adaptive Revenue Hub` },
            materials: { tanglish: ['Electrical/plumbing retrofit', 'Modular partitions', 'Local licenses'], tamil: ['மின்சார/குழாய் சீரமைப்பு', 'அனுமதிகள்'], english: ['Utility retrofit', 'Modular furniture', 'Permits'] },
            steps: {
              tanglish: [
                `${title}-oda natural height/layout use panni co-working pods, café courtyard, cloud kitchen, EV charging hub, or indoor sports court launch pannunga!`,
                'High character + low new-concrete cost = super fast payback!'
              ],
              tamil: [
                'இந்த இடத்தின் அமைப்பைப் பயன்படுத்தி கோ-வொர்கிங், கஃபே, கிளவுட் கிச்சன் அல்லது விளையாட்டு அரங்கம் அமைக்கலாம்.'
              ],
              english: [
                `Match the footprint of your ${title} to local demand: co-working pods, neighborhood café, sports court, or EV depot.`
              ]
            }
          },
          {
            tier: 'mass',
            minutes: 30,
            timeLabel: '4–12 Months',
            difficulty: 'pro',
            savings: 50000,
            title: { tanglish: `${title} — Solar + Green Community Landmark`, tamil: `${title} — சோலார் & பசுமை மையம்`, english: `${title} — Sustainable Landmark Revival` },
            materials: { tanglish: ['Architect blueprint', 'Rooftop solar + rainwater tank', 'Community partnership'], tamil: ['வடிவமைப்பு திட்டம்', 'சோலார் & மழைநீர் சேகரிப்பு'], english: ['Architect plan', 'Solar + rainwater capture', 'Civic permits'] },
            steps: {
              tanglish: [
                'Rooftop solar micro-grid + rainwater harvesting integrate pannunga.',
                'Convert into mixed-use library, skill-training hub, incubator, or eco-tourism landmark! (Phase 2 real Vision AI will inspect exact photo layout!)'
              ],
              tamil: [
                'சோலார் மின்சக்தி மற்றும் மழைநீர் சேகரிப்புடன் இணைத்து நூலகம், பயிற்சி மையம் அல்லது ஸ்டார்ட்அப் கூடமாக உயர்த்துங்கள்!'
              ],
              english: [
                'Layer solar generation and rainwater harvesting onto a full retrofit—turning an idle asset into a zero-waste community landmark.'
              ]
            }
          }
        ]
      };
    }

    if (MIDI_WORDS.some((w) => low.includes(w))) {
      const base = origCustom(rawName);
      base.scale = 'midi';
      base.emoji = '🛠️';
      base.category = 'Big Home Item';
      base.impactText = '8+ kg';
      base.savingsLabel = '₹2,500';
      base.maxSavings = 2500;
      base.tiers[0].savings = 600;
      base.tiers[1].savings = 1500;
      base.tiers[2].savings = 2500;
      base.tiers[0].timeLabel = '15 min';
      base.tiers[1].timeLabel = '1–2 hrs';
      base.tiers[2].timeLabel = '1 day';
      return base;
    }

    const tiny = origCustom(rawName);
    tiny.scale = 'micro';
    tiny.impactText = '0.2 kg';
    tiny.savingsLabel = '₹280';
    return tiny;
  };
})();


;
/* === vision-engine.js === */
// ScrapGenius — In-Browser Geometric Vision & Live Camera Guide Engine
// Real Canvas edge detection, bounding box, aspect ratio, tilt, lighting, dominant color & zero-text classification.
// Designed to run offline right in the browser, and seamlessly upgrade with Phase 2 Vision AI / depth models.

window.SG_VISION = (function () {
  const GENIUS_UNLOCKS = [
    { level: 1, name: { tanglish: 'Fun Basics', tamil: 'அடிப்படை', english: 'Fun Basics' }, desc: { tanglish: 'Bounding box, roast & simple steps', tamil: 'அடிப்படை பெட்டி, ரோஸ்ட் & எளிய செய்முறை', english: 'Bounding box, roast & quick steps' } },
    { level: 2, name: { tanglish: 'Geometry Pro', tamil: 'ஜியோமெட்ரி புரோ', english: 'Geometry Pro' }, desc: { tanglish: 'Aspect ratio, symmetry & live cut-lines', tamil: 'விகிதம், சமச்சீர் & வெட்டுக் கோடுகள்', english: 'Aspect ratio, symmetry & live cut-lines' } },
    { level: 3, name: { tanglish: 'Maker Specs', tamil: 'மேக்கர் அளவுகள்', english: 'Maker Specs' }, desc: { tanglish: 'Est. real size (cm/m), area & material palette', tamil: 'அளவு (cm/m), பரப்பளவு & நிறப் பகுப்பாய்வு', english: 'Est. dimensions (cm/m), area & color palette' } },
    { level: 4, name: { tanglish: 'Engineer Notes', tamil: 'இன்ஜினியர் குறிப்பு', english: 'Engineer Notes' }, desc: { tanglish: 'Load/edge tolerance, ₹ ROI & CO₂ impact', tamil: 'வலிமை, ₹ செலவு/சேமிப்பு & CO₂ தாக்கம்', english: 'Tolerance tips, cost breakdown & CO₂ saved' } },
    { level: 5, name: { tanglish: 'Architect Pro', tamil: 'ஆர்க்கிடெக்ட் புரோ', english: 'Architect Pro' }, desc: { tanglish: 'Alignment grid, tilt angle & payback phase', tamil: 'சாய்வு கோணம் & கிரிட் பிளான்', english: 'Tilt angle, alignment grid & phasing' } },
    { level: 6, name: { tanglish: 'Thalaivar Spec', tamil: 'தலைவர் மாஸ்டர்', english: 'Master Spec' }, desc: { tanglish: 'Full pro optimization & technical summary', tamil: 'முழு தொழில்நுட்ப சுருக்கம் & மேம்பாடு', english: 'Full technical sheet & pro optimization' } }
  ];

  // Quick real-world size calibration presets (no typing needed!)
  const SCALE_REFS = {
    auto: { id: 'auto', icon: '✨', label: { tanglish: 'Auto', tamil: 'ஆட்டோ', english: 'Auto' } },
    micro: { id: 'micro', icon: '✋', label: { tanglish: 'Hand / Coin', tamil: 'கை / காசு', english: 'Hand / Coin' } },
    midi: { id: 'midi', icon: '🪑', label: { tanglish: 'Chair / Bike', tamil: 'நாற்காலி', english: 'Chair / Bike' } },
    macro: { id: 'macro', icon: '🚪', label: { tanglish: 'Door / Building', tamil: 'கட்டிடம்', english: 'Door / Building' } }
  };

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function detectMaterialTone(swatches) {
    if (!swatches.length) return 'mixed';
    const top = swatches[0];
    const { h, s, l } = rgbToHsl(top.r, top.g, top.b);
    if (l > 80 && s < 20) return 'paper';
    if (h >= 20 && h <= 45 && s >= 18 && l >= 28 && l <= 74) return 'cardboard_wood';
    if (s < 16 && l >= 35 && l <= 75) return 'concrete_metal';
    if (l < 28) return 'dark_rubber_tech';
    if (h >= 165 && h <= 245 && s >= 25) return 'plastic_denim';
    if (h >= 75 && h <= 160 && s >= 22) return 'eco_outdoor';
    return 'mixed';
  }

  // Analyze an image dataURL or HTMLVideoElement on a fast offscreen canvas
  function analyzeSource(source, refScale = 'auto') {
    const W = 160;
    const H = 120;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(source, 0, 0, W, H);
    const img = ctx.getImageData(0, 0, W, H);
    const px = img.data;

    // 1. Grayscale + brightness + simple Sobel edge energy
    const gray = new Float32Array(W * H);
    let lumSum = 0;
    for (let i = 0; i < W * H; i++) {
      const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[i] = l;
      lumSum += l;
    }
    const avgBrightness = Math.round((lumSum / (W * H)) / 2.55); // 0-100

    let edgeTotal = 0;
    let minX = W, maxX = 0, minY = H, maxY = 0;
    let strongCount = 0;
    let sumGx = 0, sumGy = 0;
    let sumX = 0, sumY = 0;
    const edgeThreshold = 42;
    const rowEdges = new Float32Array(H);
    const colEdges = new Float32Array(W);

    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        const gx = -gray[idx - W - 1] + gray[idx - W + 1] - 2 * gray[idx - 1] + 2 * gray[idx + 1] - gray[idx + W - 1] + gray[idx + W + 1];
        const gy = -gray[idx - W - 1] - 2 * gray[idx - W] - gray[idx - W + 1] + gray[idx + W - 1] + 2 * gray[idx + W] + gray[idx + W + 1];
        const mag = Math.hypot(gx, gy);
        edgeTotal += mag;
        if (mag > edgeThreshold) {
          strongCount++;
          sumX += x; sumY += y;
          rowEdges[y]++; colEdges[x]++;
          if (Math.abs(gx) > Math.abs(gy) * 0.5) {
            sumGx += Math.abs(gx);
          } else {
            sumGy += Math.abs(gy);
          }
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Fallback box if image is very smooth/minimal
    if (strongCount < 40 || maxX <= minX || maxY <= minY) {
      minX = Math.round(W * 0.18); maxX = Math.round(W * 0.82);
      minY = Math.round(H * 0.14); maxY = Math.round(H * 0.86);
    } else {
      // Tighten slightly using 5%-95% edge projection so single outlier specs don't inflate box
      const findBounds = (arr, total) => {
        let acc = 0, lo = 0, hi = arr.length - 1;
        for (let i = 0; i < arr.length; i++) { acc += arr[i]; if (acc >= total * 0.05) { lo = i; break; } }
        acc = 0;
        for (let i = arr.length - 1; i >= 0; i--) { acc += arr[i]; if (acc >= total * 0.05) { hi = i; break; } }
        return [lo, hi];
      };
      const [bx1, bx2] = findBounds(colEdges, strongCount);
      const [by1, by2] = findBounds(rowEdges, strongCount);
      if (bx2 - bx1 > 12) { minX = bx1; maxX = bx2; }
      if (by2 - by1 > 12) { minY = by1; maxY = by2; }
    }

    const box = {
      x: minX / W,
      y: minY / H,
      w: Math.max(0.18, (maxX - minX) / W),
      h: Math.max(0.18, (maxY - minY) / H)
    };
    const centerX = box.x + box.w / 2;
    const centerY = box.y + box.h / 2;
    const offsetDist = Math.hypot(centerX - 0.5, centerY - 0.5);
    const fillRatio = Math.min(1, box.w * box.h);
    const aspectRatio = Number(((box.w * W) / Math.max(1, box.h * H)).toFixed(2));
    const sharpness = Math.min(100, Math.round((edgeTotal / (W * H)) * 2.1));

    // Estimate dominant tilt/orientation bias (-25 to +25 deg approx heuristic)
    const dirRatio = (sumGx - sumGy) / Math.max(1, sumGx + sumGy);
    const tiltDeg = Math.round(Math.max(-18, Math.min(18, dirRatio * 12)));

    // 2. Sample dominant colors inside bounding box
    const buckets = {};
    for (let y = Math.floor(minY); y <= Math.floor(maxY); y += 2) {
      for (let x = Math.floor(minX); x <= Math.floor(maxX); x += 2) {
        const i = (y * W + x) * 4;
        const r = px[i], g = px[i + 1], b = px[i + 2];
        const key = `${Math.round(r / 32) * 32}_${Math.round(g / 32) * 32}_${Math.round(b / 32) * 32}`;
        if (!buckets[key]) buckets[key] = { r: 0, g: 0, b: 0, n: 0 };
        buckets[key].r += r; buckets[key].g += g; buckets[key].b += b; buckets[key].n++;
      }
    }
    const swatches = Object.values(buckets)
      .sort((a, b) => b.n - a.n)
      .slice(0, 4)
      .map((c) => {
        const r = Math.round(c.r / c.n), g = Math.round(c.g / c.n), b = Math.round(c.b / c.n);
        return { r, g, b, hex: rgbToHex(r, g, b) };
      });

    const materialTone = detectMaterialTone(swatches);
    const edgeDensity = strongCount / (W * H);

    // 3. Geometric shape class
    let shapeClass = 'boxy';
    if (aspectRatio < 0.72) shapeClass = 'tall_vertical';
    else if (aspectRatio > 1.48) shapeClass = 'wide_horizontal';
    else if (fillRatio > 0.56 && edgeDensity > 0.14) shapeClass = 'architectural_plane';
    else if (Math.abs(aspectRatio - 1) <= 0.22 && sharpness > 32) shapeClass = 'compact_round';
    else if (materialTone === 'paper' && fillRatio > 0.25) shapeClass = 'flat_sheet';

    // 4. Determine scale (honoring user's quick size ref if tapped!)
    let estimatedScale = 'micro';
    if (refScale && refScale !== 'auto') {
      estimatedScale = refScale;
    } else if (edgeDensity > 0.19 && fillRatio > 0.55 && materialTone === 'concrete_metal') {
      estimatedScale = 'macro';
    } else if (aspectRatio > 1.65 && fillRatio > 0.52 && (materialTone === 'concrete_metal' || materialTone === 'cardboard_wood')) {
      estimatedScale = 'macro';
    } else if (fillRatio > 0.45 && edgeDensity > 0.14) {
      estimatedScale = 'midi';
    }

    // 5. Real-world dimensional estimate based on calibration scale
    let dims = '';
    let areaText = '';
    let cutHint = '';
    let tolerance = '';
    let co2Text = '';
    if (estimatedScale === 'macro') {
      const wM = Math.max(4, Math.round(6 + aspectRatio * 4.5));
      const hM = Math.max(3, Math.round(wM / Math.max(0.55, aspectRatio)));
      dims = `~${wM} × ${hM} m`;
      areaText = `~${wM * hM} m²`;
      cutHint = `Zone split: 35% public / 65% utility`;
      tolerance = `Verify load limit, drainage slope & fire exit width`;
      co2Text = `~${Math.round(wM * hM * 42)} kg CO₂ saved vs rebuild`;
    } else if (estimatedScale === 'midi') {
      const wCm = Math.round(55 + aspectRatio * 38);
      const hCm = Math.round(wCm / Math.max(0.5, aspectRatio));
      dims = `~${wCm} × ${hCm} cm`;
      areaText = `~${((wCm * hCm) / 10000).toFixed(2)} m²`;
      cutHint = `Balance axis at ${Math.round(50)}% center`;
      tolerance = `Sand edges ±2 mm; test joint load before use`;
      co2Text = `~${(4.5 + fillRatio * 6).toFixed(1)} kg CO₂ saved`;
    } else {
      const hCm = shapeClass === 'tall_vertical' ? 22 : shapeClass === 'flat_sheet' ? 29 : 14;
      const wCm = Math.max(5, Math.round(hCm * Math.max(0.35, Math.min(2.2, aspectRatio))));
      dims = `~${wCm} × ${hCm} cm`;
      areaText = `~${wCm * hCm} cm²`;
      cutHint = shapeClass === 'tall_vertical' ? `Primary cut at 35% from top` : `Fold / split at 50% axis`;
      tolerance = `Trim cleanly ±3 mm; tape sharp edges`;
      co2Text = `~${(0.3 + fillRatio * 0.9).toFixed(2)} kg CO₂ saved`;
    }

    // 6. Pick best matching curated item (zero text needed!)
    const candidateId = pickItemIdFromGeometry(estimatedScale, shapeClass, materialTone, aspectRatio);
    const alignmentStatus = offsetDist < 0.14 ? 'centered' : offsetDist < 0.24 ? 'slightly_off' : 'recenter';
    const lightingStatus = avgBrightness < 28 ? 'dark' : avgBrightness > 88 ? 'bright' : 'good';
    const confidence = Math.max(64, Math.min(96, Math.round(68 + (sharpness > 30 ? 12 : 4) + (alignmentStatus === 'centered' ? 10 : 3) + (fillRatio > 0.2 && fillRatio < 0.85 ? 6 : 0))));

    // Determine suggested guide cut-line (normalized 0-1)
    const cutLine = shapeClass === 'tall_vertical'
      ? { type: 'horizontal', ratio: 0.35, label: 'CUT 35%' }
      : estimatedScale === 'macro'
      ? { type: 'grid', ratio: 0.5, label: 'ZONE GRID' }
      : shapeClass === 'wide_horizontal'
      ? { type: 'vertical', ratio: 0.5, label: 'AXIS 50%' }
      : { type: 'diagonal', ratio: 0.45, label: 'FOLD / CUT' };

    return {
      box,
      centerX,
      centerY,
      offsetDist,
      fillRatio: Math.round(fillRatio * 100),
      aspectRatio,
      brightness: avgBrightness,
      sharpness,
      tiltDeg,
      swatches,
      materialTone,
      shapeClass,
      estimatedScale,
      dims,
      areaText,
      cutHint,
      tolerance,
      co2Text,
      candidateId,
      alignmentStatus,
      lightingStatus,
      confidence,
      cutLine,
      edgeDensity: Number(edgeDensity.toFixed(3))
    };
  }

  function pickItemIdFromGeometry(scale, shape, tone, ratio) {
    if (scale === 'macro') {
      if (shape === 'wide_horizontal' && tone === 'concrete_metal') return 'old_factory';
      if (tone === 'eco_outdoor') return 'vacant_plot';
      if (ratio > 1.35) return 'empty_rooftop';
      if (tone === 'dark_rubber_tech') return 'old_theatre';
      return 'abandoned_house';
    }
    if (scale === 'midi') {
      if (tone === 'plastic_denim') return 'old_jeans';
      if (tone === 'cardboard_wood') return 'broken_chair';
      if (shape === 'wide_horizontal') return 'old_cycle';
      if (shape === 'compact_round') return 'broken_bucket';
      return 'old_keyboard';
    }
    // micro
    if (tone === 'paper') return 'scrap_paper';
    if (tone === 'cardboard_wood') return 'cardboard_box';
    if (shape === 'tall_vertical') return 'plastic_bottle';
    if (shape === 'compact_round') return tone === 'dark_rubber_tech' ? 'dead_bulb' : 'glass_jar';
    if (tone === 'dark_rubber_tech') return 'tangled_cables';
    if (tone === 'concrete_metal') return 'biscuit_tin';
    return 'shampoo_bottle';
  }

  function analyzeDataUrl(dataUrl, refScale = 'auto') {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try { resolve(analyzeSource(img, refScale)); }
        catch (err) { reject(err); }
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  // Draw crisp geometric blueprint HUD overlay onto any canvas (used on result preview + live camera guide!)
  function drawGeometryOverlay(canvas, imgOrVideo, geo, geniusLevel = 1, activeStepIdx = 0) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    if (imgOrVideo) {
      // Draw cover-fit or contain-fit cleanly
      ctx.drawImage(imgOrVideo, 0, 0, W, H);
    }

    // Subtle dark blueprint tint outside object box so geometry pops
    const bx = geo.box.x * W;
    const by = geo.box.y * H;
    const bw = geo.box.w * W;
    const bh = geo.box.h * H;

    ctx.fillStyle = 'rgba(15, 28, 22, 0.24)';
    ctx.fillRect(0, 0, W, by);
    ctx.fillRect(0, by + bh, W, H - (by + bh));
    ctx.fillRect(0, by, bx, bh);
    ctx.fillRect(bx + bw, by, W - (bx + bw), bh);

    // Architect Grid (Lv.5+ or macro)
    if (geniusLevel >= 5 || geo.cutLine.type === 'grid') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(bx + (bw * i) / 3, by); ctx.lineTo(bx + (bw * i) / 3, by + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by + (bh * i) / 3); ctx.lineTo(bx + bw, by + (bh * i) / 3); ctx.stroke();
      }
    }

    // Bounding box outline
    ctx.strokeStyle = '#39B07C';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, bw, bh);

    // Bold mango corner brackets
    const cl = Math.min(24, bw * 0.22, bh * 0.22);
    ctx.strokeStyle = '#F5A623';
    ctx.lineWidth = 5;
    const corners = [
      [bx, by, 1, 1], [bx + bw, by, -1, 1],
      [bx, by + bh, 1, -1], [bx + bw, by + bh, -1, -1]
    ];
    corners.forEach(([x, y, dx, dy]) => {
      ctx.beginPath(); ctx.moveTo(x + dx * cl, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * cl); ctx.stroke();
    });

    // Cut/Fold/Zone guide line (Lv.2+ or step-guided mode)
    if (geniusLevel >= 2 || activeStepIdx >= 0) {
      ctx.save();
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = '#FFE082';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      if (geo.cutLine.type === 'horizontal') {
        const ly = by + bh * geo.cutLine.ratio;
        ctx.moveTo(bx - 6, ly); ctx.lineTo(bx + bw + 6, ly);
      } else if (geo.cutLine.type === 'vertical') {
        const lx = bx + bw * geo.cutLine.ratio;
        ctx.moveTo(lx, by - 6); ctx.lineTo(lx, by + bh + 6);
      } else if (geo.cutLine.type === 'diagonal') {
        ctx.moveTo(bx, by + bh * 0.65); ctx.lineTo(bx + bw, by + bh * 0.22);
      } else {
        ctx.moveTo(bx + bw / 2, by); ctx.lineTo(bx + bw / 2, by + bh);
        ctx.moveTo(bx, by + bh / 2); ctx.lineTo(bx + bw, by + bh / 2);
      }
      ctx.stroke();
      ctx.restore();

      // Label pill on cut line
      const tag = geo.cutLine.label;
      ctx.font = 'bold 12px system-ui, sans-serif';
      const tw = ctx.measureText(tag).width + 14;
      const tx = Math.min(W - tw - 8, Math.max(8, bx + 8));
      const ty = Math.max(8, by + bh * (geo.cutLine.ratio || 0.35) - 24);
      ctx.fillStyle = 'rgba(30, 37, 33, 0.85)';
      ctx.fillRect(tx, ty, tw, 20);
      ctx.fillStyle = '#FFE082';
      ctx.fillText(tag, tx + 7, ty + 14);
    }

    // Center crosshair
    const cx = bx + bw / 2;
    const cy = by + bh / 2;
    ctx.strokeStyle = '#39B07C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
    ctx.stroke();

    // Dimension / Ratio tag (Lv.2+ shows ratio, Lv.3+ shows real est. dims!)
    const dimLabel = geniusLevel >= 3
      ? `${geo.dims}  (${geo.aspectRatio}:1)`
      : geniusLevel >= 2
      ? `Ratio ${geo.aspectRatio}:1`
      : `Detected ${geo.confidence}%`;
    ctx.font = 'bold 13px system-ui, sans-serif';
    const dw = ctx.measureText(dimLabel).width + 16;
    const dx = Math.min(W - dw - 8, Math.max(8, bx));
    const dy = by > 30 ? by - 26 : Math.min(H - 28, by + bh + 6);
    ctx.fillStyle = '#1F7A54';
    ctx.fillRect(dx, dy, dw, 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(dimLabel, dx + 8, dy + 15);
  }

  return {
    analyzeSource,
    analyzeDataUrl,
    drawGeometryOverlay,
    GENIUS_UNLOCKS,
    SCALE_REFS
  };
})();


;
/* === ai-vision.js === */
// ScrapGenius — Real In-Browser AI Object & Waste Recognition Engine
// Uses TensorFlow.js + COCO-SSD (real bounding boxes) + MobileNet v2 (1000+ everyday item classes)
// Runs 100% client-side with zero API keys! Gracefully falls back to offline geometry if unreachable.

window.SG_AI = (function () {
  const CDN = {
    tf: 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js',
    coco: 'https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js',
    mobilenet: 'https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js'
  };

  let state = {
    status: 'idle', // idle | loading | ready | offline
    cocoModel: null,
    mobileModel: null,
    loadPromise: null
  };

  // Map real COCO-SSD / ImageNet MobileNet labels to ScrapGenius curated 30-item IDs
  const LABEL_MAP = [
    { id: 'plastic_bottle', terms: ['water bottle', 'plastic bottle', 'pop bottle', 'soda bottle', 'bottle', 'flask', 'water jug', 'jug', 'pill bottle', 'lotion', 'perfume'] },
    { id: 'shampoo_bottle', terms: ['shampoo', 'soap dispenser', 'detergent', 'sunscreen', 'hairspray'] },
    { id: 'glass_jar', terms: ['jar', 'mason jar', 'vase', 'wine bottle', 'beer bottle', 'glass', 'beaker', 'pitcher', 'carafe', 'goblet'] },
    { id: 'biscuit_tin', terms: ['tin', 'can', 'soda can', 'beer can', 'canister', 'metal', 'container', 'cookie jar', 'drum', 'cylinder'] },
    { id: 'cardboard_box', terms: ['cardboard', 'carton', 'box', 'crate', 'pack', 'package', 'hamper', 'mailbag', 'tissue box', 'pizza box'] },
    { id: 'scrap_paper', terms: ['paper', 'envelope', 'newspaper', 'magazine', 'book', 'notebook', 'comic', 'menu', 'paper towel', 'handkerchief', 'binder', 'letter', 'document', 'receipt', 'note'] },
    { id: 'egg_tray', terms: ['egg', 'eggnog', 'tray'] },
    { id: 'coffee_grounds', terms: ['coffee grounds', 'used coffee', 'espresso', 'coffee cup', 'coffee mug', 'tea bag', 'tea leaf', 'coffeepot', 'teapot'] },
    { id: 'dead_bulb', terms: ['bulb', 'light bulb', 'lamp', 'spotlight', 'lampshade', 'lantern', 'torch'] },
    { id: 'tangled_cables', terms: ['cable', 'wire', 'cord', 'charger', 'power', 'plug', 'extension', 'earphone', 'headphone', 'usb', 'mouse', 'remote'] },
    { id: 'old_keyboard', terms: ['keyboard', 'typewriter', 'laptop', 'computer', 'notebook computer'] },
    { id: 'old_jeans', terms: ['jean', 'jeans', 'denim', 'trouser', 'pants', 'shorts', 'jacket', 'shirt', 't-shirt', 'jersey', 'cloth', 'fabric', 'backpack', 'tote'] },
    { id: 'old_shoes', terms: ['shoe', 'sneaker', 'boot', 'sandal', 'slipper', 'loafer', 'running shoe', 'clog'] },
    { id: 'broken_umbrella', terms: ['umbrella', 'parasol'] },
    { id: 'broken_bucket', terms: ['bucket', 'pail', 'tub', 'basin', 'trash can', 'waste container', 'dustbin', 'ashcan', 'barrel', 'bin'] },
    { id: 'broken_chair', terms: ['chair', 'folding chair', 'rocking chair', 'armchair', 'stool', 'bench', 'couch', 'sofa', 'table', 'desk', 'furniture', 'bed'] },
    { id: 'old_cycle', terms: ['bicycle', 'bike', 'mountain bike', 'tandem', 'tricycle', 'moped', 'scooter', 'wheel', 'tire'] },
    { id: 'banana_peel', terms: ['banana', 'orange', 'lemon', 'apple', 'fruit', 'vegetable', 'peel', 'compost', 'cabbage', 'broccoli', 'carrot', 'cucumber'] },
    { id: 'milk_pouch', terms: ['milk', 'packet', 'pouch', 'bag', 'plastic bag', 'shopping bag', 'wrapper', 'foil'] },
    { id: 'empty_rooftop', terms: ['roof', 'terrace', 'patio', 'balcony', 'deck', 'railing', 'courtyard'] },
    { id: 'abandoned_house', terms: ['house', 'home', 'building', 'cottage', 'shack', 'cabin', 'villa', 'bungalow', 'ruin', 'wall', 'window', 'door', 'brick'] },
    { id: 'old_factory', terms: ['factory', 'warehouse', 'industrial', 'barn', 'hangar', 'garage', 'mill', 'concrete', 'bridge'] },
    { id: 'vacant_plot', terms: ['park', 'field', 'lawn', 'meadow', 'garden', 'yard', 'lot', 'ground', 'grass', 'soil', 'tree', 'plant', 'forest'] },
    { id: 'closed_shop', terms: ['shop', 'store', 'bakery', 'cafe', 'restaurant', 'bookstore', 'market', 'booth', 'kiosk', 'barbershop'] },
    { id: 'old_theatre', terms: ['theater', 'theatre', 'cinema', 'auditorium', 'stage', 'hall', 'screen'] }
  ];

  // Skip obviously non-waste background labels when choosing best candidate
  const IGNORE_LABELS = new Set(['person', 'human', 'face', 'man', 'woman', 'boy', 'girl', 'spotlight', 'studio couch']);

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[data-sg-cdn="${url}"]`);
      if (existing) {
        if (existing.dataset.loaded === '1') { resolve(); return; }
        existing.remove();
      }
      const s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.dataset.sgCdn = url;
      const timer = setTimeout(() => {
        s.remove();
        reject(new Error('CDN timeout'));
      }, 25000);
      s.onload = () => {
        clearTimeout(timer);
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => {
        clearTimeout(timer);
        s.remove();
        reject(new Error('CDN load failed'));
      };
      document.head.appendChild(s);
    });
  }

  function ensureModels(onStatus) {
    if (state.status === 'ready') return Promise.resolve(true);
    if (state.loadPromise) return state.loadPromise;

    state.status = 'loading';
    if (onStatus) onStatus('🤖 Loading Real AI Vision (first time takes a few seconds)...');

    state.loadPromise = (async () => {
      try {
        await loadScript(CDN.tf);
        if (window.tf && window.tf.ready) {
          await window.tf.ready();
        }
        // Load COCO-SSD and MobileNet in parallel; tolerate partial failure!
        const jobs = [];
        jobs.push(
          loadScript(CDN.coco)
            .then(() => window.cocoSsd ? window.cocoSsd.load({ base: 'lite_mobilenet_v2' }) : null)
            .then((m) => { state.cocoModel = m; })
            .catch(() => {})
        );
        jobs.push(
          loadScript(CDN.mobilenet)
            .then(async () => {
              if (!window.mobilenet) return null;
              try { return await window.mobilenet.load({ version: 2, alpha: 0.75 }); }
              catch (_) { return await window.mobilenet.load({ version: 2, alpha: 0.5 }); }
            })
            .then((m) => { state.mobileModel = m; })
            .catch(() => {})
        );
        await Promise.all(jobs);

        if (state.cocoModel || state.mobileModel) {
          state.status = 'ready';
          return true;
        }
        state.status = 'offline';
        return false;
      } catch (_) {
        state.status = 'offline';
        return false;
      } finally {
        if (state.status !== 'ready') state.loadPromise = null;
      }
    })();

    return state.loadPromise;
  }

  function resetAndRetry(onStatus) {
    if (state.status === 'ready' || state.status === 'loading') return ensureModels(onStatus);
    state.status = 'idle';
    state.loadPromise = null;
    return ensureModels(onStatus);
  }

  function mapLabelToItemId(label) {
    const clean = String(label || '').toLowerCase();
    for (const entry of LABEL_MAP) {
      for (const term of entry.terms) {
        if (clean === term || clean.includes(term)) return entry.id;
      }
    }
    return null;
  }

  function cleanLabel(raw) {
    return String(raw || '').split(',')[0].trim();
  }

  async function detectElement(el) {
    const ok = await ensureModels();
    if (!ok) {
      return { engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null };
    }

    const srcW = el.videoWidth || el.naturalWidth || el.width || 1;
    const srcH = el.videoHeight || el.naturalHeight || el.height || 1;
    let boxes = [];
    let predictions = [];

    if (state.cocoModel) {
      try {
        const res = await state.cocoModel.detect(el, 6);
        boxes = (res || []).map((b) => ({
          label: cleanLabel(b.class),
          score: Math.round((b.score || 0) * 100),
          x: b.bbox[0] / srcW,
          y: b.bbox[1] / srcH,
          w: b.bbox[2] / srcW,
          h: b.bbox[3] / srcH
        })).filter((b) => b.score >= 30);
        boxes.forEach((b) => {
          predictions.push({
            label: b.label,
            score: b.score,
            source: 'COCO-SSD',
            mappedItemId: mapLabelToItemId(b.label)
          });
        });
      } catch (_) {}
    }

    // Full-frame + 70% Center-Crop ensemble for much higher object accuracy
    if (state.mobileModel) {
      const scoreMap = new Map();
      const addCls = (cls, weight) => {
        (cls || []).forEach((c) => {
          const lbl = cleanLabel(c.className);
          const sc = Math.round((c.probability || 0) * 100);
          if (sc < 10) return;
          const key = lbl.toLowerCase();
          const prev = scoreMap.get(key) || { label: lbl, score: 0, mappedItemId: mapLabelToItemId(lbl), hits: 0 };
          prev.score = Math.min(99, Math.round(prev.score + sc * weight));
          prev.hits += 1;
          scoreMap.set(key, prev);
        });
      };

      try {
        const clsFull = await state.mobileModel.classify(el, 6);
        addCls(clsFull, 0.7);
      } catch (_) {}

      // Center crop removes background clutter (walls, beds, desks)
      try {
        const cw = Math.max(120, Math.round(srcW * 0.7));
        const ch = Math.max(120, Math.round(srcH * 0.7));
        const sx = Math.round((srcW - cw) / 2);
        const sy = Math.round((srcH - ch) / 2);
        const crop = document.createElement('canvas');
        crop.width = 224;
        crop.height = 224;
        crop.getContext('2d').drawImage(el, sx, sy, cw, ch, 0, 0, 224, 224);
        const clsCrop = await state.mobileModel.classify(crop, 6);
        addCls(clsCrop, 0.65);
      } catch (_) {}

      scoreMap.forEach((v) => {
        // Bonus when both full frame and center crop agree
        const boost = v.hits >= 2 ? 12 : 0;
        predictions.push({
          label: v.label,
          score: Math.min(99, v.score + boost),
          source: v.hits >= 2 ? 'Ensemble (Full+Crop)' : 'MobileNet v2',
          mappedItemId: v.mappedItemId
        });
      });
    }

    // Deduplicate and rank (boost mapped ScrapGenius waste/craft items, penalize ignored background noise)
    const seen = new Set();
    const dedup = [];
    predictions
      .sort((a, b) => {
        const aIgn = IGNORE_LABELS.has(a.label.toLowerCase()) ? -50 : 0;
        const bIgn = IGNORE_LABELS.has(b.label.toLowerCase()) ? -50 : 0;
        const aMap = a.mappedItemId ? 15 : 0;
        const bMap = b.mappedItemId ? 15 : 0;
        return (b.score + bIgn + bMap) - (a.score + aIgn + aMap);
      })
      .forEach((p) => {
        const key = p.label.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        dedup.push(p);
      });

    // Confidence gate: hide random ultra-low guesses like "nematode (14%)" unless mapped to a real item
    const strong = dedup.filter((p) => p.score >= 22 || (p.mappedItemId && p.score >= 16));
    const top = strong[0] || null;
    const engine = state.cocoModel && state.mobileModel
      ? 'COCO-SSD + MobileNet Ensemble'
      : state.cocoModel
      ? 'COCO-SSD'
      : state.mobileModel
      ? 'MobileNet Ensemble'
      : 'offline';

    return {
      engine,
      topLabel: top ? top.label : null,
      confidence: top ? top.score : 0,
      mappedItemId: top ? top.mappedItemId : null,
      boxes,
      predictions: (strong.length ? strong : dedup).slice(0, 5)
    };
  }

  // Goal-Lock Check: verify that a follow-up / proof upload stays on the active goal item
  function verifyGoalMatch(targetItemId, aiRes) {
    if (!targetItemId || !aiRes || aiRes.engine === 'offline') {
      return { matched: true, reason: 'Offline check skipped' };
    }
    const preds = aiRes.predictions || [];
    if (!preds.length) return { matched: true, reason: 'No strong conflicting object detected' };
    const direct = preds.some((p) => p.mappedItemId === targetItemId);
    if (direct) return { matched: true, reason: 'Proof matches your active goal item!' };
    const conflicting = preds.find((p) => p.mappedItemId && p.mappedItemId !== targetItemId && p.score >= 45);
    if (conflicting) {
      return {
        matched: false,
        detected: conflicting.label,
        reason: `Looks like "${conflicting.label}" (${conflicting.score}%) instead of your active goal! Stay on the same item to finish the task.`
      };
    }
    return { matched: true, reason: 'Compatible with active goal' };
  }

  function detectDataUrl(dataUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        try { resolve(await detectElement(img)); }
        catch (_) { resolve({ engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null }); }
      };
      img.onerror = () => resolve({ engine: 'offline', topLabel: null, confidence: 0, boxes: [], predictions: [], mappedItemId: null });
      img.src = dataUrl;
    });
  }

  function drawAiBoxes(canvas, boxes) {
    if (!canvas || !boxes || !boxes.length) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    boxes.forEach((b) => {
      if (IGNORE_LABELS.has(b.label.toLowerCase()) && boxes.length > 1) return;
      const x = Math.max(2, b.x * W);
      const y = Math.max(2, b.y * H);
      const w = Math.min(W - x - 2, b.w * W);
      const h = Math.min(H - y - 2, b.h * H);

      ctx.strokeStyle = '#39B07C';
      ctx.lineWidth = Math.max(2.5, W * 0.004);
      ctx.strokeRect(x, y, w, h);

      const tag = `${b.label} ${b.score}%`;
      const fontSize = Math.max(12, Math.round(W * 0.022));
      ctx.font = `800 ${fontSize}px system-ui, sans-serif`;
      const tw = ctx.measureText(tag).width + 14;
      const th = fontSize + 10;
      const ly = y > th + 4 ? y - th : y + 4;
      ctx.fillStyle = '#1F7A54';
      ctx.fillRect(x, ly, tw, th);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(tag, x + 7, ly + fontSize + 2);
    });
  }

  return {
    getStatus: () => state.status,
    ensureModels,
    resetAndRetry,
    detectElement,
    detectDataUrl,
    mapLabelToItemId,
    verifyGoalMatch,
    drawAiBoxes
  };
})();


;
/* === anti-fraud.js === */
// ScrapGenius — Anti-Duplicate Photo Guard, GPS Location Tagging & Local Analytics
// Computes perceptual dHash + SHA-256 to block duplicate daily photo uploads,
// tracks optional user-consented GPS locations, and exports clean CSV/JSON datasets.

window.SG_GUARD = (function () {
  const GUARD_KEY = 'scrapgenius_guard_v1';

  const defaultStore = () => ({
    entries: [],       // Verified unique submissions
    blockedCount: 0,   // Total duplicate attempts prevented
    sameDayBlocked: 0, // Same-day duplicate attempts prevented
    locationOptIn: false
  });

  let store = defaultStore();
  try {
    const raw = JSON.parse(localStorage.getItem(GUARD_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      store = Object.assign(defaultStore(), raw);
      if (!Array.isArray(store.entries)) store.entries = [];
    }
  } catch (_) {}

  function save() {
    try { localStorage.setItem(GUARD_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function todayKey(ts = Date.now()) {
    return new Date(ts).toISOString().slice(0, 10);
  }

  function hammingDist(hex1, hex2) {
    if (!hex1 || !hex2 || hex1.length !== hex2.length) return 64;
    let dist = 0;
    for (let i = 0; i < hex1.length; i++) {
      let x = parseInt(hex1[i], 16) ^ parseInt(hex2[i], 16);
      while (x) { dist += x & 1; x >>= 1; }
    }
    return dist;
  }

  function computeDHashFromImage(img) {
    const cv = document.createElement('canvas');
    cv.width = 9;
    cv.height = 8;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0, 9, 8);
    const px = ctx.getImageData(0, 0, 9, 8).data;
    let bits = '';
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const i1 = (y * 9 + x) * 4;
        const i2 = (y * 9 + x + 1) * 4;
        const g1 = px[i1] * 0.299 + px[i1 + 1] * 0.587 + px[i1 + 2] * 0.114;
        const g2 = px[i2] * 0.299 + px[i2 + 1] * 0.587 + px[i2 + 2] * 0.114;
        bits += g1 > g2 ? '1' : '0';
      }
    }
    let hex = '';
    for (let i = 0; i < 64; i += 4) {
      hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
    }
    return hex;
  }

  function fallbackHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += Math.max(1, Math.floor(str.length / 2000))) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  async function computeSha256(dataUrl) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const enc = new TextEncoder().encode(String(dataUrl || ''));
        const buf = await crypto.subtle.digest('SHA-256', enc);
        return Array.from(new Uint8Array(buf)).slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    return fallbackHash(String(dataUrl || ''));
  }

  function computeFingerprints(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) { resolve({ dHash: '', sha256: '' }); return; }
      const img = new Image();
      img.onload = async () => {
        try {
          const dHash = computeDHashFromImage(img);
          const sha256 = await computeSha256(dataUrl);
          resolve({ dHash, sha256 });
        } catch (_) {
          resolve({ dHash: '', sha256: await computeSha256(dataUrl) });
        }
      };
      img.onerror = async () => resolve({ dHash: '', sha256: await computeSha256(dataUrl) });
      img.src = dataUrl;
    });
  }

  async function checkDuplicate(dataUrl, mode = 'scan') {
    const fp = await computeFingerprints(dataUrl);
    if (!fp.dHash && !fp.sha256) return { isDuplicate: false, sameDay: false, match: null, fp };

    const today = todayKey();
    let bestMatch = null;
    let bestDist = 64;

    for (let i = store.entries.length - 1; i >= 0; i--) {
      const e = store.entries[i];
      const exactSha = fp.sha256 && e.sha256 && fp.sha256 === e.sha256;
      const dist = (fp.dHash && e.dHash) ? hammingDist(fp.dHash, e.dHash) : 64;
      if (exactSha || dist <= 6) {
        if (exactSha || dist < bestDist) {
          bestDist = exactSha ? 0 : dist;
          bestMatch = e;
          if (exactSha && e.day === today) break;
        }
      }
    }

    if (bestMatch) {
      const sameDay = bestMatch.day === today;
      return {
        isDuplicate: true,
        sameDay,
        distance: bestDist,
        match: bestMatch,
        fp,
        mode
      };
    }

    return { isDuplicate: false, sameDay: false, distance: 64, match: null, fp, mode };
  }

  function recordBlocked(sameDay) {
    store.blockedCount += 1;
    if (sameDay) store.sameDayBlocked += 1;
    save();
  }

  function haversineMeters(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function requestLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('GPS not supported on this device/browser'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          store.locationOptIn = true;
          save();
          resolve({
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
            accuracy: Math.round(pos.coords.accuracy || 0),
            capturedAt: Date.now()
          });
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }

  function checkNearbyRepeat(loc, windowMs = 5 * 60 * 1000, minMeters = 15) {
    if (!loc) return null;
    const now = Date.now();
    for (let i = store.entries.length - 1; i >= 0; i--) {
      const e = store.entries[i];
      if (!e.loc || now - e.ts > windowMs) continue;
      const dist = haversineMeters(loc.lat, loc.lng, e.loc.lat, e.loc.lng);
      if (dist <= minMeters) return { entry: e, meters: dist };
    }
    return null;
  }

  function recordSubmission(payload) {
    const ts = Date.now();
    const entry = {
      id: ts.toString(36) + Math.random().toString(36).slice(2, 5),
      ts,
      day: todayKey(ts),
      timeStr: new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      dateStr: new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      dHash: (payload.fp && payload.fp.dHash) || payload.dHash || '',
      sha256: (payload.fp && payload.fp.sha256) || payload.sha256 || '',
      label: payload.label || 'Unknown item',
      itemId: payload.itemId || '',
      scale: payload.scale || 'micro',
      mode: payload.mode || 'scan', // scan | cleanup
      engine: payload.engine || 'offline',
      confidence: Number(payload.confidence || 0),
      loc: payload.loc || null,
      area: payload.area || ''
    };
    store.entries.push(entry);
    if (store.entries.length > 250) store.entries = store.entries.slice(-250);
    save();
    return entry;
  }

  function getAnalytics() {
    const today = todayKey();
    const byLabel = {};
    let locsCount = 0;
    let todayCount = 0;
    let cleanupCount = 0;

    store.entries.forEach((e) => {
      const k = e.label || 'Unknown';
      byLabel[k] = (byLabel[k] || 0) + 1;
      if (e.loc) locsCount += 1;
      if (e.day === today) todayCount += 1;
      if (e.mode === 'cleanup') cleanupCount += 1;
    });

    const topLabels = Object.entries(byLabel)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([label, count]) => ({ label, count }));

    return {
      totalVerified: store.entries.length,
      todayCount,
      cleanupCount,
      duplicatesBlocked: store.blockedCount,
      sameDayBlocked: store.sameDayBlocked,
      locationsTracked: locsCount,
      topLabels,
      recent: store.entries.slice(-8).reverse(),
      locationOptIn: store.locationOptIn
    };
  }

  function exportJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      note: 'Local device analytics log (unique verified photos & optional GPS tags)',
      analytics: getAnalytics(),
      entries: store.entries
    }, null, 2);
  }

  function exportCsv() {
    const header = ['id', 'date', 'time', 'mode', 'label', 'scale', 'confidence', 'engine', 'lat', 'lng', 'accuracy_m', 'area', 'dHash'];
    const rows = store.entries.map((e) => [
      e.id, e.day, e.timeStr, e.mode,
      `"${String(e.label || '').replace(/"/g, '""')}"`,
      e.scale, e.confidence, `"${e.engine}"`,
      e.loc ? e.loc.lat : '', e.loc ? e.loc.lng : '', e.loc ? e.loc.accuracy : '',
      `"${String(e.area || '').replace(/"/g, '""')}"`,
      e.dHash
    ].join(','));
    return [header.join(','), ...rows].join('\n');
  }

  return {
    computeFingerprints,
    hammingDist,
    checkDuplicate,
    recordBlocked,
    requestLocation,
    checkNearbyRepeat,
    recordSubmission,
    getAnalytics,
    exportJson,
    exportCsv
  };
})();


;
/* === photo-auditor.js === */
// ScrapGenius — Strict 2-Pass Photo Auditor (v24)
// Enforces BOTH Pass 1 (Quality, Sharpness/Blur, Blank/Censor, Duplicate, AI-Image Markers)
// AND Pass 2 (No Person/Selfie, No Unwanted/Unsafe/Screen, Purpose Match) before ANY photo
// can be shared, posted, or submitted anywhere in the app.
//
// HONEST DEVELOPER NOTE: Runs real client-side math (Laplacian blur, tile censor check,
// dHash/SHA-256 duplicate check, metadata/filename AI markers, skin-ratio pre-check) +
// TensorFlow.js COCO-SSD / MobileNet object checks. 100% foolproof deepfake/AI-art &
// server-enforced moderation requires a backend AI moderation service during online launch.
window.SG_PHOTO_AUDIT = (function () {
  const MIN_WIDTH = 160;
  const MIN_HEIGHT = 160;
  const MAX_ASPECT = 4.5;
  const MIN_MEAN_LUMA = 18;
  const MAX_MEAN_LUMA = 246;
  const MIN_STD_LUMA = 12;
  const MIN_SHARPNESS_VAR = 40; // Laplacian variance blur threshold
  const MAX_SKIN_RATIO = 0.44;
  const MAX_FLAT_TILES = 7; // out of 16 (4x4 grid)

  const AI_FILENAME_TERMS = [
    'midjourney', 'dalle', 'dall-e', 'dall_e', 'stable_diffusion', 'stablediffusion',
    'sdxl', 'flux', 'firefly', 'ideogram', 'leonardo', 'comfyui', 'automatic1111',
    'ai_gen', 'aigen', 'ai-gen', 'generated', 'chatgpt', 'copilot', 'bing_image',
    'imagen', 'synthid', 'gemini_generated', 'dreamstudio', 'nightcafe', 'craiyon'
  ];

  const AI_META_MARKERS = [
    'midjourney', 'dall-e', 'dall·e', 'stable diffusion', 'comfyui', 'automatic1111',
    'adobe firefly', 'trainedalgorithmicmedia', 'c2pa', 'synthid', 'imagen',
    'ideogram', 'leonardo.ai', 'negative prompt', 'cfg scale', 'steps:', 'sampler:'
  ];

  const PERSON_TERMS = [
    'person', 'human', 'face', 'selfie', 'man', 'woman', 'boy', 'girl', 'child',
    'baby', 'groom', 'bride', 'bikini', 'maillot', 'brassiere', 'miniskirt',
    'swimsuit', 'swimming trunks', 'lingerie', 'underwear', 'wig', 'diaper',
    'neck brace', 'pajama', 'kimono', 'sarong', 'suit'
  ];

  const UNWANTED_TERMS = [
    'gun', 'rifle', 'revolver', 'pistol', 'assault rifle', 'weapon', 'knife', 'cleaver',
    'sword', 'bomb', 'grenade', 'alcohol', 'beer', 'wine', 'vodka', 'whiskey',
    'cigarette', 'tobacco', 'cigar', 'bong', 'syringe', 'blood',
    'television', 'monitor', 'screen', 'web site', 'comic book', 'cartoon',
    'oscilloscope', 'slot', 'scoreboard', 'menu', 'crossword'
  ];

  const TREE_TERMS = [
    'tree', 'plant', 'leaf', 'leaves', 'potted plant', 'pot', 'flower', 'flowerpot',
    'garden', 'grass', 'soil', 'branch', 'palm', 'forest', 'park', 'lawn', 'fern',
    'moss', 'herb', 'bush', 'shrub', 'sapling', 'seedling', 'bamboo', 'cactus',
    'broccoli', 'daisy', 'sunflower', 'rose', 'valley', 'meadow', 'yard'
  ];

  const CLEANUP_TERMS = [
    'bottle', 'cup', 'bag', 'plastic', 'wrapper', 'paper', 'newspaper', 'cardboard',
    'box', 'can', 'tin', 'carton', 'trash', 'waste', 'bin', 'dustbin', 'ashcan',
    'garbage', 'bucket', 'street', 'road', 'sidewalk', 'pavement', 'curb', 'park',
    'litter', 'packet', 'pouch', 'container', 'bowl', 'plate', 'jar', 'tissue',
    'envelope', 'backpack', 'umbrella', 'shoe', 'tire', 'bench', 'fence', 'wall'
  ];

  function loadImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not read photo'));
      img.src = dataUrl;
    });
  }

  function decodeHeaderSample(dataUrl) {
    try {
      const comma = String(dataUrl || '').indexOf(',');
      if (comma < 0) return '';
      const b64 = dataUrl.slice(comma + 1, comma + 64000).replace(/\s/g, '');
      const chunkLen = b64.length - (b64.length % 4);
      if (chunkLen <= 0) return '';
      const raw = atob(b64.slice(0, Math.min(chunkLen, 48000)));
      return raw.toLowerCase();
    } catch (_) {
      return '';
    }
  }

  function detectAiMarkers(dataUrl, fileName = '') {
    const lowName = String(fileName || '').toLowerCase();
    for (const term of AI_FILENAME_TERMS) {
      if (lowName.includes(term)) {
        return { flagged: true, reason: 'AI-created photo detected from file tag. Please upload a real camera photo!' };
      }
    }
    const header = decodeHeaderSample(dataUrl);
    if (header) {
      for (const marker of AI_META_MARKERS) {
        if (header.includes(marker)) {
          return { flagged: true, reason: 'AI-created photo markers found. AI photos are strictly not allowed!' };
        }
      }
    }
    return { flagged: false, reason: '' };
  }

  // Computes luminance, contrast, Laplacian blur variance, censor flat tiles, skin ratio, green ratio, and synthetic flatness
  function analyzePixels(img) {
    const W = 160;
    const H = 120;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    const px = ctx.getImageData(0, 0, W, H).data;
    const N = W * H;
    const gray = new Float32Array(N);

    let sum = 0;
    let sumSq = 0;
    let skinCount = 0;
    let greenCount = 0;
    let highSatCount = 0;

    for (let i = 0; i < N; i++) {
      const r = px[i * 4];
      const g = px[i * 4 + 1];
      const b = px[i * 4 + 2];
      const y = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[i] = y;
      sum += y;
      sumSq += y * y;

      // YCbCr skin-tone range (conservative to avoid warm wood/terracotta false flags)
      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      if (y > 60 && y < 235 && cb >= 80 && cb <= 125 && cr >= 136 && cr <= 172) {
        skinCount += 1;
      }

      // Greenery ratio for plant/tree checks
      if (g > 45 && g > r * 1.08 && g > b * 1.08) {
        greenCount += 1;
      }

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      if (maxC > 60 && (maxC - minC) / maxC > 0.65) {
        highSatCount += 1;
      }
    }

    const mean = sum / N;
    const std = Math.sqrt(Math.max(0, sumSq / N - mean * mean));

    // Discrete Laplacian variance (blur detector)
    let lapSum = 0;
    let lapSq = 0;
    let lapN = 0;
    let microDiffSum = 0;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const idx = y * W + x;
        const c = gray[idx];
        const lap = -4 * c + gray[idx - 1] + gray[idx + 1] + gray[idx - W] + gray[idx + W];
        lapSum += lap;
        lapSq += lap * lap;
        lapN += 1;
        microDiffSum += Math.abs(c - gray[idx + 1]);
      }
    }
    const lapMean = lapSum / Math.max(1, lapN);
    const sharpnessVar = Math.max(0, lapSq / Math.max(1, lapN) - lapMean * lapMean);
    const microNoise = microDiffSum / Math.max(1, lapN);

    // 4x4 grid censor / solid-bar / mosaic detector
    let flatTiles = 0;
    const tw = Math.floor(W / 4);
    const th = Math.floor(H / 4);
    for (let ty = 0; ty < 4; ty++) {
      for (let tx = 0; tx < 4; tx++) {
        let ts = 0;
        let ts2 = 0;
        let tn = 0;
        for (let y = ty * th; y < (ty + 1) * th; y++) {
          for (let x = tx * tw; x < (tx + 1) * tw; x++) {
            const v = gray[y * W + x];
            ts += v;
            ts2 += v * v;
            tn += 1;
          }
        }
        const tm = ts / tn;
        const tStd = Math.sqrt(Math.max(0, ts2 / tn - tm * tm));
        if (tStd < 6.5) flatTiles += 1;
      }
    }

    // Center-region sharpness check for Audit Pass #2
    let cLapSum = 0;
    let cLapSq = 0;
    let cLapN = 0;
    for (let y = Math.floor(H * 0.2); y < Math.floor(H * 0.8); y++) {
      for (let x = Math.floor(W * 0.2); x < Math.floor(W * 0.8); x++) {
        const idx = y * W + x;
        const lap = -4 * gray[idx] + gray[idx - 1] + gray[idx + 1] + gray[idx - W] + gray[idx + W];
        cLapSum += lap;
        cLapSq += lap * lap;
        cLapN += 1;
      }
    }
    const cMean = cLapSum / Math.max(1, cLapN);
    const centerSharpness = Math.max(0, cLapSq / Math.max(1, cLapN) - cMean * cMean);

    return {
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      meanLuma: mean,
      stdLuma: std,
      sharpnessVar,
      centerSharpness,
      microNoise,
      flatTiles,
      skinRatio: skinCount / N,
      greenRatio: greenCount / N,
      highSatRatio: highSatCount / N
    };
  }

  function hasAnyTerm(labelStr, list) {
    const low = String(labelStr || '').toLowerCase();
    return list.some((t) => {
      if (t.length <= 3) return new RegExp(`\\b${t}\\b`, 'i').test(low);
      return low.includes(t);
    });
  }

  async function runTwoPassAudit({ dataUrl, fileName = '', purpose = 'scan', extraHashes = [], onProgress = null }) {
    const pass1Reasons = [];
    const pass2Reasons = [];
    let fp = { dHash: '', sha256: '' };
    let metrics = null;
    let aiEngine = 'smart-local';

    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image')) {
      return {
        ok: false,
        pass1: { ok: false, reasons: ['Invalid photo file. Please take or pick a clear photo!'] },
        pass2: { ok: false, reasons: ['Waiting for valid photo.'], engine: 'none' },
        blockedReason: 'Invalid photo file. Please take or pick a clear photo!',
        fp
      };
    }

    // ============ AUDIT PASS 1: Technical, Quality, Blur, Censor, AI-Markers & Duplicate ============
    if (onProgress) onProgress('🔍 Audit 1/2: Checking clarity, duplicates & real photo signals...');

    const aiMeta = detectAiMarkers(dataUrl, fileName);
    if (aiMeta.flagged) pass1Reasons.push(aiMeta.reason);

    let img = null;
    try {
      img = await loadImage(dataUrl);
    } catch (_) {
      pass1Reasons.push('Photo could not be opened. Please retake a clear photo.');
    }

    if (img) {
      metrics = analyzePixels(img);
      const aspect = Math.max(metrics.width, metrics.height) / Math.max(1, Math.min(metrics.width, metrics.height));
      if (metrics.width < MIN_WIDTH || metrics.height < MIN_HEIGHT) {
        pass1Reasons.push('Photo is too small or low quality. Please take a closer real photo.');
      }
      if (aspect > MAX_ASPECT) {
        pass1Reasons.push('Unusual screenshot strip shape blocked. Use a normal full photo.');
      }
      if (metrics.meanLuma < MIN_MEAN_LUMA) {
        pass1Reasons.push('Photo is too dark or lens covered. Move to bright light!');
      } else if (metrics.meanLuma > MAX_MEAN_LUMA) {
        pass1Reasons.push('Photo is too bright / blank white. Retake clearly!');
      }
      if (metrics.stdLuma < MIN_STD_LUMA) {
        pass1Reasons.push('Blank or solid-color censored photo blocked.');
      }
      if (metrics.flatTiles >= MAX_FLAT_TILES && metrics.stdLuma < 36) {
        pass1Reasons.push('Blocked or heavily censored area detected. Show the full real item!');
      }
      if (metrics.sharpnessVar < MIN_SHARPNESS_VAR) {
        pass1Reasons.push('Photo is blurry or shaky. Hold steady & take a sharp photo!');
      }
      if (purpose !== 'avatar' && metrics.skinRatio > MAX_SKIN_RATIO) {
        pass1Reasons.push('Person / selfie / sensitive photo blocked. Show only the item or spot!');
      }
      // Synthetic smooth oversaturated render heuristic (AI art clue)
      if (metrics.microNoise < 1.2 && metrics.highSatRatio > 0.58) {
        pass1Reasons.push('Photo looks overly smooth / synthetic (possible AI image). Please use a real camera photo!');
      }
    }

    // Duplicate Check via SG_GUARD + extraHashes (e.g., other 3 sides of Market post / older tree months)
    const GD = window.SG_GUARD;
    if (GD) {
      const dup = await GD.checkDuplicate(dataUrl, purpose);
      fp = dup.fp || fp;
      if (dup.isDuplicate) {
        GD.recordBlocked(Boolean(dup.sameDay));
        pass1Reasons.push(dup.sameDay
          ? 'Duplicate photo blocked! You already used this photo today.'
          : 'Duplicate photo blocked! Please capture a brand new photo.');
      }
      if (Array.isArray(extraHashes) && extraHashes.length && fp.dHash) {
        const clash = extraHashes.some((h) => h && GD.hammingDist(fp.dHash, h) <= 5);
        if (clash) {
          pass1Reasons.push('Same photo reused in another slot or month! Capture a fresh angle.');
        }
      }
    }

    const pass1Ok = pass1Reasons.length === 0;
    if (!pass1Ok) {
      return {
        ok: false,
        purpose,
        pass1: { ok: false, reasons: pass1Reasons, metrics },
        pass2: { ok: false, reasons: ['Stopped after Audit 1 failed — fix photo first.'], engine: 'skipped' },
        blockedReason: pass1Reasons[0],
        fp
      };
    }

    // ============ AUDIT PASS 2: No Person, No Unwanted/Screen & Purpose Match ============
    if (onProgress) onProgress('🤖 Audit 2/2: Checking no people, safety & purpose match...');

    // Second-pass center focus confirmation
    if (metrics && metrics.centerSharpness < 22) {
      pass2Reasons.push('Main subject in center is out of focus. Center the item & retake!');
    }

    const AI = window.SG_AI;
    let labels = [];
    if (AI && typeof AI.detectElement === 'function' && img) {
      try {
        const det = await AI.detectElement(img);
        if (det && det.engine !== 'offline') {
          aiEngine = det.engine;
          const boxLabels = (det.boxes || []).map((b) => ({ label: b.label || '', score: Number(b.score || 0) }));
          const predLabels = (det.predictions || []).map((p) => ({ label: p.label || '', score: Number(p.score || 0) / 100 }));
          labels = [...boxLabels, ...predLabels];

          // Strict NO PERSON / SELFIE check (relaxed only for user's own profile avatar)
          if (purpose !== 'avatar') {
            const personHit = boxLabels.find((b) => b.label.toLowerCase() === 'person' && b.score >= 0.36)
              || predLabels.find((p) => p.score >= 0.22 && hasAnyTerm(p.label, PERSON_TERMS));
            if (personHit) {
              pass2Reasons.push('Person / selfie detected — strictly not allowed! Capture only the object, tree, or clean-up spot.');
            }
          }

          // Strict UNWANTED / UNSAFE / SCREEN-PHOTO check
          const badHit = labels.find((x) => x.score >= 0.26 && hasAnyTerm(x.label, UNWANTED_TERMS));
          if (badHit) {
            pass2Reasons.push(`Unwanted / screen content blocked (${badHit.label}). Upload a real physical photo!`);
          }

          // Purpose match verification
          if (pass2Reasons.length === 0 && labels.length > 0) {
            if (purpose === 'tree') {
              const treeMatch = labels.some((x) => x.score >= 0.12 && hasAnyTerm(x.label, TREE_TERMS));
              if (!treeMatch && metrics && metrics.greenRatio < 0.08) {
                pass2Reasons.push('Wrong photo for Tree Tracker! Show a real sapling, plant, or tree.');
              }
            } else if (purpose === 'cleanup') {
              const cleanMatch = labels.some((x) => x.score >= 0.1 && hasAnyTerm(x.label, CLEANUP_TERMS));
              if (!cleanMatch && (metrics && metrics.stdLuma < 26)) {
                pass2Reasons.push('Clean-up proof unclear! Show the waste, wrapper, bottle, or dustbin clearly.');
              }
            }
          }
        }
      } catch (_) {}
    }

    // Fallback offline purpose check when AI recognition CDN isn't ready
    if (aiEngine === 'smart-local' && pass2Reasons.length === 0 && metrics) {
      if (purpose === 'tree' && metrics.greenRatio < 0.06) {
        pass2Reasons.push('Not enough greenery seen for a Tree photo! Show leaves/sapling clearly in daylight.');
      }
      if (purpose === 'cleanup' && metrics.sharpnessVar < 52) {
        pass2Reasons.push('Clean-up photo needs clearer detail of waste or dustbin.');
      }
    }

    const pass2Ok = pass2Reasons.length === 0;
    return {
      ok: pass1Ok && pass2Ok,
      purpose,
      pass1: { ok: pass1Ok, reasons: pass1Reasons, metrics },
      pass2: { ok: pass2Ok, reasons: pass2Reasons, engine: aiEngine },
      blockedReason: pass2Ok ? '' : pass2Reasons[0],
      fp
    };
  }

  function renderBanner(el, result, loadingText = '') {
    if (!el) return;
    el.hidden = false;
    if (loadingText) {
      el.className = 'photo-audit-banner checking';
      el.innerHTML = `<span>${loadingText}</span>`;
      return;
    }
    if (!result) { el.hidden = true; return; }
    if (result.ok) {
      el.className = 'photo-audit-banner pass';
      el.innerHTML = `<strong>✅ 2-Pass Photo Audit Passed!</strong><span>Pass 1: Real • Sharp • Unique &nbsp;|&nbsp; Pass 2: No Person • Safe • Matches Purpose</span>`;
    } else {
      el.className = 'photo-audit-banner block';
      const p1 = result.pass1 && result.pass1.ok ? '✅' : '🚫';
      const p2 = result.pass2 && result.pass2.ok ? '✅' : '🚫';
      el.innerHTML = `<strong>🚫 Photo Blocked (${p1} Pass 1 • ${p2} Pass 2)</strong><span>${result.blockedReason}</span>`;
    }
  }

  return {
    runTwoPassAudit,
    renderBanner,
    analyzePixels,
    detectAiMarkers
  };
})();


;
/* === ai-monitor.js === */
// ScrapGenius — App-Wide AI Monitor (Permission-First Governance)
// Monitors users, payment flow, score progress, eco accountability, and security events.
// STRICT RULE: AI Monitor NEVER executes actions automatically. Every recommended action
// waits in the Pending Approval Queue until the Developer explicitly clicks Approve or Reject.
window.SG_MONITOR = (function () {
  const STORE_KEY = 'scrapgenius_ai_monitor_v1';
  const FREEZE_KEY = 'scrapgenius_dev_frozen_users_v1';

  const DEFAULT_STORE = {
    lastScanAt: null,
    totalScans: 0,
    proposals: [], // { id, createdAt, category, severity, title, detail, recommendedAction, targetUser, status: 'PENDING'|'APPROVED'|'REJECTED', decidedAt, note }
    decisions: []  // { id, proposalId, title, decision, at }
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function loadStore() {
    const parsed = safeParse(localStorage.getItem(STORE_KEY), null);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_STORE, proposals: [], decisions: [] };
    return {
      lastScanAt: parsed.lastScanAt || null,
      totalScans: Number(parsed.totalScans || 0),
      proposals: Array.isArray(parsed.proposals) ? parsed.proposals : [],
      decisions: Array.isArray(parsed.decisions) ? parsed.decisions : []
    };
  }

  function saveStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (_) {}
  }

  function getFrozenUsers() {
    return safeParse(localStorage.getItem(FREEZE_KEY), {});
  }

  function setUserFrozen(emailOrId, frozen, reason = '') {
    const map = getFrozenUsers();
    if (frozen) {
      map[String(emailOrId).toLowerCase()] = { frozen: true, reason: reason || 'Developer hold', at: new Date().toISOString() };
    } else {
      delete map[String(emailOrId).toLowerCase()];
    }
    try { localStorage.setItem(FREEZE_KEY, JSON.stringify(map)); } catch (_) {}
    return map;
  }

  function isUserFrozen(emailOrId) {
    const map = getFrozenUsers();
    return Boolean(map[String(emailOrId || '').toLowerCase()]);
  }

  // Pull real live data across all ScrapGenius modules on this device
  function collectSnapshot() {
    const authStore = safeParse(localStorage.getItem('scrapgenius_auth_v1'), { users: [], currentEmail: null, auditLog: [] });
    const gameStore = safeParse(localStorage.getItem('scrapgenius_game_v2'), { xp: 0, score: 0, streak: 1, skills: {} });
    const saves = safeParse(localStorage.getItem('scrapgenius_saves_v1'), []);
    const billingStore = safeParse(localStorage.getItem('scrapgenius_billing_v1'), { plan: 'free', history: [] });
    const guardStore = safeParse(localStorage.getItem('scrapgenius_guard_v1'), { entries: [], blockedDupCount: 0, sameDayBlocked: 0 });
    const marketStore = safeParse(localStorage.getItem('scrapgenius_market_v1'), { posts: [], orders: [], auction: null });
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [], treeCredits: 0, streak: 0 });

    const users = Array.isArray(authStore.users) ? authStore.users : [];
    const auditLog = Array.isArray(authStore.auditLog) ? authStore.auditLog : [];
    const guardEntries = Array.isArray(guardStore.entries) ? guardStore.entries : [];
    const orders = Array.isArray(marketStore.orders) ? marketStore.orders : [];
    const posts = Array.isArray(marketStore.posts) ? marketStore.posts : [];
    const realTrees = Array.isArray(treeStore.realTrees) ? treeStore.realTrees : [];

    const score = Number(gameStore.score || 0);
    const xp = Number(gameStore.xp || 0);
    const level = Math.min(25, Math.max(1, Math.floor(Math.sqrt(xp / 40)) + 1));

    const securityEvents = auditLog.filter((e) => e.category === 'SECURITY');
    const authEvents = auditLog.filter((e) => e.category === 'AUTH');
    const ecoEvents = auditLog.filter((e) => e.category === 'ECO');

    // Plan summary
    const planCounts = { free: 0, pro: 0, master: 0 };
    if (users.length === 0) {
      planCounts.free = 1;
    } else {
      users.forEach((u) => {
        const p = (u.plan || billingStore.plan || 'free').toLowerCase();
        if (planCounts[p] !== undefined) planCounts[p] += 1;
        else planCounts.free += 1;
      });
    }
    const estMrrInr = planCounts.pro * 99 + planCounts.master * 249;
    const orderVolumeInr = orders.reduce((acc, o) => acc + Number(o.priceInr || o.amount || 0), 0);

    // Eco Accountability (same formula as SG_AUTH for developer-only visibility)
    const scansCount = guardEntries.filter((e) => e.mode === 'scan').length;
    const cleanupCount = guardEntries.filter((e) => e.mode === 'cleanup').length;
    const dupBlocked = Number(guardStore.blockedDupCount || 0);
    const acctScore = Math.max(0, Math.min(100,
      40 + Math.min(25, scansCount * 2) + Math.min(25, cleanupCount * 10) + Math.min(10, saves.length * 2) - dupBlocked * 5
    ));

    return {
      timestamp: new Date().toISOString(),
      users,
      currentEmail: authStore.currentEmail || null,
      frozenUsers: getFrozenUsers(),
      auditLog,
      securityEvents,
      authEvents,
      ecoEvents,
      score,
      xp,
      level,
      streak: Number(gameStore.streak || 1),
      skills: gameStore.skills || {},
      savesCount: Array.isArray(saves) ? saves.length : 0,
      activePlan: billingStore.plan || 'free',
      billingHistory: Array.isArray(billingStore.history) ? billingStore.history : [],
      planCounts,
      estMrrInr,
      orders,
      orderVolumeInr,
      postsCount: posts.length,
      scansCount,
      cleanupCount,
      dupBlocked,
      sameDayBlocked: Number(guardStore.sameDayBlocked || 0),
      acctScore,
      realTreesCount: realTrees.length,
      treeCredits: Number(treeStore.treeCredits || 0)
    };
  }

  function makeProposal(store, spec) {
    // Avoid duplicating an already-pending proposal with same title
    const exists = store.proposals.some((p) => p.status === 'PENDING' && p.title === spec.title);
    if (exists) return null;
    const prop = {
      id: 'AIM-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(100 + Math.random() * 899),
      createdAt: new Date().toISOString(),
      category: spec.category, // 'USER' | 'PAYMENT' | 'SCORE' | 'SECURITY' | 'ECO'
      severity: spec.severity, // 'LOW' | 'MEDIUM' | 'HIGH'
      title: spec.title,
      detail: spec.detail,
      recommendedAction: spec.recommendedAction,
      actionType: spec.actionType || 'REVIEW_ONLY',
      targetUser: spec.targetUser || 'All / Active User',
      status: 'PENDING',
      decidedAt: null,
      note: ''
    };
    store.proposals.unshift(prop);
    return prop;
  }

  // Run full AI Monitor scan — generates proposals ONLY, never auto-acts!
  function runFullScan() {
    const snap = collectSnapshot();
    const store = loadStore();
    store.lastScanAt = snap.timestamp;
    store.totalScans += 1;

    const added = [];
    // 1. Score spike monitoring
    if (snap.score >= 5000 && snap.scansCount < 10) {
      const p = makeProposal(store, {
        category: 'SCORE',
        severity: 'HIGH',
        title: `Unusual Score-to-Scan Ratio (${snap.score} pts / ${snap.scansCount} scans)`,
        detail: `Score is ${snap.score} at Lv.${snap.level}, while verified scans logged are ${snap.scansCount}. Check for rapid score jump before rewarding paid perks.`,
        recommendedAction: 'Place score bonus reward under Developer review (no auto-change made).',
        actionType: 'FLAG_SCORE_REVIEW',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 2. Duplicate photo abuse monitoring
    if (snap.dupBlocked >= 2) {
      const p = makeProposal(store, {
        category: 'SECURITY',
        severity: snap.dupBlocked >= 5 ? 'HIGH' : 'MEDIUM',
        title: `Repeated Duplicate Photo Attempts (${snap.dupBlocked} blocked)`,
        detail: `${snap.dupBlocked} duplicate uploads were blocked (${snap.sameDayBlocked} same-day). Consider issuing a warning or temporary upload cooldown.`,
        recommendedAction: 'Send gentle warning & monitor next 24h uploads.',
        actionType: 'WARN_DUPLICATE',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 3. Payment / Plan gate monitoring
    if (snap.level >= 6 && snap.activePlan === 'free') {
      const p = makeProposal(store, {
        category: 'PAYMENT',
        severity: 'MEDIUM',
        title: `Free-Tier User Above Lv.5 Limit (Lv.${snap.level})`,
        detail: `User reached Lv.${snap.level} (beyond Free Lv.1–5). Ready for Pro (₹99/mo) upgrade offer with ${snap.acctScore >= 85 ? '60%' : snap.acctScore >= 65 ? '40%' : '20%'} Eco Discount.`,
        recommendedAction: 'Send Pro Upgrade invite (wait for developer permission before locking features).',
        actionType: 'SEND_UPGRADE_OFFER',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 4. Security Shield event spike monitoring
    if (snap.securityEvents.length >= 3) {
      const p = makeProposal(store, {
        category: 'SECURITY',
        severity: 'MEDIUM',
        title: `Screen-Shield Triggers Logged (${snap.securityEvents.length} events)`,
        detail: `Focus-loss / screen-protection shield fired ${snap.securityEvents.length} times. Verify if normal app switching or repeated capture attempts.`,
        recommendedAction: 'Review security audit log entries & mark safe if normal.',
        actionType: 'REVIEW_SECURITY_LOG',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // 5. Eco Accountability reward suggestion
    if (snap.acctScore >= 80 && snap.cleanupCount >= 1) {
      const p = makeProposal(store, {
        category: 'ECO',
        severity: 'LOW',
        title: `High Eco Accountability Candidate (${snap.acctScore}/100)`,
        detail: `User has ${snap.cleanupCount} clean-up(s) and ${snap.scansCount} scan(s) with strong eco score (${snap.acctScore}/100).`,
        recommendedAction: 'Approve 60% Eco Hero subscription discount badge.',
        actionType: 'APPROVE_ECO_DISCOUNT',
        targetUser: snap.currentEmail || 'Active Device User'
      });
      if (p) added.push(p);
    }

    // Always ensure Developer sees a live baseline health proposal on first scan
    if (store.proposals.length === 0) {
      const p = makeProposal(store, {
        category: 'USER',
        severity: 'LOW',
        title: 'AI Monitor Baseline Active — Ready for Permission Approvals',
        detail: `All systems checked: ${snap.users.length} account(s), ${snap.orders.length} order(s), ${snap.postsCount} market post(s), ${snap.securityEvents.length} security event(s).`,
        recommendedAction: 'Approve baseline monitoring report to lock today\'s snapshot.',
        actionType: 'ACK_BASELINE',
        targetUser: 'Entire App'
      });
      if (p) added.push(p);
    }

    saveStore(store);
    return { snapshot: snap, store, addedCount: added.length };
  }

  function decideProposal(proposalId, decision, note = '') {
    const store = loadStore();
    const prop = store.proposals.find((p) => p.id === proposalId);
    if (!prop || prop.status !== 'PENDING') return { ok: false, error: 'Proposal not found or already decided.' };
    prop.status = decision === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    prop.decidedAt = new Date().toISOString();
    prop.note = note || (prop.status === 'APPROVED' ? 'Approved by Developer' : 'Rejected by Developer');
    store.decisions.unshift({
      id: 'DEC-' + Date.now().toString(36).toUpperCase(),
      proposalId: prop.id,
      title: prop.title,
      decision: prop.status,
      at: prop.decidedAt
    });
    if (store.decisions.length > 50) store.decisions.length = 50;
    saveStore(store);
    return { ok: true, proposal: prop };
  }

  function getStatus() {
    const store = loadStore();
    const pending = store.proposals.filter((p) => p.status === 'PENDING');
    return {
      ...store,
      pendingCount: pending.length,
      approvedCount: store.proposals.filter((p) => p.status === 'APPROVED').length,
      rejectedCount: store.proposals.filter((p) => p.status === 'REJECTED').length
    };
  }

  // ===== v31: Silent 1-Year (365-Day) Pacing Engine & AI Event Log =====
  // User never sees this rule. All pacing & tree-sync decisions are logged strictly to the Developer Console.
  const TIME_KEY = 'scrapgenius_timescale_v1';
  const AI_LOG_KEY = 'scrapgenius_ai_logs_v1';
  const FULL_JOURNEY_DAYS = 365;
  const MAX_LEVEL = 25;
  const MAX_DAILY_XP = 280; // Keeps Lv.25 naturally at ~1 year of steady play

  function loadTimeState() {
    const today = new Date().toISOString().slice(0, 10);
    const s = safeParse(localStorage.getItem(TIME_KEY), null);
    if (!s || !s.startedAt) {
      const fresh = { startedAt: new Date().toISOString(), day: today, dailyXp: 0, heldXp: 0 };
      try { localStorage.setItem(TIME_KEY, JSON.stringify(fresh)); } catch (_) {}
      return fresh;
    }
    if (s.day !== today) {
      s.day = today;
      s.dailyXp = 0;
      try { localStorage.setItem(TIME_KEY, JSON.stringify(s)); } catch (_) {}
    }
    return s;
  }

  function saveTimeState(s) {
    try { localStorage.setItem(TIME_KEY, JSON.stringify(s)); } catch (_) {}
  }

  function logAiEvent(type, message, meta = null) {
    const logs = safeParse(localStorage.getItem(AI_LOG_KEY), []);
    logs.unshift({
      id: 'AIL-' + Date.now().toString(36).toUpperCase(),
      ts: new Date().toISOString(),
      type,
      message,
      meta
    });
    if (logs.length > 200) logs.length = 200;
    try { localStorage.setItem(AI_LOG_KEY, JSON.stringify(logs)); } catch (_) {}
    return logs[0];
  }

  function getAiLogs() {
    return safeParse(localStorage.getItem(AI_LOG_KEY), []);
  }

  function getPaceInfo() {
    const ts = loadTimeState();
    const elapsedMs = Math.max(0, Date.now() - new Date(ts.startedAt).getTime());
    const elapsedDays = Math.floor(elapsedMs / 86400000);
    // Smooth 1-year pacing curve: Lv.1-2 on day 0, +1 allowed level roughly every 15 days, Lv.25 at ~365 days
    const allowedMaxLevel = Math.min(MAX_LEVEL, Math.max(2, Math.floor((elapsedDays / FULL_JOURNEY_DAYS) * (MAX_LEVEL - 2)) + 2));
    const remainingDailyXp = Math.max(0, MAX_DAILY_XP - Number(ts.dailyXp || 0));
    return {
      startedAt: ts.startedAt,
      elapsedDays,
      fullJourneyDays: FULL_JOURNEY_DAYS,
      allowedMaxLevel,
      dailyXp: Number(ts.dailyXp || 0),
      maxDailyXp: MAX_DAILY_XP,
      remainingDailyXp,
      heldXp: Number(ts.heldXp || 0)
    };
  }

  // Called silently before granting XP. Returns { allow, granted, held }
  function evaluateXpGrant(requestedAmount, currentLevel, reason = 'task') {
    const req = Math.max(0, Math.round(Number(requestedAmount || 0)));
    if (req <= 0) return { allow: false, granted: 0, held: 0 };
    const ts = loadTimeState();
    const pace = getPaceInfo();

    // If user already reached current time-window level ceiling, hold extra XP silently
    if (currentLevel > pace.allowedMaxLevel) {
      ts.heldXp = Number(ts.heldXp || 0) + req;
      saveTimeState(ts);
      logAiEvent('PACE_HOLD', `Silent pace cap active: Lv.${currentLevel} > allowed Lv.${pace.allowedMaxLevel} (day ${pace.elapsedDays}/${FULL_JOURNEY_DAYS}). Held ${req} XP for ${reason}.`);
      return { allow: false, granted: 0, held: req };
    }

    if (pace.remainingDailyXp <= 0) {
      ts.heldXp = Number(ts.heldXp || 0) + req;
      saveTimeState(ts);
      logAiEvent('DAILY_CAP', `Daily pace limit (${MAX_DAILY_XP} XP) reached on day ${pace.elapsedDays}. Held ${req} XP for ${reason}.`);
      return { allow: false, granted: 0, held: req };
    }

    const granted = Math.min(req, pace.remainingDailyXp);
    const held = req - granted;
    ts.dailyXp = Number(ts.dailyXp || 0) + granted;
    if (held > 0) ts.heldXp = Number(ts.heldXp || 0) + held;
    saveTimeState(ts);
    logAiEvent('XP_VERIFIED', `Granted ${granted} XP (${reason})${held > 0 ? `, held ${held} XP by pace rule` : ''}. Daily: ${ts.dailyXp}/${MAX_DAILY_XP}.`);
    return { allow: granted > 0, granted, held };
  }

  // Sync check: Digital Eco Tree level vs Real-World Tree tracked months/growth
  function checkTreeSync() {
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [], stage: 1, totalTasks: 0 });
    const realCount = Array.isArray(treeStore.realTrees) ? treeStore.realTrees.length : 0;
    const monthsTracked = (treeStore.realTrees || []).reduce((acc, t) => acc + Number((t.checkIns || []).length || 1), 0);
    const maxDigitalStage = Math.min(6, Math.max(1, realCount > 0 ? Math.min(6, 1 + Math.floor(monthsTracked / 2)) : 1));
    const currentDigitalStage = Number(treeStore.stage || 1);
    const synced = currentDigitalStage <= maxDigitalStage;
    if (!synced) {
      logAiEvent('TREE_SYNC_ALERT', `Digital tree stage (${currentDigitalStage}) ahead of real-world tree growth (${maxDigitalStage}, ${realCount} real tree(s), ${monthsTracked} mo).`);
    }
    return { realCount, monthsTracked, currentDigitalStage, maxDigitalStage, synced };
  }

  return {
    collectSnapshot,
    runFullScan,
    decideProposal,
    getStatus,
    getFrozenUsers,
    setUserFrozen,
    isUserFrozen,
    getPaceInfo,
    evaluateXpGrant,
    checkTreeSync,
    logAiEvent,
    getAiLogs
  };
})();


;
/* === pricing-engine.js === */
// ScrapGenius — Profit-Protected Exact-Paisa Pricing & Settlement Engine (v32)
// All money math uses integer PAISA (1 INR = 100 paisa) to eliminate floating-point drift.
// Platform fees are auto-cut at payment time (hidden as separate line items in user UI)
// and every parameter is live-editable by the Developer in developer.html.
window.SG_PRICING = (function () {
  const RULES_KEY = 'scrapgenius_pricing_rules_v1';
  const LEDGER_KEY = 'scrapgenius_payment_ledger_v1';

  const DEFAULT_RULES = {
    minPriceInr: 150.00,
    buyerFeePct: 5.0,
    sellerFeePct: 5.0,
    buyerPlatformFeeInr: 4.50,
    sellerPlatformFeeInr: 4.50,
    maxAiDiscountPct: 10.0,
    overpriceWarnPct: 20.0,
    courierBase: {
      small: 50.00,   // < 500g
      medium: 90.00,  // 500g - 2kg
      large: 160.00   // > 2kg
    },
    courierBufferInr: 10.00,
    gatewayFeePct: 2.0, // Card / NetBanking; UPI/QR = 0%
    greenTaxPct: 0.0,
    nonGreenDefaultTaxPct: 12.0,
    escrowHours: 48
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function toPaisa(inr) {
    return Math.round(Number(inr || 0) * 100);
  }

  function fromPaisa(paisa) {
    return Math.round(Number(paisa || 0)) / 100;
  }

  function formatInr(inr) {
    const val = fromPaisa(toPaisa(inr));
    return '₹' + val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function getRules() {
    const saved = safeParse(localStorage.getItem(RULES_KEY), null);
    if (!saved || typeof saved !== 'object') {
      return JSON.parse(JSON.stringify(DEFAULT_RULES));
    }
    return {
      ...DEFAULT_RULES,
      ...saved,
      courierBase: {
        ...DEFAULT_RULES.courierBase,
        ...(saved.courierBase || {})
      }
    };
  }

  function saveRules(patch) {
    const curr = getRules();
    const next = {
      ...curr,
      ...patch,
      minPriceInr: Math.max(150, Number((patch && patch.minPriceInr !== undefined) ? patch.minPriceInr : curr.minPriceInr) || 150),
      buyerFeePct: Math.max(0, Number((patch && patch.buyerFeePct !== undefined) ? patch.buyerFeePct : curr.buyerFeePct) || 0),
      sellerFeePct: Math.max(0, Number((patch && patch.sellerFeePct !== undefined) ? patch.sellerFeePct : curr.sellerFeePct) || 0),
      buyerPlatformFeeInr: Math.max(0, Number((patch && patch.buyerPlatformFeeInr !== undefined) ? patch.buyerPlatformFeeInr : curr.buyerPlatformFeeInr) || 0),
      sellerPlatformFeeInr: Math.max(0, Number((patch && patch.sellerPlatformFeeInr !== undefined) ? patch.sellerPlatformFeeInr : curr.sellerPlatformFeeInr) || 0),
      maxAiDiscountPct: Math.max(0, Math.min(40, Number((patch && patch.maxAiDiscountPct !== undefined) ? patch.maxAiDiscountPct : curr.maxAiDiscountPct) || 10)),
      courierBufferInr: Math.max(0, Number((patch && patch.courierBufferInr !== undefined) ? patch.courierBufferInr : curr.courierBufferInr) || 0),
      greenTaxPct: Math.max(0, Number((patch && patch.greenTaxPct !== undefined) ? patch.greenTaxPct : curr.greenTaxPct) || 0),
      nonGreenDefaultTaxPct: Math.max(0, Number((patch && patch.nonGreenDefaultTaxPct !== undefined) ? patch.nonGreenDefaultTaxPct : curr.nonGreenDefaultTaxPct) || 0),
      courierBase: {
        ...curr.courierBase,
        ...((patch && patch.courierBase) || {})
      }
    };
    try { localStorage.setItem(RULES_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  function resetRules() {
    try { localStorage.setItem(RULES_KEY, JSON.stringify(DEFAULT_RULES)); } catch (_) {}
    return getRules();
  }

  // Seller-ONLY AI Real-World Price Suggestion (never shown to buyers!)
  function suggestRealWorldPrice(title = '') {
    const rules = getRules();
    const t = String(title || '').toLowerCase();
    let est = 320;
    if (/cycle|bike|table|shelf|desk|chair|furniture|pallet|garden/.test(t)) est = 1250;
    else if (/lamp|bulb|terrarium|light|clock|mirror|decor|wall art/.test(t)) est = 480;
    else if (/tote|bag|jeans|denim|shoe|backpack|basket|organizer/.test(t)) est = 390;
    else if (/planter|pot|bottle|vase|jar|caddy|holder|pen/.test(t)) est = 260;
    else if (/paper|card|craft|gift|frame/.test(t)) est = 210;

    const minAllowed = Math.max(
      rules.minPriceInr,
      Math.ceil(est * (1 - rules.maxAiDiscountPct / 100))
    );
    const maxRecommended = Math.round(est * (1 + rules.overpriceWarnPct / 100));
    return {
      estimatedInr: fromPaisa(toPaisa(est)),
      minAllowedInr: fromPaisa(toPaisa(minAllowed)),
      maxRecommendedInr: fromPaisa(toPaisa(maxRecommended)),
      floorInr: fromPaisa(toPaisa(rules.minPriceInr)),
      maxDiscountPct: rules.maxAiDiscountPct
    };
  }

  // Tax decision helper: Green/eco items = 0% default, other items = category-based Govt GST %
  function suggestTaxPct(title = '', isGreen = true) {
    const rules = getRules();
    if (isGreen) return rules.greenTaxPct;
    const t = String(title || '').toLowerCase();
    if (/electronic|gadget|motor|battery|wire|charger|keyboard/.test(t)) return 18.0;
    if (/metal|iron|steel|aluminium|plastic|furniture/.test(t)) return 12.0;
    if (/cloth|textile|cotton|paper|jute/.test(t)) return 5.0;
    return rules.nonGreenDefaultTaxPct;
  }

  // Core Exact-Paisa Settlement Calculator
  function calculateSettlement({ itemPriceInr, isGreen = true, title = '', courierSize = 'small', paymentMethod = 'upi' }) {
    const rules = getRules();
    const itemP = Math.max(toPaisa(rules.minPriceInr), toPaisa(itemPriceInr));
    const minViolation = toPaisa(itemPriceInr) < toPaisa(rules.minPriceInr);

    const buyerFeeP = Math.round(itemP * (rules.buyerFeePct / 100));
    const sellerFeeP = Math.round(itemP * (rules.sellerFeePct / 100));
    const buyerPlatP = toPaisa(rules.buyerPlatformFeeInr);
    const sellerPlatP = toPaisa(rules.sellerPlatformFeeInr);

    const taxPct = suggestTaxPct(title, isGreen);
    const taxP = Math.round(itemP * (taxPct / 100));

    const baseCourierInr = rules.courierBase[courierSize] !== undefined ? rules.courierBase[courierSize] : rules.courierBase.small;
    const courierBaseP = toPaisa(baseCourierInr);
    const courierBufferP = toPaisa(rules.courierBufferInr);
    const courierTotalP = courierBaseP + courierBufferP;

    const method = String(paymentMethod || 'upi').toLowerCase();
    const preGwTotalP = itemP + buyerFeeP + buyerPlatP + taxP + courierTotalP;
    const gatewayFeeP = (method === 'card' || method === 'netbanking')
      ? Math.round(preGwTotalP * (rules.gatewayFeePct / 100))
      : 0;

    // Exact totals
    const buyerTotalP = preGwTotalP + gatewayFeeP;
    const sellerPayoutP = Math.max(0, itemP - sellerFeeP - sellerPlatP);
    const devProfitP = buyerFeeP + sellerFeeP + buyerPlatP + sellerPlatP + courierBufferP;

    return {
      minViolation,
      minRequiredInr: fromPaisa(toPaisa(rules.minPriceInr)),
      itemPriceInr: fromPaisa(itemP),
      buyerFeeInr: fromPaisa(buyerFeeP),
      sellerFeeInr: fromPaisa(sellerFeeP),
      buyerPlatformFeeInr: fromPaisa(buyerPlatP),
      sellerPlatformFeeInr: fromPaisa(sellerPlatP),
      taxPct,
      taxInr: fromPaisa(taxP),
      courierSize,
      courierBaseInr: fromPaisa(courierBaseP),
      courierBufferInr: fromPaisa(courierBufferP),
      courierTotalInr: fromPaisa(courierTotalP),
      paymentMethod: method,
      gatewayFeeInr: fromPaisa(gatewayFeeP),
      // User-facing checkout total (platform fee is hidden inside total & auto-cut at payment time)
      buyerTotalInr: fromPaisa(buyerTotalP),
      sellerPayoutInr: fromPaisa(sellerPayoutP),
      devProfitInr: fromPaisa(devProfitP),
      // Verify exact accounting balance: buyerTotal == sellerPayout + devProfit + tax + courierBase + gatewayFee
      balanced: buyerTotalP === (sellerPayoutP + devProfitP + taxP + courierBaseP + gatewayFeeP),
      escrowHours: rules.escrowHours
    };
  }

  function loadLedger() {
    return safeParse(localStorage.getItem(LEDGER_KEY), []);
  }

  function saveLedger(list) {
    try { localStorage.setItem(LEDGER_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function recordOrder({ title, buyer, seller, itemPriceInr, isGreen = true, courierSize = 'small', paymentMethod = 'upi' }) {
    const s = calculateSettlement({ itemPriceInr, isGreen, title, courierSize, paymentMethod });
    if (s.minViolation) {
      return { ok: false, error: `Minimum selling price is ${formatInr(s.minRequiredInr)}!` };
    }
    const order = {
      id: 'PAY-' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      title: title || 'ScrapGenius Item',
      buyer: buyer || 'Buyer',
      seller: seller || 'Seller',
      settlement: s,
      status: 'ESCROW_HOLD' // ESCROW_HOLD | RELEASED | CANCELLED
    };
    const list = loadLedger();
    list.unshift(order);
    saveLedger(list);
    return { ok: true, order };
  }

  function releaseEscrow(orderId) {
    const list = loadLedger();
    const o = list.find((x) => x.id === orderId);
    if (!o || o.status !== 'ESCROW_HOLD') return { ok: false };
    o.status = 'RELEASED';
    o.releasedAt = new Date().toISOString();
    saveLedger(list);
    return { ok: true, order: o };
  }

  function cancelOrder(orderId) {
    const list = loadLedger();
    const o = list.find((x) => x.id === orderId);
    if (!o || o.status !== 'ESCROW_HOLD') return { ok: false };
    o.status = 'CANCELLED';
    o.cancelledAt = new Date().toISOString();
    // Retain gateway fee on cancellation so Developer takes ₹0.00 loss
    o.refundInr = fromPaisa(toPaisa(o.settlement.buyerTotalInr) - toPaisa(o.settlement.gatewayFeeInr));
    saveLedger(list);
    return { ok: true, order: o };
  }

  function getProfitSummary() {
    const list = loadLedger();
    let grossDevP = 0;
    let escrowHoldP = 0;
    let releasedP = 0;
    let cancelledCount = 0;
    list.forEach((o) => {
      if (o.status === 'CANCELLED') {
        cancelledCount += 1;
        return;
      }
      const p = toPaisa(o.settlement && o.settlement.devProfitInr);
      grossDevP += p;
      if (o.status === 'ESCROW_HOLD') escrowHoldP += p;
      if (o.status === 'RELEASED') releasedP += p;
    });
    return {
      totalOrders: list.length,
      cancelledCount,
      grossDevProfitInr: fromPaisa(grossDevP),
      escrowHoldProfitInr: fromPaisa(escrowHoldP),
      releasedProfitInr: fromPaisa(releasedP)
    };
  }

  return {
    DEFAULT_RULES,
    toPaisa,
    fromPaisa,
    formatInr,
    getRules,
    saveRules,
    resetRules,
    suggestRealWorldPrice,
    suggestTaxPct,
    calculateSettlement,
    loadLedger,
    recordOrder,
    releaseEscrow,
    cancelOrder,
    getProfitSummary
  };
})();


;
/* === payment-guardian.js === */
// ScrapGenius — AI Payment Guardian & Tamper-Evident Ledger (v33)
// Protects Buyer, Seller, and Developer with:
//   1. Idempotency Keys (blocks double-charges on retries/double-taps)
//   2. Exact-Paisa Checksum verification (blocks tampered totals)
//   3. Developer Freeze gate check
//   4. AI Error Detection & Safe Retry Queue (max 2 retries -> SAFE_HOLD + Developer approval)
//   5. Hash-chained Payment Audit Log (tamper-evident integrity verification)
window.SG_PAY_GUARD = (function () {
  const AUDIT_KEY = 'scrapgenius_pay_audit_v1';
  const IDEMP_KEY = 'scrapgenius_pay_idemp_v1';
  const MAX_RETRIES = 2;

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  // Fast deterministic hex digest for hash-chaining payment audit records
  function chainHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function loadAudit() {
    return safeParse(localStorage.getItem(AUDIT_KEY), []);
  }

  function saveAudit(list) {
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function loadIdemp() {
    return safeParse(localStorage.getItem(IDEMP_KEY), {});
  }

  function saveIdemp(map) {
    try { localStorage.setItem(IDEMP_KEY, JSON.stringify(map)); } catch (_) {}
  }

  function appendLog(type, message, orderId = '', meta = null) {
    const list = loadAudit();
    const prevHash = list.length ? list[0].hash : 'GENESIS00000000';
    const ts = new Date().toISOString();
    const payload = `${prevHash}|${ts}|${type}|${orderId}|${message}`;
    const entry = {
      id: 'PGL-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(10 + Math.random() * 89),
      ts,
      type, // INIT | CHECKSUM_OK | BLOCKED_TAMPER | DOUBLE_CHARGE_BLOCK | ERROR_DETECTED | AUTO_RETRY | SAFE_HOLD | ESCROW_HOLD | RELEASED | REFUND_HOLD
      orderId,
      message,
      meta,
      prevHash,
      hash: chainHash(payload)
    };
    list.unshift(entry);
    if (list.length > 250) list.length = 250;
    saveAudit(list);
    return entry;
  }

  function verifyIntegrity() {
    const list = loadAudit();
    if (!list.length) return { ok: true, count: 0, brokenAt: null };
    // Audit list is newest-first; walk oldest-first
    let prev = 'GENESIS00000000';
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i];
      const expected = chainHash(`${prev}|${e.ts}|${e.type}|${e.orderId}|${e.message}`);
      if (e.prevHash !== prev || e.hash !== expected) {
        return { ok: false, count: list.length, brokenAt: e.id };
      }
      prev = e.hash;
    }
    return { ok: true, count: list.length, brokenAt: null };
  }

  function makeIdempotencyKey(buyer, seller, itemPriceInr, title = '') {
    return 'PAY-IDEMP-' + chainHash(`${buyer}|${seller}|${itemPriceInr}|${title}|${new Date().toISOString().slice(0, 13)}`);
  }

  // Run full pre-payment AI Guardian shield checks before charging
  function guardPayment({ idempotencyKey, buyer, seller, itemPriceInr, settlement }) {
    const PR = window.SG_PRICING;
    const MON = window.SG_MONITOR;
    const key = idempotencyKey || makeIdempotencyKey(buyer, seller, itemPriceInr);
    const idemp = loadIdemp();

    // 1. Double-charge / duplicate idempotency block
    if (idemp[key] && idemp[key].status === 'COMPLETED') {
      appendLog('DOUBLE_CHARGE_BLOCK', `Blocked duplicate payment attempt for ${key} (${buyer} -> ${seller}).`, idemp[key].orderId || key);
      return { ok: false, code: 'DUPLICATE', error: 'Payment already completed for this order — double-charge blocked!' };
    }

    // 2. Developer freeze gate check
    if (MON && (MON.isUserFrozen(buyer) || MON.isUserFrozen(seller))) {
      appendLog('BLOCKED_TAMPER', `Payment paused: buyer or seller account is under Developer hold (${key}).`, key);
      return { ok: false, code: 'FROZEN', error: 'Account is under Developer review — payment safely paused.' };
    }

    // 3. Exact-paisa settlement checksum check
    if (!settlement || !PR) {
      appendLog('BLOCKED_TAMPER', `Missing settlement data for ${key}.`, key);
      return { ok: false, code: 'INVALID', error: 'Invalid payment breakdown — blocked for safety.' };
    }
    const recomputed = PR.toPaisa(settlement.sellerPayoutInr)
      + PR.toPaisa(settlement.devProfitInr)
      + PR.toPaisa(settlement.taxInr)
      + PR.toPaisa(settlement.courierBaseInr)
      + PR.toPaisa(settlement.gatewayFeeInr);
    if (PR.toPaisa(settlement.buyerTotalInr) !== recomputed || settlement.minViolation) {
      appendLog('BLOCKED_TAMPER', `Checksum mismatch or below minimum ₹150.00 detected on ${key}.`, key);
      return { ok: false, code: 'TAMPER', error: 'Price integrity check failed — payment blocked!' };
    }

    idemp[key] = { status: 'GUARDED', retries: (idemp[key] && idemp[key].retries) || 0, buyer, seller, at: new Date().toISOString() };
    saveIdemp(idemp);
    appendLog('CHECKSUM_OK', `Verified exact-paisa split (${PR.formatInr(settlement.buyerTotalInr)} total, Dev ${PR.formatInr(settlement.devProfitInr)}).`, key);
    return { ok: true, idempotencyKey: key };
  }

  // Mark payment safely completed in Escrow Hold
  function markEscrowHeld(idempotencyKey, orderId, amountInr) {
    const idemp = loadIdemp();
    if (idemp[idempotencyKey]) {
      idemp[idempotencyKey].status = 'COMPLETED';
      idemp[idempotencyKey].orderId = orderId;
      saveIdemp(idemp);
    }
    appendLog('ESCROW_HOLD', `Payment held safely in 48h Escrow (${amountInr}).`, orderId);
  }

  // AI Error Detection & Safe Auto-Recovery (max 2 retries -> SAFE_HOLD + Developer Alert)
  function handlePaymentError(idempotencyKey, errorReason = 'Network timeout') {
    const idemp = loadIdemp();
    const rec = idemp[idempotencyKey] || { status: 'ERROR', retries: 0 };
    rec.retries = Number(rec.retries || 0) + 1;
    rec.lastError = errorReason;
    rec.lastErrorAt = new Date().toISOString();

    if (rec.retries <= MAX_RETRIES) {
      rec.status = 'RETRY_QUEUED';
      idemp[idempotencyKey] = rec;
      saveIdemp(idemp);
      appendLog('AUTO_RETRY', `AI detected "${errorReason}". Safe retry ${rec.retries}/${MAX_RETRIES} queued on same key (no double-charge).`, idempotencyKey);
      return { action: 'RETRY', attempt: rec.retries, maxRetries: MAX_RETRIES };
    }

    rec.status = 'SAFE_HOLD';
    idemp[idempotencyKey] = rec;
    saveIdemp(idemp);
    appendLog('SAFE_HOLD', `Payment moved to SAFE_HOLD after ${MAX_RETRIES} failed retries (${errorReason}). Waiting for Developer approval.`, idempotencyKey);

    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent('PAY_SAFE_HOLD', `Payment ${idempotencyKey} placed in SAFE_HOLD (${errorReason}) — Developer approval needed for refund/retry.`);
    }
    return { action: 'SAFE_HOLD', attempt: rec.retries, maxRetries: MAX_RETRIES };
  }

  function getStats() {
    const list = loadAudit();
    return {
      totalEvents: list.length,
      guardedOk: list.filter((e) => e.type === 'CHECKSUM_OK').length,
      blockedTamper: list.filter((e) => e.type === 'BLOCKED_TAMPER' || e.type === 'DOUBLE_CHARGE_BLOCK').length,
      autoRetried: list.filter((e) => e.type === 'AUTO_RETRY').length,
      safeHold: list.filter((e) => e.type === 'SAFE_HOLD').length,
      integrity: verifyIntegrity()
    };
  }

  return {
    makeIdempotencyKey,
    guardPayment,
    markEscrowHeld,
    handlePaymentError,
    appendLog,
    verifyIntegrity,
    loadAudit,
    getStats
  };
})();


;
/* === tree-verify.js === */
// ScrapGenius — Level-Gated Extra Trees & Mandatory Owner Selfie Face-Match Verifier (v34)
// Enforces:
//   1. Extra Rare Trees unlock strictly by Level + Developer-fixed price (routed via SG_PRICING + SG_PAY_GUARD)
//   2. Real-World Tree uploads require mandatory Owner Selfie (registers private local signature on first upload,
//      then verifies same user on every monthly check-in before accepting photo or XP).
window.SG_TREE_VERIFY = (function () {
  const PRICES_KEY = 'scrapgenius_tree_prices_v1';
  const OWNED_KEY = 'scrapgenius_owned_trees_v1';
  const SELFIE_KEY = 'scrapgenius_owner_selfie_v1';
  const MATCH_THRESHOLD = 0.80;

  const DEFAULT_EXTRA_TREES = [
    { id: 'palm', icon: '🌴', name: 'Coastal Palm', minLevel: 5, priceInr: 199.00 },
    { id: 'peepal', icon: '🌳', name: 'Sacred Peepal', minLevel: 9, priceInr: 299.00 },
    { id: 'konnai', icon: '🌼', name: 'Golden Konnai', minLevel: 14, priceInr: 449.00 },
    { id: 'sandal', icon: '🪵', name: 'Red Sandalwood', minLevel: 19, priceInr: 699.00 },
    { id: 'banyan', icon: '🏛️', name: 'Banyan Legend', minLevel: 24, priceInr: 999.00 }
  ];

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getCatalog() {
    const customPrices = safeParse(localStorage.getItem(PRICES_KEY), {});
    return DEFAULT_EXTRA_TREES.map((t) => ({
      ...t,
      priceInr: customPrices[t.id] !== undefined ? Number(customPrices[t.id]) : t.priceInr
    }));
  }

  function setTreePrice(treeId, priceInr) {
    const map = safeParse(localStorage.getItem(PRICES_KEY), {});
    map[treeId] = Math.max(150, Math.round(Number(priceInr || 150) * 100) / 100);
    try { localStorage.setItem(PRICES_KEY, JSON.stringify(map)); } catch (_) {}
    return getCatalog();
  }

  function getOwnedTrees() {
    return safeParse(localStorage.getItem(OWNED_KEY), []);
  }

  function purchaseExtraTree(treeId, userLevel, buyer = 'user') {
    const tree = getCatalog().find((t) => t.id === treeId);
    if (!tree) return { ok: false, error: 'Tree not found.' };
    if (getOwnedTrees().includes(treeId)) return { ok: false, error: 'You already own this tree!' };
    if (Number(userLevel || 1) < tree.minLevel) {
      return { ok: false, error: `Reach Lv.${tree.minLevel} to unlock ${tree.icon} ${tree.name}!` };
    }
    const PR = window.SG_PRICING;
    const PG = window.SG_PAY_GUARD;
    let settlement = null;
    if (PR) {
      settlement = PR.calculateSettlement({ itemPriceInr: tree.priceInr, isGreen: true, title: tree.name, courierSize: 'small', paymentMethod: 'upi' });
      if (PG) {
        const g = PG.guardPayment({ buyer, seller: 'ScrapGenius-Dev', itemPriceInr: tree.priceInr, settlement });
        if (!g.ok) return { ok: false, error: g.error };
        PG.markEscrowHeld(g.idempotencyKey, 'TREE-' + tree.id.toUpperCase(), settlement.buyerTotalInr);
      }
    }
    const owned = getOwnedTrees();
    owned.push(treeId);
    try { localStorage.setItem(OWNED_KEY, JSON.stringify(owned)); } catch (_) {}
    return { ok: true, tree, settlement };
  }

  // Lightweight deterministic 8x8 center portrait luminance signature (private on-device)
  function computeSignatureFromArray(gray64) {
    const norm = Math.sqrt(gray64.reduce((s, v) => s + v * v, 0)) || 1;
    return gray64.map((v) => v / norm);
  }

  function cosineSimilarity(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length || !a.length) return 0;
    let dot = 0;
    let na = 0;
    let nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    return dot / ((Math.sqrt(na) * Math.sqrt(nb)) || 1);
  }

  function computeFaceSignature(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof document === 'undefined') {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = 8;
          cv.height = 8;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          const cw = Math.round(img.width * 0.65);
          const ch = Math.round(img.height * 0.65);
          const sx = Math.round((img.width - cw) / 2);
          const sy = Math.round((img.height - ch) / 2);
          ctx.drawImage(img, sx, sy, cw, ch, 0, 0, 8, 8);
          const px = ctx.getImageData(0, 0, 8, 8).data;
          const gray = [];
          for (let i = 0; i < 64; i++) {
            gray.push(0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]);
          }
          resolve(computeSignatureFromArray(gray));
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  function getSavedSelfie() {
    return safeParse(localStorage.getItem(SELFIE_KEY), null);
  }

  function hasOwnerSelfie() {
    const s = getSavedSelfie();
    return Boolean(s && Array.isArray(s.sig) && s.sig.length === 64);
  }

  async function registerOwnerSelfie(dataUrl, precomputedSig = null) {
    const sig = precomputedSig || await computeFaceSignature(dataUrl);
    if (!sig) return { ok: false, error: 'Could not read selfie clearly. Please retake in bright light!' };
    const rec = { registeredAt: new Date().toISOString(), sig };
    try { localStorage.setItem(SELFIE_KEY, JSON.stringify(rec)); } catch (_) {}
    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent('OWNER_SELFIE_SET', 'Private owner selfie reference registered for real-world tree verification.');
    }
    return { ok: true, registeredAt: rec.registeredAt };
  }

  async function verifyOwnerSelfie(dataUrl, precomputedSig = null) {
    const saved = getSavedSelfie();
    if (!saved || !Array.isArray(saved.sig)) {
      return { ok: false, reason: 'No registered owner selfie found — please register your first selfie.' };
    }
    const sig = precomputedSig || await computeFaceSignature(dataUrl);
    if (!sig) return { ok: false, reason: 'Selfie unclear — retake clearly in bright light!' };
    const sim = cosineSimilarity(saved.sig, sig);
    const pct = Math.round(sim * 100);
    const matched = sim >= MATCH_THRESHOLD;
    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent(
        matched ? 'FACE_MATCH_PASS' : 'FACE_MATCH_BLOCK',
        `Owner selfie check: ${pct}% match (${matched ? 'VERIFIED' : 'BLOCKED — mismatch'}).`
      );
    }
    return {
      ok: matched,
      similarityPct: pct,
      reason: matched
        ? `Same owner verified (${pct}% match)!`
        : `Selfie does not match the registered tree owner (${pct}% match). Upload blocked!`
    };
  }

  return {
    MATCH_THRESHOLD,
    getCatalog,
    setTreePrice,
    getOwnedTrees,
    purchaseExtraTree,
    hasOwnerSelfie,
    registerOwnerSelfie,
    verifyOwnerSelfie,
    computeFaceSignature,
    computeSignatureFromArray,
    cosineSimilarity
  };
})();


;
/* === pet-companion.js === */
/* ScrapGenius — Eco Pet Companion (Year 2: Lv.26–50) (v68)
 * Mirrors the Tree Concept: Virtual Eco Pet growth + Real-World Kindness Check-In rules.
 * Starter pets unlock at Lv.26. Rare pets are level-gated & Developer-priced.
 */
(function () {
  'use strict';

  const KEY = 'sg_pet_state_v1';

  const STARTER_PETS = [
    { id: 'sparrow', icon: '🐦', minLevel: 26, priceInr: 0, name: { tanglish: 'Eco Sparrow', tamil: 'சிட்டுக்குருவி', en: 'Eco Sparrow' } },
    { id: 'puppy', icon: '🐕', minLevel: 26, priceInr: 0, name: { tanglish: 'Street Buddy', tamil: 'நண்பன் நாய்', en: 'Street Buddy' } },
    { id: 'turtle', icon: '🐢', minLevel: 26, priceInr: 0, name: { tanglish: 'Green Turtle', tamil: 'பசுமை ஆமை', en: 'Green Turtle' } },
    { id: 'fox', icon: '🦊', minLevel: 26, priceInr: 0, name: { tanglish: 'Clever Fox', tamil: 'புத்திசாலி நரி', en: 'Clever Fox' } }
  ];

  const RARE_PETS = [
    { id: 'peacock', icon: '🦚', minLevel: 35, priceInr: 199, name: { tanglish: 'Royal Peacock', tamil: 'மயில்', en: 'Royal Peacock' } },
    { id: 'golden_turtle', icon: '✨🐢', minLevel: 42, priceInr: 299, name: { tanglish: 'Golden Turtle', tamil: 'தங்க ஆமை', en: 'Golden Turtle' } },
    { id: 'phoenix', icon: '🔥🦅', minLevel: 48, priceInr: 499, name: { tanglish: 'Solar Phoenix', tamil: 'சூரிய பறவை', en: 'Solar Phoenix' } }
  ];

  const STAGES = [
    { id: 'baby', minCare: 0, label: { tanglish: 'Baby', tamil: 'குட்டி', en: 'Baby' } },
    { id: 'junior', minCare: 5, label: { tanglish: 'Junior', tamil: 'இளையோர்', en: 'Junior' } },
    { id: 'guardian', minCare: 15, label: { tanglish: 'Guardian', tamil: 'காவலன்', en: 'Guardian' } },
    { id: 'mythic', minCare: 30, label: { tanglish: 'Mythic', tamil: 'அபூர்வம்', en: 'Mythic' } }
  ];

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { activePetId: null, owned: [], careCount: 0, lastCheckIn: null, logs: [] };
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getCatalog() {
    return [...STARTER_PETS, ...RARE_PETS];
  }

  function getStage(careCount) {
    let curr = STAGES[0];
    for (const s of STAGES) {
      if (careCount >= s.minCare) curr = s;
    }
    return curr;
  }

  function selectPet(petId, userLevel = 1) {
    const pet = getCatalog().find((p) => p.id === petId);
    if (!pet) return { ok: false, error: 'Pet not found.' };
    if (userLevel < pet.minLevel) return { ok: false, error: `Unlocks at Lv.${pet.minLevel}.` };
    const st = load();
    if (pet.priceInr > 0 && !st.owned.includes(pet.id)) {
      return { ok: false, needsPurchase: true, priceInr: pet.priceInr, error: `Requires ₹${pet.priceInr} unlock.` };
    }
    if (!st.owned.includes(pet.id)) st.owned.push(pet.id);
    st.activePetId = pet.id;
    save(st);
    return { ok: true, pet, state: st };
  }

  function recordKindnessCheckIn(note, gpsOk, selfieOk, auditOk) {
    if (!gpsOk) return { ok: false, error: 'Live GPS location is required for monthly kindness check-in.' };
    if (!selfieOk) return { ok: false, error: 'Owner selfie verification is required.' };
    if (!auditOk) return { ok: false, error: 'Photo must pass the 2-Pass Photo Audit.' };
    const st = load();
    st.careCount += 1;
    st.lastCheckIn = new Date().toISOString();
    st.logs.unshift({ ts: st.lastCheckIn, note: String(note || 'Real-world kindness check-in').slice(0, 120) });
    if (st.logs.length > 36) st.logs.length = 36;
    save(st);
    return { ok: true, careCount: st.careCount, stage: getStage(st.careCount) };
  }

  function getSummary(userLevel = 1) {
    const st = load();
    const active = getCatalog().find((p) => p.id === st.activePetId) || null;
    return {
      unlocked: userLevel >= 26,
      minLevel: 26,
      activePet: active,
      stage: getStage(st.careCount),
      careCount: st.careCount,
      owned: st.owned,
      lastCheckIn: st.lastCheckIn
    };
  }

  function renderPetPreview() {
    const host = document.getElementById('funUnlockedContent');
    if (!host || document.getElementById('sgPetPreviewCard')) return;
    let lv = 1;
    try {
      if (window.SG_GAME && typeof window.SG_GAME.getScoreLevelInfo === 'function') {
        lv = window.SG_GAME.getScoreLevelInfo().curr.level || 1;
      }
    } catch (_) {}
    const sum = getSummary(lv);
    const card = document.createElement('section');
    card.id = 'sgPetPreviewCard';
    card.style.cssText = 'margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#ECFDF5,#F0FDFA);border:1px solid rgba(15,118,110,0.22);color:#134E4A;box-sizing:border-box;';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:1rem">🐾 Year 2: Eco Pet Companion</strong>
        <span style="font-size:0.75rem;font-weight:700;padding:4px 10px;border-radius:999px;background:${sum.unlocked ? '#0F766E' : '#F59E0B'};color:#fff">
          ${sum.unlocked ? 'UNLOCKED ✅' : `Unlocks at Lv.26 (Now Lv.${lv})`}
        </span>
      </div>
      <p style="margin:0 0 10px;font-size:0.84rem;color:#334155">
        Tree Concept pola, Year 2-la unga virtual pet grow aagum — monthly real-world kindness check-in (GPS + Selfie + Photo Audit) compulsory!
      </p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">
        ${STARTER_PETS.map((p) => `
          <div style="background:#fff;border-radius:12px;padding:9px 10px;border:1px solid rgba(15,118,110,0.16);display:flex;align-items:center;gap:8px">
            <span style="font-size:1.35rem">${p.icon}</span>
            <div style="min-width:0">
              <div style="font-size:0.82rem;font-weight:700;color:#0F172A">${p.name.tanglish}</div>
              <div style="font-size:0.7rem;color:#64748B">Lv.${p.minLevel} • Free</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div style="margin-top:8px;font-size:0.76rem;color:#475569">
        Rare Paid Pets: ${RARE_PETS.map((p) => `${p.icon} ${p.name.tanglish} (Lv.${p.minLevel} • ₹${p.priceInr})`).join(' • ')}
      </div>
    `;
    host.appendChild(card);
  }

  window.SG_PET = {
    STARTER_PETS,
    RARE_PETS,
    STAGES,
    getCatalog,
    getStage,
    selectPet,
    recordKindnessCheckIn,
    getSummary,
    renderPetPreview
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderPetPreview, 400));
  } else {
    setTimeout(renderPetPreview, 400);
  }
})();


;
/* === mystery-spin.js === */
/* ScrapGenius — Daily Mystery Spin Wheel (v70)
 * Anti-cheat safe: 1 spin per day, FUN PERKS ONLY (zero free XP bypass!).
 * Rewards: Rare Sticker, Funny Avatar Frame, Pet Snack, Secret Riddle, Market ₹10 Coupon, Roast Mood.
 */
(function () {
  'use strict';

  const KEY = 'sg_mystery_spin_v1';

  const PRIZES = [
    { id: 'sticker', icon: '🌟', label: 'Rare Eco Sticker' },
    { id: 'frame', icon: '🖼️', label: 'Golden Avatar Frame' },
    { id: 'snack', icon: '🍪', label: 'Eco Pet Snack' },
    { id: 'riddle', icon: '🧩', label: 'Secret Bonus Riddle' },
    { id: 'coupon', icon: '🎟️', label: '₹10 Market Coupon' },
    { id: 'roast', icon: '🤣', label: 'VIP Comedy Roast' }
  ];

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; }
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function canSpin() {
    return load().lastDate !== todayKey();
  }

  function spin() {
    if (!canSpin()) return { ok: false, error: 'Already spun today! Come back tomorrow.' };
    const idx = Math.floor(Math.random() * PRIZES.length);
    const prize = PRIZES[idx];
    const st = load();
    st.lastDate = todayKey();
    st.lastPrize = prize;
    st.history = Array.isArray(st.history) ? st.history : [];
    st.history.unshift({ date: st.lastDate, prizeId: prize.id, label: prize.label });
    if (st.history.length > 30) st.history.length = 30;
    save(st);
    return { ok: true, prize, index: idx };
  }

  function renderSpinCard() {
    const host = document.getElementById('funUnlockedContent');
    if (!host || document.getElementById('sgSpinCard')) return;
    const st = load();
    const avail = canSpin();
    const card = document.createElement('section');
    card.id = 'sgSpinCard';
    card.style.cssText = 'margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#FFFBEB,#FEF3C7);border:1px solid rgba(217,119,6,0.28);color:#78350F;box-sizing:border-box;text-align:center;';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:1rem">🎡 Daily Mystery Spin</strong>
        <span style="font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#D97706;color:#fff">Fun Perks Only</span>
      </div>
      <div id="sgSpinResult" style="padding:12px;border-radius:14px;background:#fff;border:1px dashed #F59E0B;margin-bottom:10px;font-weight:700;font-size:0.95rem;color:#92400E">
        ${avail ? '🎁 Tap below for today’s fun surprise!' : `${st.lastPrize ? st.lastPrize.icon + ' Won Today: ' + st.lastPrize.label : '✅ Done for today!'}`}
      </div>
      <button id="sgSpinBtn" type="button" ${avail ? '' : 'disabled'} style="width:100%;padding:11px 16px;border-radius:12px;border:none;background:${avail ? '#D97706' : '#CBD5E1'};color:#fff;font-weight:700;font-size:0.92rem;cursor:${avail ? 'pointer' : 'not-allowed'}">
        ${avail ? '🎡 Spin Now (1/Day)' : 'Come Back Tomorrow'}
      </button>
    `;
    host.appendChild(card);

    const btn = document.getElementById('sgSpinBtn');
    const out = document.getElementById('sgSpinResult');
    if (btn && avail) {
      btn.addEventListener('click', () => {
        btn.disabled = true;
        out.textContent = '🎡 Spinning...';
        setTimeout(() => {
          const r = spin();
          if (r.ok) {
            out.textContent = `${r.prize.icon} You won: ${r.prize.label}!`;
            btn.textContent = 'Come Back Tomorrow';
            btn.style.background = '#CBD5E1';
            btn.style.cursor = 'not-allowed';
          } else {
            out.textContent = r.error;
          }
        }, 650);
      });
    }
  }

  window.SG_SPIN = { PRIZES, canSpin, spin, renderSpinCard };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderSpinCard, 450));
  } else {
    setTimeout(renderSpinCard, 450);
  }
})();


;
/* === dev-controls.js === */
// ScrapGenius — Whole-App Developer Control Center (v36)
// Provides Emergency Feature Toggles, Maintenance Mode, Broadcast Announcement Bar,
// AI Rules & Threshold Tuning, Backup Snapshot Export, and Immutable Control Action Log.
window.SG_DEV_CTRL = (function () {
  const CTRL_KEY = 'scrapgenius_dev_controls_v1';
  const LOG_KEY = 'scrapgenius_dev_action_log_v1';

  const DEFAULT_CONTROLS = {
    maintenanceMode: false,
    features: {
      marketplace: true,
      auction: true,
      signups: true,
      funTree: true,
      aiCamera: true
    },
    broadcast: {
      enabled: false,
      text: ''
    },
    thresholds: {
      selfieMatchPct: 80,
      blurThreshold: 40,
      maxDailyXp: 280
    }
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getControls() {
    const saved = safeParse(localStorage.getItem(CTRL_KEY), null);
    if (!saved || typeof saved !== 'object') {
      return JSON.parse(JSON.stringify(DEFAULT_CONTROLS));
    }
    return {
      ...DEFAULT_CONTROLS,
      ...saved,
      features: { ...DEFAULT_CONTROLS.features, ...(saved.features || {}) },
      broadcast: { ...DEFAULT_CONTROLS.broadcast, ...(saved.broadcast || {}) },
      thresholds: { ...DEFAULT_CONTROLS.thresholds, ...(saved.thresholds || {}) }
    };
  }

  function logAction(action, detail) {
    const list = safeParse(localStorage.getItem(LOG_KEY), []);
    list.unshift({
      id: 'DACT-' + Date.now().toString(36).toUpperCase(),
      ts: new Date().toISOString(),
      action,
      detail
    });
    if (list.length > 200) list.length = 200;
    try { localStorage.setItem(LOG_KEY, JSON.stringify(list)); } catch (_) {}
    return list[0];
  }

  function getActionLog() {
    return safeParse(localStorage.getItem(LOG_KEY), []);
  }

  function saveControls(patch, reason = 'Updated by Developer') {
    const curr = getControls();
    const next = {
      ...curr,
      ...patch,
      features: { ...curr.features, ...((patch && patch.features) || {}) },
      broadcast: { ...curr.broadcast, ...((patch && patch.broadcast) || {}) },
      thresholds: { ...curr.thresholds, ...((patch && patch.thresholds) || {}) }
    };
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(next)); } catch (_) {}
    logAction('CONTROLS_SAVED', reason);
    return next;
  }

  function setFeature(name, enabled) {
    const curr = getControls();
    curr.features[name] = Boolean(enabled);
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(curr)); } catch (_) {}
    logAction('FEATURE_TOGGLE', `${name} → ${enabled ? 'ON' : 'OFF'}`);
    return curr;
  }

  function exportBackupSnapshot() {
    const snapshot = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('scrapgenius_')) {
        snapshot[k] = safeParse(localStorage.getItem(k), localStorage.getItem(k));
      }
    }
    return JSON.stringify({ exportedAt: new Date().toISOString(), app: 'ScrapGenius', snapshot }, null, 2);
  }

  // Render live Broadcast Announcement Bar inside User App if enabled
  function renderUserBroadcast() {
    if (typeof document === 'undefined') return;
    const ctrl = getControls();
    let bar = document.getElementById('sgDevBroadcastBar');
    const shouldShow = (ctrl.maintenanceMode || (ctrl.broadcast && ctrl.broadcast.enabled && ctrl.broadcast.text));
    if (!shouldShow) {
      if (bar) bar.hidden = true;
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'sgDevBroadcastBar';
      bar.style.cssText = 'position:sticky;top:0;z-index:999;padding:8px 14px;text-align:center;font-size:0.82rem;font-weight:800;color:#fff;background:#145a32;border-bottom:2px solid #2ecc71;';
      document.body.prepend(bar);
    }
    if (ctrl.maintenanceMode) {
      bar.style.background = '#922b21';
      bar.textContent = '🚧 Maintenance Mode Active — App features are temporarily paused by Developer.';
    } else {
      bar.style.background = '#145a32';
      bar.textContent = `📢 ${ctrl.broadcast.text}`;
    }
    bar.hidden = false;
  }

  const APPLIED_CMD_KEY = 'scrapgenius_last_dev_cmd_v1';

  function issueGlobalCommand(type, delta = 0, note = '') {
    const curr = getControls();
    const cmd = {
      id: 'GCMD-' + Date.now().toString(36).toUpperCase(),
      type, // 'RESET_ALL' | 'LEVEL_DELTA'
      delta: Number(delta || 0),
      note: note || type,
      at: new Date().toISOString()
    };
    curr.globalCmd = cmd;
    try { localStorage.setItem(CTRL_KEY, JSON.stringify(curr)); } catch (_) {}
    logAction('GLOBAL_CMD_' + type, `Applied to ALL customers: ${note || type} (delta: ${cmd.delta})`);
    return cmd;
  }

  const USER_CMD_KEY = 'scrapgenius_user_cmds_v1';

  function issueUserCommand(userKey, type, value = 0, note = '') {
    const key = String(userKey || '').trim().toLowerCase();
    if (!key) return null;
    const map = safeParse(localStorage.getItem(USER_CMD_KEY), {});
    const cmd = {
      id: 'UCMD-' + Date.now().toString(36).toUpperCase(),
      userKey: key,
      type, // 'RESET_USER' | 'LEVEL_DELTA' | 'SET_PLAN'
      value,
      note: note || type,
      at: new Date().toISOString()
    };
    map[key] = cmd;
    try { localStorage.setItem(USER_CMD_KEY, JSON.stringify(map)); } catch (_) {}
    logAction('USER_CMD_' + type, `Target ${key}: ${note || type} (${value})`);
    return cmd;
  }

  function applyCommandPayload(cmd) {
    if (cmd.type === 'RESET_ALL' || cmd.type === 'RESET_USER') {
      const keepKeys = new Set([CTRL_KEY, LOG_KEY, APPLIED_CMD_KEY, USER_CMD_KEY]);
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('scrapgenius_') && !keepKeys.has(k)) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } else if (cmd.type === 'LEVEL_DELTA') {
      const game = safeParse(localStorage.getItem('scrapgenius_game_v2'), null);
      if (game && typeof game === 'object') {
        const currXp = Number(game.xp || 0);
        const currLv = Math.min(25, Math.max(1, Math.floor(Math.sqrt(currXp / 40)) + 1));
        const targetLv = Math.max(1, Math.min(25, currLv + Number(cmd.delta !== undefined ? cmd.delta : cmd.value || 0)));
        const targetXp = targetLv <= 1 ? 0 : Math.pow(targetLv - 1, 2) * 40;
        game.xp = targetXp;
        game.score = Math.min(Number(game.score || 0), targetXp * 2);
        try { localStorage.setItem('scrapgenius_game_v2', JSON.stringify(game)); } catch (_) {}
      }
    } else if (cmd.type === 'SET_PLAN') {
      const billing = safeParse(localStorage.getItem('scrapgenius_billing_v1'), { plan: 'free', history: [] });
      billing.plan = String(cmd.value || 'free').toLowerCase();
      try { localStorage.setItem('scrapgenius_billing_v1', JSON.stringify(billing)); } catch (_) {}
    }
  }

  function applyGlobalCommandIfPending() {
    if (typeof localStorage === 'undefined') return null;
    const ctrl = getControls();
    const cmd = ctrl.globalCmd;
    if (cmd && cmd.id && localStorage.getItem(APPLIED_CMD_KEY) !== cmd.id) {
      applyCommandPayload(cmd);
      try { localStorage.setItem(APPLIED_CMD_KEY, cmd.id); } catch (_) {}
    }
    // Check per-user command for currently signed-in user
    const auth = safeParse(localStorage.getItem('scrapgenius_auth_v1'), {});
    const activeKey = String(auth.currentEmail || 'local').trim().toLowerCase();
    const userCmds = safeParse(localStorage.getItem(USER_CMD_KEY), {});
    const uCmd = userCmds[activeKey];
    if (uCmd && uCmd.id && localStorage.getItem(APPLIED_CMD_KEY + '_' + activeKey) !== uCmd.id) {
      applyCommandPayload(uCmd);
      try { localStorage.setItem(APPLIED_CMD_KEY + '_' + activeKey, uCmd.id); } catch (_) {}
      return uCmd;
    }
    return cmd || null;
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      applyGlobalCommandIfPending();
      renderUserBroadcast();
    });
  }

  return {
    DEFAULT_CONTROLS,
    getControls,
    saveControls,
    setFeature,
    issueGlobalCommand,
    issueUserCommand,
    applyGlobalCommandIfPending,
    logAction,
    getActionLog,
    exportBackupSnapshot,
    renderUserBroadcast
  };
})();


;
/* === eco-map.js === */
// ScrapGenius — Privacy-Safe Eco Halo Map (v37)
// Shows glowing halos for Verified Street Clean-Ups (Blue), Real-World Planted Trees (Green),
// and Hot Eco Zones (Gold). Rounds coordinates to ~150m fuzzy zones so exact home locations
// are NEVER exposed publicly. Uses free Leaflet + OpenStreetMap with clean offline fallback.
window.SG_ECO_MAP = (function () {
  const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

  let mapInstance = null;
  let layerGroup = null;
  let userLocLayer = null;
  let locWatchId = null;
  let activeFilter = 'all';

  function updateLiveUserMarker(lat, lng, accuracy = 50) {
    if (!mapInstance || !window.L) return;
    if (!userLocLayer) userLocLayer = window.L.layerGroup().addTo(mapInstance);
    userLocLayer.clearLayers();
    window.L.circle([lat, lng], {
      radius: Math.min(300, Math.max(20, Number(accuracy || 50))),
      color: '#2563eb',
      fillColor: '#3b82f6',
      fillOpacity: 0.16,
      weight: 1.5
    }).addTo(userLocLayer);
    const dot = window.L.circleMarker([lat, lng], {
      radius: 8,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2563eb',
      fillOpacity: 1
    }).addTo(userLocLayer);
    dot.bindPopup(`<strong>📍 You are here (Live)</strong><br><small>Accuracy: ±${Math.round(accuracy)}m</small>`);
  }

  function locateUserLive(recenter = true) {
    const statusEl = document.getElementById('ecoMapLiveStatus');
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = '⚠️ GPS not supported on this browser.';
      return;
    }
    if (statusEl) statusEl.textContent = '📡 Getting live GPS...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        updateLiveUserMarker(latitude, longitude, accuracy);
        if (recenter && mapInstance) mapInstance.setView([latitude, longitude], 14);
        if (statusEl) statusEl.textContent = `📍 Live GPS active (±${Math.round(accuracy)}m)`;
      },
      (err) => {
        if (statusEl) {
          statusEl.textContent = err && err.code === 1
            ? '⚠️ Allow Location permission to show your live dot.'
            : '⚠️ Could not get live GPS — try outdoors.';
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    );

    if (locWatchId === null && typeof navigator.geolocation.watchPosition === 'function') {
      locWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          updateLiveUserMarker(latitude, longitude, accuracy);
          if (statusEl) statusEl.textContent = `📍 Live GPS active (±${Math.round(accuracy)}m)`;
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 5000 }
      );
    }
  }

  function fuzzyCoord(val) {
    // Round to 3 decimal places (~110m grid) for user privacy
    return Math.round(Number(val) * 1000) / 1000;
  }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function collectSpots() {
    const spots = [];

    // 1. User's Real-World Planted Trees
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [] });
    (treeStore.realTrees || []).forEach((t) => {
      if (t.pin && typeof t.pin.lat === 'number' && typeof t.pin.lng === 'number') {
        spots.push({
          id: 'tree_' + t.id,
          type: 'tree',
          title: `${t.species || '🌳'} ${t.name || 'Planted Tree'}`,
          area: t.area || 'My Area',
          lat: fuzzyCoord(t.pin.lat),
          lng: fuzzyCoord(t.pin.lng),
          radiusM: Math.min(280, 120 + (Number(t.monthsTracked || 1) * 20)),
          detail: `Height: ${t.currentHeightCm || 35} cm • ${t.monthsTracked || 1} month(s) tracked`
        });
      }
    });

    // 2. User's Verified Clean-Ups with GPS
    const guardStore = safeParse(localStorage.getItem('scrapgenius_guard_v1'), { entries: [] });
    (guardStore.entries || []).forEach((e) => {
      if (e.mode === 'cleanup' && e.loc && typeof e.loc.lat === 'number' && typeof e.loc.lng === 'number') {
        spots.push({
          id: 'clean_' + e.id,
          type: 'cleanup',
          title: `🗑️ ${e.label || 'Street Clean-Up'}`,
          area: e.area || 'Verified Street Spot',
          lat: fuzzyCoord(e.loc.lat),
          lng: fuzzyCoord(e.loc.lng),
          radiusM: 140,
          detail: `Cleaned on ${e.day || 'recently'} • Location Verified`
        });
      }
    });

    // 3. Community showcase halos (Chennai / TN green spots) so map feels alive immediately
    const demo = [
      { id: 'demo_1', type: 'hot', title: '🏆 Anna Nagar Green Zone', area: 'Anna Nagar, Chennai', lat: 13.085, lng: 80.210, radiusM: 340, detail: '12 Clean-Ups • 8 Trees • Eco Champion Area' },
      { id: 'demo_2', type: 'tree', title: '🌳 Banyan Eco Spot', area: 'Adyar, Chennai', lat: 13.001, lng: 80.256, radiusM: 210, detail: 'Community Tree • 6 months tracked' },
      { id: 'demo_3', type: 'cleanup', title: '🗑️ Marina Beach Clean-Up', area: 'Marina, Chennai', lat: 13.049, lng: 80.282, radiusM: 220, detail: 'Verified Live Street Drop • Plastic Cleared' }
    ];
    return [...spots, ...demo];
  }

  function haloStyle(type) {
    if (type === 'tree') return { color: '#2ecc71', fillColor: '#2ecc71', fillOpacity: 0.28, weight: 2.5 };
    if (type === 'hot') return { color: '#f1c40f', fillColor: '#f1c40f', fillOpacity: 0.25, weight: 3 };
    return { color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.26, weight: 2.5 };
  }

  function renderOfflineGrid(container, spots) {
    const filtered = spots.filter((s) => activeFilter === 'all' || s.type === activeFilter);
    container.innerHTML = `
      <div class="eco-offline-grid">
        <p style="margin:0 0 8px;font-size:0.8rem;color:var(--text-muted)">🌍 Eco Halo Grid (${filtered.length} glowing spot(s) — ~110m privacy zones)</p>
        <div class="eco-halo-cards">
          ${filtered.map((s) => `
            <div class="eco-halo-mini eco-type-${s.type}">
              <span class="eco-halo-dot"></span>
              <div>
                <strong>${s.title}</strong>
                <small>${s.area} • ${s.detail}</small>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  function loadLeaflet() {
    return new Promise((resolve, reject) => {
      if (window.L) { resolve(true); return; }
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = LEAFLET_CSS;
      document.head.appendChild(css);

      const s = document.createElement('script');
      s.src = LEAFLET_JS;
      s.async = true;
      const timer = setTimeout(() => reject(new Error('timeout')), 7000);
      s.onload = () => { clearTimeout(timer); resolve(true); };
      s.onerror = () => { clearTimeout(timer); reject(new Error('offline')); };
      document.head.appendChild(s);
    });
  }

  function paintMarkers() {
    if (!mapInstance || !layerGroup || !window.L) return;
    layerGroup.clearLayers();
    const spots = collectSpots().filter((s) => activeFilter === 'all' || s.type === activeFilter);
    const bounds = [];
    spots.forEach((s) => {
      const style = haloStyle(s.type);
      const circle = window.L.circle([s.lat, s.lng], { radius: s.radiusM, ...style }).addTo(layerGroup);
      circle.bindPopup(`<strong>${s.title}</strong><br><small>📍 ${s.area} (fuzzy zone)</small><br><span>${s.detail}</span>`);
      bounds.push([s.lat, s.lng]);
    });
    if (bounds.length) {
      mapInstance.fitBounds(bounds, { padding: [24, 24], maxZoom: 13 });
    }
  }

  async function renderMap(containerId = 'ecoHaloMapCanvas') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const spots = collectSpots();
    try {
      await loadLeaflet();
      if (!window.L) throw new Error('no-leaflet');
      if (!mapInstance) {
        el.innerHTML = '';
        mapInstance = window.L.map(el, { zoomControl: true, attributionControl: true }).setView([13.06, 80.24], 12);
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '© OpenStreetMap'
        }).addTo(mapInstance);
        layerGroup = window.L.layerGroup().addTo(mapInstance);
      }
      paintMarkers();
      setTimeout(() => {
        if (mapInstance) mapInstance.invalidateSize();
        locateUserLive(false);
      }, 250);
    } catch (_) {
      renderOfflineGrid(el, spots);
    }
  }

  function setFilter(f) {
    activeFilter = f || 'all';
    if (mapInstance && layerGroup && window.L) paintMarkers();
    else renderMap();
  }

  return {
    collectSpots,
    renderMap,
    setFilter,
    locateUserLive
  };
})();


;
/* === cart-checkout.js === */
// ScrapGenius — Marketplace Add to Cart, Buying & Secure Checkout Flow (v41)
// Uses SG_PRICING (exact-paisa math, ₹150 min, courier slabs, GST, hidden platform fees)
// and SG_PAY_GUARD (idempotency double-charge shield, checksum verify, 48h Escrow hold).
window.SG_CART = (function () {
  const CART_KEY = 'scrapgenius_cart_v1';
  let modalEl = null;
  let courierSize = 'small';
  let payMethod = 'upi';
  let isGreenItem = true;
  let lastReceipt = null;

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getCart() {
    return safeParse(localStorage.getItem(CART_KEY), []);
  }

  function saveCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (_) {}
    updateCartBadge();
  }

  function addItem(item) {
    const PR = window.SG_PRICING;
    const minPrice = PR ? PR.getRules().minPriceInr : 150;
    const price = Math.max(minPrice, Number(item.priceInr || minPrice));
    const cart = getCart();
    if (cart.some((x) => x.id === item.id)) {
      toast('🛒 Already in your cart!');
      return false;
    }
    cart.push({
      id: item.id || ('item_' + Date.now().toString(36)),
      title: item.title || 'ScrapGenius Creation',
      seller: item.seller || 'Verified Maker',
      priceInr: price
    });
    saveCart(cart);
    toast(`🛒 Added "${item.title}" to cart!`);
    return true;
  }

  function removeItem(id) {
    saveCart(getCart().filter((x) => x.id !== id));
    renderModalBody();
  }

  function clearCart() {
    saveCart([]);
    renderModalBody();
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (el) {
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(toast._t);
      toast._t = setTimeout(() => { el.hidden = true; }, 2600);
    } else {
      alert(msg);
    }
  }

  function updateCartBadge() {
    const btn = document.getElementById('sgOpenCartBtn');
    if (btn) btn.innerHTML = `🛒 Cart (<strong>${getCart().length}</strong>)`;
  }

  function ensureHeaderCartButton() {
    const postBtn = document.getElementById('openMarketPostBtn');
    if (!postBtn || document.getElementById('sgOpenCartBtn')) return;
    const cartBtn = document.createElement('button');
    cartBtn.id = 'sgOpenCartBtn';
    cartBtn.type = 'button';
    cartBtn.className = 'btn btn-primary btn-lg';
    cartBtn.style.marginLeft = '8px';
    cartBtn.innerHTML = `🛒 Cart (<strong>${getCart().length}</strong>)`;
    cartBtn.addEventListener('click', openModal);
    postBtn.parentElement.appendChild(cartBtn);
  }

  function injectAddToCartButtons() {
    const buyBtns = document.querySelectorAll('[data-mkt-buy]');
    buyBtns.forEach((btn) => {
      if (btn.dataset.cartInjected === '1') return;
      btn.dataset.cartInjected = '1';
      const card = btn.closest('.market-card, article, .mkt-card') || btn.parentElement;
      const titleEl = card ? card.querySelector('h3, h4, .mkt-title, strong') : null;
      const text = card ? card.textContent || '' : '';
      const priceMatch = text.match(/₹\s?([\d,]+(?:\.\d{1,2})?)/);
      const rawPrice = priceMatch ? Number(priceMatch[1].replace(/,/g, '')) : 250;
      const title = titleEl ? titleEl.textContent.trim().slice(0, 48) : 'Eco Creation';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn btn-secondary btn-sm';
      addBtn.style.marginLeft = '6px';
      addBtn.textContent = '➕ Add to Cart';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
          toast('🔐 Please sign in to add items to your cart!');
          return;
        }
        addItem({ id: btn.dataset.mktBuy, title, priceInr: rawPrice });
      });

      const buyNowBtn = document.createElement('button');
      buyNowBtn.type = 'button';
      buyNowBtn.className = 'btn btn-primary btn-sm';
      buyNowBtn.style.marginLeft = '6px';
      buyNowBtn.textContent = '⚡ Buy Now';
      buyNowBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
          toast('🔐 Please sign in to buy now!');
          return;
        }
        addItem({ id: btn.dataset.mktBuy, title, priceInr: rawPrice });
        openModal();
      });

      btn.insertAdjacentElement('afterend', buyNowBtn);
      btn.insertAdjacentElement('afterend', addBtn);
    });
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'sgCartModal';
    modalEl.className = 'modal-backdrop';
    modalEl.hidden = true;
    modalEl.innerHTML = `
      <div class="dialog-card intake-dialog" style="max-width:520px">
        <div class="dialog-head">
          <div>
            <h3>🛒 Cart &amp; Secure Checkout</h3>
            <span class="guide-step-badge">UPI • QR • Card • NetBanking • 48h Escrow</span>
          </div>
          <button id="sgCloseCartBtn" class="icon-btn" type="button" aria-label="Close">✕</button>
        </div>
        <div id="sgCartBody" class="cleanup-body" style="gap:10px;max-height:70vh;overflow-y:auto"></div>
        <div class="dialog-foot" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
          <button id="sgClearCartBtn" class="btn btn-ghost btn-sm" type="button">Clear Cart</button>
          <button id="sgPayNowBtn" class="btn btn-primary btn-lg" type="button">🔒 Pay Securely</button>
        </div>
      </div>`;
    document.body.appendChild(modalEl);
    modalEl.querySelector('#sgCloseCartBtn').addEventListener('click', () => { modalEl.hidden = true; });
    modalEl.querySelector('#sgClearCartBtn').addEventListener('click', clearCart);
    modalEl.querySelector('#sgPayNowBtn').addEventListener('click', handleCheckout);
    return modalEl;
  }

  function computeCartTotal() {
    const PR = window.SG_PRICING;
    const cart = getCart();
    const subtotal = cart.reduce((s, it) => s + Number(it.priceInr || 0), 0);
    if (!PR || !cart.length) return { subtotal, settlement: null };
    const settlement = PR.calculateSettlement({
      itemPriceInr: subtotal,
      isGreen: isGreenItem,
      title: cart.map((x) => x.title).join(' '),
      courierSize,
      paymentMethod: payMethod
    });
    return { subtotal, settlement };
  }

  function renderModalBody() {
    const body = document.getElementById('sgCartBody');
    const payBtn = document.getElementById('sgPayNowBtn');
    if (!body) return;
    const PR = window.SG_PRICING;
    const cart = getCart();
    const orders = PR ? PR.loadLedger() : [];

    if (!cart.length) {
      if (payBtn) payBtn.disabled = true;
      body.innerHTML = `
        <div style="text-align:center;padding:18px 8px;color:var(--text-muted)">
          <div style="font-size:2.2rem">🛒</div>
          <p><strong>Your cart is empty!</strong><br>Tap <strong>➕ Add to Cart</strong> on any Marketplace item to buy &amp; pay securely.</p>
        </div>
        ${orders.length ? `
          <hr style="border:none;border-top:1px solid var(--border)" />
          <strong style="font-size:0.86rem">📦 My Paid Orders &amp; Delivery Tracker (${orders.length})</strong>
          ${orders.slice(0, 6).map((o) => {
            const stages = ['ESCROW_HOLD', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'RELEASED'];
            const labels = ['Paid', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Done'];
            const idx = Math.max(0, stages.indexOf(o.status || 'ESCROW_HOLD'));
            const bar = labels.map((lb, i) => `<span style="font-size:0.66rem;padding:2px 5px;border-radius:999px;font-weight:700;background:${i <= idx ? '#2ecc71' : 'rgba(0,0,0,0.08)'};color:${i <= idx ? '#062614' : 'var(--text-muted)'}">${i <= idx ? '✓' : '•'} ${lb}</span>`).join(' ');
            return `
            <div style="padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--border);font-size:0.8rem">
              <div style="display:flex;justify-content:space-between;gap:6px">
                <strong>${o.title}</strong>
                <strong>${PR ? PR.formatInr(o.settlement.buyerTotalInr) : '₹' + o.settlement.buyerTotalInr}</strong>
              </div>
              <small style="color:var(--text-muted);display:block;margin:2px 0 6px">ID: ${o.id} • Status: <strong>${o.status}</strong></small>
              <div style="display:flex;flex-wrap:wrap;gap:4px">${o.status === 'CANCELLED' ? '<span style="color:#c0392b;font-weight:800">❌ Cancelled & Refunded</span>' : bar}</div>
            </div>`;
          }).join('')}
        ` : ''}`;
      return;
    }

    if (payBtn) payBtn.disabled = false;
    const { settlement } = computeCartTotal();
    const fmt = (v) => PR ? PR.formatInr(v) : ('₹' + Number(v || 0).toFixed(2));

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px">
        ${cart.map((it) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
            <div>
              <strong>${it.title}</strong>
              <small style="display:block;color:var(--text-muted)">Seller: ${it.seller} • ${fmt(it.priceInr)}</small>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-cart-rm="${it.id}">✕</button>
          </div>
        `).join('')}
      </div>

      <label class="field-label" style="margin-top:4px">🚚 Courier Weight Slab</label>
      <select id="sgCourierSel" class="text-input">
        <option value="small" ${courierSize === 'small' ? 'selected' : ''}>Small (&lt;500g) — ₹60.00</option>
        <option value="medium" ${courierSize === 'medium' ? 'selected' : ''}>Medium (500g–2kg) — ₹100.00</option>
        <option value="large" ${courierSize === 'large' ? 'selected' : ''}>Large (&gt;2kg) — ₹170.00</option>
      </select>

      <label class="field-label">💳 Payment Method</label>
      <select id="sgPayMethodSel" class="text-input">
        <option value="upi" ${payMethod === 'upi' ? 'selected' : ''}>UPI (GPay / PhonePe / Paytm) — 0% fee</option>
        <option value="qr" ${payMethod === 'qr' ? 'selected' : ''}>QR Scan — 0% fee</option>
        <option value="card" ${payMethod === 'card' ? 'selected' : ''}>Credit / Debit Card</option>
        <option value="netbanking" ${payMethod === 'netbanking' ? 'selected' : ''}>Internet Banking</option>
      </select>

      <label style="display:flex;gap:8px;align-items:center;font-size:0.82rem">
        <input id="sgGreenCheck" type="checkbox" ${isGreenItem ? 'checked' : ''} />
        <span>♻️ Green / Eco Upcycled Item (0% Tax)</span>
      </label>

      ${settlement ? `
        <div style="padding:12px;border-radius:12px;background:rgba(46,204,113,0.1);border:1.5px solid rgba(46,204,113,0.45);font-size:0.84rem">
          <div style="display:flex;justify-content:space-between"><span>Items Subtotal</span><strong>${fmt(settlement.itemPriceInr)}</strong></div>
          <div style="display:flex;justify-content:space-between"><span>Courier Charge</span><strong>${fmt(settlement.courierTotalInr)}</strong></div>
          <div style="display:flex;justify-content:space-between"><span>Tax (${settlement.taxPct}%)</span><strong>${fmt(settlement.taxInr)}</strong></div>
          ${settlement.gatewayFeeInr > 0 ? `<div style="display:flex;justify-content:space-between"><span>Card/Bank Handling</span><strong>${fmt(settlement.gatewayFeeInr)}</strong></div>` : ''}
          <hr style="border:none;border-top:1px solid rgba(46,204,113,0.35);margin:6px 0" />
          <div style="display:flex;justify-content:space-between;font-size:1rem"><strong>Total to Pay</strong><strong>${fmt(settlement.buyerTotalInr)}</strong></div>
          <small style="display:block;color:var(--text-muted);margin-top:4px">🛡️ Protected by 48h Escrow Hold &amp; AI Payment Guardian</small>
        </div>` : ''}
    `;

    body.querySelectorAll('[data-cart-rm]').forEach((b) => {
      b.addEventListener('click', () => removeItem(b.dataset.cartRm));
    });
    const cSel = body.querySelector('#sgCourierSel');
    if (cSel) cSel.addEventListener('change', (e) => { courierSize = e.target.value; renderModalBody(); });
    const pSel = body.querySelector('#sgPayMethodSel');
    if (pSel) pSel.addEventListener('change', (e) => { payMethod = e.target.value; renderModalBody(); });
    const gChk = body.querySelector('#sgGreenCheck');
    if (gChk) gChk.addEventListener('change', (e) => { isGreenItem = e.target.checked; renderModalBody(); });
  }

  async function handleCheckout() {
    const PR = window.SG_PRICING;
    const PG = window.SG_PAY_GUARD;
    const API = window.SG_API;
    const payBtn = document.getElementById('sgPayNowBtn');
    const cart = getCart();
    if (!cart.length || !PR) return;
    const cur = window.SG_AUTH && window.SG_AUTH.getCurrentUser ? window.SG_AUTH.getCurrentUser() : null;
    if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
      toast('🔐 Please sign in to complete payment!');
      return;
    }
    const buyer = (cur && (cur.email || cur.name)) || 'Buyer';
    const seller = cart[0].seller || 'Seller';
    const title = cart.length === 1 ? cart[0].title : `${cart[0].title} + ${cart.length - 1} more`;
    const { subtotal, settlement } = computeCartTotal();

    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = '⏳ Processing...';
    }

    let idempKey = 'PAY-LOCAL-' + Date.now().toString(36).toUpperCase();
    if (PG) {
      const g = PG.guardPayment({ buyer, seller, itemPriceInr: subtotal, settlement });
      if (!g.ok) {
        if (payBtn) { payBtn.disabled = false; payBtn.textContent = '🔒 Pay Securely'; }
        toast(`🚫 ${g.error}`);
        return;
      }
      idempKey = g.idempotencyKey;
    }

    // Attempt live Render backend sync (falls back cleanly to local Escrow if cold/offline)
    let serverSynced = false;
    let serverOrderId = '';
    if (API && typeof API.createOrder === 'function') {
      const srv = await API.createOrder({
        idempotencyKey: idempKey,
        title,
        buyer,
        seller,
        itemPriceInr: subtotal,
        isGreen: isGreenItem,
        courierSize,
        paymentMethod: payMethod
      });
      if (srv && srv.ok && srv.data && srv.data.order) {
        serverSynced = true;
        serverOrderId = srv.data.order.id || '';
      }
    }

    const rec = PR.recordOrder({
      title, buyer, seller,
      itemPriceInr: subtotal,
      isGreen: isGreenItem,
      courierSize,
      paymentMethod: payMethod
    });
    if (!rec.ok) {
      if (payBtn) { payBtn.disabled = false; payBtn.textContent = '🔒 Pay Securely'; }
      toast(`⚠️ ${rec.error}`);
      return;
    }
    const finalId = serverOrderId || rec.order.id;
    if (PG) PG.markEscrowHeld(idempKey, finalId, PR.formatInr(settlement.buyerTotalInr));
    lastReceipt = {
      id: finalId,
      amount: PR.formatInr(settlement.buyerTotalInr),
      method: payMethod.toUpperCase(),
      syncLabel: serverSynced ? 'Live Server Synced ✅' : 'Local Escrow Saved'
    };
    saveCart([]);
    renderModalBody();
    if (payBtn) payBtn.textContent = '🔒 Pay Securely';
    toast(`✅ Paid ${lastReceipt.amount} (${lastReceipt.method}) • ID: ${finalId}`);
  }

  function openModal() {
    ensureModal();
    renderModalBody();
    modalEl.hidden = false;
  }

  function init() {
    ensureHeaderCartButton();
    injectAddToCartButtons();
    const market = document.getElementById('viewMarket');
    if (market && typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(() => {
        ensureHeaderCartButton();
        injectAddToCartButtons();
      });
      mo.observe(market, { childList: true, subtree: true });
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }

  return {
    getCart,
    addItem,
    removeItem,
    clearCart,
    openModal
  };
})();


;
/* === api-client.js === */
// ScrapGenius — Live Backend API Client (v46)
// Connects User App & Developer Console to https://scrapgenius-backend.onrender.com
// Gracefully falls back to local on-device mode if backend is sleeping or offline.
window.SG_API = (function () {
  const BASE_URL = 'https://scrapgenius-backend.onrender.com';

  async function request(path, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(BASE_URL + path, {
        ...options,
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
      });
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      return { ok: false, offline: true, error: err && err.message ? err.message : 'offline' };
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    BASE_URL,
    health: () => request('/health'),
    calculatePricing: (payload) => request('/api/pricing/calculate', { method: 'POST', body: JSON.stringify(payload) }),
    createOrder: (payload) => request('/api/orders/create', { method: 'POST', body: JSON.stringify(payload) }),
    verifyPayment: (payload) => request('/api/payments/verify', { method: 'POST', body: JSON.stringify(payload) }),
    getDevSummary: (pin) => request('/api/dev/summary', { headers: { 'X-Dev-Pin': String(pin || '') } }),
    saveDevControls: (pin, payload) => request('/api/dev/controls', { method: 'POST', headers: { 'X-Dev-Pin': String(pin || '') }, body: JSON.stringify(payload) })
  };
})();


;
/* === delivery-automation.js === */
// ScrapGenius — Automated Delivery, Dispatch Proof & 12-Hour Verification Engine (v51)
// Enforces:
//   - Compulsory Parcel Photo (2-Pass Audited) + Delivery Partner + Tracking Number
//   - Instant on-spot audit + 12-hour verification window -> auto-SHIPPED
//   - Developer Override controls (Force Approve & Ship, Reject & Re-Lock, Emergency Unlock)
window.SG_DELIVERY = (function () {
  const LEDGER_KEY = 'scrapgenius_payment_ledger_v1';
  const VERIFY_HOURS = 12;
  const PARTNERS = ['India Post', 'Delhivery', 'DTDC', 'BlueDart', 'Professional Courier', 'Other'];

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function loadLedger() {
    return safeParse(localStorage.getItem(LEDGER_KEY), []);
  }

  function saveLedger(list) {
    try { localStorage.setItem(LEDGER_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function validateTrackingNo(raw) {
    const clean = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (clean.length < 6) return { ok: false, error: 'Tracking number must be at least 6 characters.' };
    if (/^(.)\1{5,}$/.test(clean.replace(/-/g, ''))) return { ok: false, error: 'Invalid repeated-digit tracking number.' };
    return { ok: true, value: clean };
  }

  function checkAutoAdvance() {
    const list = loadLedger();
    let changed = false;
    const now = Date.now();
    list.forEach((o) => {
      if (o.status === 'DISPATCH_VERIFYING' && o.dispatch && o.dispatch.verifyUntil && now >= Number(o.dispatch.verifyUntil)) {
        o.status = 'SHIPPED';
        o.updatedAt = new Date().toISOString();
        changed = true;
        if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
          window.SG_MONITOR.logAiEvent('DELIVERY_AUTO_SHIP', `Order ${o.id} passed 12h verification -> auto SHIPPED.`);
        }
      }
    });
    if (changed) saveLedger(list);
    return changed;
  }

  async function submitDispatchProof({ orderId, partner, trackingNo, photoDataUrl, fileName = '' }) {
    const tCheck = validateTrackingNo(trackingNo);
    if (!tCheck.ok) return tCheck;
    if (!partner || !PARTNERS.includes(partner)) return { ok: false, error: 'Please select a valid delivery partner.' };
    if (!photoDataUrl) return { ok: false, error: 'Parcel photo is mandatory!' };

    // On-spot 2-Pass Photo Audit
    const PA = window.SG_PHOTO_AUDIT;
    if (PA && typeof PA.runTwoPassAudit === 'function') {
      const audit = await PA.runTwoPassAudit({ dataUrl: photoDataUrl, fileName, purpose: 'market' });
      if (!audit.ok) {
        return { ok: false, error: `Parcel photo blocked: ${audit.blockedReason}` };
      }
    }

    const list = loadLedger();
    const ord = list.find((x) => x.id === orderId);
    if (!ord) return { ok: false, error: 'Order not found.' };

    const now = Date.now();
    ord.dispatch = {
      partner,
      trackingNo: tCheck.value,
      photoDataUrl,
      submittedAt: new Date(now).toISOString(),
      verifyUntil: now + VERIFY_HOURS * 3600 * 1000,
      auditOk: true
    };
    ord.status = 'DISPATCH_VERIFYING';
    ord.updatedAt = new Date(now).toISOString();
    saveLedger(list);

    if (window.SG_MONITOR && typeof window.SG_MONITOR.logAiEvent === 'function') {
      window.SG_MONITOR.logAiEvent('DISPATCH_SUBMITTED', `Order ${ord.id}: ${partner} #${tCheck.value} uploaded -> 12h verification started.`);
    }
    return { ok: true, order: ord };
  }

  function devForceApprove(orderId) {
    const list = loadLedger();
    const ord = list.find((x) => x.id === orderId);
    if (!ord) return { ok: false };
    ord.status = 'SHIPPED';
    ord.devOverride = 'FORCE_APPROVED_SHIPPED';
    ord.updatedAt = new Date().toISOString();
    saveLedger(list);
    if (window.SG_DEV_CTRL) window.SG_DEV_CTRL.logAction('DELIVERY_FORCE_APPROVE', `${ord.id} force-approved → SHIPPED`);
    return { ok: true, order: ord };
  }

  function devRejectAndRelock(orderId, reason = 'Invalid parcel proof') {
    const list = loadLedger();
    const ord = list.find((x) => x.id === orderId);
    if (!ord) return { ok: false };
    ord.status = 'ESCROW_HOLD';
    ord.dispatch = null;
    ord.rejectReason = reason;
    ord.updatedAt = new Date().toISOString();
    saveLedger(list);
    if (window.SG_DEV_CTRL) window.SG_DEV_CTRL.logAction('DELIVERY_REJECT_RELOCK', `${ord.id} rejected (${reason}) → seller re-locked`);
    return { ok: true, order: ord };
  }

  function formatRemaining(verifyUntil) {
    const ms = Math.max(0, Number(verifyUntil || 0) - Date.now());
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return ms <= 0 ? 'Verifying complete' : `${h}h ${m}m left`;
  }

  function openDispatchModal(orderId, onDone = null) {
    let modal = document.getElementById('sgDispatchModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'sgDispatchModal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }
    let photoUrl = '';
    let photoName = '';
    modal.hidden = false;
    modal.innerHTML = `
      <div class="dialog-card intake-dialog" style="max-width:460px">
        <div class="dialog-head">
          <div>
            <h3>📦 Upload Parcel Dispatch Proof</h3>
            <span class="guide-step-badge">Order ${orderId} • 12h Auto-Verification</span>
          </div>
          <button id="sgDispCloseBtn" class="icon-btn" type="button" aria-label="Close">✕</button>
        </div>
        <div class="cleanup-body" style="gap:10px">
          <label class="field-label" for="sgDispPartner">🏢 Delivery Partner (Required)</label>
          <select id="sgDispPartner" class="text-input">
            ${PARTNERS.map((p) => `<option value="${p}">${p}</option>`).join('')}
          </select>
          <label class="field-label" for="sgDispTrack">🔢 Tracking Number (Required)</label>
          <input id="sgDispTrack" class="text-input" type="text" maxlength="32" placeholder="e.g. IND123456789" />
          <div class="cleanup-media-btns">
            <label for="sgDispPhotoInput" class="btn btn-primary btn-sm file-btn">📸 Parcel Photo (Required)</label>
            <input id="sgDispPhotoInput" type="file" accept="image/*" capture="environment" hidden />
          </div>
          <img id="sgDispPreview" class="cleanup-preview" alt="Parcel preview" hidden />
          <p id="sgDispMsg" style="font-size:0.82rem;font-weight:700;margin:0" hidden></p>
        </div>
        <div class="dialog-foot">
          <button id="sgDispCancelBtn" class="btn btn-ghost" type="button">Cancel</button>
          <button id="sgDispSubmitBtn" class="btn btn-primary btn-lg" type="button">✅ Audit &amp; Submit (12h)</button>
        </div>
      </div>`;

    const close = () => { modal.hidden = true; };
    modal.querySelector('#sgDispCloseBtn').addEventListener('click', close);
    modal.querySelector('#sgDispCancelBtn').addEventListener('click', close);
    modal.querySelector('#sgDispPhotoInput').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      photoName = f.name || '';
      const r = new FileReader();
      r.onload = () => {
        photoUrl = r.result;
        const img = modal.querySelector('#sgDispPreview');
        img.src = photoUrl;
        img.hidden = false;
      };
      r.readAsDataURL(f);
    });
    modal.querySelector('#sgDispSubmitBtn').addEventListener('click', async () => {
      const msg = modal.querySelector('#sgDispMsg');
      msg.hidden = false;
      msg.style.color = 'var(--text-muted)';
      msg.textContent = '🔍 Running on-spot parcel audit...';
      const res = await submitDispatchProof({
        orderId,
        partner: modal.querySelector('#sgDispPartner').value,
        trackingNo: modal.querySelector('#sgDispTrack').value,
        photoDataUrl: photoUrl,
        fileName: photoName
      });
      if (!res.ok) {
        msg.style.color = '#c0392b';
        msg.textContent = `🚫 ${res.error}`;
        return;
      }
      msg.style.color = '#1e8449';
      msg.textContent = '✅ Audit passed! 12-hour verification started.';
      setTimeout(() => {
        close();
        if (onDone) onDone(res.order);
      }, 900);
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', checkAutoAdvance);
  }

  return {
    PARTNERS,
    VERIFY_HOURS,
    validateTrackingNo,
    checkAutoAdvance,
    submitDispatchProof,
    devForceApprove,
    devRejectAndRelock,
    formatRemaining,
    openDispatchModal
  };
})();


;
/* === user-profile.js === */
// ScrapGenius — User Account Profile Settings (v29)
// Supports custom profile tag, curated eco/craft reference icons, own profile photo
// (2-Pass Audit blocks censored/blank/blurry/AI/unsafe photos), won-tree/badge corner patch,
// and Email / Phone / Password changes.
window.SG_PROFILE = (function () {
  const STORE_KEY = 'scrapgenius_profile_v1';
  const PRESET_ICONS = [
    { id: 'sprout', icon: '🌱', label: 'Eco Sprout' },
    { id: 'recycle', icon: '♻️', label: 'Recycler' },
    { id: 'tools', icon: '🛠️', label: 'Builder' },
    { id: 'bulb', icon: '💡', label: 'Idea Spark' },
    { id: 'leaf', icon: '🌿', label: 'Green Hero' },
    { id: 'trophy', icon: '🏆', label: 'Champion' },
    { id: 'palette', icon: '🎨', label: 'Creator' },
    { id: 'globe', icon: '🌍', label: 'Earth Saver' },
    { id: 'flower', icon: '🌺', label: 'Nature Bloom' },
    { id: 'bolt', icon: '⚡', label: 'Fast Fixer' },
    { id: 'butterfly', icon: '🦋', label: 'Upcycler' },
    { id: 'crown', icon: '👑', label: 'Eco King' }
  ];

  const DEFAULT_PROFILE = {
    tag: 'Eco Maker',
    avatarType: 'icon', // 'icon' | 'photo'
    avatarIcon: '🌱',
    avatarPhoto: '',
    patchIcon: '' // empty = auto-pick latest unlocked rare tree / badge
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function loadAll() {
    return safeParse(localStorage.getItem(STORE_KEY), {});
  }

  function saveAll(map) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(map)); } catch (_) {}
  }

  function userKey() {
    const AU = window.SG_AUTH;
    const u = AU && AU.getCurrentUser ? AU.getCurrentUser() : null;
    return ((u && (u.email || u.userCode)) || 'default').toLowerCase();
  }

  function getProfile() {
    const map = loadAll();
    return { ...DEFAULT_PROFILE, ...(map[userKey()] || {}) };
  }

  function updateProfile(patch) {
    const map = loadAll();
    const k = userKey();
    map[k] = { ...DEFAULT_PROFILE, ...(map[k] || {}), ...patch };
    saveAll(map);
    return map[k];
  }

  function getUnlockedPatches() {
    const list = [];
    const TR = window.SG_TREE;
    if (TR && typeof TR.getTreeStatus === 'function') {
      const st = TR.getTreeStatus();
      (st.unlockedTrees || []).forEach((tr) => {
        list.push({ icon: tr.icon || '🌳', label: tr.name || 'Rare Tree' });
      });
    }
    const G = window.SG_GAME;
    if (G && typeof G.getData === 'function') {
      const d = G.getData();
      if (d.score >= 100) list.push({ icon: '⭐', label: 'Rising Star' });
      if (d.score >= 500) list.push({ icon: '💎', label: 'Diamond Eco' });
      if (d.streak >= 3) list.push({ icon: '🔥', label: 'Streak Hero' });
    }
    if (!list.length) {
      list.push({ icon: '🌱', label: 'Starter Patch' });
    }
    return list;
  }

  function getActivePatchIcon() {
    const p = getProfile();
    if (p.patchIcon) return p.patchIcon;
    const unlocked = getUnlockedPatches();
    return unlocked.length ? unlocked[unlocked.length - 1].icon : '🌱';
  }

  function renderProfileHero() {
    const slot = document.getElementById('profileMascot');
    const tagEl = document.getElementById('profileTagChip');
    const p = getProfile();
    const patch = getActivePatchIcon();
    if (tagEl) {
      tagEl.textContent = p.tag ? `# ${p.tag}` : '# Eco Maker';
      tagEl.hidden = false;
    }
    if (!slot) return;
    const inner = (p.avatarType === 'photo' && p.avatarPhoto)
      ? `<img src="${p.avatarPhoto}" alt="Profile avatar" class="profile-avatar-img" draggable="false" />`
      : `<span class="profile-avatar-emoji" aria-hidden="true">${p.avatarIcon || '🌱'}</span>`;
    slot.innerHTML = `<div class="avatar-patch-wrap">${inner}<span class="avatar-corner-patch" title="Unlocked Tree / Badge Patch">${patch}</span></div>`;
  }

  // Update email or phone on active account in local user DB
  function updateAccountContact({ email, phone }) {
    const AU = window.SG_AUTH;
    const cur = AU && AU.getCurrentUser ? AU.getCurrentUser() : null;
    if (!cur) return { ok: false, error: 'Please sign in first!' };

    const newEmail = String(email || '').trim().toLowerCase();
    const newPhone = String(phone || '').replace(/[^\d+]/g, '').trim();
    if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!newPhone || newPhone.replace(/\D/g, '').length < 8) {
      return { ok: false, error: 'Please enter a valid phone number.' };
    }

    const users = safeParse(localStorage.getItem('scrapgenius_users_v1'), []);
    const idx = users.findIndex((u) => (u.email || '').toLowerCase() === (cur.email || '').toLowerCase());
    if (idx < 0) return { ok: false, error: 'Account record not found.' };

    const clash = users.some((u, i) => i !== idx && (u.email || '').toLowerCase() === newEmail);
    if (clash) return { ok: false, error: 'That email is already used by another account.' };

    const oldKey = (cur.email || '').toLowerCase();
    users[idx].email = newEmail;
    users[idx].phone = newPhone;
    localStorage.setItem('scrapgenius_users_v1', JSON.stringify(users));

    // Keep profile customizations attached to new email key
    const map = loadAll();
    if (oldKey !== newEmail && map[oldKey]) {
      map[newEmail] = map[oldKey];
      delete map[oldKey];
      saveAll(map);
    }

    // Update session email if stored
    const sess = safeParse(localStorage.getItem('scrapgenius_session_v1'), null);
    if (sess && sess.email) {
      sess.email = newEmail;
      sess.phone = newPhone;
      localStorage.setItem('scrapgenius_session_v1', JSON.stringify(sess));
    }
    if (AU.logEvent) AU.logEvent('PROFILE_CONTACT_UPDATE', 'AUTH', `Updated email/phone for ${cur.userCode || newEmail}`);
    return { ok: true, email: newEmail, phone: newPhone };
  }

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function changePassword({ currentPassword, newPassword }) {
    const AU = window.SG_AUTH;
    const cur = AU && AU.getCurrentUser ? AU.getCurrentUser() : null;
    if (!cur) return { ok: false, error: 'Please sign in first!' };
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    const users = safeParse(localStorage.getItem('scrapgenius_users_v1'), []);
    const idx = users.findIndex((u) => (u.email || '').toLowerCase() === (cur.email || '').toLowerCase());
    if (idx < 0) return { ok: false, error: 'Account record not found.' };

    // Verify current password using PBKDF2 (matches SG_AUTH)
    const user = users[idx];
    const enc = new TextEncoder();
    const keyMat = await crypto.subtle.importKey('raw', enc.encode(currentPassword || ''), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(user.salt || ''), iterations: 50000, hash: 'SHA-256' }, keyMat, 256);
    const currHex = Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('');
    if (user.pwHash && currHex !== user.pwHash) {
      return { ok: false, error: 'Current password is incorrect.' };
    }

    const newSalt = (await sha256Hex(Date.now() + ':' + Math.random())).slice(0, 16);
    const newMat = await crypto.subtle.importKey('raw', enc.encode(newPassword), 'PBKDF2', false, ['deriveBits']);
    const newBits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(newSalt), iterations: 50000, hash: 'SHA-256' }, newMat, 256);
    users[idx].salt = newSalt;
    users[idx].pwHash = Array.from(new Uint8Array(newBits)).map((b) => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem('scrapgenius_users_v1', JSON.stringify(users));
    if (AU.logEvent) AU.logEvent('PASSWORD_CHANGED', 'SECURITY', `Password updated by ${cur.userCode || cur.email}`);
    return { ok: true };
  }

  function bindModal() {
    const openBtn = document.getElementById('openProfileEditBtn');
    const modal = document.getElementById('profileSettingsModal');
    const closeBtn = document.getElementById('closeProfileModalBtn');
    const cancelBtn = document.getElementById('cancelProfileModalBtn');
    if (!modal) return;

    const iconGrid = document.getElementById('profIconGrid');
    const patchGrid = document.getElementById('profPatchGrid');
    const tagInput = document.getElementById('profTagInput');
    const emailInput = document.getElementById('profEmailInput');
    const phoneInput = document.getElementById('profPhoneInput');
    const photoInput = document.getElementById('profPhotoInput');
    const auditBanner = document.getElementById('profAuditBanner');
    const saveBtn = document.getElementById('saveProfileBtn');
    const pwBtn = document.getElementById('profChangePwBtn');
    const pwMsg = document.getElementById('profPwMsg');

    let draft = getProfile();

    function paintPickers() {
      if (iconGrid) {
        iconGrid.innerHTML = PRESET_ICONS.map((it) => `
          <button type="button" class="prof-icon-btn ${draft.avatarType === 'icon' && draft.avatarIcon === it.icon ? 'active' : ''}" data-picon="${it.icon}" title="${it.label}">${it.icon}</button>
        `).join('');
        iconGrid.querySelectorAll('[data-picon]').forEach((b) => {
          b.addEventListener('click', () => {
            draft.avatarType = 'icon';
            draft.avatarIcon = b.dataset.picon;
            paintPickers();
          });
        });
      }
      if (patchGrid) {
        const patches = getUnlockedPatches();
        const activePatch = draft.patchIcon || patches[patches.length - 1].icon;
        patchGrid.innerHTML = patches.map((pt) => `
          <button type="button" class="prof-patch-btn ${activePatch === pt.icon ? 'active' : ''}" data-ppatch="${pt.icon}" title="${pt.label}">${pt.icon} <span>${pt.label}</span></button>
        `).join('');
        patchGrid.querySelectorAll('[data-ppatch]').forEach((b) => {
          b.addEventListener('click', () => {
            draft.patchIcon = b.dataset.ppatch;
            paintPickers();
          });
        });
      }
    }

    function open() {
      draft = getProfile();
      const cur = window.SG_AUTH && window.SG_AUTH.getCurrentUser ? window.SG_AUTH.getCurrentUser() : null;
      if (tagInput) tagInput.value = draft.tag || '';
      if (emailInput) emailInput.value = (cur && cur.email) || '';
      if (phoneInput) phoneInput.value = (cur && cur.phone) || '';
      if (auditBanner) auditBanner.hidden = true;
      if (pwMsg) pwMsg.hidden = true;
      paintPickers();
      modal.hidden = false;
    }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', () => { modal.hidden = true; });
    if (cancelBtn) cancelBtn.addEventListener('click', () => { modal.hidden = true; });
    const logoutBtn = document.getElementById('profLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        modal.hidden = true;
        if (window.SG_AUTH && typeof window.SG_AUTH.signOut === 'function') {
          window.SG_AUTH.signOut();
        }
        const gate = document.getElementById('loginGateScreen');
        if (gate) gate.hidden = false;
        const navAuth = document.getElementById('authNavBtn');
        if (navAuth && !gate) navAuth.click();
      });
    }

    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          const dataUrl = reader.result;
          const PA = window.SG_PHOTO_AUDIT;
          if (PA) {
            const audit = await PA.runTwoPassAudit({
              dataUrl,
              fileName: file.name || '',
              purpose: 'avatar',
              onProgress: (m) => PA.renderBanner(auditBanner, null, m)
            });
            PA.renderBanner(auditBanner, audit);
            if (!audit.ok) return;
          }
          draft.avatarType = 'photo';
          draft.avatarPhoto = dataUrl;
          paintPickers();
        };
        reader.readAsDataURL(file);
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        draft.tag = (tagInput && tagInput.value.trim()) || 'Eco Maker';
        updateProfile(draft);
        if (emailInput && phoneInput && window.SG_AUTH && window.SG_AUTH.getCurrentUser && window.SG_AUTH.getCurrentUser()) {
          const res = updateAccountContact({ email: emailInput.value, phone: phoneInput.value });
          if (!res.ok) {
            if (auditBanner) {
              auditBanner.hidden = false;
              auditBanner.className = 'photo-audit-banner block';
              auditBanner.textContent = `⚠️ ${res.error}`;
            }
            return;
          }
        }
        renderProfileHero();
        modal.hidden = true;
      });
    }

    if (pwBtn) {
      pwBtn.addEventListener('click', async () => {
        const curPw = (document.getElementById('profCurrPwInput') || {}).value || '';
        const newPw = (document.getElementById('profNewPwInput') || {}).value || '';
        const res = await changePassword({ currentPassword: curPw, newPassword: newPw });
        if (pwMsg) {
          pwMsg.hidden = false;
          pwMsg.textContent = res.ok ? '✅ Password changed successfully!' : `⚠️ ${res.error}`;
          pwMsg.style.color = res.ok ? '#1E8449' : '#C0392B';
        }
        if (res.ok) {
          if (document.getElementById('profCurrPwInput')) document.getElementById('profCurrPwInput').value = '';
          if (document.getElementById('profNewPwInput')) document.getElementById('profNewPwInput').value = '';
        }
      });
    }
  }

  // Initialize cleanly on load
  document.addEventListener('DOMContentLoaded', () => {
    renderProfileHero();
    bindModal();
  });

  return {
    PRESET_ICONS,
    getProfile,
    updateProfile,
    getUnlockedPatches,
    renderProfileHero,
    updateAccountContact,
    changePassword
  };
})();


;
/* === step-auditor.js === */
// ScrapGenius — Real-Time Live Step Audit & Gate Engine
// Audits lighting, framing/sharpness, tilt/stability, and BEFORE->AFTER pixel change
// so users only unlock Next Step after live audit confirms the current step!

window.SG_AUDIT = (function () {
  const SAMPLE_W = 48;
  const SAMPLE_H = 36;

  function sampleSignature(source) {
    try {
      const cv = document.createElement('canvas');
      cv.width = SAMPLE_W;
      cv.height = SAMPLE_H;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(source, 0, 0, SAMPLE_W, SAMPLE_H);
      const data = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
      const sig = new Uint8Array(SAMPLE_W * SAMPLE_H);
      for (let i = 0, j = 0; i < data.length; i += 4, j++) {
        sig[j] = Math.round(data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
      }
      return sig;
    } catch (_) {
      return null;
    }
  }

  function frameDiffPercent(sigA, sigB) {
    if (!sigA || !sigB || sigA.length !== sigB.length) return 0;
    let diffSum = 0;
    for (let i = 0; i < sigA.length; i++) {
      diffSum += Math.abs(sigA[i] - sigB[i]);
    }
    return Math.round((diffSum / (sigA.length * 255)) * 1000) / 10; // e.g. 14.3%
  }

  function evaluateFrame(geo, currSig, prevFrameSig, baselineStepSig, stepIdx) {
    const lightOk = geo && geo.lightingStatus === 'good';
    const frameOk = geo && (geo.alignmentStatus === 'centered' || geo.alignmentStatus === 'slightly_off') && (geo.sharpness >= 16);
    const tiltOk = geo && Math.abs(geo.tiltDeg) <= 10;
    const motionPct = prevFrameSig ? frameDiffPercent(currSig, prevFrameSig) : 0;
    const steadyOk = !prevFrameSig || motionPct <= 11; // low camera shake

    // Step 1 checks object is clearly present & filled in frame.
    // Steps 2+ require REAL visual change vs the previous step's confirmed snapshot!
    const changePct = baselineStepSig ? frameDiffPercent(currSig, baselineStepSig) : 0;
    const proofOk = stepIdx === 0
      ? Boolean(geo && geo.fillRatio >= 10)
      : (!baselineStepSig ? true : changePct >= 7.0);

    const checks = [
      { id: 'light', icon: '💡', label: 'Light', ok: lightOk, detail: geo ? (lightOk ? 'OK' : geo.lightingStatus) : '—' },
      { id: 'frame', icon: '🎯', label: 'Frame', ok: frameOk, detail: geo ? (frameOk ? `${geo.sharpness}% sharp` : 'Center & focus') : '—' },
      { id: 'steady', icon: '📐', label: 'Steady', ok: Boolean(tiltOk && steadyOk), detail: geo ? `${geo.tiltDeg}°` : '—' },
      { id: 'proof', icon: stepIdx === 0 ? '👁️' : '🔄', label: stepIdx === 0 ? 'Visible' : 'Changed', ok: proofOk, detail: stepIdx === 0 ? `${geo ? geo.fillRatio : 0}% fill` : `${changePct}% diff` }
    ];

    const passCount = checks.filter((c) => c.ok).length;
    const scorePct = Math.round((passCount / checks.length) * 100);
    const passed = passCount === checks.length;
    const failedLabels = checks.filter((c) => !c.ok).map((c) => `${c.icon} ${c.label}`);

    return {
      checks,
      passCount,
      scorePct,
      passed,
      changePct,
      motionPct,
      failedLabels,
      summary: passed
        ? (stepIdx === 0 ? 'Live Audit PASSED — Step 1 confirmed!' : `Live Audit PASSED (${changePct}% change confirmed)!`)
        : `Waiting for: ${failedLabels.join(' • ')}`
    };
  }

  function snapshotDataUrl(source, maxW = 480) {
    try {
      const sw = source.videoWidth || source.naturalWidth || source.width || 480;
      const sh = source.videoHeight || source.naturalHeight || source.height || 360;
      const scale = Math.min(1, maxW / sw);
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(sw * scale));
      cv.height = Math.max(1, Math.round(sh * scale));
      cv.getContext('2d').drawImage(source, 0, 0, cv.width, cv.height);
      return cv.toDataURL('image/jpeg', 0.72);
    } catch (_) {
      return null;
    }
  }

  return {
    sampleSignature,
    frameDiffPercent,
    evaluateFrame,
    snapshotDataUrl
  };
})();


;
/* === reconnect-manager.js === */
// ScrapGenius — Smart Auto-Reconnect & Connection Health Manager
// Handles offline->online recovery, AI model retry, Service Worker safe refresh,
// and live camera stream watchdog/reconnect with exponential backoff!

window.SG_NET = (function () {
  const MAX_RETRIES = 5;
  const BACKOFF_MS = [1000, 2000, 4000, 6000, 8000];

  let status = navigator.onLine === false ? 'offline' : 'online'; // online | offline | reconnecting
  let retryTimer = null;
  let retryCount = 0;
  let pendingSwReload = false;
  const listeners = new Set();
  const reconnectHooks = new Set();

  function emit() {
    listeners.forEach((fn) => {
      try { fn({ status, retryCount, pendingSwReload }); } catch (_) {}
    });
  }

  function onStatus(fn) {
    listeners.add(fn);
    try { fn({ status, retryCount, pendingSwReload }); } catch (_) {}
    return () => listeners.delete(fn);
  }

  function onReconnect(fn) {
    reconnectHooks.add(fn);
    return () => reconnectHooks.delete(fn);
  }

  function setStatus(next, count = 0) {
    status = next;
    retryCount = count;
    emit();
  }

  function clearRetry() {
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  }

  async function probeNetwork() {
    if (navigator.onLine === false) return false;
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const to = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
      const res = await fetch(`./manifest.json?ping=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      });
      if (to) clearTimeout(to);
      return Boolean(res && res.ok);
    } catch (_) {
      // On local file or blocked probe, trust navigator.onLine softly
      return false;
    }
  }

  function scheduleNetworkRetry() {
    if (retryTimer) return;
    if (retryCount >= MAX_RETRIES) {
      setStatus('offline', retryCount);
      return;
    }
    const wait = BACKOFF_MS[Math.min(retryCount, BACKOFF_MS.length - 1)];
    setStatus('reconnecting', retryCount + 1);
    retryTimer = setTimeout(async () => {
      retryTimer = null;
      const ok = await probeNetwork();
      if (ok) {
        retryCount = 0;
        setStatus('online', 0);
        runHooks();
      } else {
        scheduleNetworkRetry();
      }
    }, wait);
  }

  async function runHooks() {
    for (const fn of reconnectHooks) {
      try { await fn(); } catch (_) {}
    }
  }

  async function checkNow() {
    clearRetry();
    setStatus('reconnecting', Math.min(retryCount + 1, MAX_RETRIES));
    const ok = await probeNetwork();
    if (ok) {
      retryCount = 0;
      setStatus('online', 0);
      await runHooks();
      return true;
    }
    retryCount = 0;
    setStatus('offline', 0);
    return false;
  }

  // Real-time browser lifecycle listeners
  window.addEventListener('online', async () => {
    clearRetry();
    setStatus('reconnecting', 1);
    const ok = await probeNetwork();
    if (ok || navigator.onLine) {
      retryCount = 0;
      setStatus('online', 0);
      runHooks();
    } else {
      scheduleNetworkRetry();
    }
  });

  window.addEventListener('offline', () => {
    clearRetry();
    setStatus('offline', 0);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (status !== 'online') checkNow();
      else runHooks();
    }
  });

  window.addEventListener('pageshow', () => {
    if (status !== 'online') checkNow();
  });

  // Live Camera Stream Watchdog — detects track end, mute, or frozen video frame and auto-reconnects!
  function createCameraWatchdog({ getVideo, isActive, onReconnectStart, onReconnectFail, restartFn }) {
    let stallTimer = null;
    let reconnectTimer = null;
    let lastTime = -1;
    let stalledTicks = 0;
    let attempts = 0;
    let restarting = false;
    let attachedTrack = null;

    function cleanupTimers() {
      if (stallTimer) { clearInterval(stallTimer); stallTimer = null; }
      if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    }

    function detachTrack() {
      if (attachedTrack) {
        try {
          attachedTrack.removeEventListener('ended', handleTrackDrop);
          attachedTrack.removeEventListener('mute', handleTrackMute);
        } catch (_) {}
        attachedTrack = null;
      }
    }

    function triggerReconnect(reason) {
      if (!isActive() || restarting) return;
      if (attempts >= MAX_RETRIES) {
        if (onReconnectFail) onReconnectFail(reason, attempts);
        return;
      }
      restarting = true;
      attempts += 1;
      const wait = BACKOFF_MS[Math.min(attempts - 1, BACKOFF_MS.length - 1)];
      if (onReconnectStart) onReconnectStart(attempts, MAX_RETRIES, reason);
      reconnectTimer = setTimeout(async () => {
        reconnectTimer = null;
        if (!isActive()) { restarting = false; return; }
        try {
          await restartFn();
          attempts = 0;
          stalledTicks = 0;
        } catch (_) {
          restarting = false;
          triggerReconnect('retry_failed');
          return;
        }
        restarting = false;
      }, wait);
    }

    function handleTrackDrop() { triggerReconnect('track_ended'); }
    function handleTrackMute() {
      // Short grace period because phones briefly mute during autofocus/call banner
      setTimeout(() => {
        if (attachedTrack && attachedTrack.muted && isActive()) triggerReconnect('track_muted');
      }, 1800);
    }

    function attach(stream) {
      stop();
      attempts = 0;
      stalledTicks = 0;
      lastTime = -1;
      const track = stream && stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
      if (track) {
        attachedTrack = track;
        try {
          track.addEventListener('ended', handleTrackDrop);
          track.addEventListener('mute', handleTrackMute);
        } catch (_) {}
      }
      stallTimer = setInterval(() => {
        if (!isActive()) { stop(); return; }
        const vid = getVideo();
        if (!vid || !vid.srcObject) return;
        const currTrack = vid.srcObject.getVideoTracks ? vid.srcObject.getVideoTracks()[0] : null;
        if (!currTrack || currTrack.readyState === 'ended') {
          triggerReconnect('stream_ended');
          return;
        }
        if (vid.readyState >= 2) {
          if (vid.currentTime === lastTime) {
            stalledTicks += 1;
            if (stalledTicks >= 3) {
              stalledTicks = 0;
              triggerReconnect('frame_frozen');
            }
          } else {
            lastTime = vid.currentTime;
            stalledTicks = 0;
          }
        }
      }, 1200);
    }

    function stop() {
      cleanupTimers();
      detachTrack();
      restarting = false;
      stalledTicks = 0;
    }

    return { attach, stop, triggerNow: () => { attempts = 0; triggerReconnect('manual'); } };
  }

  return {
    getStatus: () => status,
    onStatus,
    onReconnect,
    checkNow,
    setPendingSwReload: (v) => { pendingSwReload = Boolean(v); emit(); },
    hasPendingSwReload: () => pendingSwReload,
    createCameraWatchdog
  };
})();


;
/* === auth-audit.js === */
// ScrapGenius — Secure-Structured Auth, Session, Eco Accountability & Hash-Chained Audit Log
// Step 1 of phased rollout ("Deploy one by one").
// NOTE: Uses real PBKDF2-SHA-256 salted password hashing + SHA-256 hash-chained audit logs
// locally in the browser (Demo Auth Mode). Production multi-user auth, tamper-proof server logs,
// and verified payment webhooks require a backend (Firebase Auth + Firestore / Node API).

window.SG_AUTH = (function () {
  const USERS_KEY = 'scrapgenius_users_v1';
  const SESSION_KEY = 'scrapgenius_session_v1';
  const AUDIT_KEY = 'scrapgenius_audit_log_v1';
  const LOCK_KEY = 'scrapgenius_lockout_v1';
  const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
  const MAX_FAILS = 5;
  const LOCK_MS = 30 * 1000;
  const MAX_LOGS = 300;
  const GENESIS = '0000000000000000';

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function bufToHex(buf) {
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function randomHex(bytes = 16) {
    const arr = new Uint8Array(bytes);
    if (window.crypto && crypto.getRandomValues) {
      crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return bufToHex(arr);
  }

  function fallbackHash(text) {
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  async function sha256Hex(text) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
        return bufToHex(buf).slice(0, 16);
      }
    } catch (_) {}
    return fallbackHash(String(text));
  }

  async function derivePasswordHash(password, saltHex) {
    try {
      if (window.crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const keyMat = await crypto.subtle.importKey(
          'raw',
          new TextEncoder().encode(String(password)),
          'PBKDF2',
          false,
          ['deriveBits']
        );
        const saltBytes = new Uint8Array(saltHex.match(/.{1,2}/g).map((h) => parseInt(h, 16)));
        const bits = await crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
          keyMat,
          256
        );
        return 'pbkdf2$' + bufToHex(bits);
      }
    } catch (_) {}
    return 'sha256fb$' + (await sha256Hex(saltHex + ':' + password));
  }

  function constantTimeEq(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function sanitizeName(name) {
    return String(name || '').trim().replace(/[<>]/g, '').slice(0, 40) || 'Eco Friend';
  }

  function getUsers() {
    const arr = loadJson(USERS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function getSession() {
    const s = loadJson(SESSION_KEY, null);
    if (!s || !s.token || !s.expiresAt) return null;
    if (Date.now() > s.expiresAt) {
      localStorage.removeItem(SESSION_KEY);
      logEvent('SESSION_EXPIRED', 'AUTH', `Session ended for ${s.email || 'user'}`);
      return null;
    }
    return s;
  }

  function isLoggedIn() {
    return Boolean(getSession());
  }

  function getCurrentUser() {
    const s = getSession();
    if (!s) return null;
    const u = getUsers().find((x) => x.id === s.userId);
    if (!u) return null;
    return {
      id: u.id,
      userCode: u.userCode || u.id.slice(0, 10).toUpperCase(),
      name: u.name,
      email: u.email,
      phone: u.phone || '',
      role: u.role || 'member',
      plan: u.plan || 'beginner_free',
      verifiedAt: u.verifiedAt || null,
      nextReverifyAt: u.nextReverifyAt || null,
      createdAt: u.createdAt
    };
  }

  function getLogs() {
    const arr = loadJson(AUDIT_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  async function logEvent(action, category = 'ECO', detail = '', overrideUser = null) {
    const logs = getLogs();
    const prevHash = logs.length ? logs[logs.length - 1].hash : GENESIS;
    const sess = overrideUser || getSession();
    const ts = Date.now();
    const entry = {
      id: ts.toString(36) + randomHex(2),
      ts,
      timeStr: new Date(ts).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      userId: sess ? (sess.userId || sess.id || 'guest') : 'guest',
      userEmail: sess ? (sess.email || 'guest') : 'guest',
      category: String(category || 'ECO').toUpperCase(),
      action: String(action || 'EVENT').toUpperCase(),
      detail: String(detail || '').slice(0, 180),
      prevHash
    };
    const payload = `${entry.prevHash}|${entry.id}|${entry.ts}|${entry.userId}|${entry.action}|${entry.detail}`;
    entry.hash = await sha256Hex(payload);
    logs.push(entry);
    const trimmed = logs.length > MAX_LOGS ? logs.slice(-MAX_LOGS) : logs;
    saveJson(AUDIT_KEY, trimmed);
    return entry;
  }

  async function verifyChain() {
    const logs = getLogs();
    if (!logs.length) return { ok: true, count: 0, brokenAt: -1 };
    for (let i = 0; i < logs.length; i++) {
      const e = logs[i];
      if (i > 0 && e.prevHash !== logs[i - 1].hash) {
        return { ok: false, count: logs.length, brokenAt: i };
      }
      const payload = `${e.prevHash}|${e.id}|${e.ts}|${e.userId}|${e.action}|${e.detail}`;
      const expect = await sha256Hex(payload);
      if (e.hash !== expect) {
        return { ok: false, count: logs.length, brokenAt: i };
      }
    }
    return { ok: true, count: logs.length, brokenAt: -1 };
  }

  function getLockState() {
    const l = loadJson(LOCK_KEY, { fails: 0, until: 0 });
    if (l.until && Date.now() >= l.until) return { fails: 0, until: 0 };
    return l;
  }

  const OTP_KEY = 'scrapgenius_otp_v1';
  const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
  const REVERIFY_DAYS = 60; // Every 2 months!
  const REVERIFY_MS = REVERIFY_DAYS * 24 * 60 * 60 * 1000;

  function normalizePhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
    return digits;
  }

  function isValidPhone(phone) {
    const d = normalizePhone(phone);
    return d.length >= 10 && d.length <= 15;
  }

  function maskEmail(email) {
    const [u, dom] = String(email || '').split('@');
    if (!dom) return '***';
    return (u.slice(0, 2) + '***@' + dom);
  }

  function maskPhone(phone) {
    const d = normalizePhone(phone);
    if (d.length < 4) return '****';
    return '******' + d.slice(-4);
  }

  function generateUserCode() {
    const arr = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else arr[0] = Math.floor(Math.random() * 900000) + 100000;
    const num = 100000 + (arr[0] % 900000);
    return `SG-${num}`;
  }

  function generateSixDigitOtp() {
    const arr = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else arr[0] = Math.floor(Math.random() * 900000) + 100000;
    return String(100000 + (arr[0] % 900000));
  }

  function findUserByIdentifier(identifier) {
    const raw = String(identifier || '').trim();
    const low = raw.toLowerCase();
    const phoneDigits = normalizePhone(raw);
    return getUsers().find((u) =>
      u.email === low ||
      (u.userCode && u.userCode.toLowerCase() === low) ||
      (phoneDigits.length >= 10 && normalizePhone(u.phone) === phoneDigits)
    ) || null;
  }

  async function requestOtp({ target, channel = 'email', purpose = 'signup' }) {
    const cleanTarget = channel === 'phone' ? normalizePhone(target) : normalizeEmail(target);
    if (channel === 'phone' && !isValidPhone(cleanTarget)) {
      return { ok: false, error: 'Please enter a valid 10-digit phone number.' };
    }
    if (channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTarget)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    const code = generateSixDigitOtp();
    const salt = randomHex(8);
    const hash = await sha256Hex(`${salt}:${purpose}:${cleanTarget}:${code}`);
    saveJson(OTP_KEY, {
      target: cleanTarget,
      channel,
      purpose,
      salt,
      hash,
      attempts: 0,
      expiresAt: Date.now() + OTP_TTL_MS
    });
    const masked = channel === 'phone' ? maskPhone(cleanTarget) : maskEmail(cleanTarget);
    await logEvent('OTP_SENT', 'SECURITY', `6-digit OTP issued via ${channel.toUpperCase()} (${masked}) for ${purpose} [Demo Mode]`);
    return {
      ok: true,
      channel,
      maskedTarget: masked,
      expiresInSec: Math.round(OTP_TTL_MS / 1000),
      demoCode: code, // Honest Demo Mode: no real SMS/SMTP gateway on static GitHub Pages
      note: `Demo Mode OTP (real SMS/Email sends in Backend Step 4): ${code}`
    };
  }

  async function verifyOtp({ target, channel = 'email', code, purpose = 'signup' }) {
    const rec = loadJson(OTP_KEY, null);
    const cleanTarget = channel === 'phone' ? normalizePhone(target) : normalizeEmail(target);
    const cleanCode = String(code || '').trim();
    if (!rec) return { ok: false, error: 'No OTP requested yet. Tap Send OTP first!' };
    if (Date.now() > rec.expiresAt) {
      localStorage.removeItem(OTP_KEY);
      return { ok: false, error: 'OTP expired (5 min limit). Please request a new OTP.' };
    }
    if (rec.purpose !== purpose || rec.target !== cleanTarget) {
      return { ok: false, error: 'OTP does not match this email/phone. Request a fresh OTP.' };
    }
    if ((rec.attempts || 0) >= 5) {
      localStorage.removeItem(OTP_KEY);
      return { ok: false, error: 'Too many wrong OTP tries. Please request a new OTP.' };
    }
    const candidate = await sha256Hex(`${rec.salt}:${purpose}:${cleanTarget}:${cleanCode}`);
    if (!constantTimeEq(candidate, rec.hash)) {
      rec.attempts = (rec.attempts || 0) + 1;
      saveJson(OTP_KEY, rec);
      await logEvent('OTP_FAIL', 'SECURITY', `Invalid OTP attempt for ${purpose} [${rec.attempts}/5]`);
      return { ok: false, error: `Wrong OTP code (${rec.attempts}/5). Please check and retry.` };
    }
    localStorage.removeItem(OTP_KEY);
    await logEvent('OTP_VERIFIED', 'SECURITY', `Verified ${channel.toUpperCase()} OTP for ${purpose}`);
    return { ok: true };
  }

  async function signUp({ name, email, phone, password, otpChannel = 'email', otpCode = '' }) {
    const cleanEmail = normalizeEmail(email);
    const cleanPhone = normalizePhone(phone);
    const cleanName = sanitizeName(name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!isValidPhone(cleanPhone)) {
      return { ok: false, error: 'Please enter a valid 10-digit mobile phone number.' };
    }
    if (String(password || '').length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please Sign In!' };
    }
    if (users.some((u) => u.phone && normalizePhone(u.phone) === cleanPhone)) {
      return { ok: false, error: 'An account with this phone number already exists. Please Sign In!' };
    }

    // Require one-time Email OR Phone OTP verification on registration
    const target = otpChannel === 'phone' ? cleanPhone : cleanEmail;
    const otpCheck = await verifyOtp({ target, channel: otpChannel, code: otpCode, purpose: 'signup' });
    if (!otpCheck.ok) {
      return { ok: false, error: otpCheck.error, needsOtp: true };
    }

    const salt = randomHex(16);
    const pwHash = await derivePasswordHash(password, salt);
    const userCode = generateUserCode();
    const nowMs = Date.now();
    const user = {
      id: 'usr_' + nowMs.toString(36) + randomHex(3),
      userCode,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      otpChannel,
      salt,
      pwHash,
      role: 'member',
      plan: 'beginner_free', // Free Lv.1–Lv.5 (Login Compulsory)
      verifiedAt: nowMs,
      nextReverifyAt: nowMs + REVERIFY_MS, // Re-verify once every 2 months (60 days)
      createdAt: new Date(nowMs).toISOString()
    };
    users.push(user);
    saveJson(USERS_KEY, users);

    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone,
      plan: user.plan,
      nextReverifyAt: user.nextReverifyAt,
      createdAt: nowMs,
      expiresAt: nowMs + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('SIGN_UP', 'AUTH', `One-time verified account ${user.userCode} (${user.name}) via ${otpChannel.toUpperCase()} OTP — next check in ${REVERIFY_DAYS}d`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function signIn({ email, password }) {
    const lock = getLockState();
    if (lock.until && Date.now() < lock.until) {
      const secs = Math.ceil((lock.until - Date.now()) / 1000);
      return { ok: false, error: `Too many tries. Please wait ${secs}s before retrying.` };
    }

    const rawId = String(email || '').trim();
    const user = findUserByIdentifier(rawId);
    if (!user) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Unknown account login attempt (${rawId})`);
      return { ok: false, error: 'Account not found or wrong password. Try Forgot User ID?' };
    }

    const candidate = await derivePasswordHash(password, user.salt);
    if (!constantTimeEq(candidate, user.pwHash)) {
      const fails = (lock.fails || 0) + 1;
      saveJson(LOCK_KEY, { fails, until: fails >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
      await logEvent('LOGIN_FAIL', 'SECURITY', `Invalid password attempt (${user.email}) [${fails}/${MAX_FAILS}]`);
      return { ok: false, error: fails >= MAX_FAILS ? 'Account locked for 30s for safety.' : 'Wrong password. Please try again.' };
    }

    // Backfill older demo accounts with User ID + 60-day re-verify timestamp
    if (!user.userCode || !user.nextReverifyAt) {
      const users = getUsers();
      const idx = users.findIndex((x) => x.id === user.id);
      if (idx >= 0) {
        if (!users[idx].userCode) { users[idx].userCode = generateUserCode(); user.userCode = users[idx].userCode; }
        if (!users[idx].nextReverifyAt) { users[idx].nextReverifyAt = Date.now() + REVERIFY_MS; user.nextReverifyAt = users[idx].nextReverifyAt; }
        saveJson(USERS_KEY, users);
      }
    }

    // Enforce 2-Month (60-day) periodic OTP ownership re-verification
    if (Date.now() > Number(user.nextReverifyAt || 0)) {
      await logEvent('REVERIFY_DUE', 'SECURITY', `2-month OTP ownership check required for ${user.userCode || user.email}`);
      return {
        ok: false,
        needsReverify: true,
        userId: user.id,
        name: user.name,
        userCode: user.userCode,
        email: user.email,
        phone: user.phone || '',
        error: '2-month security check! Please verify OTP via Email or Phone to continue.'
      };
    }

    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      plan: user.plan || 'beginner_free',
      nextReverifyAt: user.nextReverifyAt,
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('LOGIN', 'AUTH', `Signed in securely (${user.userCode || user.email}, 24h session)`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function completeReverifyLogin({ userId, channel, code }) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx < 0) return { ok: false, error: 'Account not found.' };
    const user = users[idx];
    const target = channel === 'phone' ? normalizePhone(user.phone) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'reverify' });
    if (!chk.ok) return { ok: false, error: chk.error };

    const nowMs = Date.now();
    users[idx].verifiedAt = nowMs;
    users[idx].nextReverifyAt = nowMs + REVERIFY_MS;
    saveJson(USERS_KEY, users);

    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    const session = {
      token: randomHex(24),
      userId: user.id,
      userCode: user.userCode,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      plan: user.plan || 'beginner_free',
      nextReverifyAt: users[idx].nextReverifyAt,
      createdAt: nowMs,
      expiresAt: nowMs + SESSION_TTL_MS
    };
    saveJson(SESSION_KEY, session);
    await logEvent('REVERIFY_OK', 'AUTH', `2-month ownership check completed via ${channel.toUpperCase()} OTP — valid for next ${REVERIFY_DAYS}d`, session);
    return { ok: true, user: getCurrentUser(), session };
  }

  async function requestForgotOtp(contact) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email or Phone number.' };
    const rawDigits = normalizePhone(contact);
    const channel = (rawDigits.length >= 10 && !String(contact).includes('@')) ? 'phone' : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const res = await requestOtp({ target, channel, purpose: 'forgot' });
    if (!res.ok) return res;
    return { ...res, userId: user.id, target };
  }

  async function verifyForgotAndReveal({ contact, code }) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'Account not found.' };
    const rawDigits = normalizePhone(contact);
    const channel = (rawDigits.length >= 10 && !String(contact).includes('@')) ? 'phone' : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'forgot' });
    if (!chk.ok) return { ok: false, error: chk.error };
    await logEvent('FORGOT_RECOVERY', 'SECURITY', `Recovered username & User ID (${user.userCode}) via ${channel.toUpperCase()} OTP`);
    return {
      ok: true,
      recovered: {
        name: user.name,
        userCode: user.userCode || user.id.slice(0, 10).toUpperCase(),
        maskedEmail: maskEmail(user.email),
        maskedPhone: user.phone ? maskPhone(user.phone) : 'Not added',
        email: user.email
      }
    };
  }

  async function signOut() {
    const s = getSession();
    localStorage.removeItem(SESSION_KEY);
    if (s) {
      await logEvent('LOGOUT', 'AUTH', `Signed out cleanly`, s);
    }
    return { ok: true };
  }

  // Flexible Eco Accountability Score (0-100) driving fair subscription options!
  function getAccountability(guardAnalytics, savedCount = 0) {
    const a = guardAnalytics || { totalVerified: 0, cleanupCount: 0, duplicatesBlocked: 0 };
    const logs = getLogs();
    const auditedSteps = logs.filter((l) => l.action === 'STEP_AUDIT').length;
    const uniqueScans = a.totalVerified || 0;
    const cleanups = a.cleanupCount || 0;
    const dupPenalties = (a.duplicatesBlocked || 0) * 6;

    const raw = uniqueScans * 6 + auditedSteps * 8 + cleanups * 15 + savedCount * 8 - dupPenalties;
    const score = Math.max(0, Math.min(100, raw));

    let tierName = 'Starter Member';
    let discountPct = 0;
    let badge = '🌱';
    let optionNote = 'Standard plan pricing applies after Beginner (Lv.1–Lv.2 Free)';
    if (score >= 85) {
      tierName = 'Verified Earth Hero';
      discountPct = 60;
      badge = '👑';
      optionNote = 'High accountability! Eligible for 60% Hero Discount / Free Trial credit';
    } else if (score >= 60) {
      tierName = 'Eco Champion';
      discountPct = 40;
      badge = '🏆';
      optionNote = 'Consistent eco actions! Eligible for 40% Accountability Discount';
    } else if (score >= 30) {
      tierName = 'Trusted Maker';
      discountPct = 20;
      badge = '⭐';
      optionNote = 'Active honest usage! Eligible for 20% Accountability Discount';
    }

    return {
      score,
      tierName,
      discountPct,
      badge,
      optionNote,
      breakdown: { uniqueScans, auditedSteps, cleanups, savedCount, dupBlocked: a.duplicatesBlocked || 0 }
    };
  }

  function exportAuditCsv() {
    const header = ['id', 'timestamp', 'user_email', 'category', 'action', 'detail', 'prev_hash', 'hash'];
    const rows = getLogs().map((e) => [
      e.id,
      `"${e.timeStr}"`,
      `"${String(e.userEmail).replace(/"/g, '""')}"`,
      e.category,
      e.action,
      `"${String(e.detail).replace(/"/g, '""')}"`,
      e.prevHash,
      e.hash
    ].join(','));
    return [header.join(','), ...rows].join('\n');
  }

  function exportAuditJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      mode: 'local-demo-auth (PBKDF2-SHA256 + SHA-256 hash chain)',
      note: 'Production multi-user sync requires backend Auth + Database + server audit log.',
      logs: getLogs()
    }, null, 2);
  }

  async function requestPasswordResetOtp(contact) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email, Phone, or User ID.' };
    const rawDigits = normalizePhone(contact);
    const usePhone = rawDigits.length >= 10 && !String(contact).includes('@') && Boolean(user.phone);
    const channel = usePhone ? 'phone' : 'email';
    const target = usePhone ? normalizePhone(user.phone) : user.email;
    const res = await requestOtp({ target, channel, purpose: 'pw_reset' });
    if (!res.ok) return res;
    return { ...res, userId: user.id, userCode: user.userCode, target, channel };
  }

  async function resetPasswordWithOtp({ contact, code, newPassword }) {
    const user = findUserByIdentifier(contact);
    if (!user) return { ok: false, error: 'No account found for this Email, Phone, or User ID.' };
    if (String(newPassword || '').length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    const rec = loadJson(OTP_KEY, null);
    const channel = (rec && rec.channel) ? rec.channel : 'email';
    const target = channel === 'phone' ? normalizePhone(user.phone || contact) : user.email;
    const chk = await verifyOtp({ target, channel, code, purpose: 'pw_reset' });
    if (!chk.ok) return { ok: false, error: chk.error };

    const users = getUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx < 0) return { ok: false, error: 'Account not found.' };
    const salt = randomHex(16);
    const pwHash = await derivePasswordHash(newPassword, salt);
    users[idx].salt = salt;
    users[idx].pwHash = pwHash;
    saveJson(USERS_KEY, users);
    saveJson(LOCK_KEY, { fails: 0, until: 0 });
    await logEvent('PASSWORD_RESET', 'SECURITY', `Password reset completed via ${channel.toUpperCase()} OTP for ${user.userCode || user.email}`);
    return { ok: true, userCode: user.userCode || user.email, email: user.email, name: user.name };
  }

  return {
    MODE: 'local-demo',
    REVERIFY_DAYS,
    getSession,
    isLoggedIn,
    getCurrentUser,
    requestOtp,
    verifyOtp,
    signUp,
    signIn,
    completeReverifyLogin,
    requestForgotOtp,
    verifyForgotAndReveal,
    requestPasswordResetOtp,
    resetPasswordWithOtp,
    signOut,
    logEvent,
    getLogs,
    verifyChain,
    getAccountability,
    exportAuditCsv,
    exportAuditJson
  };
})();


;
/* === billing.js === */
// ScrapGenius — Step 2: Accountability-Based Subscription & Freemium Paywall Engine
// Beginner (Lv.1-Lv.2 / Tier 0) is ALWAYS FREE.
// Intermediate (Pro) & Master/Seller (Master) unlock via flexible subscriptions discounted
// by the user's real Eco Accountability Score (0-100).
// NOTE: Runs in Local Demo Billing Mode until a verified Razorpay/UPI backend webhook is connected.

window.SG_BILLING = (function () {
  const SUB_KEY = 'scrapgenius_subscription_v1';

  const PLANS = [
    {
      id: 'beginner_free',
      name: 'Beginner Free',
      badge: '🌱',
      color: '#1F7A54',
      monthlyInr: 0,
      yearlyInr: 0,
      maxTier: 0,
      maxLevelLabel: 'Lv.1 – Lv.5 (Sign In Req)',
      canSell: false,
      canVoiceCoach: false,
      canBidAuction: false,
      canExport: true,
      features: [
        'Quick Flip crafts (30+ items) — Login required',
        'Primary rear camera scan + real AI ID',
        'Live Step Audit (Lv.1–Lv.5 tasks)',
        'Browse 4-Angle Market, Like, Comment & Buy/Reserve',
        'Street Clean-Up Live + Weekly Auction Viewer'
      ]
    },
    {
      id: 'pro',
      name: 'Pro Maker',
      badge: '⚡',
      color: '#2B7BB9',
      monthlyInr: 99,
      yearlyInr: 949,
      maxTier: 1,
      maxLevelLabel: 'Lv.1 – Lv.12',
      canSell: false,
      canVoiceCoach: true,
      canBidAuction: true,
      canExport: true,
      features: [
        'Everything in Beginner Free (Login required)',
        '🎙️ Real-Time 2-Way Voice Coach (Hands-Free)',
        '🔨 Weekly Auction Bidding Access',
        'Unlocks Tier 2: Pro Maker tasks (Lv.6–Lv.12)',
        '1.5× XP & Skill Level multiplier'
      ]
    },
    {
      id: 'master',
      name: 'Master & Seller',
      badge: '👑',
      color: '#C87F0B',
      monthlyInr: 199,
      yearlyInr: 1899,
      maxTier: 2,
      maxLevelLabel: 'Lv.1 – Lv.25 (All)',
      canSell: true,
      canVoiceCoach: true,
      canBidAuction: true,
      canExport: true,
      features: [
        'Everything in Pro Maker (Login required)',
        '🏷️ Sell Items in 4-Angle Marketplace',
        '🔨 Weekly Auction Bidding & Priority',
        'Unlocks Tier 3: Master & Elite Lab (Lv.13–Lv.25)',
        '2.2× XP + 30-day home plan & savings guide'
      ]
    }
  ];

  function loadSub() {
    try {
      const raw = JSON.parse(localStorage.getItem(SUB_KEY) || 'null');
      if (raw && raw.planId) {
        if (raw.expiresAt && Date.now() > raw.expiresAt && raw.planId !== 'beginner_free') {
          const expired = { planId: 'beginner_free', cycle: 'monthly', status: 'expired', updatedAt: Date.now() };
          saveSub(expired);
          return expired;
        }
        return raw;
      }
    } catch (_) {}
    return { planId: 'beginner_free', cycle: 'monthly', status: 'active', updatedAt: Date.now(), demoMode: true };
  }

  function saveSub(sub) {
    try { localStorage.setItem(SUB_KEY, JSON.stringify(sub)); } catch (_) {}
  }

  function getPlan(planId) {
    return PLANS.find((p) => p.id === planId) || PLANS[0];
  }

  function getCurrentSub() {
    const sub = loadSub();
    return { ...sub, plan: getPlan(sub.planId) };
  }

  function computePrice(planId, cycle = 'monthly', discountPct = 0) {
    const plan = getPlan(planId);
    const base = cycle === 'yearly' ? plan.yearlyInr : plan.monthlyInr;
    const clampedPct = Math.max(0, Math.min(60, Number(discountPct) || 0));
    const discountRs = Math.round((base * clampedPct) / 100);
    const finalRs = Math.max(0, base - discountRs);
    return {
      planId: plan.id,
      cycle,
      baseInr: base,
      discountPct: clampedPct,
      discountRs,
      finalInr: finalRs,
      periodLabel: cycle === 'yearly' ? '/yr' : '/mo'
    };
  }

  function canAccessTier(tierIdx) {
    const sub = getCurrentSub();
    return Number(tierIdx) <= sub.plan.maxTier;
  }

  function canListForSale() {
    return Boolean(getCurrentSub().plan.canSell);
  }

  function canUseVoiceCoach() {
    return Boolean(getCurrentSub().plan.canVoiceCoach);
  }

  function canBidAuction() {
    return Boolean(getCurrentSub().plan.canBidAuction);
  }

  // Developer Payment Integration Hook (plug Razorpay Order + Server Webhook here in Backend Step 4!)
  async function startRealCheckout(_planId, _cycle, _pricing) {
    // Intentionally returns null in static GitHub Pages mode so UI stays honest in Demo Billing Mode.
    return null;
  }

  function activateDemoPlan(planId, cycle = 'monthly', discountPct = 0, isTrial = false) {
    const plan = getPlan(planId);
    const pricing = computePrice(planId, cycle, discountPct);
    const durMs = isTrial
      ? 7 * 24 * 60 * 60 * 1000
      : cycle === 'yearly'
      ? 365 * 24 * 60 * 60 * 1000
      : 30 * 24 * 60 * 60 * 1000;
    const sub = {
      planId: plan.id,
      cycle: isTrial ? 'trial-7d' : cycle,
      paidInr: isTrial ? 0 : pricing.finalInr,
      discountPct: pricing.discountPct,
      status: isTrial ? 'trial_active' : 'active_demo',
      demoMode: true,
      startedAt: Date.now(),
      expiresAt: plan.id === 'beginner_free' ? null : Date.now() + durMs,
      updatedAt: Date.now()
    };
    saveSub(sub);
    return { ok: true, sub: { ...sub, plan }, pricing };
  }

  return {
    MODE: 'demo-billing',
    PLANS,
    getPlan,
    getCurrentSub,
    computePrice,
    canAccessTier,
    canListForSale,
    canUseVoiceCoach,
    canBidAuction,
    startRealCheckout,
    activateDemoPlan
  };
})();


;
/* === voice-coach.js === */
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


;
/* === marketplace.js === */
// ScrapGenius — Step 3: 4-Angle Marketplace Community, Quality Scoring & Weekly Auction
// Features:
//  - 4-side angle showcase posts (Front, Back, Left, Right) + optional Selling Tag (FOR SALE / Showcase)
//  - Transparent 100-pt Quality Score formula (Angles + Accountability + Verified + Community)
//  - Likes, Shares, and inline Comments directly under every post
//  - Weekly Auction (Sunday 8:00 PM IST countdown): Paid users (Pro/Master) can bid, Free users watch!
// NOTE: Local browser demo persistence until Backend Step 4 connects multi-user DB & escrow payments.

window.SG_MARKET = (function () {
  const MKT_KEY = 'scrapgenius_market_v1';
  const AUCTION_KEY = 'scrapgenius_auction_v1';

  const SEED_POSTS = [
    {
      id: 'mkt_seed_1',
      title: 'Solar-Lit Hanging Bottle Planter Set (3 pcs)',
      desc: 'Cleanly cut 1L PET bottles with rounded heat-sealed rims, jute hangers & glowing solar lights. Perfect for balconies!',
      seller: 'Anitha M.',
      area: 'T. Nagar, Chennai',
      emoji: '🌱',
      photoUrl: './assets/showcase-bottle-planter.jpg',
      forSale: true,
      priceInr: 240,
      condition: 'Newly Made',
      verifiedBuild: true,
      sellerTrust: 88,
      angles: {
        front: { label: 'Front', color: '#1F7A54', note: 'Main hanging pot view & plant pocket', photoUrl: './assets/showcase-bottle-planter.jpg' },
        back: { label: 'Back', color: '#256B4E', note: 'Double-knot rope anchor & flat wall side' },
        left: { label: 'Left', color: '#2B7BB9', note: 'Rounded rim & smooth vent cut (±2 mm)' },
        right: { label: 'Right', color: '#C87F0B', note: 'Bottom drainage hole & water drip saucer' }
      },
      likes: 48,
      shares: 21,
      comments: [
        { author: 'Karthik', text: '4 side finishing romba neat-ah irukku! Balcony-ku super.', time: '2h ago' }
      ],
      createdAt: 'Today • 11:20 AM',
      isSeed: true
    },
    {
      id: 'mkt_seed_2',
      title: 'Upcycled Old Cycle Rim Herb Shelf',
      desc: 'Rust-cleaned bicycle wheel converted into a sturdy wall-mounted kitchen spice & herb organizer.',
      seller: 'Ramesh K.',
      area: 'RS Puram, Coimbatore',
      emoji: '🚲',
      photoUrl: './assets/showcase-cycle-shelf.jpg',
      forSale: true,
      priceInr: 850,
      condition: 'Upcycled Strong',
      verifiedBuild: true,
      sellerTrust: 92,
      angles: {
        front: { label: 'Front', color: '#2B7BB9', note: 'Full wheel symmetry with 3 wood shelves', photoUrl: './assets/showcase-cycle-shelf.jpg' },
        back: { label: 'Back', color: '#1E5A8A', note: '2 heavy-duty steel wall brackets' },
        left: { label: 'Left', color: '#1F7A54', note: 'Load-tested plank joint (4 kg safe)' },
        right: { label: 'Right', color: '#D9533D', note: 'Rust-free matte coat & rim cap seal' }
      },
      likes: 64,
      shares: 29,
      comments: [
        { author: 'Priya S.', text: 'Back bracket closeup kaattinadhu romba nambikkaiya irukku!', time: '5h ago' }
      ],
      createdAt: 'Yesterday • 4:10 PM',
      isSeed: true
    },
    {
      id: 'mkt_seed_3',
      title: 'Modular Origami Desk Caddy (Scrap Paper)',
      desc: 'Built purely from old exam papers & cereal box board with zero glue waste. Showcase idea for students!',
      seller: 'Meena R.',
      area: 'Madurai',
      emoji: '📄',
      photoUrl: './assets/showcase-paper-caddy.jpg',
      forSale: false,
      priceInr: 0,
      condition: 'Handmade Showcase',
      verifiedBuild: true,
      sellerTrust: 78,
      angles: {
        front: { label: 'Front', color: '#E09119', note: '5 pen & note compartments', photoUrl: './assets/showcase-paper-caddy.jpg' },
        back: { label: 'Back', color: '#C87F0B', note: 'Interlocking cardboard spine support' },
        left: { label: 'Left', color: '#1F7A54', note: 'Fold-locked corner edge' },
        right: { label: 'Right', color: '#2B7BB9', note: 'Water-resistant clear tape trim' }
      },
      likes: 31,
      shares: 14,
      comments: [],
      createdAt: '2 days ago',
      isSeed: true
    },
    {
      id: 'mkt_seed_4',
      title: 'Patchwork Upcycled Denim Everyday Tote Bag',
      desc: 'Old jeans turned into a heavy-duty multi-pocket tote with contrast stitching & braided cotton straps.',
      seller: 'Divya P.',
      area: 'Velachery, Chennai',
      emoji: '👜',
      photoUrl: './assets/showcase-denim-tote.jpg',
      forSale: true,
      priceInr: 590,
      condition: 'Handmade New',
      verifiedBuild: true,
      sellerTrust: 90,
      angles: {
        front: { label: 'Front', color: '#2B5B84', note: '5 usable denim pockets & leaf patch', photoUrl: './assets/showcase-denim-tote.jpg' },
        back: { label: 'Back', color: '#1E4363', note: 'Double-stitched gusset & smooth lining' },
        left: { label: 'Left', color: '#1F7A54', note: 'Reinforced strap ring anchor' },
        right: { label: 'Right', color: '#C87F0B', note: 'Side bottle sleeve pocket' }
      },
      likes: 57,
      shares: 26,
      comments: [
        { author: 'Sneha', text: 'College use-ku semma strong & trendy! Booking soon.', time: '3h ago' }
      ],
      createdAt: 'Today • 9:05 AM',
      isSeed: true
    },
    {
      id: 'mkt_seed_5',
      title: 'Glass Bulb Hanging Moss Terrarium Pair',
      desc: 'Burnt-out glass bulbs transformed into self-contained mini moss terrariums on hand-bent copper stands.',
      seller: 'Arjun V.',
      area: 'Indiranagar, Bengaluru',
      emoji: '💡',
      photoUrl: './assets/showcase-bulb-terrarium.jpg',
      forSale: true,
      priceInr: 380,
      condition: 'Ready to Gift',
      verifiedBuild: true,
      sellerTrust: 86,
      angles: {
        front: { label: 'Front', color: '#2A7B64', note: 'Live moss & pebble layer clarity', photoUrl: './assets/showcase-bulb-terrarium.jpg' },
        back: { label: 'Back', color: '#1D5948', note: 'Balanced copper stand curve' },
        left: { label: 'Left', color: '#C87F0B', note: 'Sealed brass cap rim finish' },
        right: { label: 'Right', color: '#2B7BB9', note: 'Micro-fern mist droplet view' }
      },
      likes: 43,
      shares: 19,
      comments: [
        { author: 'Nandhini', text: 'Office desk gift-ku romba azhaga irukku!', time: '6h ago' }
      ],
      createdAt: 'Yesterday • 7:45 PM',
      isSeed: true
    }
  ];

  const DEFAULT_AUCTION = {
    id: 'auc_week_current',
    title: 'Handcrafted Rooftop Mini-Garden Pallet Kit (4-Angle Verified)',
    seller: 'Ramesh K. (Eco Champion)',
    area: 'Coimbatore',
    emoji: '🏆',
    photoUrl: './assets/showcase-pallet-garden.jpg',
    startBid: 450,
    minStep: 20,
    currentBid: 530,
    highestBidder: 'Divya P.',
    likes: 72,
    shares: 34,
    bids: [
      { bidder: 'Suresh', amount: 470, time: 'Sun 9:10 AM' },
      { bidder: 'Kavya', amount: 500, time: 'Sun 1:40 PM' },
      { bidder: 'Divya P.', amount: 530, time: 'Today 10:15 AM' }
    ],
    angles: {
      front: { label: 'Front', color: '#1F7A54', note: 'Main cedar-sealed pallet planter box', photoUrl: './assets/showcase-pallet-garden.jpg' },
      back: { label: 'Back', color: '#155A3D', note: 'Reinforced cross-brace & drainage mesh' },
      left: { label: 'Left', color: '#2B7BB9', note: 'Rounded sanded side handles' },
      right: { label: 'Right', color: '#C87F0B', note: 'Elevated anti-damp legs (6 cm)' }
    }
  };

  function loadJson(key, fb) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fb : v;
    } catch (_) { return fb; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  let data = loadJson(MKT_KEY, { posts: [], likedByMe: {}, sharedByMe: {}, orders: [] });
  if (!Array.isArray(data.posts)) data.posts = [];
  if (!data.likedByMe) data.likedByMe = {};
  if (!data.sharedByMe) data.sharedByMe = {};
  if (!Array.isArray(data.orders)) data.orders = [];

  let auction = loadJson(AUCTION_KEY, DEFAULT_AUCTION);
  if (!auction || !Array.isArray(auction.bids)) auction = DEFAULT_AUCTION;
  if (!auction.photoUrl) auction.photoUrl = DEFAULT_AUCTION.photoUrl;
  if (auction.angles && auction.angles.front && !auction.angles.front.photoUrl) {
    auction.angles.front.photoUrl = DEFAULT_AUCTION.photoUrl;
  }
  if (!auction.likes) auction.likes = DEFAULT_AUCTION.likes;
  if (!auction.shares) auction.shares = DEFAULT_AUCTION.shares;

  function persist() {
    saveJson(MKT_KEY, data);
    saveJson(AUCTION_KEY, auction);
  }

  // Transparent 0-100 Marketplace Quality Score Formula
  function computeQualityScore(post) {
    const anglesObj = post.angles || {};
    const angleCount = ['front', 'back', 'left', 'right'].filter((k) => Boolean(anglesObj[k])).length;
    const anglePts = angleCount * 10; // max 40
    const trustPts = Math.round((Math.min(100, Math.max(0, Number(post.sellerTrust || 50))) / 100) * 25); // max 25
    const verifiedPts = post.verifiedBuild ? 15 : 0; // max 15
    const engagementPts = Math.min(20, (Number(post.likes || 0) * 2) + (Number(post.shares || 0) * 3)); // max 20
    const total = Math.min(100, anglePts + trustPts + verifiedPts + engagementPts);
    const grade = total >= 85 ? 'A+' : total >= 70 ? 'A' : total >= 50 ? 'B' : 'C';
    return { total, grade, angleCount, anglePts, trustPts, verifiedPts, engagementPts };
  }

  function getPosts(filter = 'all') {
    const all = [...data.posts, ...SEED_POSTS];
    let list = all;
    if (filter === 'sale') list = all.filter((p) => p.forSale);
    else if (filter === 'showcase') list = all.filter((p) => !p.forSale);
    else if (filter === 'top') list = all.slice().sort((a, b) => computeQualityScore(b).total - computeQualityScore(a).total);
    return list;
  }

  function addPost({ title, desc, seller, area, emoji, forSale, priceInr, condition, verifiedBuild, sellerTrust, angles }) {
    const post = {
      id: 'mkt_' + Date.now().toString(36),
      title: String(title || 'Upcycled Creation').trim().slice(0, 80),
      desc: String(desc || '').trim().slice(0, 260),
      seller: String(seller || 'You').trim().slice(0, 40),
      area: String(area || 'My Street').trim().slice(0, 50),
      emoji: emoji || '♻️',
      forSale: Boolean(forSale),
      priceInr: forSale ? Math.max(0, Math.round(Number(priceInr || 0))) : 0,
      condition: condition || 'Upcycled',
      verifiedBuild: Boolean(verifiedBuild),
      sellerTrust: Number(sellerTrust || 50),
      angles: angles || {},
      likes: 0,
      shares: 0,
      comments: [],
      createdAt: 'Just now',
      isMine: true
    };
    data.posts.unshift(post);
    if (data.posts.length > 40) data.posts = data.posts.slice(0, 40);
    persist();
    return post;
  }

  function findPost(id) {
    return data.posts.find((p) => p.id === id) || SEED_POSTS.find((p) => p.id === id) || null;
  }

  function toggleLike(postId) {
    const p = findPost(postId);
    if (!p) return { liked: false, count: 0 };
    const was = Boolean(data.likedByMe[postId]);
    if (was) {
      delete data.likedByMe[postId];
      p.likes = Math.max(0, (p.likes || 0) - 1);
    } else {
      data.likedByMe[postId] = true;
      p.likes = (p.likes || 0) + 1;
    }
    persist();
    return { liked: !was, count: p.likes };
  }

  function hasLiked(postId) {
    return Boolean(data.likedByMe[postId]);
  }

  function recordShare(postId) {
    const p = findPost(postId);
    if (!p) return 0;
    p.shares = (p.shares || 0) + 1;
    data.sharedByMe[postId] = true;
    persist();
    return p.shares;
  }

  function addComment(postId, author, text) {
    const p = findPost(postId);
    const clean = String(text || '').trim().slice(0, 200);
    if (!p || !clean) return null;
    const c = { author: String(author || 'You').slice(0, 32), text: clean, time: 'Just now' };
    if (!Array.isArray(p.comments)) p.comments = [];
    p.comments.push(c);
    persist();
    return c;
  }

  function reserveItem(postId, buyerName) {
    const p = findPost(postId);
    if (!p || !p.forSale) return null;
    const order = {
      id: 'ord_' + Date.now().toString(36),
      postId,
      title: p.title,
      priceInr: p.priceInr,
      buyer: buyerName || 'Guest',
      seller: p.seller,
      time: new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
    data.orders.unshift(order);
    persist();
    return order;
  }

  // Weekly Auction Countdown (next Sunday 8:00 PM IST / 14:30 UTC)
  function getNextAuctionCloseMs(nowMs = Date.now()) {
    const now = new Date(nowMs);
    const target = new Date(nowMs);
    const day = target.getUTCDay(); // 0 = Sun
    let daysUntilSun = (7 - day) % 7;
    target.setUTCDate(target.getUTCDate() + daysUntilSun);
    target.setUTCHours(14, 30, 0, 0); // 8:00 PM IST
    if (target.getTime() <= now.getTime()) {
      target.setUTCDate(target.getUTCDate() + 7);
    }
    return target.getTime();
  }

  function formatCountdown(msLeft) {
    const s = Math.max(0, Math.floor(msLeft / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`;
  }

  function getAuction() {
    const endsAt = getNextAuctionCloseMs();
    return {
      ...auction,
      endsAt,
      msLeft: Math.max(0, endsAt - Date.now()),
      countdown: formatCountdown(endsAt - Date.now()),
      minNextBid: Number(auction.currentBid) + Number(auction.minStep || 20)
    };
  }

  function placeBid({ bidder, amount, isPaid }) {
    if (!isPaid) {
      return { ok: false, reason: 'paywall', error: 'Weekly Auction bidding is for Pro & Master subscribers. Free users can watch live!' };
    }
    const amt = Math.round(Number(amount || 0));
    const minReq = Number(auction.currentBid) + Number(auction.minStep || 20);
    if (amt < minReq) {
      return { ok: false, reason: 'low_bid', error: `Minimum bid is ₹${minReq} (current ₹${auction.currentBid} + ₹${auction.minStep}).` };
    }
    auction.currentBid = amt;
    auction.highestBidder = String(bidder || 'Eco Member').slice(0, 32);
    auction.bids.push({
      bidder: auction.highestBidder,
      amount: amt,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    });
    if (auction.bids.length > 20) auction.bids = auction.bids.slice(-20);
    persist();
    return { ok: true, auction: getAuction() };
  }

  function makeAngleCardSvg(title, note, color) {
    const safeT = String(title || '').replace(/[<>&]/g, '');
    const safeN = String(note || '').replace(/[<>&]/g, '');
    return `<svg viewBox="0 0 320 200" class="angle-demo-svg" role="img" aria-label="${safeT}">
      <rect width="320" height="200" rx="14" fill="${color}"/>
      <rect x="14" y="14" width="292" height="172" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" stroke-dasharray="6 4" stroke-width="2"/>
      <text x="160" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#FFE082">4-ANGLE DEMO VIEW</text>
      <text x="160" y="108" text-anchor="middle" font-size="24" font-weight="800" fill="#FFFFFF">${safeT.toUpperCase()}</text>
      <text x="160" y="140" text-anchor="middle" font-size="12" font-weight="600" fill="rgba(255,255,255,0.92)">${safeN.slice(0, 42)}</text>
    </svg>`;
  }

  function getTrendingShowcase() {
    const auc = getAuction();
    const aucCard = {
      id: auc.id,
      title: auc.title,
      desc: 'Verified 4-angle weekly community auction masterpiece — Pro & Master members can bid live every Sunday!',
      seller: auc.seller,
      area: auc.area,
      emoji: auc.emoji || '🏆',
      photoUrl: auc.photoUrl || './assets/showcase-pallet-garden.jpg',
      forSale: true,
      isAuction: true,
      priceInr: auc.currentBid,
      condition: 'Weekly Live Auction',
      verifiedBuild: true,
      sellerTrust: 96,
      angles: auc.angles,
      likes: auc.likes || 72,
      shares: auc.shares || 34,
      comments: []
    };
    const items = [aucCard, ...data.posts, ...SEED_POSTS].map((p) => {
      const frontAngle = p.angles && p.angles.front;
      const img = p.photoUrl || (frontAngle && (frontAngle.dataUrl || frontAngle.photoUrl)) || '';
      const likes = Number(p.likes || 0);
      const shares = Number(p.shares || 0);
      const sc = computeQualityScore(p);
      const heat = likes * 2 + shares * 3 + (p.isAuction ? 20 : 0) + (p.forSale ? 12 : 0) + (sc.total >= 85 ? 10 : 0);
      return {
        id: p.id,
        title: p.title,
        desc: p.desc || '',
        seller: p.seller || 'Eco Maker',
        area: p.area || 'India',
        emoji: p.emoji || '♻️',
        photoUrl: img,
        forSale: Boolean(p.forSale),
        isAuction: Boolean(p.isAuction),
        priceInr: Number(p.priceInr || 0),
        condition: p.condition || 'Handmade',
        likes,
        shares,
        grade: sc.grade,
        qualityScore: sc.total,
        heat,
        angleCount: sc.angleCount || 4
      };
    });
    // Sort by engagement (most liked & shared first)
    items.sort((a, b) => b.heat - a.heat);
    // Guarantee unique image paths in showcase deck so same photo never repeats
    const seenImg = new Set();
    return items.filter((it) => {
      if (!it.photoUrl) return false;
      if (seenImg.has(it.photoUrl)) return false;
      seenImg.add(it.photoUrl);
      return true;
    });
  }

  return {
    computeQualityScore,
    getPosts,
    getTrendingShowcase,
    addPost,
    toggleLike,
    hasLiked,
    recordShare,
    addComment,
    reserveItem,
    getOrders: () => data.orders,
    getAuction,
    placeBid,
    formatCountdown,
    makeAngleCardSvg
  };
})();


;
/* === fun-zone.js === */
// ScrapGenius — Fun Zone: Vidukathai (Riddles), Kadi Jokes, Picture Guess,
// Timed Quick Skill Challenges & Rare Earth Element Rank Tiers
window.SG_FUN = (function () {
  const FUN_KEY = 'scrapgenius_fun_v1';

  const ELEMENT_RANKS = [
    { id: 'platinum', minScore: 18500, icon: '👑', name: 'Platinum Star', color: '#8E44AD', bg: '#F4ECF7' },
    { id: 'ruby', minScore: 13500, icon: '♦️', name: 'Ruby', color: '#C0392B', bg: '#FDEDEC' },
    { id: 'diamond', minScore: 8500, icon: '💎', name: 'Diamond', color: '#1F87B8', bg: '#EBF5FB' },
    { id: 'emerald', minScore: 4800, icon: '🟢', name: 'Emerald', color: '#1F7A54', bg: '#E8F7EF' },
    { id: 'gold', minScore: 2200, icon: '🥇', name: 'Gold', color: '#C87F0B', bg: '#FEF5E7' },
    { id: 'silver', minScore: 700, icon: '🥈', name: 'Silver', color: '#5D6D7E', bg: '#F2F4F4' },
    { id: 'copper', minScore: 0, icon: '🪨', name: 'Copper', color: '#A0522D', bg: '#F9ECE6' }
  ];

  function getElementRank(score = 0) {
    const s = Math.max(0, Number(score || 0));
    return ELEMENT_RANKS.find((e) => s >= e.minScore) || ELEMENT_RANKS[ELEMENT_RANKS.length - 1];
  }

  const VIDUKATHAI = [
    {
      id: 'v1',
      q: {
        tanglish: 'Adhu kizha vizhundha kooda udaya maattudhu, aana thannila 400 varusham azhiyaama irukkum. Naan yaar?',
        tamil: 'கீழே விழுந்தாலும் உடையாது, ஆனால் மண்ணில் 400 வருஷம் அழியாமல் இருக்கும். நான் யார்?',
        english: 'I rarely break when dropped, yet I linger in soil for 400 years if tossed. Who am I?'
      },
      options: ['Plastic Bottle', 'Banana Leaf', 'Paper Cup'],
      answer: 0,
      tip: {
        tanglish: 'Idha hanging planter-ah maathina balcony azhagaagum!',
        tamil: 'இதை தொங்கும் செடி தொட்டியாக மாற்றலாம்!',
        english: 'Turn it into a glowing balcony herb planter instead!'
      }
    },
    {
      id: 'v2',
      q: {
        tanglish: 'Suthi suthi odinaen, ippo rest edukkaen… en spokes mela spice jar vecha kitchen super aagum! Naan yaar?',
        tamil: 'சுற்றி சுற்றி ஓடினேன், இப்போ ஓய்வில் இருக்கேன்… என் மீது மசாலா டப்பா வச்சா கிச்சன் அழகாகும்!',
        english: 'I spun thousands of rounds on roads; now my rim can hold your spice jars! Who am I?'
      },
      options: ['Wall Clock', 'Old Cycle Wheel', 'Car Mirror'],
      answer: 1,
      tip: {
        tanglish: 'Cycle rim herb shelf Market-la semma hit!',
        tamil: 'சைக்கிள் வீல் மசாலா ஷெல்ஃப் சந்தையில் செம ஹிட்!',
        english: 'Old cycle wheel shelves are top-liked on our Market!'
      }
    },
    {
      id: 'v3',
      q: {
        tanglish: 'Oru naal full-ah ungalukku velicham kuduthen… ippo en kulla pachai paasi (moss) valarkkaalam. Naan yaar?',
        tamil: 'ஒரு நாள் முழுக்க வெளிச்சம் கொடுத்தேன்… இப்போ எனக்குள்ள பச்சை பாசி வளர்க்கலாம். நான் யார்?',
        english: 'I gave you warm light before; now I hold a tiny green moss garden inside! Who am I?'
      },
      options: ['Glass Bulb', 'Matchstick', 'Steel Spoon'],
      answer: 0,
      tip: {
        tanglish: 'Glass bulb mini terrarium office desk gift-ku mass!',
        tamil: 'பல்ப் டெராரியம் பரிசு கொடுக்க ரொம்ப அழகா இருக்கும்!',
        english: 'Makes a charming desk gift on our Market!'
      }
    },
    {
      id: 'v4',
      q: {
        tanglish: 'Enakku 5 pockets irukku, oru kaalil irundhu bag-ah maarinen! Naan yaar?',
        tamil: 'எனக்கு 5 பாக்கெட் இருக்கு, பழைய பேண்டிலிருந்து பையாக மாறினேன்! நான் யார்?',
        english: 'I used to have legs and five pockets — now I carry your books as a tote! Who am I?'
      },
      options: ['Silk Saree', 'Old Denim Jeans', 'Cardboard Box'],
      answer: 1,
      tip: {
        tanglish: 'Patchwork denim tote college use-ku super strong!',
        tamil: 'டெனிம் பேக் காலேஜ் யூஸுக்கு ரொம்ப ஸ்ட்ராங்!',
        english: 'Upcycled denim totes sell fast on ScrapGenius Market!'
      }
    },
    {
      id: 'v5',
      q: {
        tanglish: 'Enakku uyir illa, aana naan saaptta waste-ai pachai maram aakki tharuven! Naan yaar?',
        tamil: 'எனக்கு உயிர் இல்ல, ஆனால் வீட்டு குப்பையை செடிக்கு உரமாக்கி தருவேன்! நான் யார்?',
        english: 'I turn kitchen veggie peels into rich black food for plants. Who am I?'
      },
      options: ['Compost Bin', 'Refrigerator', 'TV Remote'],
      answer: 0,
      tip: {
        tanglish: 'Daily compost potta unga Eco Tree fast-ah valarum!',
        tamil: 'தினமும் உரம் போட்டா உங்க மரம் வேகமா வளரும்!',
        english: 'Log compost daily to earn Rare Tree Credits!'
      }
    },
    {
      id: 'v6',
      q: {
        tanglish: 'Exam mudinja udane ellarum ennai scrap-la podraanga… aana fold panna pen stand aagiduven! Naan yaar?',
        tamil: 'தேர்வு முடிஞ்சதும் தூக்கி போடுவாங்க… ஆனால் மடிச்சு வச்சா பேனா ஸ்டாண்ட் ஆவேன்!',
        english: 'Everyone tosses me after exams, yet fold me neatly and I organize your desk! Who am I?'
      },
      options: ['Eraser', 'Scrap Exam Paper', 'Plastic Scale'],
      answer: 1,
      tip: {
        tanglish: 'Zero glue origami desk caddy — students favorite!',
        tamil: 'பசை இல்லா பேப்பர் ஆர்கனைசர் — மாணவர்களின் ஃபேவரைட்!',
        english: 'Zero-glue origami caddies earn easy Craft points!'
      }
    }
  ];

  const KADI_JOKES = [
    {
      q: { tanglish: 'Dustbin eppovum yen happy-ah irukkum?', tamil: 'குப்பைத் தொட்டி எப்பவும் ஏன் சந்தோஷமா இருக்கும்?', english: 'Why is the dustbin always smiling?' },
      a: { tanglish: 'Because adhu ellā bad thoughts-ayum “throw away” pannidum! 🤣', tamil: 'ஏன்னா அது எல்லா கவலையையும் தூக்கிப் போட்டுடும்! 🤣', english: 'Because it throws away all the trash vibes! 🤣' }
    },
    {
      q: { tanglish: 'Plastic bottle police station-ku yen pochu?', tamil: 'பிளாஸ்டிக் பாட்டில் போலீஸ் ஸ்டேஷனுக்கு ஏன் போச்சு?', english: 'Why did the plastic bottle go to court?' },
      a: { tanglish: 'Because yaaro adhai “crush” pannittanga! 😂', tamil: 'ஏன்னா யாரோ அதை கசக்கி “க்ரஷ்” பண்ணிட்டாங்க! 😂', english: 'Because someone had a crush on it! 😂' }
    },
    {
      q: { tanglish: 'Tree-oda favorite subject edhu?', tamil: 'மரத்தோட ஃபேவரைட் பாடம் எது?', english: 'What is a tree’s favorite subject?' },
      a: { tanglish: 'Geo-me-TREE! (Aana adhu roots-ah marakkave maattadhu!) 🌳', tamil: 'ஜியோ-மீ-ட்ரீ (மரக்கணிதம்)! 🌳', english: 'Geo-me-TREE — it always stays rooted! 🌳' }
    },
    {
      q: { tanglish: 'Old cycle yen nadakka mudiyala?', tamil: 'பழைய சைக்கிள் ஏன் நடக்க முடியல?', english: 'Why couldn’t the old bicycle stand up?' },
      a: { tanglish: 'Because adhu romba “TWO-TYRED” (two tired) bro! 🤣', tamil: 'ஏன்னா அது ரொம்ப “டூ-டயர்ட்” ஆகிடுச்சு! 🤣', english: 'Because it was two-tyred! 🤣' }
    },
    {
      q: { tanglish: 'Cardboard box doctor kitta yen pochu?', tamil: 'அட்டைப் பெட்டி டாக்டர் கிட்ட ஏன் போச்சு?', english: 'Why did the cardboard box visit the gym?' },
      a: { tanglish: 'Because adhu “flat” aagiduchu, 6-pack shelf venumaam! 😂', tamil: 'அது ஃப்ளாட் ஆகிடுச்சு, ஷெல்ஃப் ஆகணுமாம்! 😂', english: 'To get into better shape before becoming a shelf! 😂' }
    },
    {
      q: { tanglish: 'Newspaper eppovum yen smart-ah pesum?', tamil: 'செய்தித்தாள் எப்பவும் ஏன் புத்திசாலியா பேசும்?', english: 'Why are old newspapers so clever?' },
      a: { tanglish: 'Because adhu romba “read” (red) pannirukku! 😎', tamil: 'ஏன்னா அதுக்கு நிறைய விஷயம் தெரிஞ்சிருக்கு! 😎', english: 'Because they are well-read — and ready for origami! 😎' }
    },
    {
      q: { tanglish: 'Bulb burn out aana enna sollum?', tamil: 'பல்ப் ஃபியூஸ் போனா என்ன சொல்லும்?', english: 'What did the burnt-out bulb say to ScrapGenius?' },
      a: { tanglish: '“Enakku shock illa bro, ippo oru tiny plant kudunga!” 💡🌱', tamil: '“எனக்கு கரண்ட் வேணாம், ஒரு சின்ன செடி கொடுங்க!” 💡🌱', english: '“Forget electricity — give me some live moss!” 💡🌱' }
    },
    {
      q: { tanglish: 'Amma old jeans-ah paatha enna solluvanga?', tamil: 'அம்மா பழைய ஜீன்ஸை பார்த்தா என்ன சொல்லுவாங்க?', english: 'What does Mom say to old torn jeans?' },
      a: { tanglish: '“Kaila edukkaadha, thuni pai aakkidalaam” — ippo fashion tote ₹590! 😂', tamil: '“தூக்கி போடாதே, பை தைச்சிடலாம்!” — இப்போ ₹590 ஃபேஷன் பேக்! 😂', english: '“Don’t toss it — turn it into a ₹590 tote bag!” 😂' }
    }
  ];

  const PICTURE_GUESSES = [
    {
      id: 'pg1',
      img: './assets/showcase-bottle-planter.jpg',
      clue: { tanglish: 'Balcony-la minnum idhu edhilirundhu panninadhu?', tamil: 'பால்கனியில் மின்னும் இது எதிலிருந்து செய்தது?', english: 'What everyday waste became these glowing balcony planters?' },
      options: ['PET Plastic Bottles', 'Old Shoes', 'Glass Mirrors'],
      answer: 0,
      marketPrice: 240,
      marketTitle: 'Solar-Lit Hanging Bottle Planter Set'
    },
    {
      id: 'pg2',
      img: './assets/showcase-cycle-shelf.jpg',
      clue: { tanglish: 'Kitchen wall-la irukkura indha shelf oda base enna?', tamil: 'கிச்சன் சுவரில் இருக்கும் இந்த ஷெல்ஃபின் அடிப்படை என்ன?', english: 'What road item became this trendy kitchen spice shelf?' },
      options: ['Fan Blade', 'Vintage Cycle Wheel Rim', 'Gas Stove'],
      answer: 1,
      marketPrice: 850,
      marketTitle: 'Upcycled Old Cycle Rim Herb Shelf'
    },
    {
      id: 'pg3',
      img: './assets/showcase-pallet-garden.jpg',
      clue: { tanglish: 'Rooftop mini-garden box edhai upcycle panni panninadhu?', tamil: 'மொட்டை மாடி தோட்ட பெட்டி எதை மாற்றி செய்தது?', english: 'What reclaimed material built this rooftop garden box?' },
      options: ['Wooden Shipping Pallets', 'Tin Cans', 'Thermocol'],
      answer: 0,
      marketPrice: 530,
      marketTitle: 'Rooftop Mini-Garden Pallet Kit (Auction!)'
    },
    {
      id: 'pg4',
      img: './assets/showcase-paper-caddy.jpg',
      clue: { tanglish: 'Glue kooda illaama senja indha desk caddy edhu?', tamil: 'பசை இல்லாமல் செய்த இந்த டெஸ்க் ஆர்கனைசர் எது?', english: 'What home scrap formed this interlocking desk caddy?' },
      options: ['Rubber Tyre', 'Scrap Paper & Cereal Board', 'Marble Tile'],
      answer: 1,
      marketPrice: 0,
      marketTitle: 'Modular Origami Desk Caddy (Showcase)'
    },
    {
      id: 'pg5',
      img: './assets/showcase-denim-tote.jpg',
      clue: { tanglish: 'Indha strong college tote bag munnaadi enna-va irundhuchu?', tamil: 'இந்த ஸ்ட்ராங் பேக் முன்னாடி என்னவாக இருந்தது?', english: 'What wardrobe item got reborn into this 5-pocket tote bag?' },
      options: ['Old Denim Jeans', 'Plastic Sheet', 'Newspaper'],
      answer: 0,
      marketPrice: 590,
      marketTitle: 'Patchwork Upcycled Denim Tote Bag'
    },
    {
      id: 'pg6',
      img: './assets/showcase-bulb-terrarium.jpg',
      clue: { tanglish: 'Moss garden vazhum indha tiny glass home enna?', tamil: 'பச்சை பாசி வாழும் இந்த குட்டி கண்ணாடி வீடு எது?', english: 'What household item became these hanging moss terrariums?' },
      options: ['Watch Glass', 'Burnt-Out Glass Bulbs', 'Bangles'],
      answer: 1,
      marketPrice: 380,
      marketTitle: 'Glass Bulb Hanging Moss Terrarium Pair'
    }
  ];

  const QUICK_CHALLENGES = [
    {
      id: 'qc1',
      skill: 'cleanup',
      q: { tanglish: 'Tea stall snack wrapper enga podanum?', tamil: 'டீ கடை ஸ்நாக்ஸ் கவரை எங்கே போடணும்?', english: 'Where should a dry snack wrapper go?' },
      options: ['Dry Waste Bin (Blue)', 'Road Corner', 'Drain'],
      answer: 0
    },
    {
      id: 'qc2',
      skill: 'craft',
      q: { tanglish: 'Plastic bottle cut pannitu safer edge-ku enna pannanum?', tamil: 'பிளாஸ்டிக் பாட்டில் வெட்டிய பின் விளிம்பை எப்படி பாதுகாப்பாக ஆக்குவது?', english: 'How do you make a cut plastic bottle rim safe?' },
      options: ['Leave sharp', 'Smooth / tape / warm seal edge', 'Hide it'],
      answer: 1
    },
    {
      id: 'qc3',
      skill: 'fixer',
      q: { tanglish: 'Old wooden chair oru leg wobble aana best move enna?', tamil: 'பழைய நாற்காலி கால் ஆடினா என்ன செய்வது?', english: 'One leg on a wooden chair wobbles. Smartest reuse fix?' },
      options: ['Throw immediately', 'Check screw/wedge & level pad', 'Paint over crack'],
      answer: 1
    },
    {
      id: 'qc4',
      skill: 'architect',
      q: { tanglish: 'Empty hot mottai maadi cool-ah aakka best eco start?', tamil: 'வெயில் அடிக்கும் மாடியை குளிர்விக்க சிறந்த வழி?', english: 'Best eco-first step to cool a sunny empty rooftop?' },
      options: ['Cool-roof coat + planter shade', 'Add more concrete', 'Dark black tiles'],
      answer: 0
    },
    {
      id: 'qc5',
      skill: 'cleanup',
      q: { tanglish: 'Vegetable peels & coffee grounds edhuku best?', tamil: 'காய்கறி தோல் & காபி தூள் எதற்கு சிறந்தது?', english: 'Where do veggie peels & coffee grounds belong?' },
      options: ['Wet Waste / Home Compost', 'Plastic Bin', 'Storm Drain'],
      answer: 0
    }
  ];

  let stats = { riddlesSolved: 0, jokesLaughed: 0, picturesGuessed: 0, quickWins: 0 };
  try {
    const raw = JSON.parse(localStorage.getItem(FUN_KEY) || 'null');
    if (raw && typeof raw === 'object') stats = Object.assign(stats, raw);
  } catch (_) {}

  function persist() {
    try { localStorage.setItem(FUN_KEY, JSON.stringify(stats)); } catch (_) {}
  }

  function getChallengeSeconds(userLevel = 1) {
    if (userLevel >= 13) return 25;
    if (userLevel >= 6) return 35;
    return 45;
  }

  function getLevelBonusCard(userLevel = 1, lang = 'tanglish') {
    const r = VIDUKATHAI[Math.abs(userLevel - 1) % VIDUKATHAI.length];
    const j = KADI_JOKES[Math.abs(userLevel) % KADI_JOKES.length];
    const secs = getChallengeSeconds(userLevel);
    return {
      title: `🎉 Level ${userLevel} Bonus Fun (${secs}s Challenge Speed!)`,
      jokeQ: j.q[lang] || j.q.english,
      jokeA: j.a[lang] || j.a.english,
      riddleQ: r.q[lang] || r.q.english
    };
  }

  return {
    ELEMENT_RANKS,
    getElementRank,
    VIDUKATHAI,
    KADI_JOKES,
    PICTURE_GUESSES,
    QUICK_CHALLENGES,
    getChallengeSeconds,
    getLevelBonusCard,
    getStats: () => ({ ...stats }),
    recordRiddleWin: () => { stats.riddlesSolved += 1; persist(); },
    recordJokeLaugh: () => { stats.jokesLaughed += 1; persist(); },
    recordPictureWin: () => { stats.picturesGuessed += 1; persist(); },
    recordQuickWin: () => { stats.quickWins += 1; persist(); }
  };
})();


;
/* === fun-online.js === */
/* ScrapGenius — Online Fresh Fun Source (v64)
 * Pulls fresh, non-repeating Jokes, Riddles & Photo Guess challenges from free public APIs
 * with automatic safe-mode filtering, seen-history deduplication, and offline fallback.
 */
(function () {
  'use strict';

  const SEEN_KEY = 'sg_fun_seen_v1';
  const MAX_SEEN = 80;

  function loadSeen() {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (_) { return []; }
  }

  function markSeen(id) {
    if (!id) return;
    const list = loadSeen().filter((x) => x !== id);
    list.unshift(id);
    if (list.length > MAX_SEEN) list.length = MAX_SEEN;
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function isSeen(id) {
    return loadSeen().includes(id);
  }

  async function fetchWithTimeout(url, ms = 5500) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchFreshJoke(fallbackFn) {
    try {
      const d = await fetchWithTimeout('https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart');
      const id = 'joke-' + d.id;
      if (d && d.setup && d.delivery && !isSeen(id)) {
        markSeen(id);
        return { source: 'online', setup: d.setup, punchline: d.delivery, id };
      }
    } catch (_) {}
    try {
      const d2 = await fetchWithTimeout('https://official-joke-api.appspot.com/random_joke');
      const id2 = 'ojoke-' + d2.id;
      if (d2 && d2.setup && d2.punchline && !isSeen(id2)) {
        markSeen(id2);
        return { source: 'online', setup: d2.setup, punchline: d2.punchline, id: id2 };
      }
    } catch (_) {}
    return typeof fallbackFn === 'function' ? fallbackFn() : null;
  }

  async function fetchFreshRiddle(fallbackFn) {
    try {
      const d = await fetchWithTimeout('https://riddles-api.vercel.app/random');
      const id = 'riddle-' + String(d.riddle || '').slice(0, 24);
      if (d && d.riddle && d.answer && !isSeen(id)) {
        markSeen(id);
        return { source: 'online', question: d.riddle, answer: d.answer, id };
      }
    } catch (_) {}
    return typeof fallbackFn === 'function' ? fallbackFn() : null;
  }

  function getFreshPhotoUrl(seedTag) {
    const salt = (seedTag || 'eco') + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 9999);
    return `https://picsum.photos/seed/${encodeURIComponent(salt)}/640/420`;
  }

  function clearHistory() {
    try { localStorage.removeItem(SEEN_KEY); } catch (_) {}
  }

  window.SG_FUN_ONLINE = {
    fetchFreshJoke,
    fetchFreshRiddle,
    getFreshPhotoUrl,
    clearHistory
  };
})();


;
/* === tree-garden.js === */
// ScrapGenius — My Living Eco Tree, Daily Tree Routine Tasks & Rare Tree Credits
window.SG_TREE = (function () {
  const TREE_KEY = 'scrapgenius_eco_tree_v1';

  const TREE_TASKS = [
    { id: 'water', icon: '💧', growth: 15, xp: 25, label: 'Water My Tree', hint: 'Do 1 daily check-in or Fun riddle!' },
    { id: 'sun', icon: '☀️', growth: 15, xp: 20, label: 'Give Sunlight', hint: 'Read or share 1 smart eco idea!' },
    { id: 'compost', icon: '🌱', growth: 25, xp: 45, label: 'Feed Compost', hint: 'Reuse kitchen waste or scan scrap!' },
    { id: 'clear', icon: '🛡️', growth: 20, xp: 35, label: 'Clean Ground', hint: 'Keep surroundings plastic-free today!' }
  ];

  // Rare Tree Credits earned as your daily routine grows your tree!
  const RARE_TREES = [
    { id: 'banyan', minGrowth: 1200, icon: '🌸', name: 'Sacred Banyan Legend', rarity: 'Diamond Credit', color: '#1F87B8' },
    { id: 'sandal', minGrowth: 820, icon: '🌺', name: 'Red Sandalwood', rarity: 'Ruby Rare Credit', color: '#C0392B' },
    { id: 'konnai', minGrowth: 520, icon: '🌼', name: 'Golden Konnai', rarity: 'Gold Tree Credit', color: '#C87F0B' },
    { id: 'peepal', minGrowth: 280, icon: '🌳', name: 'Peepal Oxygen Hero', rarity: 'Silver Tree Credit', color: '#5D6D7E' },
    { id: 'palm', minGrowth: 120, icon: '🌴', name: 'Coconut Eco Palm', rarity: 'Uncommon Credit', color: '#1F7A54' },
    { id: 'neem', minGrowth: 0, icon: '🌿', name: 'Neem Sapling', rarity: 'Starter Credit', color: '#2FA370' }
  ];

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      treeName: 'My Green Buddy',
      growth: 0,
      credits: 0,
      streak: 1,
      totalDays: 1,
      lastDay: todayStr(),
      todayDate: todayStr(),
      todayDone: {}
    };
  }

  let st = defaultState();
  try {
    const raw = JSON.parse(localStorage.getItem(TREE_KEY) || 'null');
    if (raw && typeof raw === 'object') st = Object.assign(defaultState(), raw);
  } catch (_) {}

  function ensureToday() {
    const today = todayStr();
    if (st.todayDate !== today) {
      const prev = new Date(st.todayDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      st.streak = diffDays === 1 ? (st.streak || 1) + 1 : 1;
      st.totalDays = (st.totalDays || 1) + 1;
      st.todayDate = today;
      st.todayDone = {};
      persist();
    }
  }

  function persist() {
    try { localStorage.setItem(TREE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getRareTreeCredit(growth = st.growth) {
    const g = Number(growth || 0);
    return RARE_TREES.find((t) => g >= t.minGrowth) || RARE_TREES[RARE_TREES.length - 1];
  }

  function getStage(growth = st.growth) {
    if (growth >= 820) return { idx: 5, name: 'Flowering Rare Tree', emoji: '🌸', next: 1200 };
    if (growth >= 520) return { idx: 4, name: 'Golden Eco Tree', emoji: '🌼', next: 820 };
    if (growth >= 280) return { idx: 3, name: 'Lush Shade Tree', emoji: '🌳', next: 520 };
    if (growth >= 120) return { idx: 2, name: 'Strong Young Tree', emoji: '🌴', next: 280 };
    if (growth >= 35) return { idx: 1, name: 'Growing Sprout', emoji: '🌿', next: 120 };
    return { idx: 0, name: 'Fresh Planted Seed', emoji: '🌰', next: 35 };
  }

  function completeTask(taskId) {
    ensureToday();
    const task = TREE_TASKS.find((t) => t.id === taskId);
    if (!task) return { ok: false, error: 'Task not found' };
    if (st.todayDone[taskId]) return { ok: false, alreadyDone: true };

    st.todayDone[taskId] = true;
    const bonusStreak = st.streak >= 7 ? 10 : st.streak >= 3 ? 5 : 0;
    const gainedGrowth = task.growth + bonusStreak;
    const prevCredit = getRareTreeCredit(st.growth);
    st.growth = (st.growth || 0) + gainedGrowth;
    st.credits = (st.credits || 0) + task.growth;
    const newCredit = getRareTreeCredit(st.growth);

    const allDone = TREE_TASKS.every((t) => Boolean(st.todayDone[t.id]));
    let allBonus = 0;
    if (allDone && !st.todayDone.__allBonus) {
      st.todayDone.__allBonus = true;
      allBonus = 50;
      st.credits += 30;
      st.growth += 25;
    }

    persist();
    return {
      ok: true,
      task,
      gainedGrowth,
      xpReward: task.xp + allBonus,
      allDone,
      allBonus,
      unlockedNewTree: newCredit.id !== prevCredit.id ? newCredit : null,
      state: getStatus()
    };
  }

  function renameTree(name) {
    const clean = String(name || '').trim().replace(/[<>]/g, '').slice(0, 28);
    if (!clean) return false;
    st.treeName = clean;
    persist();
    return true;
  }

  function getStatus() {
    ensureToday();
    const stage = getStage(st.growth);
    const credit = getRareTreeCredit(st.growth);
    const nextTree = RARE_TREES.slice().reverse().find((t) => t.minGrowth > st.growth) || null;
    return {
      ...st,
      stage,
      credit,
      nextTree,
      tasks: TREE_TASKS.map((t) => ({ ...t, done: Boolean(st.todayDone[t.id]) })),
      doneCount: TREE_TASKS.filter((t) => Boolean(st.todayDone[t.id])).length,
      totalTasks: TREE_TASKS.length
    };
  }

  function getTreeSvg(growth = st.growth) {
    const stage = getStage(growth);
    const canopyScale = 0.5 + stage.idx * 0.14;
    const trunkH = 38 + stage.idx * 12;
    const leafColors = ['#58D68D', '#2ECC71', '#1F7A54', '#27AE60', '#F4D03F', '#F1948A'];
    const mainLeaf = leafColors[stage.idx] || '#2ECC71';
    const subLeaf = stage.idx >= 4 ? '#2ECC71' : '#1F7A54';
    const flowers = stage.idx >= 4
      ? `<circle cx="98" cy="68" r="5" fill="#FFE082"/><circle cx="132" cy="54" r="5" fill="#FFAB91"/><circle cx="116" cy="40" r="4.5" fill="#FFF59D"/><circle cx="145" cy="76" r="4.5" fill="#FFE082"/><circle cx="88" cy="84" r="4" fill="#F48FB1"/>`
      : '';
    return `<svg viewBox="0 0 240 190" class="eco-tree-svg" role="img" aria-label="${stage.name}">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#DFF7EC"/>
          <stop offset="100%" stop-color="#FFFDF3"/>
        </linearGradient>
      </defs>
      <rect width="240" height="190" rx="20" fill="url(#skyGrad)"/>
      <circle cx="196" cy="36" r="18" fill="#FFD54F" opacity="0.88"/>
      <ellipse cx="120" cy="166" rx="76" ry="18" fill="#8D6E63"/>
      <ellipse cx="120" cy="162" rx="68" ry="12" fill="#5D4037"/>
      ${stage.idx === 0
        ? `<ellipse cx="120" cy="154" rx="10" ry="7" fill="#A16A2E"/><path d="M120 148 Q124 136 130 134" stroke="#2ECC71" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<rect x="${120 - (6 + stage.idx)}" y="${162 - trunkH}" width="${12 + stage.idx * 2}" height="${trunkH}" rx="6" fill="#6D4C41"/>
           <g transform="translate(120, ${160 - trunkH}) scale(${canopyScale.toFixed(2)}) translate(-120, -82)">
             <circle cx="94" cy="84" r="34" fill="${subLeaf}"/>
             <circle cx="146" cy="84" r="34" fill="${subLeaf}"/>
             <circle cx="120" cy="58" r="42" fill="${mainLeaf}"/>
             ${flowers}
           </g>`
      }
      <text x="120" y="183" text-anchor="middle" font-size="11" font-weight="800" fill="#155A3D">${stage.emoji} ${stage.name}</text>
    </svg>`;
  }

  // ========================================================
  // v21: Real-World Tree Monthly GPS Growth Tracker
  // ========================================================
  const REAL_TREES_KEY = 'scrapgenius_real_trees_v1';
  const VERIFIED_RADIUS_M = 150;
  const NEARBY_RADIUS_M = 500;
  const SPECIES_LIST = [
    '🌿 Neem', '🥭 Mango', '🌴 Coconut', '🌳 Peepal',
    '🌸 Banyan', '🌳 Tamarind', '🍐 Guava', '🌺 Gulmohar', '🌱 Other Native'
  ];

  let realTrees = [];
  try {
    const rawR = JSON.parse(localStorage.getItem(REAL_TREES_KEY) || '[]');
    if (Array.isArray(rawR)) realTrees = rawR;
  } catch (_) {}

  function persistReal() {
    try { localStorage.setItem(REAL_TREES_KEY, JSON.stringify(realTrees)); } catch (_) {}
  }

  function currentMonthKey(dateObj = new Date()) {
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function formatDist(m) {
    if (m === null || m === undefined || Number.isNaN(m)) return 'GPS N/A';
    if (m < 1000) return `${m} m`;
    return `${(m / 1000).toFixed(2)} km`;
  }

  function daysUntilNextMonth(lastCheckMs) {
    if (!lastCheckMs) return 0;
    const nextDue = lastCheckMs + 30 * 86400000;
    return Math.max(0, Math.ceil((nextDue - Date.now()) / 86400000));
  }

  function plantRealTree({ name, species, area, heightCm, photoUrl, photoHash, loc }) {
    const cleanName = String(name || '').trim().replace(/[<>]/g, '').slice(0, 40);
    if (!cleanName) return { ok: false, error: 'Please give your real tree a name!' };
    if (!loc || typeof loc.lat !== 'number' || typeof loc.lng !== 'number') {
      return { ok: false, error: 'Please capture your tree’s GPS location pin first!' };
    }
    const nowMs = Date.now();
    const hCm = Math.max(5, Math.min(2000, Math.round(Number(heightCm || 25))));
    const mKey = currentMonthKey(new Date(nowMs));
    const id = 'rt_' + nowMs.toString(36);
    const entry = {
      id,
      name: cleanName,
      species: String(species || '🌿 Neem').slice(0, 30),
      area: String(area || 'My Planting Spot').trim().replace(/[<>]/g, '').slice(0, 50),
      plantedAt: nowMs,
      plantedDate: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      pin: { lat: Number(loc.lat.toFixed(6)), lng: Number(loc.lng.toFixed(6)), acc: Math.round(loc.acc || 0) },
      currentHeightCm: hCm,
      lastMonthKey: mKey,
      lastCheckMs: nowMs,
      totalXpEarned: 100,
      checkIns: [
        {
          monthNum: 1,
          monthKey: mKey,
          dateStr: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          heightCm: hCm,
          deltaCm: 0,
          health: 'Planted Fresh',
          distMeters: 0,
          gpsStatus: 'verified',
          photoUrl: photoUrl || '',
          photoHash: photoHash || '',
          xpEarned: 100,
          creditsEarned: 40
        }
      ]
    };
    realTrees.unshift(entry);
    if (realTrees.length > 20) realTrees = realTrees.slice(0, 20);
    // Boost virtual Living Eco Tree too!
    st.growth = (st.growth || 0) + 50;
    st.credits = (st.credits || 0) + 40;
    persist();
    persistReal();
    return { ok: true, tree: entry, xpReward: 100, creditsReward: 40 };
  }

  function addMonthlyCheckIn({ treeId, heightCm, health, photoUrl, photoHash, loc }) {
    const idx = realTrees.findIndex((t) => t.id === treeId);
    if (idx < 0) return { ok: false, error: 'Tree not found.' };
    const tree = realTrees[idx];
    const nowMs = Date.now();
    const mKey = currentMonthKey(new Date(nowMs));

    // Enforce once-per-month check-in rule
    if (tree.lastMonthKey === mKey) {
      const waitDays = daysUntilNextMonth(tree.lastCheckMs);
      return {
        ok: false,
        alreadyThisMonth: true,
        error: `This month’s check-in is already done! Next check-in opens next month (~${waitDays || 1} day(s)).`
      };
    }

    if (!loc || typeof loc.lat !== 'number' || typeof loc.lng !== 'number') {
      return { ok: false, error: 'Please capture your current GPS location at the tree!' };
    }

    // Check duplicate photo against previous check-ins
    if (photoHash && tree.checkIns.some((c) => c.photoHash && c.photoHash === photoHash)) {
      return { ok: false, duplicate: true, error: 'That looks like an older photo of this tree! Please take a fresh photo this month.' };
    }

    // Haversine GPS distance verification against planted pin
    const dist = haversineMeters(tree.pin.lat, tree.pin.lng, loc.lat, loc.lng);
    let gpsStatus = 'verified';
    let locXp = 80;
    let locCredits = 40;
    let growthBoost = 45;
    if (dist <= VERIFIED_RADIUS_M) {
      gpsStatus = 'verified';
    } else if (dist <= NEARBY_RADIUS_M) {
      gpsStatus = 'nearby';
      locXp = 45;
      locCredits = 20;
      growthBoost = 25;
    } else {
      return {
        ok: false,
        tooFar: true,
        distMeters: dist,
        error: `You are ${formatDist(dist)} away from "${tree.name}". Visit your planted spot (within 500 m) to earn monthly points!`
      };
    }

    const newH = Math.max(5, Math.min(2500, Math.round(Number(heightCm || tree.currentHeightCm))));
    const deltaCm = Math.max(0, newH - (tree.currentHeightCm || 0));
    const growthBonusXp = Math.min(60, deltaCm * 2);
    const totalXp = locXp + growthBonusXp;
    const totalCredits = locCredits + Math.min(30, Math.round(deltaCm / 2));

    const prevCredit = getRareTreeCredit(st.growth);
    const record = {
      monthNum: tree.checkIns.length + 1,
      monthKey: mKey,
      dateStr: new Date(nowMs).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      heightCm: newH,
      deltaCm,
      health: String(health || 'Thriving').slice(0, 30),
      distMeters: dist,
      gpsStatus,
      photoUrl: photoUrl || '',
      photoHash: photoHash || '',
      xpEarned: totalXp,
      creditsEarned: totalCredits
    };
    tree.checkIns.push(record);
    if (tree.checkIns.length > 36) tree.checkIns = tree.checkIns.slice(-36);
    tree.currentHeightCm = Math.max(tree.currentHeightCm || 0, newH);
    tree.lastMonthKey = mKey;
    tree.lastCheckMs = nowMs;
    tree.totalXpEarned = (tree.totalXpEarned || 0) + totalXp;

    st.growth = (st.growth || 0) + growthBoost + Math.min(40, deltaCm);
    st.credits = (st.credits || 0) + totalCredits;
    const newCredit = getRareTreeCredit(st.growth);

    persist();
    persistReal();
    return {
      ok: true,
      tree,
      record,
      xpReward: totalXp,
      creditsReward: totalCredits,
      distMeters: dist,
      gpsStatus,
      unlockedNewTree: newCredit.id !== prevCredit.id ? newCredit : null
    };
  }

  function getRealTrees() {
    const mKey = currentMonthKey();
    return realTrees.map((t) => ({
      ...t,
      checkedThisMonth: t.lastMonthKey === mKey,
      nextDueDays: t.lastMonthKey === mKey ? daysUntilNextMonth(t.lastCheckMs) : 0,
      monthsTracked: (t.checkIns || []).length
    }));
  }

  return {
    RARE_TREES,
    TREE_TASKS,
    SPECIES_LIST,
    VERIFIED_RADIUS_M,
    NEARBY_RADIUS_M,
    getStatus,
    getRareTreeCredit,
    getStage,
    completeTask,
    renameTree,
    getTreeSvg,
    haversineMeters,
    formatDist,
    plantRealTree,
    addMonthlyCheckIn,
    getRealTrees
  };
})();


;
/* === login-showcase.js === */
// ScrapGenius — Non-Repeating Scheduled Showcase Engine (Login Gate)
// Shows most-liked & most-shared eco creations with selling temptation,
// rotating on a time-slot schedule with a persistent zero-repeat shuffle queue.
window.SG_SHOWCASE = (function () {
  const QUEUE_KEY = 'scrapgenius_showcase_queue_v1';
  const ROTATE_MS = 6000;

  const SLOTS = [
    { key: 'morning', start: 5, end: 11, badge: '🌅', label: 'Morning Makers', tag: 'Fresh picks for buyers' },
    { key: 'midday', start: 11, end: 17, badge: '☀️', label: 'Midday Hot Deals', tag: 'Top liked & shared now' },
    { key: 'evening', start: 17, end: 22, badge: '🌆', label: 'Evening Trending', tag: 'Prime auction preview' },
    { key: 'night', start: 22, end: 5, badge: '🌙', label: 'Night Artisan Picks', tag: 'Rare handmade drops' }
  ];

  function loadJson(key, fb) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fb : v;
    } catch (_) {
      return fb;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getScheduleInfo(dateObj = new Date()) {
    const h = dateObj.getHours();
    let active = SLOTS[3];
    for (const s of SLOTS) {
      if (s.start < s.end ? (h >= s.start && h < s.end) : (h >= s.start || h < s.end)) {
        active = s;
        break;
      }
    }
    const nextHour = active.end;
    const minsToNext = ((nextHour - h + 24) % 24) * 60 - dateObj.getMinutes();
    const hrsLeft = Math.floor(Math.max(0, minsToNext) / 60);
    const mLeft = Math.max(0, minsToNext) % 60;
    return {
      slotKey: active.key,
      badge: active.badge,
      label: active.label,
      tag: active.tag,
      nextLabel: `${hrsLeft}h ${String(mLeft).padStart(2, '0')}m`,
      rotateSec: ROTATE_MS / 1000
    };
  }

  // Fisher-Yates shuffle that avoids placing avoidId at index 0
  function shuffleNoFirstRepeat(ids, avoidId) {
    const arr = ids.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.length > 1 && avoidId && arr[0] === avoidId) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    return arr;
  }

  function getDeck() {
    if (window.SG_MARKET && typeof window.SG_MARKET.getTrendingShowcase === 'function') {
      return window.SG_MARKET.getTrendingShowcase();
    }
    return [];
  }

  function ensureState(deck) {
    const ids = deck.map((x) => x.id);
    const validSet = new Set(ids);
    let st = loadJson(QUEUE_KEY, null);
    if (!st || !Array.isArray(st.remainingIds)) {
      st = {
        cycle: 1,
        lastShownId: null,
        currentId: null,
        seenIds: [],
        remainingIds: shuffleNoFirstRepeat(ids, null),
        historyIds: [],
        slotKey: getScheduleInfo().slotKey
      };
    }

    // Filter out removed IDs & add any newly posted user creations
    st.remainingIds = st.remainingIds.filter((id) => validSet.has(id));
    st.seenIds = (st.seenIds || []).filter((id) => validSet.has(id));
    st.historyIds = (st.historyIds || []).filter((id) => validSet.has(id));
    const known = new Set([...st.remainingIds, ...st.seenIds, st.currentId].filter(Boolean));
    ids.forEach((id) => {
      if (!known.has(id)) st.remainingIds.unshift(id);
    });

    // If schedule slot changed, gently reshuffle unseen items for fresh vibe
    const nowSlot = getScheduleInfo().slotKey;
    if (st.slotKey && st.slotKey !== nowSlot && st.remainingIds.length > 1) {
      st.slotKey = nowSlot;
      st.remainingIds = shuffleNoFirstRepeat(st.remainingIds, st.lastShownId);
    }

    // Top-level refill if empty
    if (ids.length && !st.currentId && !st.remainingIds.length) {
      st.cycle = (st.cycle || 1) + 1;
      st.seenIds = [];
      st.remainingIds = shuffleNoFirstRepeat(ids, st.lastShownId);
    }

    saveJson(QUEUE_KEY, st);
    return st;
  }

  function pickById(deck, id) {
    return deck.find((x) => x.id === id) || deck[0] || null;
  }

  function advance(forceFresh = true) {
    const deck = getDeck();
    if (!deck.length) return { item: null, meta: { index: 0, total: 0, cycle: 1, schedule: getScheduleInfo(), upNext: [] } };
    const st = ensureState(deck);
    const ids = deck.map((x) => x.id);

    if (!st.currentId || forceFresh) {
      if (!st.remainingIds.length) {
        st.cycle = (st.cycle || 1) + 1;
        st.seenIds = [];
        st.remainingIds = shuffleNoFirstRepeat(ids, st.lastShownId || st.currentId);
      }
      const nextId = st.remainingIds.shift();
      if (st.currentId && !st.seenIds.includes(st.currentId)) {
        st.seenIds.push(st.currentId);
      }
      st.currentId = nextId;
      st.lastShownId = nextId;
      st.historyIds = [nextId, ...(st.historyIds || []).filter((h) => h !== nextId)].slice(0, 8);
      saveJson(QUEUE_KEY, st);
    }

    return buildPayload(deck, st);
  }

  function prev() {
    const deck = getDeck();
    if (!deck.length) return advance(false);
    const st = ensureState(deck);
    if (st.historyIds && st.historyIds.length > 1) {
      const current = st.historyIds.shift();
      if (current && !st.remainingIds.includes(current)) {
        st.remainingIds.unshift(current);
      }
      st.currentId = st.historyIds[0];
      st.lastShownId = st.currentId;
      saveJson(QUEUE_KEY, st);
      return buildPayload(deck, st);
    }
    return buildPayload(deck, st);
  }

  function getCurrent() {
    const deck = getDeck();
    if (!deck.length) return { item: null, meta: { index: 0, total: 0, cycle: 1, schedule: getScheduleInfo(), upNext: [] } };
    const st = ensureState(deck);
    if (!st.currentId || !deck.some((x) => x.id === st.currentId)) {
      return advance(true);
    }
    return buildPayload(deck, st);
  }

  function buildPayload(deck, st) {
    const item = pickById(deck, st.currentId);
    const shownCount = Math.min(deck.length, (st.seenIds ? st.seenIds.length : 0) + (item ? 1 : 0));
    const upNext = st.remainingIds
      .slice(0, 3)
      .map((id) => pickById(deck, id))
      .filter(Boolean)
      .filter((x) => !item || x.id !== item.id);
    const rankIdx = deck.findIndex((x) => item && x.id === item.id);
    return {
      item,
      meta: {
        index: shownCount,
        total: deck.length,
        remaining: st.remainingIds.length,
        cycle: st.cycle || 1,
        rank: rankIdx >= 0 ? rankIdx + 1 : 1,
        schedule: getScheduleInfo(),
        upNext,
        noRepeatActive: true
      }
    };
  }

  function resetCycle() {
    try { localStorage.removeItem(QUEUE_KEY); } catch (_) {}
    return advance(true);
  }

  return {
    ROTATE_MS,
    getScheduleInfo,
    getCurrent,
    next: () => advance(true),
    prev,
    resetCycle
  };
})();


;
/* === privacy-shield.js === */
// ScrapGenius — Web-Layer Screen Capture, Mirroring & Anti-Leak Shield
// Implements the strongest protections allowed by standard web browsers:
//  - Blocks right-click context menu, drag-save, text/media selection & Ctrl/Cmd+P printing
//  - Intercepts PrintScreen / Save / Print / DevTools shortcuts & drops blackout shield
//  - Triggers privacy shield on tab switch, window blur & external display/mirroring cues
//  - Renders a dynamic diagonal anti-leak watermark overlay across every page
//  - Disables Picture-in-Picture on media elements
// HONEST NOTE: Websites/PWAs cannot hard-block OS hardware screenshot buttons
// (Power+Volume, Cmd+Shift+4) or OS AirPlay/Miracast. True hard FLAG_SECURE requires
// wrapping this app in a native Android/iOS shell (Capacitor / Kotlin / Swift).
window.SG_SHIELD = (function () {
  let initialized = false;
  let shieldEl = null;
  let shieldReasonEl = null;
  let wmLayer = null;
  let wmTimer = null;
  let mirrorTimer = null;
  let getWmTextFn = () => 'SCRAPGENIUS • PROTECTED';
  let onEventFn = null;
  let isShielded = false;
  let isExtendedDisplay = false;
  let blockedEvents = 0;

  function emit(action, detail) {
    blockedEvents += 1;
    if (typeof onEventFn === 'function') {
      try { onEventFn(action, detail); } catch (_) {}
    }
  }

  function escapeXml(str) {
    return String(str || '').replace(/[<>&'"]/g, (c) => ({
      '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
    }[c]));
  }

  function updateWatermark() {
    if (!wmLayer) return;
    const raw = String(getWmTextFn() || 'SCRAPGENIUS • PROTECTED').slice(0, 48);
    const stamp = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const label = escapeXml(`${raw} • ${stamp}`);
    const offset = (Date.now() % 7) * 8;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
      <text x="16" y="96" transform="rotate(-24 160 90)" fill="rgba(22, 62, 44, 0.085)" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="1">${label}</text>
    </svg>`;
    const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    wmLayer.style.backgroundImage = `url("${encoded}")`;
    wmLayer.style.backgroundPosition = `${offset}px ${offset}px`;
  }

  function triggerShield(reason, action = 'CAPTURE_ATTEMPT', autoHideMs = 0) {
    if (!shieldEl) return;
    isShielded = true;
    document.body.classList.add('sg-shield-active');
    shieldEl.hidden = false;
    if (shieldReasonEl) {
      shieldReasonEl.textContent = reason || 'Screen capture or mirroring is blocked to protect creators & buyers.';
    }
    emit(action, reason || 'Privacy shield triggered');
    if (autoHideMs > 0) {
      setTimeout(() => {
        if (!document.hidden && !isExtendedDisplay) dismiss();
      }, autoHideMs);
    }
  }

  function dismiss() {
    if (!shieldEl) return;
    isShielded = false;
    document.body.classList.remove('sg-shield-active');
    shieldEl.hidden = true;
    updateWatermark();
  }

  function attemptClipboardClear() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('Screenshot blocked by ScrapGenius Privacy Shield.').catch(() => {});
      }
    } catch (_) {}
  }

  function checkMirrorCues() {
    // 1. Chromium Multi-Screen / Extended Display API cue
    const ext = Boolean(window.screen && window.screen.isExtended === true);
    if (ext && !isExtendedDisplay) {
      isExtendedDisplay = true;
      triggerShield('External display / screen mirroring detected! Disconnect extra screen to continue.', 'MIRROR_WARNING');
    } else if (!ext && isExtendedDisplay) {
      isExtendedDisplay = false;
    }

    // 2. Keep Picture-in-Picture AND Remote Playback (Screen Cast) disabled on all videos
    document.querySelectorAll('video').forEach((v) => {
      try {
        v.disablePictureInPicture = true;
        v.disableRemotePlayback = true;
        v.setAttribute('disablepictureinpicture', '');
        v.setAttribute('disableremoteplayback', '');
        v.setAttribute('controlslist', 'nodownload nopictureinpicture noremoteplayback');
      } catch (_) {}
    });

    // 3. Detect screen-cast receiver / extended screen APIs when exposed
    try {
      if (navigator.presentation && navigator.presentation.receiver) {
        navigator.presentation.receiver.connectionList.then((list) => {
          if (list && list.connections && list.connections.length > 0) {
            triggerShield('Screen casting detected! Please disconnect casting to protect makers & buyers.', 'CAST_BLOCK');
          }
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function init({ getWatermarkText, onEvent } = {}) {
    if (typeof getWatermarkText === 'function') getWmTextFn = getWatermarkText;
    if (typeof onEvent === 'function') onEventFn = onEvent;
    shieldEl = document.getElementById('sgPrivacyShield');
    shieldReasonEl = document.getElementById('sgShieldReason');
    wmLayer = document.getElementById('sgWatermarkLayer');

    const resumeBtn = document.getElementById('sgShieldResumeBtn');
    if (resumeBtn && !resumeBtn.dataset.bound) {
      resumeBtn.dataset.bound = '1';
      resumeBtn.addEventListener('click', () => {
        if (window.screen && window.screen.isExtended === true) {
          if (shieldReasonEl) {
            shieldReasonEl.textContent = 'Extra screen or mirroring is still connected. Disconnect it to view safely, or continue with your owner tag visible.';
          }
          if (resumeBtn.dataset.confirmedOnce === '1') {
            resumeBtn.dataset.confirmedOnce = '';
            isExtendedDisplay = false;
            dismiss();
          } else {
            resumeBtn.dataset.confirmedOnce = '1';
            resumeBtn.textContent = '⚠️ Continue Safely (Tagged)';
          }
          return;
        }
        dismiss();
      });
    }

    if (initialized) {
      updateWatermark();
      return;
    }
    initialized = true;
    document.body.classList.add('sg-content-protected');

    // Block in-page screen capture / recording requests (getDisplayMedia)
    try {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === 'function') {
        navigator.mediaDevices.getDisplayMedia = async () => {
          triggerShield('Screen recording and casting are disabled to protect creators & buyers.', 'CAST_BLOCK');
          throw new DOMException('Screen capture is disabled by ScrapGenius Privacy Shield.', 'NotAllowedError');
        };
      }
    } catch (_) {}

    // Block right-click & drag-to-save on media
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      emit('CONTEXT_BLOCK', 'Right-click / save menu blocked');
    });
    document.addEventListener('dragstart', (e) => {
      if (e.target && (e.target.tagName === 'IMG' || e.target.tagName === 'SVG' || e.target.tagName === 'VIDEO')) {
        e.preventDefault();
      }
    });
    document.addEventListener('copy', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        emit('COPY_BLOCK', 'Copy blocked to protect listings');
      }
    });

    // Intercept screenshot / save / print / devtools hotkeys
    document.addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const isPrintScr = k === 'printscreen' || e.keyCode === 44;
      const isPrint = ctrl && k === 'p';
      const isSave = ctrl && k === 's';
      const isSnip = ctrl && e.shiftKey && (k === 's' || k === 'i' || k === 'j' || k === 'c');
      const isViewSrc = ctrl && k === 'u';
      const isF12 = k === 'f12';
      if (isPrintScr || isPrint || isSave || isSnip || isViewSrc || isF12) {
        e.preventDefault();
        e.stopPropagation();
        if (isPrintScr) attemptClipboardClear();
        triggerShield(
          isPrintScr
            ? 'Screenshot attempt blocked! Screen hidden & recorded.'
            : isPrint
              ? 'Printing / PDF save is disabled to protect creators.'
              : 'Quick-capture or inspection shortcut blocked for safety.',
          'CAPTURE_ATTEMPT',
          2400
        );
      }
    }, true);

    document.addEventListener('keyup', (e) => {
      if ((e.key || '').toLowerCase() === 'printscreen' || e.keyCode === 44) {
        attemptClipboardClear();
        triggerShield('Screenshot key detected! Content hidden for safety.', 'CAPTURE_ATTEMPT', 2400);
      }
    }, true);

    // Block Print events
    window.addEventListener('beforeprint', () => {
      triggerShield('Printing and PDF saving are turned off on ScrapGenius.', 'CAPTURE_ATTEMPT');
    });

    // Hide content immediately on app switch / capture sheet / page hide
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        triggerShield('App moved to background — screen hidden for safety.', 'BLUR_SHIELD');
      }
    });
    window.addEventListener('pagehide', () => {
      triggerShield('Screen hidden while leaving app.', 'BLUR_SHIELD');
    });

    // Blur shield (skip only while camera modal or file picker is open)
    window.addEventListener('blur', () => {
      const camModal = document.getElementById('cameraModal');
      const camOpen = camModal && !camModal.hidden;
      const filePicking = Boolean(document.body.dataset.filePickerOpen === '1');
      if (!camOpen && !filePicking) {
        triggerShield('Window lost focus — content veiled against screen capture & mirroring.', 'BLUR_SHIELD');
      }
    });

    // Mark transient file-picker opens so picking photos doesn't interrupt users
    document.addEventListener('click', (e) => {
      const lbl = e.target && e.target.closest ? e.target.closest('label[for], input[type="file"]') : null;
      if (lbl) {
        document.body.dataset.filePickerOpen = '1';
        setTimeout(() => { delete document.body.dataset.filePickerOpen; }, 4000);
      }
    });

    // Observe dynamic <video> tags to keep PiP & casting disabled
    if (window.MutationObserver) {
      new MutationObserver(() => checkMirrorCues()).observe(document.body, { childList: true, subtree: true });
    }

    // Monitor external display changes
    if (window.screen && typeof window.screen.addEventListener === 'function') {
      try { window.screen.addEventListener('change', checkMirrorCues); } catch (_) {}
    }

    // Block Chromium Presentation/Casting API if available
    if (navigator.presentation && navigator.presentation.defaultRequest) {
      try { navigator.presentation.defaultRequest = null; } catch (_) {}
    }

    updateWatermark();
    checkMirrorCues();
    wmTimer = setInterval(updateWatermark, 30000);
    mirrorTimer = setInterval(checkMirrorCues, 5000);
  }

  function getStatus() {
    return {
      protected: initialized,
      isShielded,
      isExtended: Boolean(window.screen && window.screen.isExtended === true),
      blockedEvents
    };
  }

  return {
    init,
    triggerShield,
    dismiss,
    updateWatermark,
    getStatus,
    honestNote: 'Strict browser shield active against quick screenshots, copy/save/print, in-app screen recording, video casting, background previews & extra screens, with live owner watermarking. Phone hardware buttons require the native mobile app version.'
  };
})();


;
/* === gamification.js === */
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


;
/* === social.js === */
// ScrapGenius — Social Community Feed, Live Street Clean-Up Proof, Daily Bonus Missions & Leaderboard
// Phase 1 stores user posts, cheers, comments & daily mission progress locally in localStorage.
// Ready to connect to a real-time backend (Firestore / Supabase / REST API) in Phase 2.

window.SG_SOCIAL = (function () {
  const POSTS_KEY = 'scrapgenius_social_posts_v1';
  const DAILY_KEY = 'scrapgenius_daily_tasks_v1';
  const COMMENTS_KEY = 'scrapgenius_social_comments_v1';
  const CHEERS_KEY = 'scrapgenius_social_cheers_v1';

  const SEED_POSTS = [
    {
      id: 'seed_1',
      type: 'cleanup',
      user: 'Karthik M.',
      avatar: '🧹',
      area: 'T. Nagar, Chennai',
      time: '12m ago',
      live: true,
      emoji: '🗑️',
      xpEarned: 80,
      title: {
        tanglish: 'Tea stall pakkathula kidandha 6 plastic cups dustbin-la pottitten!',
        tamil: 'டீ கடை அருகே இருந்த 6 பிளாஸ்டிக் கப்களை குப்பைத் தொட்டியில் போட்டேன்!',
        english: 'Picked up 6 stray plastic cups near the tea stall and binned them!'
      },
      caption: {
        tanglish: 'Morning walk-la chinna help — street clean-ah irukku, +80 Bonus XP!',
        tamil: 'காலை நடைப்பயிற்சியில் சின்ன உதவி — தெரு சுத்தமாச்சு!',
        english: 'Two minutes on my morning walk = spotless corner.'
      },
      tag: 'Dustbin Drop • Verified',
      cheers: { '👏': 24, '🔥': 18, '🌍': 31 },
      isDemo: true
    },
    {
      id: 'seed_2',
      type: 'reuse',
      user: 'Priya S.',
      avatar: '🌱',
      area: 'RS Puram, Coimbatore',
      time: '48m ago',
      live: false,
      emoji: '🧴',
      xpEarned: 60,
      title: {
        tanglish: '2 Sprite bottles → Self-watering pudina balcony planter!',
        tamil: '2 பிளாஸ்டிக் பாட்டில் → தானே நீர் பாய்ச்சும் புதினா தொட்டி!',
        english: 'Turned 2 Sprite bottles into self-watering mint planters!'
      },
      caption: {
        tanglish: 'Camera cut-line guide use pannen — first try-la exact fit!',
        tamil: 'கேமரா கட்-லைன் கைடு வச்சு பண்ணினேன் — செம ஃபிட்!',
        english: 'Used the 35% camera cut-line overlay — nailed it on the first try!'
      },
      tag: 'Craft • Lv.3',
      cheers: { '👏': 41, '🔥': 29, '🌍': 22 },
      isDemo: true
    },
    {
      id: 'seed_3',
      type: 'macro',
      user: 'Aravind R.',
      avatar: '🏗️',
      area: 'KK Nagar, Madurai',
      time: '2h ago',
      live: false,
      emoji: '🏙️',
      xpEarned: 120,
      title: {
        tanglish: 'Empty mottai maadi → Weekend Open-Air Cinema & Study Deck plan!',
        tamil: 'காலி மொட்டை மாடி → வீக்கெண்ட் சினிமா & படிப்பு தளம் திட்டம்!',
        english: 'Mapped our unused terrace into a solar open-air movie & study deck!'
      },
      caption: {
        tanglish: 'Scale ref “Building” set panni zone split blueprint ready pannitten.',
        tamil: 'பில்டிங் ஸ்கேல் ரெஃபரன்ஸ் வச்சு ஜோன் பிளான் ரெடி!',
        english: 'Calibrated with Building ref — cool-roof coat + string lights next weekend.'
      },
      tag: 'Building Vision',
      cheers: { '👏': 53, '🔥': 47, '🌍': 39 },
      isDemo: true
    },
    {
      id: 'seed_4',
      type: 'cleanup',
      user: 'Divya K.',
      avatar: '♻️',
      area: 'Indiranagar, Bengaluru',
      time: '3h ago',
      live: true,
      emoji: '🛍️',
      xpEarned: 80,
      title: {
        tanglish: 'Bus stop-la parandha snack wrappers collect panni dry-waste bin-la pottachu!',
        tamil: 'பஸ் ஸ்டாப் அருகே இருந்த பிளாஸ்டிக் கவர்களை குப்பைத் தொட்டியில் போட்டேன்!',
        english: 'Cleared stray snack wrappers from the bus stop into the dry-waste bin!'
      },
      caption: {
        tanglish: 'Daily task 1/3 complete! Next: scan an old shoebox.',
        tamil: 'டெய்லி டாஸ்க் 1/3 முடிஞ்சது!',
        english: 'Daily Clean-Up Bonus claimed — feels awesome!'
      },
      tag: 'Street Hero • Live',
      cheers: { '👏': 37, '🔥': 21, '🌍': 44 },
      isDemo: true
    }
  ];

  const DAILY_MISSIONS = [
    {
      id: 'cleanup',
      icon: '🗑️',
      target: 1,
      reward: 80,
      skill: 'cleanup',
      title: {
        tanglish: 'Street Litter → Dustbin Live Drop',
        tamil: 'தெரு குப்பை → குப்பைத் தொட்டி லைவ் போஸ்ட்',
        english: 'Toss Street Litter into Dustbin (Live)'
      },
      desc: {
        tanglish: 'Road/street waste dustbin-la pottu live post pannu!',
        tamil: 'சாலையில் உள்ள குப்பையை தொட்டியில் போட்டு லைவ் பகிருங்க!',
        english: 'Snap/post a live clean-up drop to the feed.'
      }
    },
    {
      id: 'scan',
      icon: '📐',
      target: 1,
      reward: 40,
      skill: 'craft',
      title: {
        tanglish: 'Camera / Reuse Blueprint Scan',
        tamil: 'கேமரா / ரீயூஸ் ஸ்கேன்',
        english: 'Scan Any Item or Building'
      },
      desc: {
        tanglish: 'Paper to building — edhaavadhu 1 item scan pannu.',
        tamil: 'பேப்பர் முதல் பில்டிங் வரை ஏதாவது 1 பொருளை ஸ்கேன் செய்யுங்க.',
        english: 'Analyze geometry of any scrap or space.'
      }
    },
    {
      id: 'cheer',
      icon: '👏',
      target: 2,
      reward: 35,
      skill: 'comedy',
      title: {
        tanglish: 'Cheer 2 Community Heroes',
        tamil: '2 சமூக போஸ்ட்களுக்கு வாழ்த்து',
        english: 'Cheer 2 Community Posts'
      },
      desc: {
        tanglish: 'Live feed-la 2 heroes-ku 👏 / 🔥 / 🌍 reaction kodu.',
        tamil: 'லைவ் ஃபீடில் 2 பேருக்கு வாழ்த்து ரியாக்ஷன் கொடுங்க.',
        english: 'Spread good vibes on the Live Feed.'
      }
    }
  ];

  const ALL_COMPLETE_BONUS = 100;

  const PEER_LEADERS = [
    { name: 'Ramesh K.', area: 'Coimbatore', score: 14200, cleanups: 24, avatar: '🏆', treeBadge: '🌺 Red Sandalwood' },
    { name: 'Divya P.', area: 'Chennai', score: 9400, cleanups: 18, avatar: '💎', treeBadge: '🌼 Golden Konnai' },
    { name: 'Aravind R.', area: 'Madurai', score: 5600, cleanups: 14, avatar: '🏗️', treeBadge: '🌳 Peepal Hero' },
    { name: 'Priya S.', area: 'Coimbatore', score: 2950, cleanups: 9, avatar: '🌱', treeBadge: '🌴 Coconut Palm' },
    { name: 'Karthik M.', area: 'Chennai', score: 1180, cleanups: 11, avatar: '🧹', treeBadge: '🌴 Coconut Palm' },
    { name: 'Surya V.', area: 'Trichy', score: 420, cleanups: 4, avatar: '⚡', treeBadge: '🌿 Neem Sapling' }
  ];

  const today = () => new Date().toISOString().slice(0, 10);

  let userPosts = [];
  let comments = {};
  let userCheers = {};
  let daily = { date: today(), progress: {}, claimed: {}, grandClaimed: false };

  try {
    userPosts = JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
    if (!Array.isArray(userPosts)) userPosts = [];
    comments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}') || {};
    userCheers = JSON.parse(localStorage.getItem(CHEERS_KEY) || '{}') || {};
    const savedDaily = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
    if (savedDaily && savedDaily.date === today()) {
      daily = Object.assign(daily, savedDaily);
    }
  } catch (_) {}

  function persist() {
    try {
      localStorage.setItem(POSTS_KEY, JSON.stringify(userPosts.slice(0, 40)));
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
      localStorage.setItem(CHEERS_KEY, JSON.stringify(userCheers));
      localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
    } catch (_) {}
  }

  function getPosts(filter = 'all') {
    const all = [...userPosts, ...SEED_POSTS];
    if (filter === 'all') return all;
    return all.filter((p) => p.type === filter);
  }

  function addPost({ type = 'cleanup', user = 'You', area = 'My Street', title, caption, emoji = '🗑️', photo = null, beforePhoto = null, xpEarned = 80, live = true, tag = 'Live Drop' }) {
    const post = {
      id: 'u_' + Date.now().toString(36),
      type,
      user,
      avatar: type === 'cleanup' ? '🧹' : type === 'macro' ? '🏗️' : '✨',
      area: (area || 'My Street').trim(),
      time: 'Just now',
      live,
      emoji,
      photo: photo ? String(photo).slice(0, 260000) : null,
      beforePhoto: beforePhoto ? String(beforePhoto).slice(0, 220000) : null,
      xpEarned,
      title: typeof title === 'string' ? { tanglish: title, tamil: title, english: title } : title,
      caption: typeof caption === 'string' ? { tanglish: caption, tamil: caption, english: caption } : caption,
      tag,
      cheers: { '👏': 1, '🔥': 0, '🌍': 1 },
      isMine: true
    };
    userPosts.unshift(post);
    persist();
    return post;
  }

  function toggleCheer(postId, emoji) {
    const k = `${postId}_${emoji}`;
    const already = Boolean(userCheers[k]);
    userCheers[k] = !already;
    persist();
    return { added: !already, delta: already ? -1 : 1 };
  }

  function getCheerCount(post, emoji) {
    const base = (post.cheers && post.cheers[emoji]) || 0;
    const mine = userCheers[`${post.id}_${emoji}`] ? 1 : 0;
    return base + mine;
  }

  function hasCheered(postId, emoji) {
    return Boolean(userCheers[`${postId}_${emoji}`]);
  }

  function addComment(postId, text, author = 'You') {
    const clean = (text || '').trim();
    if (!clean) return [];
    if (!comments[postId]) comments[postId] = [];
    comments[postId].push({
      id: 'c_' + Date.now().toString(36),
      author,
      text: clean,
      time: 'now'
    });
    persist();
    return comments[postId];
  }

  function getComments(postId) {
    return comments[postId] || [];
  }

  function deletePost(postId) {
    userPosts = userPosts.filter((p) => p.id !== postId);
    persist();
  }

  function getDailyStatus() {
    return {
      date: daily.date,
      missions: DAILY_MISSIONS.map((m) => ({
        ...m,
        progress: daily.progress[m.id] || 0,
        done: Boolean(daily.claimed[m.id])
      })),
      allDone: DAILY_MISSIONS.every((m) => Boolean(daily.claimed[m.id])),
      grandClaimed: Boolean(daily.grandClaimed),
      grandBonus: ALL_COMPLETE_BONUS
    };
  }

  function recordDailyAction(actionId) {
    const mission = DAILY_MISSIONS.find((m) => m.id === actionId);
    if (!mission) return { rewarded: 0, grandReward: 0, mission: null };
    daily.progress[actionId] = Math.min(mission.target, (daily.progress[actionId] || 0) + 1);
    let rewarded = 0;
    let grandReward = 0;
    if (daily.progress[actionId] >= mission.target && !daily.claimed[actionId]) {
      daily.claimed[actionId] = true;
      rewarded = mission.reward;
    }
    if (!daily.grandClaimed && DAILY_MISSIONS.every((m) => Boolean(daily.claimed[m.id]))) {
      daily.grandClaimed = true;
      grandReward = ALL_COMPLETE_BONUS;
    }
    persist();
    return { rewarded, grandReward, mission };
  }

  function getUserCleanupCount() {
    return userPosts.filter((p) => p.type === 'cleanup').length;
  }

  function getLeaderboard(myScore, myName = 'You', myTreeBadge = '🌿 Neem Sapling') {
    const myCleanups = getUserCleanupCount();
    const rows = [
      ...PEER_LEADERS,
      { name: myName, area: 'Local Hero', score: myScore || 0, cleanups: myCleanups, avatar: '😎', treeBadge: myTreeBadge, isMe: true }
    ];
    const fn = window.SG_FUN;
    return rows
      .sort((a, b) => b.score - a.score)
      .map((r, i) => ({
        ...r,
        rank: i + 1,
        element: fn ? fn.getElementRank(r.score) : { icon: '🪨', name: 'Copper', color: '#A0522D', bg: '#F9ECE6' }
      }));
  }

  return {
    getPosts,
    addPost,
    deletePost,
    toggleCheer,
    getCheerCount,
    hasCheered,
    addComment,
    getComments,
    getDailyStatus,
    recordDailyAction,
    getUserCleanupCount,
    getLeaderboard,
    ALL_COMPLETE_BONUS
  };
})();


;
/* === genius-coach.js === */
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


;
/* === onboarding.js === */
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


;
/* === dev-rates-config.js === */
/* ScrapGenius — Developer-Editable Scrap Rates & Referral Reward Config (v103)
 * Single source of truth for:
 *   - Scrap rates (₹/kg): paper, plastic, metal, glass, ewaste
 *   - Referral reward config: couponInr, rareSeeds, minTasksRequired, enabled
 * Syncs with Render backend (/api/config/rates public read, /api/dev/rates PIN-protected write).
 */
(function () {
  'use strict';

  const KEY = 'sg_dev_rates_v1';

  const DEFAULTS = {
    scrapRates: {
      paper: 12,
      plastic: 18,
      metal: 32,
      glass: 6,
      ewaste: 45
    },
    referral: {
      enabled: true,
      couponInr: 20,
      rareSeeds: 1,
      minTasksRequired: 1
    },
    updatedAt: null
  };

  const SCRAP_META = [
    { key: 'paper', icon: '📦', label: 'Paper / Cardboard' },
    { key: 'plastic', icon: '🧴', label: 'Hard Plastic' },
    { key: 'metal', icon: '🔩', label: 'Iron / Metal' },
    { key: 'glass', icon: '🍾', label: 'Glass Bottles' },
    { key: 'ewaste', icon: '🔌', label: 'E-Waste / Cables' }
  ];

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function clampNum(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n * 100) / 100));
  }

  function normalize(input) {
    const src = input && typeof input === 'object' ? input : {};
    const sr = src.scrapRates && typeof src.scrapRates === 'object' ? src.scrapRates : {};
    const rf = src.referral && typeof src.referral === 'object' ? src.referral : {};
    return {
      scrapRates: {
        paper: clampNum(sr.paper, 0, 5000, DEFAULTS.scrapRates.paper),
        plastic: clampNum(sr.plastic, 0, 5000, DEFAULTS.scrapRates.plastic),
        metal: clampNum(sr.metal, 0, 5000, DEFAULTS.scrapRates.metal),
        glass: clampNum(sr.glass, 0, 5000, DEFAULTS.scrapRates.glass),
        ewaste: clampNum(sr.ewaste, 0, 5000, DEFAULTS.scrapRates.ewaste)
      },
      referral: {
        enabled: typeof rf.enabled === 'boolean' ? rf.enabled : DEFAULTS.referral.enabled,
        couponInr: clampNum(rf.couponInr, 0, 1000, DEFAULTS.referral.couponInr),
        rareSeeds: Math.round(clampNum(rf.rareSeeds, 0, 10, DEFAULTS.referral.rareSeeds)),
        minTasksRequired: Math.round(clampNum(rf.minTasksRequired, 1, 10, DEFAULTS.referral.minTasksRequired))
      },
      updatedAt: src.updatedAt || null
    };
  }

  function getConfig() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (_) {}
    return normalize(DEFAULTS);
  }

  function saveConfig(next) {
    const merged = normalize({
      scrapRates: Object.assign({}, getConfig().scrapRates, (next && next.scrapRates) || {}),
      referral: Object.assign({}, getConfig().referral, (next && next.referral) || {}),
      updatedAt: new Date().toISOString()
    });
    try { localStorage.setItem(KEY, JSON.stringify(merged)); } catch (_) {}
    return merged;
  }

  function resetDefaults() {
    const d = normalize(Object.assign({}, DEFAULTS, { updatedAt: new Date().toISOString() }));
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (_) {}
    return d;
  }

  function getScrapRates() {
    return getConfig().scrapRates;
  }

  function getReferralConfig() {
    return getConfig().referral;
  }

  async function syncFromBackend() {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch(`${apiBase()}/api/config/rates`, { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.ok && (json.scrapRates || json.referral)) {
        return saveConfig({ scrapRates: json.scrapRates, referral: json.referral });
      }
    } catch (_) {}
    return null;
  }

  async function pushToBackend(pin, cfg) {
    const res = await fetch(`${apiBase()}/api/dev/rates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Dev-Pin': String(pin || '')
      },
      body: JSON.stringify(cfg)
    });
    const json = await res.json().catch(() => ({}));
    return { ok: res.ok && json.ok, status: res.status, data: json };
  }

  function mountDevPanel() {
    if (document.getElementById('sgDevRatesPanel')) return;
    const payPanel = document.getElementById('panel-payments');
    if (!payPanel) return;
    const cfg = getConfig();

    const card = document.createElement('section');
    card.id = 'sgDevRatesPanel';
    card.className = 'section-card';
    card.innerHTML = `
      <div class="section-head">
        <div>
          <h2>♻️ Scrap Rates &amp; 🤝 Referral Reward Control</h2>
          <p>Developer sets all ₹/kg scrap estimates and referral coupon/seed rewards. Saved locally &amp; synced to live backend with PIN.</p>
        </div>
      </div>
      <h3 style="margin:0 0 8px;font-size:0.9rem">♻️ Scrap Rates (₹ / kg)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:14px">
        ${SCRAP_META.map((m) => `
          <label style="font-size:0.74rem;color:var(--muted)">
            ${m.icon} ${m.label} (₹/kg)
            <input id="drScrap_${m.key}" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="5000" step="0.5" value="${cfg.scrapRates[m.key]}" />
          </label>
        `).join('')}
      </div>
      <h3 style="margin:0 0 8px;font-size:0.9rem">🤝 Referral Reward Rules</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:10px">
        <label style="font-size:0.74rem;color:var(--muted)">
          🎟️ Coupon Reward (₹)
          <input id="drRefCoupon" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="1000" step="1" value="${cfg.referral.couponInr}" />
        </label>
        <label style="font-size:0.74rem;color:var(--muted)">
          🌱 Rare Seeds Bonus
          <input id="drRefSeeds" class="dev-input" style="margin:4px 0 0" type="number" min="0" max="10" step="1" value="${cfg.referral.rareSeeds}" />
        </label>
        <label style="font-size:0.74rem;color:var(--muted)">
          ✅ Min Verified Tasks
          <input id="drRefMinTasks" class="dev-input" style="margin:4px 0 0" type="number" min="1" max="10" step="1" value="${cfg.referral.minTasksRequired}" />
        </label>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;margin-bottom:10px">
        <input id="drRefEnabled" type="checkbox" ${cfg.referral.enabled ? 'checked' : ''} />
        Referral Rewards System Active
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <input id="drDevPin" class="dev-input" type="password" inputmode="numeric" placeholder="Server PIN (to sync live)" style="max-width:190px;margin:0;padding:7px 10px;font-size:0.8rem" />
        <button id="drSaveBtn" class="btn btn-primary btn-sm" type="button">💾 Save &amp; Sync Rates</button>
        <button id="drResetBtn" class="btn btn-sm" type="button">↺ Reset Defaults</button>
      </div>
      <div id="drMsg" style="font-size:0.78rem;color:#9ff0bf;margin-top:8px;font-weight:700"></div>
    `;

    // Place right after first pricing card inside Payments tab
    const firstCard = payPanel.querySelector('.section-card');
    if (firstCard && firstCard.nextSibling) payPanel.insertBefore(card, firstCard.nextSibling);
    else payPanel.appendChild(card);

    const fillInputs = (c) => {
      SCRAP_META.forEach((m) => {
        const el = document.getElementById(`drScrap_${m.key}`);
        if (el) el.value = c.scrapRates[m.key];
      });
      const cp = document.getElementById('drRefCoupon');
      const sd = document.getElementById('drRefSeeds');
      const mt = document.getElementById('drRefMinTasks');
      const en = document.getElementById('drRefEnabled');
      if (cp) cp.value = c.referral.couponInr;
      if (sd) sd.value = c.referral.rareSeeds;
      if (mt) mt.value = c.referral.minTasksRequired;
      if (en) en.checked = c.referral.enabled;
    };

    const setMsg = (t, isWarn) => {
      const el = document.getElementById('drMsg');
      if (!el) return;
      el.style.color = isWarn ? '#FCD34D' : '#9ff0bf';
      el.textContent = t;
    };

    document.getElementById('drSaveBtn')?.addEventListener('click', async () => {
      const scrapRates = {};
      SCRAP_META.forEach((m) => {
        scrapRates[m.key] = Number(document.getElementById(`drScrap_${m.key}`)?.value || 0);
      });
      const referral = {
        enabled: Boolean(document.getElementById('drRefEnabled')?.checked),
        couponInr: Number(document.getElementById('drRefCoupon')?.value || 0),
        rareSeeds: Number(document.getElementById('drRefSeeds')?.value || 0),
        minTasksRequired: Number(document.getElementById('drRefMinTasks')?.value || 1)
      };
      const saved = saveConfig({ scrapRates, referral });
      fillInputs(saved);
      try {
        if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
          window.SG_PAY_GUARD.appendLog(
            'DEV_RATES_UPDATED',
            `Scrap(paper ₹${saved.scrapRates.paper}, metal ₹${saved.scrapRates.metal}, ewaste ₹${saved.scrapRates.ewaste}) | Ref(₹${saved.referral.couponInr}, seeds ${saved.referral.rareSeeds}, tasks ${saved.referral.minTasksRequired})`,
            'RATES_CFG'
          );
        }
      } catch (_) {}

      const pin = (document.getElementById('drDevPin')?.value || '').trim();
      if (pin) {
        try {
          const remote = await pushToBackend(pin, saved);
          if (remote.ok) {
            setMsg('✅ Saved locally & synced live to backend for all users!');
          } else {
            setMsg(`⚠️ Saved locally. Backend sync failed (${remote.status === 401 ? 'wrong PIN' : 'HTTP ' + remote.status}).`, true);
          }
        } catch (_) {
          setMsg('⚠️ Saved locally. Could not reach backend right now.', true);
        }
      } else {
        setMsg('✅ Saved locally! Enter Server PIN to sync live to all users.');
      }
    });

    document.getElementById('drResetBtn')?.addEventListener('click', () => {
      const d = resetDefaults();
      fillInputs(d);
      setMsg('↺ Restored default scrap & referral rates.');
    });

    // Pull latest from backend once when Developer opens Payments tab
    syncFromBackend().then((remote) => {
      if (remote) fillInputs(remote);
    });
  }

  window.SG_DEV_RATES = {
    DEFAULTS,
    SCRAP_META,
    getConfig,
    saveConfig,
    resetDefaults,
    getScrapRates,
    getReferralConfig,
    syncFromBackend,
    pushToBackend,
    mountDevPanel
  };

  if (/developer\.html/i.test(window.location.pathname || '')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(mountDevPanel, 400));
    } else {
      setTimeout(mountDevPanel, 400);
    }
  } else {
    // Non-blocking background sync for users so they always get latest Developer rates
    syncFromBackend();
  }
})();


;
/* === recycler-finder.js === */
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


;
/* === edge-guide.js === */
/* ScrapGenius — Live Edge, Fold & Alignment Guide (v65)
 * On-device Sobel edge detection & framing/lighting coach (₹0 cost, works offline).
 * Gives real-time Red / Amber / Green guidance for paper folds, DIY outlines & craft proofs.
 */
(function () {
  'use strict';

  let rafId = null;
  let activeVideo = null;
  let activeCanvas = null;

  const COPY = {
    tanglish: {
      dark: 'Light kammiya irukku — bright place-la kaattunga.',
      flat: 'Edges theliva therila — background contrast nalla irukkura idathula vaiyunga.',
      moveIn: 'Konjam kitta (close-up) kaattunga — edges crisp-aa irukkanum.',
      good: 'Super alignment! Edges crisp-aa detect aagudhu ✅',
      great: 'Perfect Edge Lock! Photo edukkalaam / next fold pannunga 🟢'
    },
    tamil: {
      dark: 'வெளிச்சம் குறைவாக உள்ளது — நல்ல வெளிச்சமான இடத்தில் காட்டுங்க.',
      flat: 'விளிம்புகள் தெளிவாக இல்லை — contrast உள்ள பின்னணியில் வையுங்கள்.',
      moveIn: 'கொஞ்சம் அருகில் காட்டுங்க — edges தெளிவாக தெரியணும்.',
      good: 'நல்ல alignment! விளிம்புகள் தெளிவாக தெரிகின்றன ✅',
      great: 'Perfect Edge Lock! போட்டோ எடுக்கலாம் / அடுத்த மடிப்பு செய்யுங்க 🟢'
    },
    en: {
      dark: 'Lighting is too low — move to a brighter spot.',
      flat: 'Edges are weak — place the item on a contrasting background.',
      moveIn: 'Move slightly closer so the edges fill the guide frame.',
      good: 'Good alignment! Edges detected clearly ✅',
      great: 'Perfect Edge Lock! Ready to capture / proceed to next fold 🟢'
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

  /**
   * Analyze a canvas/video frame using fast grayscale Sobel edge magnitude
   * on a downscaled 160×120 buffer for 60fps-friendly mobile performance.
   */
  function analyzeFrame(sourceEl) {
    if (!sourceEl) return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };
    const w = 160;
    const h = 120;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const ctx = off.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };

    try {
      ctx.drawImage(sourceEl, 0, 0, w, h);
    } catch (_) {
      return { ok: false, score: 0, status: 'red', tip: COPY[getLang()].flat };
    }

    const img = ctx.getImageData(0, 0, w, h).data;
    const gray = new Float32Array(w * h);
    let lumSum = 0;

    for (let i = 0; i < w * h; i++) {
      const idx = i * 4;
      const g = 0.299 * img[idx] + 0.587 * img[idx + 1] + 0.114 * img[idx + 2];
      gray[i] = g;
      lumSum += g;
    }

    const avgLum = lumSum / (w * h);
    let strongEdges = 0;
    let centerEdges = 0;
    let totalCenter = 0;

    const x0 = Math.floor(w * 0.18);
    const x1 = Math.floor(w * 0.82);
    const y0 = Math.floor(h * 0.18);
    const y1 = Math.floor(h * 0.82);

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const gx =
          -gray[i - w - 1] + gray[i - w + 1] +
          -2 * gray[i - 1] + 2 * gray[i + 1] +
          -gray[i + w - 1] + gray[i + w + 1];
        const gy =
          -gray[i - w - 1] - 2 * gray[i - w] - gray[i - w + 1] +
          gray[i + w - 1] + 2 * gray[i + w] + gray[i + w + 1];
        const mag = Math.sqrt(gx * gx + gy * gy);
        const inCenter = x >= x0 && x <= x1 && y >= y0 && y <= y1;
        if (inCenter) totalCenter++;
        if (mag > 85) {
          strongEdges++;
          if (inCenter) centerEdges++;
        }
      }
    }

    const centerDensity = totalCenter ? centerEdges / totalCenter : 0;
    const edgeScore = Math.min(100, Math.round(centerDensity * 480));
    const c = COPY[getLang()];

    if (avgLum < 42) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'red', tip: c.dark };
    }
    if (edgeScore < 18) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'red', tip: c.flat };
    }
    if (edgeScore < 42) {
      return { ok: false, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'amber', tip: c.moveIn };
    }
    if (edgeScore < 68) {
      return { ok: true, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'green', tip: c.good };
    }
    return { ok: true, score: edgeScore, avgLum: Math.round(avgLum), strongEdges, status: 'green', tip: c.great };
  }

  /**
   * Draw a crisp translucent alignment box + corner markers over a live camera canvas.
   */
  function drawGuideOverlay(canvasEl, result, labelText) {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    const w = canvasEl.width;
    const h = canvasEl.height;
    ctx.clearRect(0, 0, w, h);

    const color = result.status === 'green'
      ? '#22C55E'
      : result.status === 'amber'
        ? '#F59E0B'
        : '#EF4444';

    const px = Math.round(w * 0.14);
    const py = Math.round(h * 0.14);
    const bw = w - px * 2;
    const bh = h - py * 2;
    const corner = Math.max(18, Math.round(Math.min(bw, bh) * 0.14));

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(px, py, bw, bh);
    ctx.setLineDash([]);

    // Solid corner brackets
    ctx.lineWidth = 5;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(px, py + corner); ctx.lineTo(px, py); ctx.lineTo(px + corner, py);
    // Top-right
    ctx.moveTo(px + bw - corner, py); ctx.lineTo(px + bw, py); ctx.lineTo(px + bw, py + corner);
    // Bottom-left
    ctx.moveTo(px, py + bh - corner); ctx.lineTo(px, py + bh); ctx.lineTo(px + corner, py + bh);
    // Bottom-right
    ctx.moveTo(px + bw - corner, py + bh); ctx.lineTo(px + bw, py + bh); ctx.lineTo(px + bw, py + bh - corner);
    ctx.stroke();

    // Small status pill at top
    const text = labelText || `Edge Match: ${result.score}%`;
    ctx.font = 'bold 13px system-ui, sans-serif';
    const tw = ctx.measureText(text).width + 18;
    const bx = Math.round((w - tw) / 2);
    const by = Math.max(10, py - 30);
    ctx.fillStyle = 'rgba(12, 20, 17, 0.78)';
    ctx.fillRect(bx, by, tw, 24);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, by + 12);
  }

  function stopLiveGuide() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (activeCanvas) {
      const ctx = activeCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);
    }
    activeVideo = null;
    activeCanvas = null;
  }

  function startLiveGuide(videoEl, canvasEl, onResult) {
    stopLiveGuide();
    if (!videoEl || !canvasEl) return;
    activeVideo = videoEl;
    activeCanvas = canvasEl;
    let lastTick = 0;

    function tick(ts) {
      if (!activeVideo || !activeCanvas) return;
      if (ts - lastTick > 220 && activeVideo.readyState >= 2) {
        lastTick = ts;
        const r = analyzeFrame(activeVideo);
        drawGuideOverlay(activeCanvas, r);
        if (typeof onResult === 'function') onResult(r);
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  /**
   * Call the backend Multimodal Vision API when online; fall back cleanly to on-device edge score.
   */
  async function analyzeWithBackend(imageDataUrl, context = {}) {
    const base = (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      const res = await fetch(`${base}/api/vision/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageDataUrl,
          goal: context.goal || '',
          step: context.step || '',
          lang: getLang()
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.ok) return await res.json();
    } catch (_) {}
    return { ok: false, mode: 'offline-fallback', tip: COPY[getLang()].good };
  }

  window.SG_EDGE_GUIDE = {
    analyzeFrame,
    drawGuideOverlay,
    startLiveGuide,
    stopLiveGuide,
    analyzeWithBackend
  };
})();


;
/* === support-center.js === */
/* ScrapGenius — Complaints & Feedback Centre with Audit & Rate Limits (v73)
 * Works seamlessly in BOTH:
 *   - User App (index.html): floating "💬 Help" button + Ticket form + Status tracker
 *   - Developer Console (developer.html): KPI Dashboard + Reply + Status controls + Audit trail
 * Anti-spam limits: max 3 tickets/day + 10-minute cooldown per user/device.
 */
(function () {
  'use strict';

  const KEY = 'sg_support_tickets_v1';
  const AUDIT_KEY = 'sg_support_audit_v1';
  const MAX_PER_DAY = 3;
  const COOLDOWN_MS = 10 * 60 * 1000;

  const CATEGORIES = [
    { id: 'payment', label: 'Payment / Escrow', urgent: true },
    { id: 'delivery', label: 'Delivery / Parcel', urgent: true },
    { id: 'audit', label: 'Photo Audit Issue', urgent: false },
    { id: 'bug', label: 'Bug / Error', urgent: false },
    { id: 'feedback', label: 'Idea / Feedback', urgent: false },
    { id: 'report', label: 'Report User', urgent: true }
  ];

  const STATUSES = ['OPEN', 'IN_REVIEW', 'RESOLVED', 'CLOSED'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadTickets() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (_) { return []; }
  }

  function saveTickets(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (_) {}
  }

  function appendAudit(event, ticketId, detail) {
    const logs = (() => { try { return JSON.parse(localStorage.getItem(AUDIT_KEY) || '[]'); } catch (_) { return []; } })();
    logs.unshift({ ts: new Date().toISOString(), event, ticketId, detail });
    try { localStorage.setItem(AUDIT_KEY, JSON.stringify(logs.slice(0, 200))); } catch (_) {}
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog('SUPPORT_' + event, `${ticketId}: ${detail}`, ticketId);
      }
    } catch (_) {}
  }

  function checkLimits() {
    const list = loadTickets();
    const today = new Date().toISOString().slice(0, 10);
    const todayCount = list.filter((t) => String(t.createdAt || '').slice(0, 10) === today).length;
    if (todayCount >= MAX_PER_DAY) {
      return { ok: false, error: `Daily limit reached (${MAX_PER_DAY}/${MAX_PER_DAY} tickets today). Please try tomorrow.` };
    }
    const latest = list[0];
    if (latest && latest.createdAt) {
      const elapsed = Date.now() - new Date(latest.createdAt).getTime();
      if (elapsed < COOLDOWN_MS) {
        const mins = Math.ceil((COOLDOWN_MS - elapsed) / 60000);
        return { ok: false, error: `Please wait ${mins} min before submitting another ticket.` };
      }
    }
    return { ok: true, remaining: MAX_PER_DAY - todayCount };
  }

  function submitTicket({ category, message, refId = '' }) {
    const lim = checkLimits();
    if (!lim.ok) return lim;
    const text = String(message || '').trim();
    if (text.length < 8) return { ok: false, error: 'Please write at least 8 characters describing your issue/idea.' };
    const cat = CATEGORIES.find((c) => c.id === category) || CATEGORIES[4];
    const id = 'TKT-' + Date.now().toString(36).toUpperCase().slice(-6);
    const ticket = {
      id,
      category: cat.id,
      categoryLabel: cat.label,
      urgent: cat.urgent,
      message: text.slice(0, 600),
      refId: String(refId || '').slice(0, 40),
      status: 'OPEN',
      devReply: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const list = loadTickets();
    list.unshift(ticket);
    saveTickets(list);
    appendAudit('CREATED', id, `${cat.label} ticket created`);
    return { ok: true, ticket };
  }

  function updateTicket(ticketId, { status, devReply }) {
    const list = loadTickets();
    const t = list.find((x) => x.id === ticketId);
    if (!t) return { ok: false, error: 'Ticket not found.' };
    if (status && STATUSES.includes(status)) t.status = status;
    if (typeof devReply === 'string') t.devReply = devReply.slice(0, 400);
    t.updatedAt = new Date().toISOString();
    saveTickets(list);
    appendAudit('UPDATED', ticketId, `Status=${t.status}${devReply ? ' (Reply sent)' : ''}`);
    return { ok: true, ticket: t };
  }

  // ---------- USER SIDE UI ----------
  function openUserModal() {
    const old = document.getElementById('sgSupportBackdrop');
    if (old) old.remove();
    const lim = checkLimits();
    const list = loadTickets();
    const wrap = document.createElement('div');
    wrap.id = 'sgSupportBackdrop';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.65);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:88vh;overflow:auto;background:#FFFDF8;color:#1F2421;border-radius:20px;padding:18px;box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="font-size:1.1rem;color:#1B6B4A">💬 Help, Complaints & Feedback</strong>
          <button id="sgSupClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 10px;font-size:0.78rem;color:#475569">
          Limits: <strong>Max ${MAX_PER_DAY}/day</strong> • 10 min cooldown • ${lim.ok ? `${lim.remaining} left today` : lim.error}
        </p>
        <select id="sgSupCat" style="width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;background:#fff;font-size:0.88rem">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        </select>
        <input id="sgSupRef" type="text" placeholder="Order / Item ID (optional)" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.85rem" />
        <textarea id="sgSupMsg" rows="3" placeholder="Explain your issue or feedback clearly..." style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem"></textarea>
        <button id="sgSupSubmit" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;cursor:pointer">Submit Ticket</button>
        <div id="sgSupOut" style="font-size:0.8rem;color:#1B6B4A;margin:8px 0;min-height:16px"></div>
        <hr style="border:none;border-top:1px solid #E2E8F0;margin:10px 0"/>
        <strong style="font-size:0.88rem;color:#1E293B">Your Recent Tickets (${list.length})</strong>
        <div id="sgSupList" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          ${list.length ? list.slice(0, 8).map((t) => `
            <div style="padding:9px 10px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8;font-size:0.78rem">
              <div style="display:flex;justify-content:space-between;gap:6px"><strong>${esc(t.id)} • ${esc(t.categoryLabel)}</strong><span style="font-weight:700;color:#0F766E">${esc(t.status)}</span></div>
              <div style="color:#334155;margin-top:4px">${esc(t.message)}</div>
              ${t.devReply ? `<div style="margin-top:5px;padding:6px 8px;border-radius:8px;background:#ECFDF5;color:#065F46"><strong>Reply:</strong> ${esc(t.devReply)}</div>` : ''}
            </div>
          `).join('') : '<div style="font-size:0.78rem;color:#64748B">No tickets yet.</div>'}
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgSupClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgSupSubmit').addEventListener('click', () => {
      const r = submitTicket({
        category: document.getElementById('sgSupCat').value,
        refId: document.getElementById('sgSupRef').value,
        message: document.getElementById('sgSupMsg').value
      });
      const out = document.getElementById('sgSupOut');
      if (!r.ok) {
        out.style.color = '#DC2626';
        out.textContent = r.error;
        return;
      }
      out.style.color = '#1B6B4A';
      out.textContent = `✅ Submitted! Ticket ID: ${r.ticket.id}`;
      setTimeout(() => openUserModal(), 700);
    });
  }

  function mountUserFab() {
    if (document.getElementById('sgSupportFab')) return;
    const btn = document.createElement('button');
    btn.id = 'sgSupportFab';
    btn.type = 'button';
    btn.textContent = '💬 Help';
    btn.style.cssText = 'position:fixed;left:10px;bottom:72px;z-index:40;padding:7px 11px;border-radius:999px;background:#0F172A;color:#fff;border:2px solid #FFFDF8;font-size:0.72rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(15,23,42,0.28);';
    btn.addEventListener('click', openUserModal);
    document.body.appendChild(btn);
  }

  // ---------- DEVELOPER SIDE DASHBOARD ----------
  function mountDevDashboard() {
    if (document.getElementById('sgDevSupportPanel')) return;
    const host = document.getElementById('panel-audit') || document.querySelector('main') || document.body;
    const list = loadTickets();
    const openCnt = list.filter((t) => t.status === 'OPEN').length;
    const revCnt = list.filter((t) => t.status === 'IN_REVIEW').length;
    const resCnt = list.filter((t) => t.status === 'RESOLVED' || t.status === 'CLOSED').length;
    const urgCnt = list.filter((t) => t.urgent && t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;

    const panel = document.createElement('section');
    panel.id = 'sgDevSupportPanel';
    panel.style.cssText = 'margin:16px 0;padding:16px;border-radius:16px;background:#0f1d18;border:1px solid rgba(52,211,153,0.28);color:#ECFDF5;box-sizing:border-box;';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1rem">💬 Complaints & Feedback Centre (Audited)</strong>
        <span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;background:#065F46;color:#A7F3D0;font-weight:700">v73 LIVE</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px;text-align:center">
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#60A5FA">${openCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Open</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#FBBF24">${revCnt}</div><div style="font-size:0.68rem;color:#94A3B8">In Review</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#34D399">${resCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Resolved</div></div>
        <div style="background:#0b1511;padding:8px;border-radius:10px"><div style="font-size:1.1rem;font-weight:800;color:#F87171">${urgCnt}</div><div style="font-size:0.68rem;color:#94A3B8">Urgent</div></div>
      </div>
      <div id="sgDevTicketsBox" style="display:flex;flex-direction:column;gap:8px">
        ${list.length ? list.slice(0, 15).map((t) => `
          <div style="padding:10px;border-radius:12px;background:#12251e;border:1px solid ${t.urgent ? 'rgba(248,113,113,0.45)' : 'rgba(148,163,184,0.16)'};font-size:0.78rem">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px">
              <strong>${esc(t.id)} • ${esc(t.categoryLabel)} ${t.urgent ? '🚨' : ''}</strong>
              <select data-tkt-status="${esc(t.id)}" style="background:#09120e;color:#E2E8F0;border:1px solid #334155;border-radius:6px;padding:2px 6px;font-size:0.74rem">
                ${STATUSES.map((s) => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            <div style="color:#CBD5E1;margin-bottom:6px">${esc(t.message)}</div>
            <div style="display:flex;gap:6px">
              <input data-tkt-reply="${esc(t.id)}" type="text" value="${esc(t.devReply)}" placeholder="Write developer reply..." style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#09120e;color:#F8FAFC;font-size:0.76rem" />
              <button data-tkt-save="${esc(t.id)}" type="button" style="padding:6px 10px;border-radius:8px;border:none;background:#10B981;color:#052E16;font-weight:700;font-size:0.74rem;cursor:pointer">Save</button>
            </div>
          </div>
        `).join('') : '<div style="font-size:0.8rem;color:#94A3B8">No user complaints or feedback tickets yet.</div>'}
      </div>
    `;
    host.appendChild(panel);

    panel.querySelectorAll('button[data-tkt-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tkt-save');
        const st = panel.querySelector(`select[data-tkt-status="${id}"]`).value;
        const rep = panel.querySelector(`input[data-tkt-reply="${id}"]`).value;
        updateTicket(id, { status: st, devReply: rep });
        btn.textContent = 'Saved ✅';
        setTimeout(() => { btn.textContent = 'Save'; }, 1200);
      });
    });
  }

  window.SG_SUPPORT = {
    CATEGORIES,
    STATUSES,
    MAX_PER_DAY,
    checkLimits,
    submitTicket,
    updateTicket,
    loadTickets,
    openUserModal,
    mountDevDashboard
  };

  const isDevPage = /developer\.html/i.test(window.location.pathname || '');
  const init = () => (isDevPage ? mountDevDashboard() : mountUserFab());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 350));
  } else {
    setTimeout(init, 350);
  }
})();


;
/* === notifications.js === */
/* ScrapGenius — In-App Notification Center (v74)
 * Clean, calm 🔔 bell drawer uniting:
 *   - Developer Announcements (from SG_DEV_ADV)
 *   - Support Ticket Replies (from SG_SUPPORT)
 *   - Daily Eco Reminders
 * Unread count badge, Mark All Read, mobile-first.
 */
(function () {
  'use strict';

  const READ_KEY = 'sg_notify_read_v1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadRead() {
    try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch (_) { return new Set(); }
  }

  function saveRead(set) {
    try { localStorage.setItem(READ_KEY, JSON.stringify(Array.from(set).slice(-200))); } catch (_) {}
  }

  function collectItems() {
    const items = [];
    // 1. Support ticket replies
    try {
      const tickets = JSON.parse(localStorage.getItem('sg_support_tickets_v1') || '[]');
      for (const t of tickets) {
        if (t && t.devReply) {
          items.push({
            id: 'tkt-' + t.id + '-' + String(t.updatedAt || ''),
            icon: '💬',
            title: `Ticket ${t.id} Reply`,
            body: t.devReply,
            ts: t.updatedAt || t.createdAt
          });
        }
      }
    } catch (_) {}
    // 2. Developer announcements
    try {
      const anns = JSON.parse(localStorage.getItem('sg_dev_announcements_v1') || '[]');
      for (const a of anns.slice(0, 5)) {
        items.push({
          id: 'ann-' + String(a.ts || a.text),
          icon: '📣',
          title: `Announcement (${String(a.target || 'all').toUpperCase()})`,
          body: a.text || '',
          ts: a.ts
        });
      }
    } catch (_) {}
    // 3. Always-helpful eco welcome/reminder if empty
    if (!items.length) {
      items.push({
        id: 'welcome-tip-v74',
        icon: '🌱',
        title: 'ScrapGenius Tip',
        body: 'Snap 1 waste item today to unlock your DIY idea & daily Eco streak!',
        ts: new Date().toISOString()
      });
    }
    return items.slice(0, 20);
  }

  function getUnreadCount() {
    const read = loadRead();
    return collectItems().filter((i) => !read.has(i.id)).length;
  }

  function markAllRead() {
    const read = loadRead();
    collectItems().forEach((i) => read.add(i.id));
    saveRead(read);
    updateBadge();
  }

  function updateBadge() {
    const badge = document.getElementById('sgNotifyBadge');
    if (!badge) return;
    const n = getUnreadCount();
    badge.textContent = n > 9 ? '9+' : String(n);
    badge.hidden = n <= 0;
  }

  function openDrawer() {
    const old = document.getElementById('sgNotifyBackdrop');
    if (old) old.remove();
    const read = loadRead();
    const items = collectItems();
    const wrap = document.createElement('div');
    wrap.id = 'sgNotifyBackdrop';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.58);display:flex;align-items:flex-start;justify-content:center;padding:58px 14px 14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:400px;max-height:78vh;overflow:auto;background:#FFFDF8;color:#1F2421;border-radius:18px;padding:16px;box-sizing:border-box;box-shadow:0 18px 40px rgba(0,0,0,0.25)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">
          <strong style="font-size:1rem;color:#1B6B4A">🔔 Notifications</strong>
          <div style="display:flex;gap:6px">
            <button id="sgNotifyReadAll" type="button" style="border:1px solid #C9D3CE;background:#fff;color:#1B6B4A;border-radius:8px;padding:4px 9px;font-size:0.74rem;font-weight:700;cursor:pointer">Mark all read</button>
            <button id="sgNotifyClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:4px 9px;cursor:pointer">✕</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${items.map((it) => `
            <div style="padding:10px 11px;border-radius:12px;background:${read.has(it.id) ? '#F8FAFC' : '#ECFDF5'};border:1px solid ${read.has(it.id) ? '#E2E8F0' : 'rgba(27,107,74,0.25)'}">
              <div style="font-size:0.86rem;font-weight:700;color:#0F172A">${it.icon} ${esc(it.title)}</div>
              <div style="font-size:0.8rem;color:#475569;margin-top:3px;line-height:1.35">${esc(it.body)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgNotifyClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgNotifyReadAll').addEventListener('click', () => {
      markAllRead();
      openDrawer();
    });
  }

  function mountBell() {
    if (document.getElementById('sgNotifyBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'sgNotifyBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Notifications');
    btn.style.cssText = 'position:fixed;left:10px;bottom:112px;z-index:45;width:36px;height:36px;border-radius:999px;background:#FFFDF8;color:#1B6B4A;border:1px solid rgba(27,107,74,0.28);font-size:0.95rem;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.16);display:flex;align-items:center;justify-content:center;';
    btn.innerHTML = `🔔<span id="sgNotifyBadge" hidden style="position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#EF4444;color:#fff;font-size:0.65rem;font-weight:800;display:flex;align-items:center;justify-content:center;">0</span>`;
    btn.addEventListener('click', openDrawer);
    document.body.appendChild(btn);
    updateBadge();
  }

  window.SG_NOTIFY = { openDrawer, markAllRead, getUnreadCount, updateBadge };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountBell, 300));
  } else {
    setTimeout(mountBell, 300);
  }
})();


;
/* === genius-guide-bot.js === */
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
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = getLang() === 'tamil' ? 'ta-IN' : 'en-IN';
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function openModal(startTab) {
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


;
/* === community-hub.js === */
/* ScrapGenius — Secured Community Leadership Board, Teams & Experience Hub (v83)
 * Security Guards:
 *   1. Zero PII Leak (no email, phone, or exact address ever shown)
 *   2. Cloud-verified leaderboard via Render + Supabase (/api/sync/profiles)
 *   3. Rate limit: max 3 Experience/Help posts per day
 *   4. Link/scam filter (blocks external URLs & phishing shortcuts)
 *   5. 1-tap Report + Auto-Hide at 3+ reports (logs to SG_PAY_GUARD / audit)
 */
(function () {
  'use strict';

  const POSTS_KEY = 'sg_community_posts_v1';
  const TEAMS_KEY = 'sg_community_teams_v1';
  const MAX_POSTS_PER_DAY = 3;
  const AUTO_HIDE_REPORTS = 3;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function hasBlockedLink(text) {
    return /(https?:\/\/|www\.|bit\.ly|tinyurl\.|t\.me|wa\.me|telegram\.me)/i.test(String(text || ''));
  }

  function getRareEarthRank(lv) {
    if (lv >= 76) return { label: 'Diamond', color: '#0284C7' };
    if (lv >= 51) return { label: 'Platinum', color: '#475569' };
    if (lv >= 26) return { label: 'Ruby', color: '#DC2626' };
    if (lv >= 10) return { label: 'Emerald', color: '#059669' };
    return { label: 'Silver', color: '#64748B' };
  }

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function checkPostLimit() {
    const posts = loadJson(POSTS_KEY, []);
    const today = new Date().toISOString().slice(0, 10);
    const cnt = posts.filter((p) => String(p.createdAt || '').slice(0, 10) === today).length;
    if (cnt >= MAX_POSTS_PER_DAY) {
      return { ok: false, error: `Daily limit reached (${MAX_POSTS_PER_DAY}/${MAX_POSTS_PER_DAY} posts today).` };
    }
    return { ok: true, remaining: MAX_POSTS_PER_DAY - cnt };
  }

  function addExperiencePost({ author, tag, text }) {
    const lim = checkPostLimit();
    if (!lim.ok) return lim;
    const clean = String(text || '').trim();
    if (clean.length < 10) return { ok: false, error: 'Write at least 10 characters to share your tip.' };
    if (hasBlockedLink(clean)) {
      return { ok: false, error: 'External links are blocked for community safety.' };
    }
    const post = {
      id: 'CM-' + Date.now().toString(36).toUpperCase().slice(-6),
      author: String(author || 'Eco Maker').slice(0, 32),
      tag: String(tag || '# Eco Maker').slice(0, 28),
      text: clean.slice(0, 350),
      helpful: 0,
      reports: 0,
      hidden: false,
      createdAt: new Date().toISOString()
    };
    const posts = loadJson(POSTS_KEY, []);
    posts.unshift(post);
    saveJson(POSTS_KEY, posts.slice(0, 60));
    return { ok: true, post };
  }

  function reportPost(postId) {
    const posts = loadJson(POSTS_KEY, []);
    const p = posts.find((x) => x.id === postId);
    if (!p) return { ok: false };
    p.reports = (p.reports || 0) + 1;
    if (p.reports >= AUTO_HIDE_REPORTS) p.hidden = true;
    saveJson(POSTS_KEY, posts);
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog('COMMUNITY_REPORT', `${postId} reported (${p.reports}/${AUTO_HIDE_REPORTS})`, postId);
      }
    } catch (_) {}
    return { ok: true, hidden: p.hidden, reports: p.reports };
  }

  function voteHelpful(postId) {
    const posts = loadJson(POSTS_KEY, []);
    const p = posts.find((x) => x.id === postId);
    if (!p) return { ok: false };
    p.helpful = (p.helpful || 0) + 1;
    saveJson(POSTS_KEY, posts);
    return { ok: true, helpful: p.helpful };
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function checkDailyTaskGate() {
    try {
      if (localStorage.getItem('sg_daily_task_done_date') === todayStr()) return true;
      if (window.SG_GAME && typeof window.SG_GAME.getChallenge === 'function') {
        const ch = window.SG_GAME.getChallenge();
        if (ch && ch.claimed) return true;
      }
    } catch (_) {}
    return false;
  }

  function markDailyTaskDone() {
    try { localStorage.setItem('sg_daily_task_done_date', todayStr()); } catch (_) {}
  }

  function getCommunityStatus(t) {
    const wkPct = Math.round(((t.weeklyDone || 0) / Math.max(1, t.weeklyGoal || 10)) * 100);
    if (wkPct >= 60) return { label: '🟢 ACTIVE', color: '#059669', bg: '#ECFDF5', locked: false };
    if (wkPct >= 25) return { label: '🟡 AT RISK', color: '#B45309', bg: '#FFFBEB', locked: false };
    return { label: '🔴 PAUSED', color: '#DC2626', bg: '#FEF2F2', locked: true };
  }

  function getDefaultTeams() {
    return [
      { id: 'team-chennai', name: 'Chennai Green Squad', area: 'Chennai', lat: 13.0827, lng: 80.2707, radiusKm: 10, goal: 100, progress: 64, weeklyGoal: 10, weeklyDone: 7, monthlyGoal: 40, monthlyDone: 28, unit: 'bottles recycled' },
      { id: 'team-coimbatore', name: 'Coimbatore Eco Club', area: 'Coimbatore', lat: 11.0168, lng: 76.9558, radiusKm: 10, goal: 50, progress: 38, weeklyGoal: 8, weeklyDone: 3, monthlyGoal: 30, monthlyDone: 18, unit: 'clean-up drops' }
    ];
  }

  function mountCommunityHub() {
    const host = document.querySelector('main') || document.getElementById('view-live') || document.body;
    if (!host || document.getElementById('sgCommunityHub')) return;

    const teams = loadJson(TEAMS_KEY, getDefaultTeams());
    const sec = document.createElement('section');
    sec.id = 'sgCommunityHub';
    sec.style.cssText = 'display:none;margin:8px auto 96px;padding:16px;border-radius:18px;background:#FFFDF8;border:1px solid rgba(27,107,74,0.22);color:#1F2421;box-sizing:border-box;width:100%;max-width:720px;';
    sec.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1.05rem;color:#1B6B4A">🛡️ Eco Community Hub</strong>
      </div>
      <div id="sgChTabsBar" style="display:flex;gap:6px;margin-bottom:12px;overflow-x:auto;-webkit-overflow-scrolling:touch">
        <button data-ch-tab="board" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:none;background:#1B6B4A;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">🏆 Leaderboard</button>
        <button data-ch-tab="teams" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.78rem;font-weight:700;cursor:pointer">👥 Group Teams</button>
        <button data-ch-tab="share" type="button" style="flex-shrink:0;padding:7px 12px;border-radius:999px;border:1px solid #C9D3CE;background:#fff;color:#334155;font-size:0.78rem;font-weight:700;cursor:pointer">💬 Share Tips</button>
      </div>

      <div id="sgChSwipeArea" style="min-height:180px;touch-action:pan-y">
        <div id="sgChBoard" style="font-size:0.82rem;color:#334155">Loading top eco heroes…</div>

        <div id="sgChTeams" style="display:none;flex-direction:column;gap:10px">
          <div style="padding:10px 12px;border-radius:12px;background:#ECFDF5;border:1px solid rgba(27,107,74,0.22)">
            <strong style="display:block;font-size:0.84rem;color:#065F46;margin-bottom:6px">➕ Create New Eco Group</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
              <input id="sgGrpName" type="text" placeholder="Group name (e.g. Madurai Eco Club)" style="flex:1 1 160px;padding:7px 9px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.8rem" />
              <select id="sgGrpType" style="padding:7px;border-radius:8px;border:1px solid #A7F3D0;background:#fff;font-size:0.78rem">
                <option value="public">Public</option>
                <option value="private">Private (Code)</option>
              </select>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="sgGrpGoal" type="number" min="10" max="1000" value="50" style="width:90px;padding:7px 9px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.8rem" />
              <button id="sgGrpCreateBtn" type="button" style="flex:1;padding:7px 12px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">Create Group</button>
            </div>
            <div id="sgGrpMsg" style="font-size:0.74rem;color:#065F46;margin-top:5px"></div>
          </div>
          <div id="sgGrpList" style="display:flex;flex-direction:column;gap:8px"></div>
          <div id="sgGrpChatBox" style="display:none;position:fixed;inset:0;z-index:9990;flex-direction:column;background:#ECE5DD;box-sizing:border-box">
            <!-- WhatsApp-style Green Header -->
            <div style="background:#075E54;color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-shrink:0">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;cursor:pointer" id="sgGrpHeaderInfoBtn" title="Tap for Group Info & Members">
                <button id="sgGrpChatClose" type="button" style="border:none;background:transparent;color:#fff;font-size:1.25rem;cursor:pointer;padding:2px 6px">←</button>
                <div style="width:32px;height:32px;border-radius:999px;background:#128C7E;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0">🏛️</div>
                <div style="min-width:0">
                  <strong id="sgGrpChatTitle" style="display:block;font-size:0.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Group Center</strong>
                  <span id="sgGrpMembersStat" style="font-size:0.68rem;color:#D9FDD3">Tap for members &amp; info</span>
                </div>
              </div>
              <button id="sgGrpJoinLeave" type="button" style="flex-shrink:0;padding:4px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.45);background:rgba(255,255,255,0.15);color:#fff;font-size:0.72rem;font-weight:700;cursor:pointer">Leave</button>
            </div>
            <!-- Room Mode Tabs: Chat / Tasks / Calls -->
            <div style="display:flex;background:#064E46;color:#D9FDD3;flex-shrink:0">
              <button data-room-tab="chat" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid #25D366;background:transparent;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">💬 Chat</button>
              <button data-room-tab="tasks" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid transparent;background:transparent;color:#D9FDD3;font-size:0.78rem;font-weight:700;cursor:pointer">⏰ Tasks</button>
              <button data-room-tab="calls" type="button" style="flex:1;padding:8px 4px;border:none;border-bottom:3px solid transparent;background:transparent;color:#D9FDD3;font-size:0.78rem;font-weight:700;cursor:pointer">📞 Calls</button>
            </div>
            <!-- Compact Task Progress & Pinned Rules -->
            <div id="sgGrpMetaBar" style="background:#DCF8C6;padding:6px 12px;border-bottom:1px solid rgba(7,94,84,0.12);flex-shrink:0">
              <div style="display:flex;justify-content:space-between;font-size:0.68rem;color:#075E54;font-weight:700;margin-bottom:3px">
                <span>🎯 Task Progress</span><span id="sgGrpTaskLabel">0/50</span>
              </div>
              <div style="height:5px;border-radius:999px;background:rgba(7,94,84,0.18);overflow:hidden">
                <div id="sgGrpTaskBar" style="height:100%;width:0%;background:#128C7E"></div>
              </div>
              <div id="sgGrpMembersList" style="font-size:0.66rem;color:#115E59;margin-top:4px"></div>
            </div>
            <div style="background:#FFF8C5;color:#78350F;padding:5px 12px;font-size:0.66rem;border-bottom:1px solid rgba(217,119,6,0.2);font-weight:600;flex-shrink:0">
              📌 Rules: 1 Task/Day to chat • No links/spam • 3 Reports = Auto-Hide
            </div>

            <!-- PANE 1: CHAT -->
            <div id="sgRoomChatPane" style="display:flex;flex-direction:column;flex:1;min-height:0">
              <div id="sgGrpChatMsgs" style="display:flex;flex-direction:column;gap:8px;flex:1;overflow-y:auto;padding:12px 10px;background:#ECE5DD"></div>
              <div style="display:flex;gap:5px;align-items:center;padding:8px 10px;background:#F0F2F5;flex-shrink:0">
                <label for="sgGrpPhotoInput" title="Share Photo" style="width:36px;height:36px;border-radius:999px;background:#fff;border:1px solid #CBD5E1;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.95rem;flex-shrink:0">📷</label>
                <input id="sgGrpPhotoInput" type="file" accept="image/*" style="display:none" />
                <button id="sgGrpJokeBtn" type="button" title="Drop a Fun Joke" style="width:36px;height:36px;border-radius:999px;background:#FFFBEB;border:1px solid #FCD34D;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.95rem;flex-shrink:0">🤣</button>
                <input id="sgGrpChatInput" type="text" placeholder="Message (safe • no links)..." style="flex:1;padding:10px 14px;border-radius:999px;border:none;background:#fff;font-size:0.86rem;outline:none;box-shadow:0 1px 2px rgba(0,0,0,0.08)" />
                <button id="sgGrpChatSend" type="button" aria-label="Send" style="width:38px;height:38px;border-radius:999px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:1rem;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center">➤</button>
              </div>
              <div id="sgGrpChatErr" style="font-size:0.72rem;color:#DC2626;padding:0 12px 6px;background:#F0F2F5;flex-shrink:0"></div>
            </div>

            <!-- PANE 2: TASK REMINDERS & ASSIGNMENTS -->
            <div id="sgRoomTasksPane" style="display:none;flex-direction:column;gap:10px;flex:1;overflow-y:auto;padding:12px;background:#F8FAFC">
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px">
                <strong style="display:block;font-size:0.84rem;color:#075E54;margin-bottom:6px">⏰ Set Task Reminder &amp; Assignment</strong>
                <input id="sgTaskTitle" type="text" placeholder="Task (e.g. Bring 5 bags / Clean park)" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.82rem" />
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                  <input id="sgTaskAssignee" type="text" placeholder="Assign to (member)" style="flex:1;min-width:120px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
                  <input id="sgTaskDue" type="datetime-local" style="flex:1;min-width:140px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.78rem" />
                </div>
                <button id="sgTaskAddBtn" type="button" style="width:100%;padding:8px;border-radius:8px;border:none;background:#075E54;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">➕ Add Task &amp; Reminder</button>
              </div>
              <div id="sgTaskListBox" style="display:flex;flex-direction:column;gap:7px"></div>
            </div>

            <!-- PANE 3: CONFERENCE CALL PLANNER -->
            <div id="sgRoomCallsPane" style="display:none;flex-direction:column;gap:10px;flex:1;overflow-y:auto;padding:12px;background:#F8FAFC">
              <div style="background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:10px">
                <strong style="display:block;font-size:0.84rem;color:#075E54;margin-bottom:6px">📞 Plan Group Conference Call (Free)</strong>
                <input id="sgCallTopic" type="text" placeholder="Topic (e.g. Sunday Clean-Up Plan)" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.82rem" />
                <input id="sgCallTime" type="datetime-local" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.8rem" />
                <input id="sgCallMeetLink" type="url" placeholder="Google Meet link (https://meet.google.com/...)" style="width:100%;box-sizing:border-box;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;margin-bottom:6px;font-size:0.78rem" />
                <button id="sgCallAddBtn" type="button" style="width:100%;padding:8px;border-radius:8px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer">📅 Schedule Call</button>
              </div>
              <div id="sgCallListBox" style="display:flex;flex-direction:column;gap:8px"></div>
            </div>
          </div>
        </div>

        <div id="sgChShare" style="display:none;flex-direction:column;gap:8px">
          <div style="font-size:0.74rem;color:#475569">Max 3 posts/day • No external links • Auto-hide after 3 reports.</div>
          <textarea id="sgChText" rows="2" placeholder="Share a DIY tip or eco experience..." style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #C9D3CE;font-size:0.84rem"></textarea>
          <button id="sgChPostBtn" type="button" style="align-self:flex-start;padding:8px 14px;border-radius:10px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">Post Tip</button>
          <div id="sgChMsg" style="font-size:0.76rem;color:#0F766E"></div>
          <div id="sgChPostsList" style="display:flex;flex-direction:column;gap:7px"></div>
        </div>
      </div>
    `;
    host.prepend(sec);

    const pBoard = document.getElementById('sgChBoard');
    const pTeams = document.getElementById('sgChTeams');
    const pShare = document.getElementById('sgChShare');
    const tabOrder = ['board', 'teams', 'share'];
    let currentTab = 'board';

    const renderPosts = () => {
      const box = document.getElementById('sgChPostsList');
      if (!box) return;
      const visible = loadJson(POSTS_KEY, []).filter((p) => !p.hidden).slice(0, 10);
      box.innerHTML = visible.length ? visible.map((p) => `
        <div style="padding:9px 10px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;font-size:0.78rem">
          <div style="font-weight:700;color:#0F172A">${esc(p.author)} <span style="font-size:0.68rem;color:#64748B">• ${esc(p.tag)}</span></div>
          <div style="margin:4px 0;color:#334155">${esc(p.text)}</div>
          <div style="display:flex;gap:8px">
            <button data-help="${esc(p.id)}" type="button" style="padding:3px 8px;border-radius:6px;border:1px solid #CBD5E1;background:#fff;font-size:0.72rem;cursor:pointer">👏 Helpful (${p.helpful || 0})</button>
            <button data-rep="${esc(p.id)}" type="button" style="padding:3px 8px;border-radius:6px;border:1px solid #FECACA;background:#FEF2F2;color:#DC2626;font-size:0.72rem;cursor:pointer">🚩 Report</button>
          </div>
        </div>
      `).join('') : '<div style="font-size:0.78rem;color:#64748B">No tips shared yet — be the first!</div>';
      box.querySelectorAll('button[data-help]').forEach((b) => b.addEventListener('click', () => { voteHelpful(b.getAttribute('data-help')); renderPosts(); }));
      box.querySelectorAll('button[data-rep]').forEach((b) => b.addEventListener('click', () => {
        const r = reportPost(b.getAttribute('data-rep'));
        document.getElementById('sgChMsg').textContent = r.hidden ? '🛡️ Post hidden for review.' : '🚩 Reported for safety review.';
        renderPosts();
      }));
    };

    const loadLeaderboard = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/sync/profiles`);
        const json = await res.json();
        const list = (json && json.profiles) || [];
        if (list.length) {
          pBoard.innerHTML = list.slice(0, 10).map((u, idx) => {
            const rk = getRareEarthRank(u.level || 1);
            return `<div style="display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;background:#F4F7F4;margin-bottom:6px"><span><strong>#${idx + 1}</strong> ${esc(u.name)} • Lv.${u.level}</span><span style="font-weight:700;color:${rk.color}">${rk.label} • ${u.score} pts</span></div>`;
          }).join('');
          return;
        }
      } catch (_) {}
      pBoard.innerHTML = '<div style="padding:12px;border-radius:12px;background:#F4F7F4;font-size:0.82rem;color:#475569">Complete real tasks to earn points and appear in the Top Eco Heroes list here! 🏆</div>';
    };

    const switchChTab = (t) => {
      currentTab = t;
      pBoard.style.display = t === 'board' ? 'block' : 'none';
      pTeams.style.display = t === 'teams' ? 'flex' : 'none';
      pShare.style.display = t === 'share' ? 'flex' : 'none';
      sec.querySelectorAll('button[data-ch-tab]').forEach((b) => {
        const on = b.getAttribute('data-ch-tab') === t;
        b.style.background = on ? '#1B6B4A' : '#fff';
        b.style.color = on ? '#fff' : '#334155';
        b.style.border = on ? 'none' : '1px solid #C9D3CE';
      });
      if (t === 'share') renderPosts();
    };

    sec.querySelectorAll('button[data-ch-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchChTab(btn.getAttribute('data-ch-tab')));
    });

    // Left/Right touch swipe between Leaderboard <-> Teams <-> Share Tips
    const swipeArea = document.getElementById('sgChSwipeArea');
    let touchStartX = 0;
    let touchStartY = 0;
    swipeArea.addEventListener('touchstart', (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      touchStartX = t.screenX;
      touchStartY = t.screenY;
    }, { passive: true });
    swipeArea.addEventListener('touchend', (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.screenX - touchStartX;
      const dy = t.screenY - touchStartY;
      if (Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx)) return;
      const idx = tabOrder.indexOf(currentTab);
      if (dx < 0 && idx < tabOrder.length - 1) switchChTab(tabOrder[idx + 1]);
      if (dx > 0 && idx > 0) switchChTab(tabOrder[idx - 1]);
    }, { passive: true });

    document.getElementById('sgChPostBtn').addEventListener('click', () => {
      const text = document.getElementById('sgChText').value;
      const r = addExperiencePost({ author: 'Eco Maker', tag: '# Eco Hero', text });
      const msg = document.getElementById('sgChMsg');
      if (!r.ok) { msg.style.color = '#DC2626'; msg.textContent = r.error; return; }
      msg.style.color = '#059669';
      msg.textContent = '✅ Tip shared safely!';
      document.getElementById('sgChText').value = '';
      renderPosts();
    });

    const renderGroups = () => {
      const box = document.getElementById('sgGrpList');
      if (!box) return;
      const list = loadJson(TEAMS_KEY, getDefaultTeams());
      const unlockedToday = checkDailyTaskGate();
      const gateHtml = unlockedToday
        ? `<div style="padding:8px 11px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:0.78rem;font-weight:700">🔓 Today’s Task Done — Group Chat Unlocked!</div>`
        : `<div style="padding:8px 11px;border-radius:10px;background:#FFFBEB;border:1px solid #FCD34D;color:#92400E;font-size:0.78rem;font-weight:700">🔒 Complete 1 task today to unlock chat (View Only mode)</div>`;
      box.innerHTML = gateHtml + list.map((t) => {
        const pct = Math.min(100, Math.round(((t.progress || 0) / Math.max(1, t.goal || 50)) * 100));
        const st = getCommunityStatus(t);
        const canChat = unlockedToday && !st.locked;
        return `
          <div style="padding:11px 12px;border-radius:12px;background:#F4F7F4;border:1px solid #D1E2D8">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:0.86rem;font-weight:700;color:#1B4D36">
              <span>👥 ${esc(t.name)} ${t.type === 'private' ? '🔒' : ''}</span>
              <span style="font-size:0.68rem;padding:2px 7px;border-radius:999px;background:${st.bg};color:${st.color}">${st.label}</span>
            </div>
            <div style="height:7px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:6px 0">
              <div style="height:100%;width:${pct}%;background:#1B6B4A"></div>
            </div>
            <div style="font-size:0.71rem;color:#475569;margin-bottom:6px">
              Weekly: <strong>${t.weeklyDone || 0}/${t.weeklyGoal || 10}</strong> • Monthly: <strong>${t.monthlyDone || 0}/${t.monthlyGoal || 40}</strong> • 📍 ${esc(t.area || 'Local')} (${t.radiusKm || 10}km)
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span style="font-size:0.72rem;color:#475569">${pct}% • ${esc(t.unit || 'eco tasks')}${t.code ? ' • Code: ' + esc(t.code) : ''}</span>
              <button data-open-grp="${esc(t.id)}" type="button" style="padding:4px 10px;border-radius:8px;border:none;background:${canChat ? '#0F766E' : '#64748B'};color:#fff;font-size:0.74rem;font-weight:700;cursor:pointer">${canChat ? '💬 Open Chat' : '👁️ View Only'}</button>
            </div>
          </div>
        `;
      }).join('');
      box.querySelectorAll('button[data-open-grp]').forEach((b) => {
        b.addEventListener('click', () => openGroupChat(b.getAttribute('data-open-grp')));
      });
    };

    let activeGrpId = null;
    const addSystemMsg = (grpId, text) => {
      if (!grpId) return;
      const all = loadJson('sg_grp_msgs_' + grpId, []);
      all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text, ts: new Date().toISOString() });
      saveJson('sg_grp_msgs_' + grpId, all.slice(-60));
    };

    const renderChatMsgs = () => {
      const box = document.getElementById('sgGrpChatMsgs');
      if (!box || !activeGrpId) return;
      const msgs = loadJson('sg_grp_msgs_' + activeGrpId, []).filter((m) => !m.hidden);
      box.innerHTML = msgs.length ? msgs.map((m) => {
        if (m.system) {
          return `<div style="align-self:center;background:#E2F0EB;color:#075E54;padding:4px 10px;border-radius:999px;font-size:0.68rem;font-weight:600;text-align:center">${esc(m.text)}</div>`;
        }
        const isMe = m.author === 'Eco Hero' || m.author === 'You (Leader)';
        const tLabel = m.ts ? new Date(m.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        const reacts = m.reacts || {};
        return `
        <div style="align-self:${isMe ? 'flex-end' : 'flex-start'};max-width:84%;padding:7px 10px 6px;border-radius:${isMe ? '12px 2px 12px 12px' : '2px 12px 12px 12px'};background:${isMe ? '#DCF8C6' : '#FFFFFF'};box-shadow:0 1px 2px rgba(0,0,0,0.12);font-size:0.82rem;color:#111827">
          ${!isMe ? `<div style="font-size:0.68rem;font-weight:700;color:#075E54;margin-bottom:2px">${esc(m.author)}</div>` : ''}
          <div>${esc(m.text || '')}</div>
          ${m.img ? `<img src="${m.img}" alt="Shared eco photo" style="display:block;max-width:100%;max-height:170px;border-radius:8px;margin-top:5px" />` : ''}
          <div style="margin-top:4px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
            <div style="display:flex;gap:4px">
              ${['👍', '♻️', '🤣'].map((em) => `<button data-react="${esc(m.id)}|${em}" type="button" style="border:1px solid rgba(0,0,0,0.08);background:rgba(255,255,255,0.7);border-radius:999px;padding:1px 5px;font-size:0.65rem;cursor:pointer">${em}${reacts[em] ? ' ' + reacts[em] : ''}</button>`).join('')}
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-size:0.63rem;color:#667781">
              <span>${esc(tLabel)}${isMe ? ' ✓✓' : ''}</span>
              ${isMe ? `<button data-mdel="${esc(m.id)}" type="button" style="border:none;background:transparent;color:#64748B;font-size:0.64rem;cursor:pointer;padding:0">🗑️</button>` : ''}
              <button data-mrep="${esc(m.id)}" type="button" style="border:none;background:transparent;color:#DC2626;font-size:0.64rem;cursor:pointer;padding:0">🚩</button>
            </div>
          </div>
        </div>
      `;
      }).join('') : '<div style="align-self:center;background:rgba(255,255,255,0.85);padding:5px 12px;border-radius:999px;font-size:0.74rem;color:#475569">No messages yet — say hi or drop a joke 🤣!</div>';
      box.querySelectorAll('button[data-react]').forEach((b) => {
        b.addEventListener('click', () => {
          const [id, em] = b.getAttribute('data-react').split('|');
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
          const hit = all.find((x) => x.id === id);
          if (hit) {
            hit.reacts = hit.reacts || {};
            hit.reacts[em] = (hit.reacts[em] || 0) + 1;
            saveJson('sg_grp_msgs_' + activeGrpId, all);
            renderChatMsgs();
          }
        });
      });
      box.querySelectorAll('button[data-mdel]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []).filter((x) => x.id !== b.getAttribute('data-mdel'));
          saveJson('sg_grp_msgs_' + activeGrpId, all);
          renderChatMsgs();
        });
      });
      box.querySelectorAll('button[data-mrep]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-mrep'));
          if (hit) {
            hit.reports = (hit.reports || 0) + 1;
            if (hit.reports >= AUTO_HIDE_REPORTS) {
              hit.hidden = true;
              all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text: '🛡️ Message auto-hidden after 3 reports', ts: new Date().toISOString() });
            } else {
              all.push({ id: 'SYS-' + Date.now().toString(36), system: true, text: `🚩 Message reported (${hit.reports}/${AUTO_HIDE_REPORTS})`, ts: new Date().toISOString() });
            }
            saveJson('sg_grp_msgs_' + activeGrpId, all);
            renderChatMsgs();
          }
        });
      });
      box.scrollTop = box.scrollHeight;
    };

    const getMemberState = (grpId) => loadJson('sg_grp_members_' + grpId, { active: ['You (Leader)'], left: [] });

    const renderGroupMeta = () => {
      if (!activeGrpId) return;
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === activeGrpId);
      if (!grp) return;
      const mem = getMemberState(activeGrpId);
      const isIn = mem.active.includes('You (Leader)');
      const pct = Math.min(100, Math.round(((grp.progress || 0) / Math.max(1, grp.goal || 50)) * 100));
      document.getElementById('sgGrpMembersStat').textContent = `🟢 Active: ${mem.active.length} • 🚪 Left: ${mem.left.length}`;
      const jb = document.getElementById('sgGrpJoinLeave');
      jb.textContent = isIn ? 'Leave' : 'Join';
      jb.style.background = isIn ? 'rgba(220,38,38,0.85)' : '#10B981';
      document.getElementById('sgGrpTaskLabel').textContent = `${grp.progress || 0}/${grp.goal || 50} (${pct}%)`;
      document.getElementById('sgGrpTaskBar').style.width = `${pct}%`;
      document.getElementById('sgGrpMembersList').innerHTML = `<strong>Members:</strong> ${mem.active.map((n) => esc(n)).join(', ') || 'None'}${mem.left.length ? ` <span style="color:#64748B">• Left: ${mem.left.map((n) => esc(n)).join(', ')}</span>` : ''}`;
    };

    const switchRoomTab = (t) => {
      const c = document.getElementById('sgRoomChatPane');
      const k = document.getElementById('sgRoomTasksPane');
      const p = document.getElementById('sgRoomCallsPane');
      if (c) c.style.display = t === 'chat' ? 'flex' : 'none';
      if (k) k.style.display = t === 'tasks' ? 'flex' : 'none';
      if (p) p.style.display = t === 'calls' ? 'flex' : 'none';
      document.querySelectorAll('button[data-room-tab]').forEach((b) => {
        const on = b.getAttribute('data-room-tab') === t;
        b.style.borderBottomColor = on ? '#25D366' : 'transparent';
        b.style.color = on ? '#fff' : '#D9FDD3';
      });
    };
    document.querySelectorAll('button[data-room-tab]').forEach((b) => {
      b.addEventListener('click', () => switchRoomTab(b.getAttribute('data-room-tab')));
    });

    const renderGroupTasks = () => {
      const box = document.getElementById('sgTaskListBox');
      if (!box || !activeGrpId) return;
      const items = loadJson('sg_grp_tasks_' + activeGrpId, []);
      box.innerHTML = items.length ? items.map((it) => `
        <div style="background:#fff;border:1px solid ${it.done ? '#A7F3D0' : '#CBD5E1'};border-radius:10px;padding:9px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div style="min-width:0">
            <div style="font-size:0.82rem;font-weight:700;color:${it.done ? '#059669' : '#0F172A'};text-decoration:${it.done ? 'line-through' : 'none'}">${esc(it.title)}</div>
            <div style="font-size:0.7rem;color:#64748B">👤 ${esc(it.assignee || 'Everyone')}${it.due ? ' • ⏰ ' + esc(it.due.replace('T', ' ')) : ''}</div>
          </div>
          <button data-tdone="${esc(it.id)}" type="button" style="flex-shrink:0;padding:4px 9px;border-radius:8px;border:none;background:${it.done ? '#10B981' : '#075E54'};color:#fff;font-size:0.72rem;font-weight:700;cursor:pointer">${it.done ? '✅ Done' : 'Mark Done'}</button>
        </div>
      `).join('') : '<div style="font-size:0.78rem;color:#64748B;text-align:center;padding:10px">No tasks assigned yet — add one above!</div>';
      box.querySelectorAll('button[data-tdone]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-tdone');
          const all = loadJson('sg_grp_tasks_' + activeGrpId, []);
          const hit = all.find((x) => x.id === id);
          if (hit) {
            hit.done = !hit.done;
            saveJson('sg_grp_tasks_' + activeGrpId, all);
            if (hit.done) addSystemMsg(activeGrpId, `📋 Task done: ${hit.title} (${hit.assignee || 'Team'})`);
            renderGroupTasks();
            renderChatMsgs();
          }
        });
      });
    };

    const renderGroupCalls = () => {
      const box = document.getElementById('sgCallListBox');
      if (!box || !activeGrpId) return;
      const items = loadJson('sg_grp_calls_' + activeGrpId, []);
      box.innerHTML = items.length ? items.map((c) => {
        const safeMeet = (c.meetLink && /^https:\/\/meet\.google\.com\//i.test(c.meetLink))
          ? c.meetLink
          : 'https://meet.google.com/new';
        return `
        <div style="background:#fff;border:1px solid #CBD5E1;border-radius:10px;padding:10px">
          <div style="font-size:0.84rem;font-weight:700;color:#0F172A">📞 ${esc(c.topic)}</div>
          <div style="font-size:0.72rem;color:#64748B;margin:3px 0 7px">🗓️ ${esc(c.time ? c.time.replace('T', ' ') : 'TBD')} • ✅ Going: ${c.going || 1}${c.meetLink ? ' • 🔗 Link Ready' : ''}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button data-crsvp="${esc(c.id)}" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #0F766E;background:#ECFDF5;color:#065F46;font-size:0.74rem;font-weight:700;cursor:pointer">✅ Going</button>
            <a href="${esc(safeMeet)}" target="_blank" rel="noopener noreferrer" style="padding:5px 12px;border-radius:8px;background:#128C7E;color:#fff;font-size:0.74rem;font-weight:700;text-decoration:none">🎥 ${c.meetLink ? 'Join Google Meet' : 'Google Meet'}</a>
            <button data-cedit="${esc(c.id)}" type="button" style="padding:5px 9px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#334155;font-size:0.72rem;font-weight:600;cursor:pointer">✏️ Edit Link</button>
          </div>
        </div>
      `;
      }).join('') : '<div style="font-size:0.78rem;color:#64748B;text-align:center;padding:10px">No calls scheduled yet.</div>';
      box.querySelectorAll('button[data-crsvp]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_calls_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-crsvp'));
          if (hit) { hit.going = (hit.going || 1) + 1; saveJson('sg_grp_calls_' + activeGrpId, all); renderGroupCalls(); }
        });
      });
      box.querySelectorAll('button[data-cedit]').forEach((b) => {
        b.addEventListener('click', () => {
          const all = loadJson('sg_grp_calls_' + activeGrpId, []);
          const hit = all.find((x) => x.id === b.getAttribute('data-cedit'));
          if (!hit) return;
          const next = prompt('Paste Google Meet link (https://meet.google.com/...):', hit.meetLink || '');
          if (next === null) return;
          const trimmed = next.trim();
          if (trimmed && !/^https:\/\/meet\.google\.com\//i.test(trimmed)) {
            alert('Only https://meet.google.com/... links are allowed.');
            return;
          }
          hit.meetLink = trimmed;
          saveJson('sg_grp_calls_' + activeGrpId, all);
          addSystemMsg(activeGrpId, `🔗 Meeting link updated for: ${hit.topic}`);
          renderGroupCalls();
          renderChatMsgs();
        });
      });
    };

    document.getElementById('sgTaskAddBtn').addEventListener('click', () => {
      if (!activeGrpId) return;
      const title = String(document.getElementById('sgTaskTitle').value || '').trim();
      if (!title) return;
      const assignee = String(document.getElementById('sgTaskAssignee').value || '').trim() || 'Everyone';
      const due = document.getElementById('sgTaskDue').value || '';
      const all = loadJson('sg_grp_tasks_' + activeGrpId, []);
      all.unshift({ id: 'T-' + Date.now().toString(36), title: title.slice(0, 80), assignee: assignee.slice(0, 30), due, done: false });
      saveJson('sg_grp_tasks_' + activeGrpId, all.slice(0, 40));
      addSystemMsg(activeGrpId, `⏰ New Task: ${title.slice(0, 40)} → ${assignee}`);
      document.getElementById('sgTaskTitle').value = '';
      renderGroupTasks();
      renderChatMsgs();
    });

    document.getElementById('sgCallAddBtn').addEventListener('click', () => {
      if (!activeGrpId) return;
      const topic = String(document.getElementById('sgCallTopic').value || '').trim();
      if (!topic) return;
      const time = document.getElementById('sgCallTime').value || '';
      const rawLink = String((document.getElementById('sgCallMeetLink')?.value) || '').trim();
      const meetLink = /^https:\/\/meet\.google\.com\//i.test(rawLink) ? rawLink : '';
      const all = loadJson('sg_grp_calls_' + activeGrpId, []);
      all.unshift({ id: 'C-' + Date.now().toString(36), topic: topic.slice(0, 60), time, meetLink, room: activeGrpId + '-' + Date.now().toString(36).slice(-4), going: 1 });
      saveJson('sg_grp_calls_' + activeGrpId, all.slice(0, 20));
      addSystemMsg(activeGrpId, `📞 Call Planned: ${topic.slice(0, 40)}${meetLink ? ' (Meet link attached)' : ''}`);
      document.getElementById('sgCallTopic').value = '';
      if (document.getElementById('sgCallMeetLink')) document.getElementById('sgCallMeetLink').value = '';
      renderGroupCalls();
      renderChatMsgs();
    });

    const getCallHost = (grpId) => loadJson('sg_grp_call_host_' + grpId, { host: 'You (Leader)' });
    const setCallHost = (grpId, hostName) => {
      saveJson('sg_grp_call_host_' + grpId, { host: hostName, updatedAt: new Date().toISOString() });
      addSystemMsg(grpId, `👑 Admin assigned ${hostName} as Call Host`);
    };

    const openGroupInfoModal = () => {
      if (!activeGrpId) return;
      const old = document.getElementById('sgGrpInfoModal');
      if (old) old.remove();
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === activeGrpId);
      if (!grp) return;
      const mem = getMemberState(activeGrpId);
      const ch = getCallHost(activeGrpId);
      const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const avatars = ['🙂', '😊', '🧑', '👩', '🌱', '♻️'];
      const wrap = document.createElement('div');
      wrap.id = 'sgGrpInfoModal';
      wrap.style.cssText = 'position:fixed;inset:0;z-index:9995;background:rgba(0,0,0,0.65);display:flex;align-items:flex-end;justify-content:center;';
      wrap.innerHTML = `
        <div style="width:100%;max-width:520px;max-height:84vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <strong style="font-size:1.05rem;color:#075E54">🏛️ ${esc(grp.name)} — Info</strong>
            <button id="sgGrpInfoClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
          </div>
          <div style="padding:10px 12px;border-radius:12px;background:#ECFDF5;border:1px solid #A7F3D0;margin-bottom:10px;font-size:0.8rem">
            <div><strong>👑 Group Admin:</strong> You (Leader)</div>
            <div style="margin-top:4px"><strong>📞 Assigned Call Host (1 person):</strong> <span id="sgInfoHostLabel" style="color:#075E54;font-weight:700">${esc(ch.host)}</span></div>
            <div style="display:flex;gap:6px;margin-top:8px;align-items:center">
              <select id="sgInfoHostSelect" style="flex:1;padding:6px 8px;border-radius:8px;border:1px solid #A7F3D0;background:#fff;font-size:0.78rem">
                ${mem.active.map((n) => `<option value="${esc(n)}" ${n === ch.host ? 'selected' : ''}>${esc(n)}</option>`).join('')}
              </select>
              <button id="sgInfoHostSave" type="button" style="padding:6px 11px;border-radius:8px;border:none;background:#075E54;color:#fff;font-size:0.76rem;font-weight:700;cursor:pointer">Assign Host</button>
            </div>
          </div>
          <strong style="display:block;font-size:0.84rem;color:#059669;margin-bottom:6px">🟢 Active Members (${mem.active.length})</strong>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
            ${mem.active.map((n, i) => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#F4F7F4">
                <div style="width:34px;height:34px;border-radius:999px;background:#DCF8C6;display:flex;align-items:center;justify-content:center;font-size:1.1rem">${avatars[i % avatars.length]}</div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:0.84rem;font-weight:700">${esc(n)} ${n === 'You (Leader)' ? '<span style="font-size:0.65rem;color:#075E54">👑 Admin</span>' : ''} ${n === ch.host ? '<span style="font-size:0.65rem;color:#0284C7">📞 Call Host</span>' : ''}</div>
                  <div style="font-size:0.7rem;color:#64748B">Active • ${nowLabel}</div>
                </div>
              </div>
            `).join('') || '<div style="font-size:0.78rem;color:#64748B">No active members.</div>'}
          </div>
          <strong style="display:block;font-size:0.84rem;color:#DC2626;margin-bottom:6px">🚪 Left Members (${mem.left.length})</strong>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${mem.left.map((n) => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#FEF2F2">
                <div style="width:34px;height:34px;border-radius:999px;background:#FEE2E2;display:flex;align-items:center;justify-content:center;font-size:1.1rem">🫥</div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:0.84rem;font-weight:600;color:#475569">${esc(n)}</div>
                  <div style="font-size:0.7rem;color:#94A3B8">Left • ${nowLabel}</div>
                </div>
              </div>
            `).join('') || '<div style="font-size:0.76rem;color:#94A3B8">No one has left yet.</div>'}
          </div>
        </div>
      `;
      document.body.appendChild(wrap);
      document.getElementById('sgGrpInfoClose').addEventListener('click', () => wrap.remove());
      wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
      document.getElementById('sgInfoHostSave').addEventListener('click', () => {
        const chosen = document.getElementById('sgInfoHostSelect').value;
        if (!chosen) return;
        setCallHost(activeGrpId, chosen);
        document.getElementById('sgInfoHostLabel').textContent = chosen;
        renderChatMsgs();
        openGroupInfoModal();
      });
    };

    const hdrInfoBtn = document.getElementById('sgGrpHeaderInfoBtn');
    if (hdrInfoBtn) {
      hdrInfoBtn.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'sgGrpChatClose') return;
        openGroupInfoModal();
      });
    }

    const openGroupChat = (grpId) => {
      activeGrpId = grpId;
      const grp = loadJson(TEAMS_KEY, getDefaultTeams()).find((g) => g.id === grpId);
      const box = document.getElementById('sgGrpChatBox');
      if (!box || !grp) return;
      document.getElementById('sgGrpChatTitle').textContent = `🏛️ ${grp.name}`;
      box.style.display = 'flex';
      switchRoomTab('chat');
      renderGroupMeta();
      renderChatMsgs();
      renderGroupTasks();
      renderGroupCalls();
      // Pull any messages sent from other phones
      fetch(`${apiBase()}/api/groups/messages?groupId=${encodeURIComponent(grpId)}`)
        .then((r) => r.json())
        .then((json) => {
          const remote = (json && json.messages) || [];
          if (!remote.length || activeGrpId !== grpId) return;
          const local = loadJson('sg_grp_msgs_' + grpId, []);
          const ids = new Set(local.map((m) => m.id));
          let changed = false;
          for (const rm of remote) {
            if (rm && rm.id && !ids.has(rm.id)) {
              local.push(Object.assign({ reports: 0, hidden: false }, rm));
              ids.add(rm.id);
              changed = true;
            }
          }
          if (changed) { saveJson('sg_grp_msgs_' + grpId, local.slice(-60)); renderChatMsgs(); }
        })
        .catch(() => {});
    };

    document.getElementById('sgGrpJoinLeave').addEventListener('click', () => {
      if (!activeGrpId) return;
      const mem = getMemberState(activeGrpId);
      const me = 'You (Leader)';
      const idx = mem.active.indexOf(me);
      if (idx >= 0) {
        mem.active.splice(idx, 1);
        if (!mem.left.includes(me)) mem.left.push(me);
        addSystemMsg(activeGrpId, '🚪 You left the group');
      } else {
        mem.active.push(me);
        mem.left = mem.left.filter((x) => x !== me);
        addSystemMsg(activeGrpId, '🟢 You joined the group');
      }
      saveJson('sg_grp_members_' + activeGrpId, mem);
      renderGroupMeta();
      renderChatMsgs();
    });

    document.getElementById('sgGrpJokeBtn').addEventListener('click', async () => {
      if (!activeGrpId) return;
      const err = document.getElementById('sgGrpChatErr');
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to drop jokes.'; return; }
      err.textContent = '';
      let text = '🤣 Why did the plastic bottle go to school? To become a bright planter!';
      try {
        if (window.SG_FUN_ONLINE && typeof window.SG_FUN_ONLINE.fetchFreshJoke === 'function') {
          const j = await window.SG_FUN_ONLINE.fetchFreshJoke();
          if (j && j.setup && j.punchline) text = `🤣 ${j.setup} — ${j.punchline}`;
        }
      } catch (_) {}
      const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
      all.push({ id: 'J-' + Date.now().toString(36), author: 'Eco Hero', text, reacts: {}, reports: 0, hidden: false, ts: new Date().toISOString() });
      saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-60));
      renderChatMsgs();
    });

    document.getElementById('sgGrpPhotoInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const err = document.getElementById('sgGrpChatErr');
      if (!file || !activeGrpId) return;
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to share photos.'; e.target.value = ''; return; }
      const reader = new FileReader();
      reader.onload = () => {
        const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
        all.push({ id: 'P-' + Date.now().toString(36), author: 'Eco Hero', text: '📸 Shared photo', img: String(reader.result || ''), reports: 0, hidden: false, ts: new Date().toISOString() });
        saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-30));
        e.target.value = '';
        err.textContent = '';
        renderChatMsgs();
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('sgGrpChatClose').addEventListener('click', () => {
      document.getElementById('sgGrpChatBox').style.display = 'none';
      activeGrpId = null;
    });

    document.getElementById('sgGrpChatSend').addEventListener('click', () => {
      const inp = document.getElementById('sgGrpChatInput');
      const err = document.getElementById('sgGrpChatErr');
      const text = String(inp.value || '').trim();
      err.textContent = '';
      if (!activeGrpId || !text) return;
      if (!checkDailyTaskGate()) { err.textContent = '🔒 Complete 1 task today to unlock sending messages.'; return; }
      if (hasBlockedLink(text)) { err.textContent = 'External links are blocked for safety.'; return; }
      const newMsg = { id: 'M-' + Date.now().toString(36), author: 'Eco Hero', text: text.slice(0, 220), reports: 0, hidden: false, ts: new Date().toISOString() };
      const all = loadJson('sg_grp_msgs_' + activeGrpId, []);
      all.push(newMsg);
      saveJson('sg_grp_msgs_' + activeGrpId, all.slice(-50));
      inp.value = '';
      renderChatMsgs();
      fetch(`${apiBase()}/api/groups/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId: activeGrpId, author: newMsg.author, text: newMsg.text })
      }).catch(() => {});
    });

    document.getElementById('sgGrpCreateBtn').addEventListener('click', () => {
      const name = String(document.getElementById('sgGrpName').value || '').trim();
      const type = document.getElementById('sgGrpType').value;
      const goal = Math.max(10, Math.min(1000, Number(document.getElementById('sgGrpGoal').value || 50)));
      const msg = document.getElementById('sgGrpMsg');
      if (name.length < 3) { msg.textContent = 'Enter a group name (min 3 letters).'; return; }
      if (hasBlockedLink(name)) { msg.textContent = 'Links are not allowed in group names.'; return; }
      const list = loadJson(TEAMS_KEY, getDefaultTeams());
      const code = type === 'private' ? Math.random().toString(36).slice(2, 8).toUpperCase() : '';
      const newGrp = { id: 'grp-' + Date.now().toString(36), name: name.slice(0, 40), type, code, goal, progress: 0, unit: 'eco tasks' };
      list.unshift(newGrp);
      saveJson(TEAMS_KEY, list);
      document.getElementById('sgGrpName').value = '';
      msg.textContent = code ? `✅ Private group created! Invite Code: ${code}` : '✅ Public group created!';
      renderGroups();
      fetch(`${apiBase()}/api/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGrp)
      }).catch(() => {});
    });

    const syncRemoteGroups = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/groups`);
        const json = await res.json();
        const remote = (json && json.groups) || [];
        if (!remote.length) return;
        const local = loadJson(TEAMS_KEY, getDefaultTeams());
        const ids = new Set(local.map((g) => g.id));
        let changed = false;
        for (const rg of remote) {
          if (rg && rg.id && !ids.has(rg.id)) {
            local.unshift(rg);
            ids.add(rg.id);
            changed = true;
          }
        }
        if (changed) { saveJson(TEAMS_KEY, local); renderGroups(); }
      } catch (_) {}
    };

    renderGroups();
    syncRemoteGroups();
    loadLeaderboard();
  }

  let hiddenSiblings = [];

  function openCommunityTab() {
    window.SG_EVENTS?.closeEventsTab?.();
    let sec = document.getElementById('sgCommunityHub');
    if (!sec) {
      mountCommunityHub();
      sec = document.getElementById('sgCommunityHub');
    }
    if (!sec) return;
    // Hide other main sections so Hub opens cleanly at the VERY TOP with zero scrolling
    const parent = sec.parentElement;
    if (parent && !hiddenSiblings.length) {
      Array.from(parent.children).forEach((el) => {
        if (el !== sec && el.tagName === 'SECTION') {
          hiddenSiblings.push({ el, prev: el.style.display });
          el.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-community-tab') === '1');
    });
    sec.style.display = 'block';
    try { window.SG_ECO_CUP?.renderEcoCup?.(); } catch (_) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeCommunityTab() {
    const sec = document.getElementById('sgCommunityHub');
    if (sec) sec.style.display = 'none';
    if (hiddenSiblings.length) {
      hiddenSiblings.forEach(({ el, prev }) => { el.style.display = prev; });
      hiddenSiblings = [];
    }
    document.querySelectorAll('[data-community-tab="1"]').forEach((b) => b.classList.remove('active'));
  }

  function injectNavTabs() {
    const dNav = document.querySelector('.desktop-nav');
    if (dNav && !dNav.querySelector('[data-community-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tab';
      btn.setAttribute('data-community-tab', '1');
      btn.innerHTML = '<span aria-hidden="true">🛡️</span> <span>Community</span>';
      btn.addEventListener('click', openCommunityTab);
      dNav.appendChild(btn);
    }
    const bNav = document.querySelector('.bottom-nav');
    if (bNav && !bNav.querySelector('[data-community-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bnav-btn';
      btn.setAttribute('data-community-tab', '1');
      btn.innerHTML = '<span class="bnav-ico" aria-hidden="true">🛡️</span><span>Hub</span>';
      btn.addEventListener('click', openCommunityTab);
      bNav.appendChild(btn);
    }
    document.querySelectorAll('.nav-tab:not([data-community-tab]), .bnav-btn:not([data-community-tab])').forEach((b) => {
      b.addEventListener('click', closeCommunityTab);
    });
  }

  window.SG_COMMUNITY = {
    MAX_POSTS_PER_DAY,
    AUTO_HIDE_REPORTS,
    hasBlockedLink,
    checkPostLimit,
    addExperiencePost,
    reportPost,
    voteHelpful,
    getRareEarthRank,
    haversineKm,
    checkDailyTaskGate,
    markDailyTaskDone,
    getCommunityStatus,
    mountCommunityHub,
    openCommunityTab,
    closeCommunityTab
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(() => { mountCommunityHub(); injectNavTabs(); }, 450));
  } else {
    setTimeout(() => { mountCommunityHub(); injectNavTabs(); }, 450);
  }
})();


;
/* === chat-gate-ai.js === */
/* ScrapGenius — AI-Monitored Automated Group Chat Gate & Personal Timer Bar (v95)
 * Works seamlessly in BOTH:
 *   - User App (index.html): Live countdown time bar inside #sgGrpChatBox + auto temp-lock/unlock
 *   - Developer Console (developer.html): Editable Task Interval, Long-Term Buy/Sell rule & Override
 */
(function () {
  'use strict';

  const CFG_KEY = 'sg_chat_gate_cfg_v1';
  const STATE_KEY = 'sg_chat_gate_state_v1';

  const DEFAULT_CFG = {
    intervalMins: 60,
    longTermDays: 14,
    requireBuySellForLongTerm: true,
    enabled: true
  };

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function getConfig() {
    return Object.assign({}, DEFAULT_CFG, loadJson(CFG_KEY, {}));
  }

  function saveConfig(next) {
    const merged = Object.assign(getConfig(), next || {});
    merged.intervalMins = Math.max(5, Math.min(10080, Number(merged.intervalMins || 60)));
    merged.longTermDays = Math.max(1, Math.min(365, Number(merged.longTermDays || 14)));
    saveJson(CFG_KEY, merged);
    return merged;
  }

  function getState() {
    const st = loadJson(STATE_KEY, null);
    if (st && st.lastTaskAt) return st;
    const init = {
      accountCreatedAt: Date.now(),
      lastTaskAt: Date.now(),
      hasBought: false,
      hasSold: false
    };
    saveJson(STATE_KEY, init);
    return init;
  }

  function logAiEvent(type, msg) {
    try {
      if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
        window.SG_PAY_GUARD.appendLog(type, msg, 'CHAT_GATE');
      }
    } catch (_) {}
  }

  function markTaskDone() {
    const st = getState();
    st.lastTaskAt = Date.now();
    saveJson(STATE_KEY, st);
    logAiEvent('CHAT_GATE_RESET', 'User completed verified task — chat timer reset & unlocked.');
    renderUserTimerBar();
    return getStatus();
  }

  function markBuyDone() {
    const st = getState();
    st.hasBought = true;
    saveJson(STATE_KEY, st);
    return getStatus();
  }

  function markSellDone() {
    const st = getState();
    st.hasSold = true;
    saveJson(STATE_KEY, st);
    return getStatus();
  }

  function getStatus() {
    const cfg = getConfig();
    const st = getState();
    if (!cfg.enabled) {
      return { locked: false, reason: 'disabled', remainingMs: cfg.intervalMins * 60000, pct: 100, cfg, st };
    }
    const intervalMs = cfg.intervalMins * 60000;
    const elapsed = Math.max(0, Date.now() - st.lastTaskAt);
    const remainingMs = Math.max(0, intervalMs - elapsed);
    const pct = Math.max(0, Math.min(100, Math.round((remainingMs / intervalMs) * 100)));
    const ageDays = (Date.now() - (st.accountCreatedAt || Date.now())) / 86400000;
    const needsBuySell = cfg.requireBuySellForLongTerm && ageDays >= cfg.longTermDays && !(st.hasBought && st.hasSold);

    if (needsBuySell) {
      return { locked: true, reason: 'buy_sell', remainingMs, pct, cfg, st };
    }
    if (remainingMs <= 0) {
      return { locked: true, reason: 'time_up', remainingMs: 0, pct: 0, cfg, st };
    }
    return { locked: false, reason: 'ok', remainingMs, pct, cfg, st };
  }

  function fmtMs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) return `${h}h ${m}m`;
    return `${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }

  function applyLockToComposer(locked, reason) {
    const inp = document.getElementById('sgGrpChatInput');
    const send = document.getElementById('sgGrpChatSend');
    const joke = document.getElementById('sgGrpJokeBtn');
    const err = document.getElementById('sgGrpChatErr');
    if (inp) inp.disabled = locked;
    if (send) { send.disabled = locked; send.style.opacity = locked ? '0.45' : '1'; }
    if (joke) { joke.disabled = locked; joke.style.opacity = locked ? '0.45' : '1'; }
    if (err && locked) {
      err.textContent = reason === 'buy_sell'
        ? '🛒 Long-Term Rule: Complete 1 Buy & 1 Sell on Market to unlock chat!'
        : '🔒 Time Up! Complete 1 verified task to unlock Group Chat.';
    } else if (err && !locked && /Time Up|Long-Term Rule/i.test(err.textContent || '')) {
      err.textContent = '';
    }
  }

  function renderUserTimerBar() {
    const chatBox = document.getElementById('sgGrpChatBox');
    if (!chatBox) return;
    let bar = document.getElementById('sgChatGateTimerBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'sgChatGateTimerBar';
      bar.style.cssText = 'padding:5px 12px;background:#0F172A;color:#ECFDF5;font-size:0.68rem;flex-shrink:0;';
      const meta = document.getElementById('sgGrpMetaBar');
      if (meta && meta.parentElement === chatBox) chatBox.insertBefore(bar, meta);
      else chatBox.prepend(bar);
    }
    const status = getStatus();
    const color = status.locked ? '#EF4444' : status.pct < 20 ? '#F59E0B' : '#10B981';
    const label = status.locked
      ? (status.reason === 'buy_sell' ? '🔒 Long-Term Gate: 1 Buy + 1 Sell required' : '🔒 00m 00s — Chat Temp-Locked! Do 1 task')
      : `⏳ Task Timer: ${fmtMs(status.remainingMs)} left`;
    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;font-weight:700">
        <span>${label}</span><span>${status.pct}%</span>
      </div>
      <div style="height:4px;border-radius:999px;background:rgba(255,255,255,0.18);overflow:hidden">
        <div style="height:100%;width:${status.pct}%;background:${color};transition:width 0.4s"></div>
      </div>
    `;
    applyLockToComposer(status.locked, status.reason);
  }

  function mountDevPanel() {
    if (document.getElementById('sgDevChatGatePanel')) return;
    const host = document.getElementById('panel-controls') || document.querySelector('main') || document.body;
    const cfg = getConfig();
    const panel = document.createElement('section');
    panel.id = 'sgDevChatGatePanel';
    panel.className = 'section-card';
    panel.innerHTML = `
      <div class="section-head">
        <div>
          <h2>⏱️ AI Chat Gate &amp; Time-Bar Rules</h2>
          <p>Automatically temp-locks Group Chat when a user’s task timer expires or Long-Term Buy/Sell rule is unmet.</p>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:10px">
        <div>
          <label for="cgInterval" style="font-size:0.75rem;color:#94A3B8;display:block;margin-bottom:4px">Task Interval (minutes)</label>
          <input id="cgInterval" class="dev-input" type="number" min="5" max="10080" value="${cfg.intervalMins}" style="width:100%;box-sizing:border-box" />
        </div>
        <div>
          <label for="cgLongDays" style="font-size:0.75rem;color:#94A3B8;display:block;margin-bottom:4px">Long-Term Rule After (days)</label>
          <input id="cgLongDays" class="dev-input" type="number" min="1" max="365" value="${cfg.longTermDays}" style="width:100%;box-sizing:border-box" />
        </div>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;margin-bottom:10px">
        <input id="cgReqBuySell" type="checkbox" ${cfg.requireBuySellForLongTerm ? 'checked' : ''} />
        Require 1 Buy + 1 Sell for Long-Term Users
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button id="cgSaveBtn" class="btn btn-primary btn-sm" type="button">💾 Save Chat Gate Rules</button>
        <button id="cgResetTimerBtn" class="btn btn-sm" type="button">🔓 Unlock / Reset User Timer</button>
      </div>
      <div id="cgDevMsg" style="font-size:0.76rem;color:#6EE7B7;margin-top:6px"></div>
    `;
    host.prepend(panel);
    document.getElementById('cgSaveBtn').addEventListener('click', () => {
      saveConfig({
        intervalMins: Number(document.getElementById('cgInterval').value || 60),
        longTermDays: Number(document.getElementById('cgLongDays').value || 14),
        requireBuySellForLongTerm: document.getElementById('cgReqBuySell').checked
      });
      document.getElementById('cgDevMsg').textContent = '✅ Chat Gate rules saved!';
    });
    document.getElementById('cgResetTimerBtn').addEventListener('click', () => {
      markTaskDone();
      document.getElementById('cgDevMsg').textContent = '🔓 User chat timer reset & unlocked!';
    });
  }

  window.SG_CHAT_GATE = {
    getConfig,
    saveConfig,
    getState,
    getStatus,
    markTaskDone,
    markBuyDone,
    markSellDone,
    renderUserTimerBar,
    mountDevPanel
  };

  const isDev = /developer\.html/i.test(window.location.pathname || '');
  const start = () => {
    if (isDev) {
      mountDevPanel();
    } else {
      renderUserTimerBar();
      setInterval(renderUserTimerBar, 1000);
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(start, 600));
  } else {
    setTimeout(start, 600);
  }
})();


;
/* === sentinel-engine.js === */
/* ScrapGenius — 24/7 Sentinel Engine: Bug Finder, Auto-Fixer, Cyber Shield & Auto-Upgrade (v101)
 * Runs quietly in both User App (index.html) and Developer Console (developer.html).
 * Note: Protects web/app layer (errors, corrupted state, unsafe uploads, XSS/scam text, auto-update).
 */
(function () {
  'use strict';

  const LOG_KEY = 'sg_sentinel_logs_v1';
  const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const CORE_JSON_KEYS = [
    'sg_support_tickets_v1',
    'sg_community_posts_v1',
    'sg_community_teams_v1',
    'sg_chat_gate_cfg_v1',
    'sg_chat_gate_state_v1',
    'sg_pet_state_v1',
    'sg_mystery_spin_v1'
  ];

  function loadLogs() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (_) { return []; }
  }

  function addLog(type, severity, message) {
    const logs = loadLogs();
    logs.unshift({
      ts: new Date().toISOString(),
      type: String(type || 'INFO'),
      severity: String(severity || 'info'),
      message: String(message || '').slice(0, 220)
    });
    try { localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(0, 120))); } catch (_) {}
  }

  // 1. Upload Antivirus / Malware Shield
  function scanFile(file) {
    if (!file) return { safe: false, reason: 'No file selected.' };
    const name = String(file.name || '').toLowerCase();
    const mime = String(file.type || '').toLowerCase();
    if (/\.(exe|apk|bat|sh|svg|html|htm|js|mjs|php)$/i.test(name)) {
      addLog('FILE_BLOCK', 'high', `Blocked unsafe file extension: ${name}`);
      return { safe: false, reason: 'Unsafe file type blocked.' };
    }
    if (!ALLOWED_MIMES.has(mime)) {
      addLog('FILE_BLOCK', 'medium', `Blocked disallowed MIME: ${mime || 'unknown'}`);
      return { safe: false, reason: 'Only JPG, PNG, or WEBP images are allowed.' };
    }
    if (Number(file.size || 0) > MAX_FILE_BYTES) {
      addLog('FILE_SIZE_BLOCK', 'low', `Blocked oversized file: ${file.size} bytes`);
      return { safe: false, reason: 'File too large (max 5 MB).' };
    }
    return { safe: true, reason: 'Clean image verified.' };
  }

  // 2. Text / Chat / Form Cyber Shield (XSS, SQLi, Phishing)
  function scanText(text) {
    const t = String(text || '');
    if (/<\s*script|javascript:|onerror\s*=|onload\s*=|<\s*iframe/i.test(t)) {
      addLog('XSS_BLOCK', 'high', 'Blocked XSS/script payload in user input.');
      return { safe: false, threat: 'xss', reason: 'Unsafe script text blocked.' };
    }
    if (/(\bunion\s+select\b|\bdrop\s+table\b|--\s*$|;\s*delete\s+from\b)/i.test(t)) {
      addLog('SQLI_BLOCK', 'high', 'Blocked SQL-injection pattern in input.');
      return { safe: false, threat: 'sqli', reason: 'Unsafe query pattern blocked.' };
    }
    if (/(https?:\/\/|www\.|bit\.ly|tinyurl\.|t\.me|wa\.me|telegram\.me)/i.test(t)) {
      addLog('LINK_BLOCK', 'medium', 'Blocked external/phishing link in input.');
      return { safe: false, threat: 'link', reason: 'External links blocked for safety.' };
    }
    return { safe: true, threat: 'none', reason: 'Clean text.' };
  }

  // 3. Auto-Fixer / Config Guard (repairs corrupt localStorage JSON safely)
  function autoHealStorage() {
    let repaired = 0;
    for (const k of CORE_JSON_KEYS) {
      const raw = (() => { try { return localStorage.getItem(k); } catch (_) { return null; } })();
      if (raw == null) continue;
      try {
        JSON.parse(raw);
      } catch (_) {
        try { localStorage.removeItem(k); } catch (_) {}
        repaired += 1;
        addLog('AUTO_HEAL', 'medium', `Repaired corrupted storage key: ${k}`);
      }
    }
    return repaired;
  }

  // 4. Full Health Scan (0–100 Score)
  function runFullScan() {
    const repaired = autoHealStorage();
    const logs = loadLogs();
    const recentHigh = logs.filter((l) => l.severity === 'high').length;
    const score = Math.max(40, Math.min(100, 100 - recentHigh * 4 - repaired * 2));
    addLog('SCAN_OK', 'info', `Full Sentinel scan complete — Health ${score}/100 (repaired: ${repaired})`);
    return { score, repaired, totalLogs: logs.length, recentHigh, ts: new Date().toISOString() };
  }

  // 5. Global 24/7 Error & Crash Catcher
  function attachErrorWatchdog() {
    window.addEventListener('error', (ev) => {
      const msg = ev && ev.message ? ev.message : 'Runtime error';
      addLog('JS_ERROR', 'high', `${msg} @ ${ev?.filename || ''}:${ev?.lineno || 0}`);
    });
    window.addEventListener('unhandledrejection', (ev) => {
      const reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'Promise rejection';
      addLog('PROMISE_ERR', 'medium', reason);
    });
  }

  // 6. Auto-Upgrade Engine (Service Worker update notifier)
  function watchServiceWorkerUpdates() {
    try {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (!reg) return;
        reg.update().catch(() => {});
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdatePill();
            }
          });
        });
      }).catch(() => {});
    } catch (_) {}
  }

  function showUpdatePill() {
    if (document.getElementById('sgAutoUpdatePill')) return;
    const btn = document.createElement('button');
    btn.id = 'sgAutoUpdatePill';
    btn.type = 'button';
    btn.textContent = '🔄 New Update Ready — Tap to Refresh';
    btn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:10px;z-index:9999;padding:8px 14px;border-radius:999px;border:none;background:#10B981;color:#052E16;font-weight:800;font-size:0.78rem;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,0.28);';
    btn.addEventListener('click', () => window.location.reload());
    document.body.appendChild(btn);
  }

  // 7. Developer Console Sentinel Panel
  function mountDevPanel() {
    if (document.getElementById('sgDevSentinelPanel')) return;
    const host = document.getElementById('panel-monitor') || document.querySelector('main') || document.body;
    const res = runFullScan();
    const panel = document.createElement('section');
    panel.id = 'sgDevSentinelPanel';
    panel.className = 'section-card';
    panel.innerHTML = `
      <div class="section-head">
        <div>
          <h2>🛡️ Sentinel 24/7 (Bug Finder • Auto-Fixer • Cyber Shield)</h2>
          <p>Monitors runtime errors, repairs corrupt storage, blocks unsafe uploads/XSS/links, and auto-checks app updates.</p>
        </div>
        <span id="sgSentScoreBadge" style="padding:4px 10px;border-radius:999px;background:#065F46;color:#A7F3D0;font-weight:800;font-size:0.78rem">Health ${res.score}/100</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <button id="sgSentScanBtn" class="btn btn-primary btn-sm" type="button">🛡️ Run Full Scan Now</button>
        <button id="sgSentClearBtn" class="btn btn-sm" type="button">🧹 Clear Logs</button>
      </div>
      <div id="sgSentLogBox" style="max-height:170px;overflow-y:auto;font-size:0.74rem;display:flex;flex-direction:column;gap:4px"></div>
    `;
    host.prepend(panel);

    const renderLogs = () => {
      const box = document.getElementById('sgSentLogBox');
      if (!box) return;
      const logs = loadLogs().slice(0, 15);
      box.innerHTML = logs.length
        ? logs.map((l) => `<div style="padding:5px 8px;border-radius:6px;background:#0a1612;border-left:3px solid ${l.severity === 'high' ? '#EF4444' : l.severity === 'medium' ? '#F59E0B' : '#10B981'}"><strong>[${l.type}]</strong> ${l.message}</div>`).join('')
        : '<div style="color:#94A3B8">All clean — zero issues logged.</div>';
    };

    document.getElementById('sgSentScanBtn').addEventListener('click', () => {
      const r = runFullScan();
      document.getElementById('sgSentScoreBadge').textContent = `Health ${r.score}/100`;
      renderLogs();
    });
    document.getElementById('sgSentClearBtn').addEventListener('click', () => {
      try { localStorage.removeItem(LOG_KEY); } catch (_) {}
      renderLogs();
    });
    renderLogs();
  }

  window.SG_SENTINEL = {
    scanFile,
    scanText,
    autoHealStorage,
    runFullScan,
    loadLogs,
    mountDevPanel
  };

  attachErrorWatchdog();
  autoHealStorage();
  watchServiceWorkerUpdates();

  if (/developer\.html/i.test(window.location.pathname || '')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(mountDevPanel, 400));
    } else {
      setTimeout(mountDevPanel, 400);
    }
  }
})();


;
/* === referral-rewards.js === */
/* ScrapGenius — Verified Referral & Invite Reward System (v102)
 * Anti-cheat safe: Rewards (Rare Seed + ₹20 Market Coupon + Invite Champion Badge)
 * unlock ONLY after the invited friend completes their first verified photo task.
 * Zero self-referral, zero free XP bypass, Tanglish / Tamil / English.
 */
(function () {
  'use strict';

  const KEY = 'sg_referral_v1';
  const APP_URL = 'https://kamaleshmvijay007-ux.github.io/scrapgenius/';

  function getRefCfg() {
    try {
      if (window.SG_DEV_RATES && typeof window.SG_DEV_RATES.getReferralConfig === 'function') {
        return window.SG_DEV_RATES.getReferralConfig();
      }
      const raw = JSON.parse(localStorage.getItem('sg_dev_rates_v1') || 'null');
      if (raw && raw.referral) {
        return {
          enabled: typeof raw.referral.enabled === 'boolean' ? raw.referral.enabled : true,
          couponInr: Number.isFinite(Number(raw.referral.couponInr)) ? Number(raw.referral.couponInr) : 20,
          rareSeeds: Number.isFinite(Number(raw.referral.rareSeeds)) ? Number(raw.referral.rareSeeds) : 1,
          minTasksRequired: Number.isFinite(Number(raw.referral.minTasksRequired)) ? Math.max(1, Number(raw.referral.minTasksRequired)) : 1
        };
      }
    } catch (_) {}
    return { enabled: true, couponInr: 20, rareSeeds: 1, minTasksRequired: 1 };
  }

  const COPY = {
    tanglish: {
      title: '🤝 Invite Friends & Win Eco Rewards',
      sub: (cp, sd, mt) => `Un friend join panni ${mt} verified task mudicha udane renduperukkum: ${sd ? `${sd} Rare Seed 🌱 + ` : ''}₹${cp} Market Coupon 🎟️ + Badge 🏅!`,
      paused: 'Referral rewards ippo temporary-aa paused-la irukku.',
      codeLabel: 'Your Invite Code:',
      copyBtn: '📋 Copy',
      shareBtn: '📲 Share Invite',
      copied: 'Invite link copied!',
      stats: (v, p, c) => `Verified: ${v} • Pending: ${p} • Coupons: ₹${c}`,
      applyPh: 'Friend invite code (SG-...)',
      applyBtn: 'Apply',
      selfBlock: 'Un own invite code-a use panna mudiyadhu!',
      badCode: 'Valid invite code enter pannunga (SG-XXXX).',
      applied: (code, mt) => `Code ${code} saved! ${mt} verified task mudicha udane reward unlock aagum.`,
      unlockedMsg: (cp, sd) => `🎉 Referral Verified! ${sd ? `${sd} Rare Seed + ` : ''}₹${cp} Coupon unlocked!`
    },
    tamil: {
      title: '🤝 நண்பர்களை அழைத்து பரிசு வெல்லுங்க',
      sub: (cp, sd, mt) => `உங்க நண்பர் ${mt} சரிபார்க்கப்பட்ட பணி முடித்ததும் இருவருக்கும்: ${sd ? `${sd} அரிய விதை 🌱 + ` : ''}₹${cp} கூப்பன் 🎟️ + பேட்ஜ் 🏅!`,
      paused: 'பரிந்துரை பரிசுகள் தற்காலிகமாக நிறுத்தப்பட்டுள்ளன.',
      codeLabel: 'உங்க அழைப்பு குறியீடு:',
      copyBtn: '📋 நகலெடு',
      shareBtn: '📲 பகிர்க',
      copied: 'அழைப்பு லிங்க் நகலெடுக்கப்பட்டது!',
      stats: (v, p, c) => `உறுதியானவை: ${v} • நிலுவை: ${p} • கூப்பன்: ₹${c}`,
      applyPh: 'நண்பரின் குறியீடு (SG-...)',
      applyBtn: 'சேர்',
      selfBlock: 'உங்க சொந்த குறியீட்டைப் பயன்படுத்த முடியாது!',
      badCode: 'சரியான குறியீட்டை உள்ளிடவும் (SG-XXXX).',
      applied: (code, mt) => `${code} சேமிக்கப்பட்டது! ${mt} பணி முடிந்ததும் பரிசு திறக்கும்.`,
      unlockedMsg: (cp, sd) => `🎉 பரிசு திறந்தது! ${sd ? `${sd} அரிய விதை + ` : ''}₹${cp} கூப்பன் கிடைத்தது!`
    },
    en: {
      title: '🤝 Invite Friends & Earn Eco Rewards',
      sub: (cp, sd, mt) => `When your friend completes ${mt} verified task(s), you both unlock ${sd ? `${sd} Rare Seed 🌱 + ` : ''}₹${cp} Market Coupon 🎟️ + Badge 🏅!`,
      paused: 'Referral rewards are temporarily paused.',
      codeLabel: 'Your Invite Code:',
      copyBtn: '📋 Copy',
      shareBtn: '📲 Share Invite',
      copied: 'Invite link copied!',
      stats: (v, p, c) => `Verified: ${v} • Pending: ${p} • Coupons: ₹${c}`,
      applyPh: 'Friend invite code (SG-...)',
      applyBtn: 'Apply',
      selfBlock: 'You cannot use your own invite code.',
      badCode: 'Please enter a valid invite code (SG-XXXX).',
      applied: (code, mt) => `Code ${code} saved! Complete ${mt} verified task(s) to unlock the reward.`,
      unlockedMsg: (cp, sd) => `🎉 Referral Verified! ${sd ? `${sd} Rare Seed + ` : ''}₹${cp} Coupon unlocked!`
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

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function genCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'SG-';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.myCode) return raw;
    } catch (_) {}
    const init = {
      myCode: genCode(),
      referredBy: null,
      referredVerified: false,
      verifiedCount: 0,
      pendingCount: 0,
      coupons: [],
      rareSeeds: 0,
      badgeUnlocked: false,
      appliedCodes: []
    };
    save(init);
    return init;
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getInviteUrl() {
    return `${APP_URL}?ref=${encodeURIComponent(load().myCode)}`;
  }

  function applyReferralCode(rawCode) {
    const cfg = getRefCfg();
    const c = COPY[getLang()];
    if (!cfg.enabled) {
      return { ok: false, error: c.paused };
    }
    const code = String(rawCode || '').trim().toUpperCase();
    if (!/^SG-[A-Z0-9]{4,10}$/.test(code)) {
      return { ok: false, error: c.badCode };
    }
    const st = load();
    if (code === st.myCode) {
      return { ok: false, error: c.selfBlock };
    }
    if (st.referredBy) {
      return { ok: false, error: 'A referral code is already applied on this account.' };
    }
    st.referredBy = code;
    st.referredVerified = false;
    st.tasksDoneSinceRef = 0;
    save(st);
    return { ok: true, code, message: c.applied(code, cfg.minTasksRequired) };
  }

  // Called strictly when the user completes a real verified photo/DIY task
  function onVerifiedTask() {
    const cfg = getRefCfg();
    if (!cfg.enabled) return { unlocked: false };
    const st = load();
    if (st.referredBy && !st.referredVerified) {
      st.tasksDoneSinceRef = (st.tasksDoneSinceRef || 0) + 1;
      if (st.tasksDoneSinceRef < cfg.minTasksRequired) {
        save(st);
        return { unlocked: false, progress: st.tasksDoneSinceRef, needed: cfg.minTasksRequired };
      }
      st.referredVerified = true;
      st.verifiedCount += 1;
      st.rareSeeds += cfg.rareSeeds;
      st.badgeUnlocked = true;
      const couponAmt = Number(cfg.couponInr || 0);
      const couponCode = 'ECO' + Math.round(couponAmt) + '-' + Date.now().toString(36).toUpperCase().slice(-5);
      if (couponAmt > 0) {
        st.coupons.unshift({
          code: couponCode,
          amountInr: couponAmt,
          used: false,
          ts: new Date().toISOString()
        });
      }
      save(st);
      try {
        if (window.SG_PAY_GUARD && typeof window.SG_PAY_GUARD.appendLog === 'function') {
          window.SG_PAY_GUARD.appendLog('REFERRAL_VERIFIED', `Unlocked ₹${couponAmt} coupon ${couponCode} + ${cfg.rareSeeds} seeds for ${st.referredBy}`, couponCode);
        }
      } catch (_) {}
      renderCard();
      return { unlocked: true, couponCode, amountInr: couponAmt, rareSeeds: st.rareSeeds };
    }
    return { unlocked: false };
  }

  function captureUrlRef() {
    try {
      const ref = new URLSearchParams(window.location.search || '').get('ref');
      if (ref) applyReferralCode(ref);
    } catch (_) {}
  }

  function getStats() {
    const st = load();
    const activeCouponInr = st.coupons.filter((x) => !x.used).reduce((s, x) => s + Number(x.amountInr || 0), 0);
    return {
      myCode: st.myCode,
      referredBy: st.referredBy,
      referredVerified: st.referredVerified,
      tasksDoneSinceRef: st.tasksDoneSinceRef || 0,
      verifiedCount: st.verifiedCount,
      pendingCount: st.referredBy && !st.referredVerified ? 1 : 0,
      activeCouponInr,
      rareSeeds: st.rareSeeds,
      badgeUnlocked: st.badgeUnlocked,
      coupons: st.coupons
    };
  }

  function renderCard() {
    const host = document.getElementById('viewSaved');
    if (!host) return;
    let card = document.getElementById('sgReferralCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'sgReferralCard';
      card.style.cssText = 'margin:14px 0;padding:15px;border-radius:18px;background:linear-gradient(135deg,#ECFDF5,#FFFBEB);border:1px solid rgba(27,107,74,0.22);color:#1F2421;box-sizing:border-box;width:100%;max-width:100%;';
      host.appendChild(card);
    }
    const c = COPY[getLang()];
    const cfg = getRefCfg();
    const s = getStats();
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong style="font-size:0.98rem;color:#1B6B4A">${c.title}</strong>
        ${s.badgeUnlocked ? '<span style="font-size:0.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#D97706;color:#fff">🏅 Invite Champion</span>' : ''}
      </div>
      <p style="margin:0 0 10px;font-size:0.8rem;color:#334155;line-height:1.38">${cfg.enabled ? c.sub(cfg.couponInr, cfg.rareSeeds, cfg.minTasksRequired) : c.paused}</p>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 11px;border-radius:12px;background:#fff;border:1px dashed #1B6B4A;margin-bottom:9px">
        <span style="font-size:0.76rem;color:#475569">${c.codeLabel}</span>
        <strong style="font-size:0.95rem;color:#1B6B4A;letter-spacing:0.6px">${esc(s.myCode)}</strong>
        <div style="display:flex;gap:6px;margin-left:auto">
          <button id="sgRefCopyBtn" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-size:0.74rem;font-weight:700;cursor:pointer">${c.copyBtn}</button>
          <button id="sgRefShareBtn" type="button" ${cfg.enabled ? '' : 'disabled'} style="padding:5px 11px;border-radius:8px;border:none;background:${cfg.enabled ? '#1B6B4A' : '#CBD5E1'};color:#fff;font-size:0.74rem;font-weight:700;cursor:${cfg.enabled ? 'pointer' : 'not-allowed'}">${c.shareBtn}</button>
        </div>
      </div>
      <div style="font-size:0.76rem;font-weight:700;color:#065F46;margin-bottom:8px">
        ${c.stats(s.verifiedCount, s.pendingCount, s.activeCouponInr)}${s.rareSeeds ? ` • 🌱 ${s.rareSeeds} Seed` : ''}
      </div>
      ${!s.referredBy ? (cfg.enabled ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgRefInput" type="text" maxlength="16" placeholder="${c.applyPh}" style="flex:1 1 160px;padding:7px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:0.8rem;background:#fff" />
          <button id="sgRefApplyBtn" type="button" style="padding:7px 14px;border-radius:9px;border:none;background:#0F766E;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">${c.applyBtn}</button>
        </div>
      ` : '') : `<div style="font-size:0.74rem;color:${s.referredVerified ? '#059669' : '#B45309'};font-weight:600">${s.referredVerified ? c.unlockedMsg(cfg.couponInr, cfg.rareSeeds) : `⏳ Referred by ${esc(s.referredBy)} — ${s.tasksDoneSinceRef}/${cfg.minTasksRequired} verified tasks done!`}</div>`}
      <div id="sgRefMsg" style="font-size:0.74rem;color:#0F766E;margin-top:6px"></div>
    `;

    const msgEl = document.getElementById('sgRefMsg');
    document.getElementById('sgRefCopyBtn')?.addEventListener('click', () => {
      const url = getInviteUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      if (msgEl) msgEl.textContent = `✅ ${c.copied}`;
    });
    document.getElementById('sgRefShareBtn')?.addEventListener('click', async () => {
      const url = getInviteUrl();
      const text = `Join me on ScrapGenius & turn waste into useful builds! Use my invite code ${s.myCode} to unlock ₹${cfg.couponInr} Market Coupon${cfg.rareSeeds ? ` + ${cfg.rareSeeds} Rare Seed` : ''} after ${cfg.minTasksRequired} verified task(s): ${url}`;
      if (navigator.share) {
        try { await navigator.share({ title: 'ScrapGenius Invite', text, url }); return; } catch (_) {}
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
    document.getElementById('sgRefApplyBtn')?.addEventListener('click', () => {
      const val = document.getElementById('sgRefInput')?.value || '';
      const r = applyReferralCode(val);
      if (msgEl) {
        msgEl.style.color = r.ok ? '#059669' : '#DC2626';
        msgEl.textContent = r.ok ? `✅ ${r.message}` : r.error;
      }
      if (r.ok) setTimeout(renderCard, 700);
    });
  }

  window.SG_REFERRAL = {
    getRefCfg,
    getInviteUrl,
    applyReferralCode,
    onVerifiedTask,
    getStats,
    renderCard
  };

  captureUrlRef();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderCard, 550));
  } else {
    setTimeout(renderCard, 550);
  }
})();


;
/* === share-card.js === */
/* ScrapGenius — One-Tap "Before / After" WhatsApp Status Share Card (v102)
 * Generates a crisp 1080x1920 vertical branded PNG card with Before + After photos,
 * Eco Score, Level badge & ScrapGenius watermark — ready for WhatsApp Status or Download.
 */
(function () {
  'use strict';

  const SHARE_URL = 'kamaleshmvijay007-ux.github.io/scrapgenius/';
  const COPY = {
    tanglish: {
      btn: '🎬 Before / After Share Card',
      title: '🎬 Create Before / After Story Card',
      sub: 'Waste → Useful DIY transformation-a WhatsApp Status image-aa ready pannunga!',
      itemPh: 'Build title (e.g. Bottle Planter)',
      beforeLbl: '1. Before Photo (Waste)',
      afterLbl: '2. After Photo (Your Build)',
      genBtn: '✨ Generate Share Card',
      dlBtn: '⬇️ Download PNG',
      waBtn: '📲 Share to WhatsApp',
      needPhotos: 'Before & After rendu photo-um select pannunga!',
      unsafeFile: 'JPG, PNG, or WEBP image (max 5 MB) mattum podunga.'
    },
    tamil: {
      title: '🎬 Before / After பகிர்வு அட்டை',
      btn: '🎬 Before / After Share Card',
      sub: 'குப்பை → பயனுள்ள DIY மாற்றத்தை WhatsApp Status படமாக உருவாக்குங்க!',
      itemPh: 'தயாரிப்பு பெயர் (எ.கா. பாட்டில் செடி தொட்டி)',
      beforeLbl: '1. Before படம் (பழைய பொருள்)',
      afterLbl: '2. After படம் (உங்க தயாரிப்பு)',
      genBtn: '✨ அட்டையை உருவாக்கு',
      dlBtn: '⬇️ PNG பதிவிறக்கு',
      waBtn: '📲 WhatsApp-ல் பகிர்க',
      needPhotos: 'Before & After இரண்டு படங்களையும் தேர்வு செய்யுங்க!',
      unsafeFile: 'JPG, PNG, WEBP படம் (அதிகபட்சம் 5 MB) மட்டுமே.'
    },
    en: {
      btn: '🎬 Before / After Share Card',
      title: '🎬 Create Before / After Story Card',
      sub: 'Turn your waste-to-wonder transformation into a WhatsApp Status-ready image!',
      itemPh: 'Build title (e.g. Bottle Planter)',
      beforeLbl: '1. Before Photo (Waste)',
      afterLbl: '2. After Photo (Your Build)',
      genBtn: '✨ Generate Share Card',
      dlBtn: '⬇️ Download PNG',
      waBtn: '📲 Share to WhatsApp',
      needPhotos: 'Please select both Before and After photos.',
      unsafeFile: 'Only JPG, PNG, or WEBP images (max 5 MB) are allowed.'
    }
  };

  function getLang() {
    try {
      const l = localStorage.getItem('sg_lang') || 'tanglish';
      return COPY[l] ? l : 'tanglish';
    } catch (_) { return 'tanglish'; }
  }

  function loadImg(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = String(reader.result || '');
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function drawCoverImage(ctx, img, x, y, w, h, r) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.clip();

    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function drawCardToCanvas(canvas, beforeImg, afterImg, title, level, score) {
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Eco Gradient Background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0C3B2A');
    grad.addColorStop(0.5, '#1B6B4A');
    grad.addColorStop(1, '#0F4C5C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 62px system-ui, sans-serif';
    ctx.fillText('🌱 ScrapGenius', W / 2, 128);
    ctx.fillStyle = '#D9FDD3';
    ctx.font = '600 32px system-ui, sans-serif';
    ctx.fillText('Waste to Wonder • Before & After', W / 2, 184);

    // Title Pill
    const safeTitle = String(title || 'Eco DIY Build').slice(0, 32);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(100, 224, W - 200, 82);
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText(safeTitle, W / 2, 279);

    // BEFORE Frame
    drawCoverImage(ctx, beforeImg, 90, 345, W - 180, 560, 32);
    ctx.fillStyle = 'rgba(220,38,38,0.92)';
    ctx.fillRect(120, 375, 240, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText('BEFORE', 240, 418);

    // Arrow Badge
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(W / 2, 955, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 58px system-ui, sans-serif';
    ctx.fillText('↓', W / 2, 976);

    // AFTER Frame
    drawCoverImage(ctx, afterImg, 90, 1005, W - 180, 560, 32);
    ctx.fillStyle = 'rgba(5,150,105,0.94)';
    ctx.fillRect(120, 1035, 220, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText('AFTER', 230, 1078);

    // Stats Footer Card
    ctx.fillStyle = 'rgba(255,253,248,0.96)';
    ctx.fillRect(90, 1605, W - 180, 185);
    ctx.fillStyle = '#065F46';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.fillText(`Lv.${level} Eco Maker  •  Score ${Number(score || 0).toLocaleString('en-IN')}`, W / 2, 1678);
    ctx.fillStyle = '#334155';
    ctx.font = '600 30px system-ui, sans-serif';
    ctx.fillText('✅ Verified Eco Transformation', W / 2, 1738);

    // Watermark URL
    ctx.fillStyle = '#D9FDD3';
    ctx.font = '600 28px system-ui, sans-serif';
    ctx.fillText(`Try it free: ${SHARE_URL}`, W / 2, 1858);
  }

  function openModal() {
    const old = document.getElementById('sgShareCardModal');
    if (old) old.remove();
    const c = COPY[getLang()];
    let beforeFile = null;
    let afterFile = null;
    let lastBlob = null;

    const wrap = document.createElement('div');
    wrap.id = 'sgShareCardModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.7);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#1F2421;border-radius:20px;padding:16px;box-sizing:border-box;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong style="font-size:1rem;color:#1B6B4A">${c.title}</strong>
          <button id="sgScClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 10px;font-size:0.8rem;color:#475569">${c.sub}</p>
        <input id="sgScTitle" type="text" maxlength="32" placeholder="${c.itemPh}" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem" />
        <label style="display:block;font-size:0.78rem;font-weight:700;color:#B91C1C;margin-bottom:3px">${c.beforeLbl}</label>
        <input id="sgScBefore" type="file" accept="image/jpeg,image/png,image/webp" style="width:100%;margin-bottom:8px;font-size:0.8rem" />
        <label style="display:block;font-size:0.78rem;font-weight:700;color:#059669;margin-bottom:3px">${c.afterLbl}</label>
        <input id="sgScAfter" type="file" accept="image/jpeg,image/png,image/webp" style="width:100%;margin-bottom:10px;font-size:0.8rem" />
        <button id="sgScGenBtn" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;cursor:pointer;font-size:0.88rem">${c.genBtn}</button>
        <div id="sgScMsg" style="font-size:0.76rem;color:#DC2626;margin-top:6px;min-height:14px"></div>
        <canvas id="sgScCanvas" style="display:none;width:100%;max-height:360px;object-fit:contain;border-radius:12px;margin:10px 0;background:#0C3B2A"></canvas>
        <div id="sgScActions" style="display:none;gap:8px;flex-wrap:wrap">
          <button id="sgScDlBtn" type="button" style="flex:1;padding:9px;border-radius:10px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-weight:700;font-size:0.82rem;cursor:pointer">${c.dlBtn}</button>
          <button id="sgScWaBtn" type="button" style="flex:1;padding:9px;border-radius:10px;border:none;background:#128C7E;color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">${c.waBtn}</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const msg = (t, ok) => {
      const el = document.getElementById('sgScMsg');
      if (!el) return;
      el.style.color = ok ? '#059669' : '#DC2626';
      el.textContent = t;
    };

    const checkFile = (f) => {
      if (!f) return false;
      if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanFile === 'function') {
        return window.SG_SENTINEL.scanFile(f).safe;
      }
      return /^image\/(jpeg|png|webp)$/i.test(f.type || '') && f.size <= 5 * 1024 * 1024;
    };

    document.getElementById('sgScClose').addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgScBefore').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f && !checkFile(f)) { msg(c.unsafeFile, false); e.target.value = ''; beforeFile = null; return; }
      beforeFile = f || null;
      msg('', true);
    });
    document.getElementById('sgScAfter').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f && !checkFile(f)) { msg(c.unsafeFile, false); e.target.value = ''; afterFile = null; return; }
      afterFile = f || null;
      msg('', true);
    });
    document.getElementById('sgScGenBtn').addEventListener('click', async () => {
      if (!beforeFile || !afterFile) { msg(c.needPhotos, false); return; }
      try {
        const [bImg, aImg] = await Promise.all([loadImg(beforeFile), loadImg(afterFile)]);
        let level = 1;
        let score = 0;
        if (window.SG_GAME) {
          if (typeof window.SG_GAME.getScoreLevelInfo === 'function') level = window.SG_GAME.getScoreLevelInfo().curr.level || 1;
          if (typeof window.SG_GAME.getData === 'function') score = window.SG_GAME.getData().score || 0;
        }
        const canvas = document.getElementById('sgScCanvas');
        drawCardToCanvas(canvas, bImg, aImg, document.getElementById('sgScTitle').value, level, score);
        canvas.style.display = 'block';
        document.getElementById('sgScActions').style.display = 'flex';
        canvas.toBlob((blob) => { lastBlob = blob; }, 'image/png');
        msg('✅ Story card ready! Download or share to WhatsApp Status.', true);
      } catch (_) {
        msg('Could not read images. Please try another photo.', false);
      }
    });
    document.getElementById('sgScDlBtn').addEventListener('click', () => {
      const canvas = document.getElementById('sgScCanvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `scrapgenius-before-after-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
    document.getElementById('sgScWaBtn').addEventListener('click', async () => {
      const shareText = `Check out my ScrapGenius Before & After Eco Build! 🌱 https://${SHARE_URL}`;
      if (lastBlob && navigator.share && navigator.canShare) {
        const file = new File([lastBlob], 'scrapgenius-story.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], title: 'ScrapGenius Before & After', text: shareText }); return; } catch (_) {}
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    });
  }

  function mountLauncher() {
    const host = document.getElementById('viewSaved');
    if (!host || document.getElementById('sgShareCardLauncher')) return;
    const btn = document.createElement('button');
    btn.id = 'sgShareCardLauncher';
    btn.type = 'button';
    btn.textContent = COPY[getLang()].btn;
    btn.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:12px 0;padding:12px 14px;border-radius:14px;border:none;background:linear-gradient(135deg,#128C7E,#1B6B4A);color:#fff;font-weight:700;font-size:0.9rem;cursor:pointer;box-shadow:0 6px 16px rgba(18,140,126,0.28);';
    btn.addEventListener('click', openModal);
    const refCard = document.getElementById('sgReferralCard');
    if (refCard && refCard.parentElement === host) host.insertBefore(btn, refCard);
    else host.appendChild(btn);
  }

  window.SG_SHARE_CARD = { openModal, mountLauncher };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountLauncher, 650));
  } else {
    setTimeout(mountLauncher, 650);
  }
})();


;
/* === eco-cup.js === */
/* ScrapGenius — School, College & Apartment Eco Cup Mode (v102)
 * Bulk team onboarding with unique Campus/Apartment Join Codes + Monthly Eco Cup Leaderboard.
 * Anti-cheat safe: Points increase ONLY from verified audited tasks (no free +1 button).
 * Mounted neatly inside #sgCommunityHub so main navigation stays clean.
 */
(function () {
  'use strict';

  const KEY = 'sg_eco_cup_v1';
  const MY_TEAM_KEY = 'sg_eco_cup_my_team_v1';

  const DEFAULT_TEAMS = [
    { id: 'cup-school-1', type: 'school', name: 'Govt High School Eco Club', city: 'Chennai', code: 'SCH-01A', points: 420, members: 48, goal: 600 },
    { id: 'cup-college-1', type: 'college', name: 'Green Campus Engineering', city: 'Coimbatore', code: 'COL-99K', points: 780, members: 112, goal: 1000 },
    { id: 'cup-apt-1', type: 'apartment', name: 'Emerald Heights Residency', city: 'Madurai', code: 'APT-42B', points: 315, members: 36, goal: 500 }
  ];

  const TYPES = [
    { id: 'school', icon: '🏫', label: 'School' },
    { id: 'college', icon: '🎓', label: 'College' },
    { id: 'apartment', icon: '🏢', label: 'Apartment' }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadTeams() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (Array.isArray(r) && r.length) return r;
    } catch (_) {}
    return DEFAULT_TEAMS.slice();
  }

  function saveTeams(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (_) {}
  }

  function getMyTeamId() {
    try { return localStorage.getItem(MY_TEAM_KEY) || ''; } catch (_) { return ''; }
  }

  function joinByCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const list = loadTeams();
    const hit = list.find((t) => String(t.code || '').toUpperCase() === code);
    if (!hit) return { ok: false, error: 'Team code not found. Check the code and try again.' };
    if (getMyTeamId() !== hit.id) {
      hit.members = (hit.members || 1) + 1;
      saveTeams(list);
      try { localStorage.setItem(MY_TEAM_KEY, hit.id); } catch (_) {}
    }
    return { ok: true, team: hit };
  }

  function registerTeam({ type, name, city, goal }) {
    const cleanName = String(name || '').trim();
    const cleanCity = String(city || '').trim() || 'India';
    if (cleanName.length < 3) return { ok: false, error: 'Enter team name (min 3 letters).' };
    if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanText === 'function') {
      const chk = window.SG_SENTINEL.scanText(cleanName + ' ' + cleanCity);
      if (!chk.safe) return { ok: false, error: chk.reason };
    }
    const validType = TYPES.some((t) => t.id === type) ? type : 'college';
    const prefix = validType === 'school' ? 'SCH' : validType === 'apartment' ? 'APT' : 'COL';
    const code = `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const team = {
      id: 'cup-' + Date.now().toString(36),
      type: validType,
      name: cleanName.slice(0, 44),
      city: cleanCity.slice(0, 28),
      code,
      points: 0,
      members: 1,
      goal: Math.max(100, Math.min(10000, Number(goal || 500)))
    };
    const list = loadTeams();
    list.unshift(team);
    saveTeams(list);
    try { localStorage.setItem(MY_TEAM_KEY, team.id); } catch (_) {}
    // Sync non-blockingly to live backend groups list
    try {
      const base = (window.SG_API && window.SG_API.BASE_URL) || 'https://scrapgenius-backend.onrender.com';
      fetch(`${base}/api/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: team.id, name: `${team.name} (Eco Cup)`, type: 'public', code: team.code, goal: team.goal, area: team.city })
      }).catch(() => {});
    } catch (_) {}
    return { ok: true, team };
  }

  // Called strictly on verified real task completion inside grantXp
  function addVerifiedCredit(pts = 1) {
    const tid = getMyTeamId();
    if (!tid) return false;
    const list = loadTeams();
    const hit = list.find((t) => t.id === tid);
    if (!hit) return false;
    hit.points = (hit.points || 0) + Math.max(1, Number(pts || 1));
    saveTeams(list);
    return true;
  }

  function renderEcoCup() {
    const host = document.getElementById('sgCommunityHub');
    if (!host) return;
    let card = document.getElementById('sgEcoCupCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'sgEcoCupCard';
      card.style.cssText = 'margin-top:16px;padding:14px;border-radius:16px;background:linear-gradient(135deg,#F0FDF4,#EFF6FF);border:1px solid rgba(29,78,216,0.2);color:#0F172A;box-sizing:border-box;width:100%;';
      host.appendChild(card);
    }

    let filter = card.getAttribute('data-filter') || 'all';
    const myId = getMyTeamId();
    const all = loadTeams().sort((a, b) => (b.points || 0) - (a.points || 0));
    const shown = filter === 'all' ? all : all.filter((t) => t.type === filter);
    const iconOf = (type) => (TYPES.find((x) => x.id === type) || TYPES[1]).icon;

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:0.98rem;color:#1D4ED8">🏆 Monthly Eco Cup (Campus &amp; Apartment)</strong>
        <span style="font-size:0.68rem;font-weight:700;padding:3px 8px;border-radius:999px;background:#DBEAFE;color:#1E40AF">Verified Tasks Only</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
        <button data-ec-f="all" type="button" style="padding:5px 10px;border-radius:999px;border:none;background:${filter === 'all' ? '#1D4ED8' : '#fff'};color:${filter === 'all' ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">All</button>
        ${TYPES.map((t) => `<button data-ec-f="${t.id}" type="button" style="padding:5px 10px;border-radius:999px;border:1px solid #BFDBFE;background:${filter === t.id ? '#1D4ED8' : '#fff'};color:${filter === t.id ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">${t.icon} ${t.label}</button>`).join('')}
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px">
        ${shown.slice(0, 8).map((t, i) => {
          const pct = Math.min(100, Math.round(((t.points || 0) / Math.max(1, t.goal || 500)) * 100));
          const isMine = t.id === myId;
          return `
            <div style="padding:9px 11px;border-radius:12px;background:#fff;border:1px solid ${isMine ? '#10B981' : '#DBEAFE'}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:0.82rem;font-weight:700">
                <span>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '#' + (i + 1)} ${iconOf(t.type)} ${esc(t.name)} ${isMine ? '✅' : ''}</span>
                <span style="color:#1D4ED8">${t.points} pts</span>
              </div>
              <div style="height:6px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:5px 0">
                <div style="height:100%;width:${pct}%;background:${isMine ? '#10B981' : '#2563EB'}"></div>
              </div>
              <div style="font-size:0.7rem;color:#64748B">📍 ${esc(t.city)} • 👥 ${t.members} members • Code: <strong>${esc(t.code)}</strong></div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="padding:10px;border-radius:12px;background:#fff;border:1px dashed #93C5FD;margin-bottom:8px">
        <strong style="display:block;font-size:0.8rem;color:#1E40AF;margin-bottom:6px">🔑 Bulk Join with Code</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgEcJoinCode" type="text" placeholder="e.g. COL-99K" style="flex:1 1 130px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
          <button id="sgEcJoinBtn" type="button" style="padding:7px 12px;border-radius:8px;border:none;background:#1D4ED8;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">Join Cup</button>
        </div>
      </div>
      <div style="padding:10px;border-radius:12px;background:#fff;border:1px solid #DBEAFE">
        <strong style="display:block;font-size:0.8rem;color:#065F46;margin-bottom:6px">➕ Register School / College / Apartment</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <select id="sgEcType" style="padding:7px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;font-size:0.78rem">
            ${TYPES.map((t) => `<option value="${t.id}">${t.icon} ${t.label}</option>`).join('')}
          </select>
          <input id="sgEcName" type="text" placeholder="Institution / Apartment name" style="flex:1 1 160px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgEcCity" type="text" placeholder="City" style="flex:1 1 110px;padding:7px 9px;border-radius:8px;border:1px solid #CBD5E1;font-size:0.8rem" />
          <button id="sgEcCreateBtn" type="button" style="flex:1;padding:7px 12px;border-radius:8px;border:none;background:#1B6B4A;color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer">Register Team</button>
        </div>
        <div id="sgEcMsg" style="font-size:0.74rem;color:#0F766E;margin-top:6px"></div>
      </div>
    `;

    card.querySelectorAll('button[data-ec-f]').forEach((b) => {
      b.addEventListener('click', () => {
        card.setAttribute('data-filter', b.getAttribute('data-ec-f'));
        renderEcoCup();
      });
    });

    const msg = (t, ok) => {
      const el = document.getElementById('sgEcMsg');
      if (!el) return;
      el.style.color = ok ? '#059669' : '#DC2626';
      el.textContent = t;
    };

    document.getElementById('sgEcJoinBtn')?.addEventListener('click', () => {
      const r = joinByCode(document.getElementById('sgEcJoinCode')?.value || '');
      if (!r.ok) { msg(r.error, false); return; }
      msg(`✅ Joined ${r.team.name}! Verified tasks now add Eco Cup points.`, true);
      setTimeout(renderEcoCup, 600);
    });

    document.getElementById('sgEcCreateBtn')?.addEventListener('click', () => {
      const r = registerTeam({
        type: document.getElementById('sgEcType')?.value,
        name: document.getElementById('sgEcName')?.value,
        city: document.getElementById('sgEcCity')?.value
      });
      if (!r.ok) { msg(r.error, false); return; }
      msg(`✅ Registered! Share Join Code: ${r.team.code}`, true);
      setTimeout(renderEcoCup, 700);
    });
  }

  window.SG_ECO_CUP = {
    TYPES,
    loadTeams,
    joinByCode,
    registerTeam,
    addVerifiedCredit,
    renderEcoCup
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderEcoCup, 750));
  } else {
    setTimeout(renderEcoCup, 750);
  }
})();


;
/* === events-donations.js === */
/* ScrapGenius — Events, Banner Boards, Achievements & Safe Eco Donation Hub (v104)
 * Works seamlessly across ALL 3 surfaces:
 *   - User App (index.html): Dedicated Read-Only "🎪 Events" tab + RSVP Eco Pass + Safe Donation Pledges
 *   - Public Website (welcome.html): 100% Read-Only Events Showcase, Banner Carousel & Live Donation Progress
 *   - Developer Console (developer.html): "🎪 Events" Studio (Banner Upload, Event CRUD, Donation Controls, Pledge Verification)
 */
(function () {
  'use strict';

  const STATE_KEY = 'sg_events_state_v1';
  const PLEDGES_KEY = 'sg_donation_pledges_v1';
  const RSVP_KEY = 'sg_events_rsvp_v1';

  const THEME_GRAD = {
    emerald: 'linear-gradient(135deg,#064E3B,#10B981)',
    cleanup: 'linear-gradient(135deg,#065F46,#1B6B4A)',
    tree: 'linear-gradient(135deg,#14532D,#16A34A)',
    workshop: 'linear-gradient(135deg,#92400E,#D97706)',
    ecocup: 'linear-gradient(135deg,#1E3A8A,#2563EB)'
  };

  const DONATION_CATS = [
    { id: 'seeds', icon: '🌱', label: 'Seeds', unit: 'packets', desc: 'Native tree, flower & veggie seed packets (drop at event booth)' },
    { id: 'nursery', icon: '🌳', label: 'Nursery / Saplings', unit: 'saplings', desc: 'Healthy plants, pots, compost or watering cans' },
    { id: 'pet_care', icon: '🐾', label: 'Pet Care & Kindness', unit: 'kits', desc: 'Bird water bowls, stray food packs, blankets & shelter supplies (no live pet trading)' },
    { id: 'cash', icon: '💰', label: 'Eco Support Fund', unit: '₹', desc: 'Community Eco Support Fund for gloves, bags & event tools (not 80G tax-exempt)' }
  ];

  const DEFAULT_STATE = {
    banners: [
      {
        id: 'bnr-welcome',
        title: 'Sunday Marina Clean-Up Drive',
        sponsor: 'ScrapGenius Community',
        theme: 'emerald',
        imageUrl: '',
        active: true
      },
      {
        id: 'bnr-ecocup',
        title: 'Monthly Campus & Apartment Eco Cup',
        sponsor: 'Open to Schools & Colleges',
        theme: 'ecocup',
        imageUrl: '',
        active: true
      }
    ],
    events: [
      {
        id: 'evt-marina',
        title: 'Chennai Marina Clean-Up & DIY Day',
        theme: 'cleanup',
        city: 'Chennai',
        organizer: 'Chennai Green Squad',
        dateTime: '2027-01-10T07:00',
        status: 'UPCOMING',
        story: 'Join us for a joyful morning clean-up, kids riddle corner, and bottle-planter DIY showcase!',
        bottles: 0,
        volunteers: 42,
        trees: 0,
        active: true
      },
      {
        id: 'evt-coimbatore',
        title: 'Green Campus 100-Tree Drive',
        theme: 'tree',
        city: 'Coimbatore',
        organizer: 'Coimbatore Eco Club',
        dateTime: '2026-12-20T08:00',
        status: 'ACHIEVED',
        story: 'Planted native saplings with college volunteers and recycled 380 plastic bottles into drip feeders.',
        bottles: 380,
        volunteers: 68,
        trees: 100,
        active: true
      }
    ],
    donationConfig: {
      cashEnabled: false,
      seedsEnabled: true,
      nurseryEnabled: true,
      petCareEnabled: true,
      goals: { seeds: 200, nursery: 150, pet_care: 100, cash: 25000 },
      presetsInr: [50, 100, 250, 500]
    },
    verifiedTotals: { seeds: 45, nursery: 28, pet_care: 16, cash: 0 }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function safeUrl(u) {
    const s = String(u || '').trim();
    return /^https:\/\//i.test(s) ? s : '';
  }

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL)
      ? window.SG_API.BASE_URL
      : 'https://scrapgenius-backend.onrender.com';
  }

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }

  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  function getState() {
    const s = loadJson(STATE_KEY, null);
    if (s && Array.isArray(s.events) && Array.isArray(s.banners)) {
      return Object.assign({}, DEFAULT_STATE, s, {
        donationConfig: Object.assign({}, DEFAULT_STATE.donationConfig, s.donationConfig || {}, {
          goals: Object.assign({}, DEFAULT_STATE.donationConfig.goals, (s.donationConfig && s.donationConfig.goals) || {})
        }),
        verifiedTotals: Object.assign({}, DEFAULT_STATE.verifiedTotals, s.verifiedTotals || {})
      });
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState(next) {
    saveJson(STATE_KEY, next);
    return next;
  }

  function getRsvps() {
    return new Set(loadJson(RSVP_KEY, []));
  }

  function toggleRsvp(eventId) {
    const set = getRsvps();
    let joined = false;
    if (set.has(eventId)) set.delete(eventId);
    else { set.add(eventId); joined = true; }
    saveJson(RSVP_KEY, Array.from(set));
    return { joined, count: set.size };
  }

  function formatCountdown(iso) {
    if (!iso) return '';
    const diff = new Date(iso).getTime() - Date.now();
    if (!Number.isFinite(diff)) return '';
    if (diff <= 0) return 'Starting soon!';
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return d > 0 ? `Starts in ${d}d ${h}h ${m}m` : `Starts in ${h}h ${m}m`;
  }

  function calendarUrl(ev) {
    const start = ev.dateTime ? new Date(ev.dateTime) : new Date(Date.now() + 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const fmt = (dt) => `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00Z`;
    const end = new Date(start.getTime() + 2 * 3600000);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(ev.story || 'ScrapGenius Eco Event')}&location=${encodeURIComponent(ev.city || 'India')}`;
  }

  function validateText(txt) {
    if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanText === 'function') {
      return window.SG_SENTINEL.scanText(txt);
    }
    if (/(<\s*script|javascript:|onerror\s*=|https?:\/\/|www\.|bit\.ly|t\.me|wa\.me)/i.test(String(txt || ''))) {
      return { safe: false, reason: 'Links or scripts are not allowed.' };
    }
    return { safe: true };
  }

  function submitPledge({ category, amount, city, donorName, note }) {
    const st = getState();
    const cfg = st.donationConfig;
    const allowed = ['seeds', 'nursery', 'pet_care', 'cash'];
    if (!allowed.includes(category)) return { ok: false, error: 'Please pick a valid category.' };
    if (category === 'cash' && !cfg.cashEnabled) {
      return { ok: false, error: 'Eco Support Fund (Cash) is currently paused.' };
    }
    if (category === 'seeds' && !cfg.seedsEnabled) return { ok: false, error: 'Seeds pledges are paused.' };
    if (category === 'nursery' && !cfg.nurseryEnabled) return { ok: false, error: 'Nursery pledges are paused.' };
    if (category === 'pet_care' && !cfg.petCareEnabled) return { ok: false, error: 'Pet Care pledges are paused.' };

    const maxAmt = category === 'cash' ? 50000 : 500;
    const qty = Math.max(1, Math.min(maxAmt, Math.round(Number(amount || 0))));
    if (!Number.isFinite(qty) || qty < 1) return { ok: false, error: 'Enter a valid quantity / amount.' };

    const cleanName = String(donorName || 'Eco Supporter').trim().slice(0, 40);
    const cleanCity = String(city || 'India').trim().slice(0, 40);
    const cleanNote = String(note || '').trim().slice(0, 180);
    const chk = validateText(`${cleanName} ${cleanCity} ${cleanNote}`);
    if (!chk.safe) return { ok: false, error: chk.reason };

    const id = 'PLG-' + Date.now().toString(36).toUpperCase().slice(-6);
    const pledge = {
      id,
      category,
      amount: qty,
      city: cleanCity,
      donorName: cleanName,
      note: cleanNote,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };
    const list = loadJson(PLEDGES_KEY, []);
    list.unshift(pledge);
    saveJson(PLEDGES_KEY, list.slice(0, 100));

    // Non-blocking sync to backend
    fetch(`${apiBase()}/api/donations/pledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pledge)
    }).catch(() => {});

    return { ok: true, pledge };
  }

  function verifyPledgeLocal(pledgeId, action) {
    const list = loadJson(PLEDGES_KEY, []);
    const hit = list.find((p) => p.id === pledgeId);
    if (!hit) return { ok: false, error: 'Pledge not found.' };
    const status = action === 'VERIFY' ? 'VERIFIED' : 'REJECTED';
    if (hit.status === 'PENDING' && status === 'VERIFIED') {
      const st = getState();
      st.verifiedTotals[hit.category] = (st.verifiedTotals[hit.category] || 0) + Number(hit.amount || 0);
      saveState(st);
    }
    hit.status = status;
    hit.verifiedAt = new Date().toISOString();
    saveJson(PLEDGES_KEY, list);
    try {
      window.SG_PAY_GUARD?.appendLog?.('DONATION_' + status, `${pledgeId} (${hit.category}: ${hit.amount})`, pledgeId);
    } catch (_) {}
    return { ok: true, pledge: hit };
  }

  async function syncFromBackend() {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch(`${apiBase()}/api/events`, { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.ok && Array.isArray(json.events)) {
        return saveState({
          banners: Array.isArray(json.banners) && json.banners.length ? json.banners : getState().banners,
          events: json.events,
          donationConfig: json.donationConfig || getState().donationConfig,
          verifiedTotals: json.verifiedTotals || getState().verifiedTotals
        });
      }
    } catch (_) {}
    return null;
  }

  function openBackdropModal(ev, readOnlyWebsite) {
    const old = document.getElementById('sgEventBackdropModal');
    if (old) old.remove();
    const joined = getRsvps().has(ev.id);
    const bg = THEME_GRAD[ev.theme] || THEME_GRAD.emerald;
    const isUpcoming = ev.status === 'UPCOMING';
    const isAchieved = ev.status === 'ACHIEVED';
    const badge = isAchieved ? '🏆 ACHIEVED' : ev.status === 'LIVE' ? '🔴 LIVE NOW' : '🟢 UPCOMING';

    const wrap = document.createElement('div');
    wrap.id = 'sgEventBackdropModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.72);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:430px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.35)">
        <div style="padding:18px;background:${bg};color:#fff;position:relative">
          <button id="sgEvClose" type="button" style="position:absolute;top:12px;right:12px;border:none;background:rgba(0,0,0,0.28);color:#fff;border-radius:999px;width:30px;height:30px;cursor:pointer;font-weight:700">✕</button>
          <span style="display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.2);font-size:0.7rem;font-weight:700;margin-bottom:8px">${badge}</span>
          <h3 style="margin:0 0 6px;font-size:1.2rem;line-height:1.25">${esc(ev.title)}</h3>
          <div style="font-size:0.78rem;opacity:0.92">📍 ${esc(ev.city)} • 👥 ${esc(ev.organizer)}</div>
          ${isUpcoming && ev.dateTime ? `<div style="margin-top:6px;font-size:0.76rem;font-weight:700;color:#FEF08A">⏳ ${esc(formatCountdown(ev.dateTime))}</div>` : ''}
        </div>
        <div style="padding:16px">
          <p style="margin:0 0 12px;font-size:0.86rem;color:#334155;line-height:1.45">${esc(ev.story || 'Community Eco Event powered by ScrapGenius.')}</p>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;margin-bottom:14px">
            <div style="padding:9px 6px;border-radius:12px;background:#ECFDF5"><strong style="display:block;font-size:1rem;color:#065F46">${ev.bottles || 0}</strong><span style="font-size:0.68rem;color:#475569">♻️ Bottles</span></div>
            <div style="padding:9px 6px;border-radius:12px;background:#EFF6FF"><strong style="display:block;font-size:1rem;color:#1D4ED8">${ev.volunteers || 0}</strong><span style="font-size:0.68rem;color:#475569">👥 Volunteers</span></div>
            <div style="padding:9px 6px;border-radius:12px;background:#F0FDF4"><strong style="display:block;font-size:1rem;color:#15803D">${ev.trees || 0}</strong><span style="font-size:0.68rem;color:#475569">🌳 Trees</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${!readOnlyWebsite ? `<button id="sgEvRsvpBtn" type="button" style="flex:1;padding:10px;border-radius:10px;border:none;background:${joined ? '#059669' : '#1B6B4A'};color:#fff;font-weight:700;font-size:0.82rem;cursor:pointer">${joined ? '🎟️ Eco Pass Saved' : '🎟️ I’m Interested'}</button>` : ''}
            <a href="${calendarUrl(ev)}" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;padding:10px;border-radius:10px;border:1px solid #1B6B4A;color:#1B6B4A;font-weight:700;font-size:0.82rem;text-decoration:none">📅 Calendar</a>
            <a href="https://wa.me/?text=${encodeURIComponent(`🎪 ${ev.title} (${ev.city}) by ${ev.organizer}! View on ScrapGenius: https://kamaleshmvijay007-ux.github.io/scrapgenius/welcome.html`)}" target="_blank" rel="noopener noreferrer" style="width:100%;text-align:center;padding:9px;border-radius:10px;background:#128C7E;color:#fff;font-weight:700;font-size:0.82rem;text-decoration:none">📲 Share Event Poster</a>
          </div>
          <div id="sgEvPassBox" style="margin-top:10px;display:${joined && !readOnlyWebsite ? 'block' : 'none'};padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,#FFFBEB,#ECFDF5);border:1px dashed #0F766E;font-size:0.78rem;color:#065F46">
            <strong>🎟️ Digital Eco Pass:</strong> PASS-${esc(ev.id.slice(-4).toUpperCase())} • Confirmed for <em>${esc(ev.title)}</em>!
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    document.getElementById('sgEvClose')?.addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgEvRsvpBtn')?.addEventListener('click', (e) => {
      const r = toggleRsvp(ev.id);
      e.target.textContent = r.joined ? '🎟️ Eco Pass Saved' : '🎟️ I’m Interested';
      e.target.style.background = r.joined ? '#059669' : '#1B6B4A';
      const pb = document.getElementById('sgEvPassBox');
      if (pb) pb.style.display = r.joined ? 'block' : 'none';
    });
  }

  function openDonateModal(preCat) {
    const old = document.getElementById('sgDonateModal');
    if (old) old.remove();
    const st = getState();
    const cfg = st.donationConfig;
    const enabledCats = DONATION_CATS.filter((c) => {
      if (c.id === 'cash') return cfg.cashEnabled;
      if (c.id === 'seeds') return cfg.seedsEnabled;
      if (c.id === 'nursery') return cfg.nurseryEnabled;
      if (c.id === 'pet_care') return cfg.petCareEnabled;
      return false;
    });
    if (!enabledCats.length) return;
    const startCat = enabledCats.some((c) => c.id === preCat) ? preCat : enabledCats[0].id;

    const wrap = document.createElement('div');
    wrap.id = 'sgDonateModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(12,20,17,0.72);display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(4px);';
    wrap.innerHTML = `
      <div style="width:100%;max-width:410px;max-height:90vh;overflow-y:auto;background:#FFFDF8;color:#0F172A;border-radius:20px;padding:16px;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <strong style="font-size:1.05rem;color:#1B6B4A">🎁 Eco Support &amp; Donation Pledge</strong>
          <button id="sgDonClose" type="button" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:3px 9px;cursor:pointer">✕</button>
        </div>
        <p style="margin:0 0 10px;font-size:0.76rem;color:#475569;line-height:1.35">Every pledge is reviewed &amp; verified by ScrapGenius before going live on the Impact Wall. <strong>No random UPI IDs allowed.</strong></p>
        <select id="sgDonCat" style="width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;background:#fff;font-size:0.86rem">
          ${enabledCats.map((c) => `<option value="${c.id}" ${c.id === startCat ? 'selected' : ''}>${c.icon} ${c.label}</option>`).join('')}
        </select>
        <div id="sgDonCatDesc" style="font-size:0.74rem;color:#065F46;background:#ECFDF5;padding:7px 9px;border-radius:8px;margin-bottom:8px"></div>
        <input id="sgDonAmount" type="number" min="1" max="50000" value="5" placeholder="Quantity / Amount" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.86rem" />
        <div id="sgDonPresets" style="display:none;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          ${(cfg.presetsInr || [50, 100, 250, 500]).map((p) => `<button data-preset="${p}" type="button" style="padding:5px 10px;border-radius:8px;border:1px solid #1B6B4A;background:#fff;color:#1B6B4A;font-size:0.76rem;font-weight:700;cursor:pointer">₹${p}</button>`).join('')}
        </div>
        <input id="sgDonName" type="text" maxlength="40" placeholder="Your name (or Anonymous)" style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.84rem" />
        <input id="sgDonCity" type="text" maxlength="40" placeholder="City / Area (e.g. Chennai)" style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.84rem" />
        <textarea id="sgDonNote" rows="2" maxlength="180" placeholder="Short note (no links)..." style="width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;font-size:0.82rem"></textarea>
        <button id="sgDonSubmit" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:#1B6B4A;color:#fff;font-weight:700;font-size:0.88rem;cursor:pointer">Submit Safe Pledge</button>
        <div id="sgDonMsg" style="font-size:0.78rem;margin-top:8px;font-weight:600"></div>
      </div>
    `;
    document.body.appendChild(wrap);

    const catEl = document.getElementById('sgDonCat');
    const syncDesc = () => {
      const cat = DONATION_CATS.find((x) => x.id === catEl.value) || DONATION_CATS[0];
      document.getElementById('sgDonCatDesc').textContent = `${cat.icon} ${cat.desc}`;
      document.getElementById('sgDonPresets').style.display = cat.id === 'cash' ? 'flex' : 'none';
      if (cat.id === 'cash') document.getElementById('sgDonAmount').value = 100;
    };
    catEl.addEventListener('change', syncDesc);
    syncDesc();

    wrap.querySelectorAll('button[data-preset]').forEach((b) => {
      b.addEventListener('click', () => { document.getElementById('sgDonAmount').value = b.getAttribute('data-preset'); });
    });
    document.getElementById('sgDonClose')?.addEventListener('click', () => wrap.remove());
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });
    document.getElementById('sgDonSubmit')?.addEventListener('click', () => {
      const r = submitPledge({
        category: catEl.value,
        amount: document.getElementById('sgDonAmount').value,
        donorName: document.getElementById('sgDonName').value,
        city: document.getElementById('sgDonCity').value,
        note: document.getElementById('sgDonNote').value
      });
      const msg = document.getElementById('sgDonMsg');
      if (!r.ok) { msg.style.color = '#DC2626'; msg.textContent = r.error; return; }
      msg.style.color = '#059669';
      msg.textContent = `✅ Pledge ${r.pledge.id} submitted! Status: PENDING verification.`;
      document.getElementById('sgDonSubmit').disabled = true;
    });
  }

  function renderPublicBoard(container, { readOnlyWebsite = false, cityFilter = 'ALL' } = {}) {
    if (!container) return;
    const st = getState();
    const banners = (st.banners || []).filter((b) => b.active !== false);
    const events = (st.events || []).filter((e) => e.active !== false && e.status !== 'HIDDEN');
    const cities = Array.from(new Set(events.map((e) => e.city).filter(Boolean)));
    const shownEvents = cityFilter === 'ALL' ? events : events.filter((e) => e.city === cityFilter);
    const totals = events.reduce((acc, e) => ({
      bottles: acc.bottles + Number(e.bottles || 0),
      volunteers: acc.volunteers + Number(e.volunteers || 0),
      trees: acc.trees + Number(e.trees || 0)
    }), { bottles: 0, volunteers: 0, trees: 0 });
    const cfg = st.donationConfig;
    const vt = st.verifiedTotals;

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <strong style="font-size:1.12rem;color:#1B6B4A">🎪 Events, Banners &amp; Eco Impact</strong>
        <span style="font-size:0.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#ECFDF5;color:#065F46">Public Read-Only</span>
      </div>

      <!-- Sliding Banner Boards -->
      ${banners.length ? `
        <div style="display:flex;gap:10px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px;margin-bottom:12px">
          ${banners.map((b) => {
            const img = safeUrl(b.imageUrl);
            return `
              <div style="flex:0 0 88%;max-width:420px;min-height:118px;border-radius:16px;padding:16px;box-sizing:border-box;color:#fff;position:relative;overflow:hidden;background:${img ? `linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.6)),url('${esc(img)}') center/cover` : (THEME_GRAD[b.theme] || THEME_GRAD.emerald)}">
                <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.4px;opacity:0.9">📌 FEATURED BANNER</span>
                <div style="font-size:1.05rem;font-weight:800;margin:6px 0">${esc(b.title)}</div>
                ${b.sponsor ? `<div style="font-size:0.72rem;color:#FEF08A;font-weight:600">Powered by ${esc(b.sponsor)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <!-- Hall of Achievements Trophy Wall -->
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:12px;text-align:center">
        <div style="padding:8px 4px;border-radius:12px;background:#ECFDF5"><strong style="display:block;font-size:0.98rem;color:#065F46">${totals.bottles}</strong><span style="font-size:0.64rem;color:#475569">♻️ Bottles</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#EFF6FF"><strong style="display:block;font-size:0.98rem;color:#1D4ED8">${totals.volunteers}</strong><span style="font-size:0.64rem;color:#475569">👥 Heroes</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#F0FDF4"><strong style="display:block;font-size:0.98rem;color:#15803D">${totals.trees}</strong><span style="font-size:0.64rem;color:#475569">🌳 Trees</span></div>
        <div style="padding:8px 4px;border-radius:12px;background:#FFFBEB"><strong style="display:block;font-size:0.98rem;color:#B45309">${cities.length}</strong><span style="font-size:0.64rem;color:#475569">🏙️ Cities</span></div>
      </div>

      <!-- City Filter Chips -->
      <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px">
        <button data-ev-city="ALL" type="button" style="flex-shrink:0;padding:5px 11px;border-radius:999px;border:none;background:${cityFilter === 'ALL' ? '#1B6B4A' : '#E2E8F0'};color:${cityFilter === 'ALL' ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">All Cities</button>
        ${cities.map((c) => `<button data-ev-city="${esc(c)}" type="button" style="flex-shrink:0;padding:5px 11px;border-radius:999px;border:none;background:${cityFilter === c ? '#1B6B4A' : '#E2E8F0'};color:${cityFilter === c ? '#fff' : '#334155'};font-size:0.74rem;font-weight:700;cursor:pointer">${esc(c)}</button>`).join('')}
      </div>

      <!-- Events List -->
      <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:16px">
        ${shownEvents.map((ev) => {
          const isAch = ev.status === 'ACHIEVED';
          const bg = THEME_GRAD[ev.theme] || THEME_GRAD.emerald;
          return `
            <div data-open-ev="${esc(ev.id)}" style="cursor:pointer;border-radius:14px;overflow:hidden;border:1px solid #CBD5E1;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,0.05)">
              <div style="padding:10px 12px;background:${bg};color:#fff;display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:0.9rem">${esc(ev.title)}</strong>
                <span style="flex-shrink:0;font-size:0.65rem;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,0.22)">${isAch ? '🏆 ACHIEVED' : ev.status === 'LIVE' ? '🔴 LIVE' : '🟢 UPCOMING'}</span>
              </div>
              <div style="padding:10px 12px;font-size:0.78rem;color:#334155">
                <div>📍 ${esc(ev.city)} • 👥 ${esc(ev.organizer)} ${ev.status === 'UPCOMING' && ev.dateTime ? `• <strong style="color:#B45309">⏳ ${esc(formatCountdown(ev.dateTime))}</strong>` : ''}</div>
                <div style="margin-top:4px;color:#475569">${esc(String(ev.story || '').slice(0, 100))}…</div>
              </div>
            </div>
          `;
        }).join('') || '<div style="font-size:0.82rem;color:#64748B">No events in this city yet.</div>'}
      </div>

      <!-- Eco Donation Hub (Safe & Transparent) -->
      <div style="padding:14px;border-radius:16px;background:linear-gradient(135deg,#F0FDF4,#FFFBEB);border:1px solid rgba(27,107,74,0.22)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          <strong style="font-size:0.96rem;color:#065F46">🎁 Eco Donation Hub (Verified Only)</strong>
          ${!readOnlyWebsite ? `<button id="sgOpenDonateBtn" type="button" style="padding:5px 11px;border-radius:999px;border:none;background:#1B6B4A;color:#fff;font-size:0.74rem;font-weight:700;cursor:pointer">Pledge / Donate</button>` : ''}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">
          ${DONATION_CATS.map((cat) => {
            const on = cat.id === 'cash' ? cfg.cashEnabled : cat.id === 'seeds' ? cfg.seedsEnabled : cat.id === 'nursery' ? cfg.nurseryEnabled : cfg.petCareEnabled;
            const goal = Number((cfg.goals && cfg.goals[cat.id]) || 100);
            const cur = Number(vt[cat.id] || 0);
            const pct = Math.min(100, Math.round((cur / Math.max(1, goal)) * 100));
            return `
              <div style="padding:9px 10px;border-radius:12px;background:#fff;border:1px solid #D1E2D8;opacity:${on ? '1' : '0.58'}">
                <div style="font-size:0.78rem;font-weight:700;color:#0F172A">${cat.icon} ${cat.label}</div>
                <div style="font-size:0.7rem;color:#475569;margin:2px 0 4px">${on ? `${cur} / ${goal} ${cat.unit}` : 'Paused by Admin'}</div>
                <div style="height:5px;border-radius:999px;background:#E2E8F0;overflow:hidden"><div style="height:100%;width:${pct}%;background:#10B981"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('button[data-ev-city]').forEach((b) => {
      b.addEventListener('click', () => renderPublicBoard(container, { readOnlyWebsite, cityFilter: b.getAttribute('data-ev-city') }));
    });
    container.querySelectorAll('[data-open-ev]').forEach((card) => {
      card.addEventListener('click', () => {
        const hit = events.find((x) => x.id === card.getAttribute('data-open-ev'));
        if (hit) openBackdropModal(hit, readOnlyWebsite);
      });
    });
    document.getElementById('sgOpenDonateBtn')?.addEventListener('click', () => openDonateModal('seeds'));
  }

  // ---------- USER APP TAB (index.html) ----------
  let hiddenSibs = [];
  function openEventsTab() {
    window.SG_COMMUNITY?.closeCommunityTab?.();
    let sec = document.getElementById('sgEventsHub');
    if (!sec) {
      const host = document.querySelector('main') || document.body;
      sec = document.createElement('section');
      sec.id = 'sgEventsHub';
      sec.style.cssText = 'display:none;margin:8px auto 96px;padding:14px;border-radius:18px;background:#FFFDF8;border:1px solid rgba(27,107,74,0.2);color:#1F2421;box-sizing:border-box;width:100%;max-width:720px;';
      host.prepend(sec);
    }
    const parent = sec.parentElement;
    if (parent && !hiddenSibs.length) {
      Array.from(parent.children).forEach((el) => {
        if (el !== sec && el.tagName === 'SECTION') {
          hiddenSibs.push({ el, prev: el.style.display });
          el.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-events-tab') === '1');
    });
    sec.style.display = 'block';
    renderPublicBoard(sec, { readOnlyWebsite: false, cityFilter: 'ALL' });
    syncFromBackend().then((res) => { if (res && sec.style.display === 'block') renderPublicBoard(sec, { readOnlyWebsite: false, cityFilter: 'ALL' }); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeEventsTab() {
    const sec = document.getElementById('sgEventsHub');
    if (sec) sec.style.display = 'none';
    if (hiddenSibs.length) {
      hiddenSibs.forEach(({ el, prev }) => { el.style.display = prev; });
      hiddenSibs = [];
    }
    document.querySelectorAll('[data-events-tab="1"]').forEach((b) => b.classList.remove('active'));
  }

  function injectUserNavTabs() {
    const dNav = document.querySelector('.desktop-nav');
    if (dNav && !dNav.querySelector('[data-events-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tab';
      btn.setAttribute('data-events-tab', '1');
      btn.innerHTML = '<span aria-hidden="true">🎪</span> <span>Events</span>';
      btn.addEventListener('click', openEventsTab);
      dNav.appendChild(btn);
    }
    const bNav = document.querySelector('.bottom-nav');
    if (bNav && !bNav.querySelector('[data-events-tab="1"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bnav-btn';
      btn.setAttribute('data-events-tab', '1');
      btn.innerHTML = '<span class="bnav-ico" aria-hidden="true">🎪</span><span>Events</span>';
      btn.addEventListener('click', openEventsTab);
      bNav.appendChild(btn);
    }
    document.querySelectorAll('.nav-tab:not([data-events-tab]), .bnav-btn:not([data-events-tab])').forEach((b) => {
      b.addEventListener('click', closeEventsTab);
    });
  }

  // ---------- PUBLIC WEBSITE (welcome.html) ----------
  function mountWebsiteSection() {
    const box = document.getElementById('sgWebsiteEventsSection');
    if (!box) return;
    renderPublicBoard(box, { readOnlyWebsite: true, cityFilter: 'ALL' });
    syncFromBackend().then((res) => { if (res) renderPublicBoard(box, { readOnlyWebsite: true, cityFilter: 'ALL' }); });
  }

  // ---------- DEVELOPER STUDIO (developer.html) ----------
  function mountDevStudio() {
    const host = document.getElementById('panel-events');
    if (!host || document.getElementById('sgDevEventsStudio')) return;
    const st = getState();
    const pledges = loadJson(PLEDGES_KEY, []);

    const wrap = document.createElement('div');
    wrap.id = 'sgDevEventsStudio';
    wrap.innerHTML = `
      <div class="section-card">
        <div class="section-head">
          <div>
            <h2>🎪 Event &amp; Banner Board Studio (Developer Only)</h2>
            <p>Upload sponsor/event banners (HTTPS URL or validated JPG/PNG/WEBP ≤ 5 MB) &amp; publish events to Website + User App.</p>
          </div>
        </div>
        <h3 style="margin:0 0 8px;font-size:0.9rem">🖼️ Add Banner Board</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px">
          <input id="evBnrTitle" class="dev-input" placeholder="Banner title" />
          <input id="evBnrSponsor" class="dev-input" placeholder="Sponsor / Partner ribbon" />
          <input id="evBnrUrl" class="dev-input" placeholder="https:// image URL (optional)" />
          <select id="evBnrTheme" class="dev-input">
            <option value="emerald">Emerald Theme</option>
            <option value="ecocup">Royal Blue Theme</option>
            <option value="workshop">Amber Theme</option>
            <option value="tree">Forest Theme</option>
          </select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
          <button id="evBnrAddBtn" class="btn btn-primary btn-sm" type="button">➕ Add Banner</button>
          <span style="font-size:0.75rem;color:var(--muted)">Active banners: <strong>${st.banners.length}</strong></span>
        </div>

        <h3 style="margin:0 0 8px;font-size:0.9rem">📅 Add Community Event</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:8px">
          <input id="evTitle" class="dev-input" placeholder="Event title" />
          <input id="evCity" class="dev-input" placeholder="City (e.g. Chennai)" />
          <input id="evOrg" class="dev-input" placeholder="Organizer Group" />
          <input id="evTime" class="dev-input" type="datetime-local" />
          <select id="evStatus" class="dev-input">
            <option value="UPCOMING">🟢 UPCOMING</option>
            <option value="LIVE">🔴 LIVE NOW</option>
            <option value="ACHIEVED">🏆 ACHIEVED</option>
          </select>
          <input id="evBottles" class="dev-input" type="number" min="0" placeholder="Bottles (achieved)" />
          <input id="evVols" class="dev-input" type="number" min="0" placeholder="Volunteers" />
          <input id="evTrees" class="dev-input" type="number" min="0" placeholder="Trees planted" />
        </div>
        <input id="evStory" class="dev-input" placeholder="Event backdrop story & fun highlights..." style="margin-bottom:8px" />
        <button id="evAddBtn" class="btn btn-primary btn-sm" type="button">➕ Publish Event</button>
      </div>

      <div class="section-card">
        <h2 style="margin:0 0 8px;font-size:1rem">🎁 Eco Donation Controls &amp; Pledge Verification</h2>
        <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;margin-bottom:10px">
          <label><input id="donCashOn" type="checkbox" ${st.donationConfig.cashEnabled ? 'checked' : ''} /> Cash Fund ON</label>
          <label><input id="donSeedsOn" type="checkbox" ${st.donationConfig.seedsEnabled ? 'checked' : ''} /> Seeds ON</label>
          <label><input id="donNurseryOn" type="checkbox" ${st.donationConfig.nurseryEnabled ? 'checked' : ''} /> Nursery ON</label>
          <label><input id="donPetOn" type="checkbox" ${st.donationConfig.petCareEnabled ? 'checked' : ''} /> Pet Care ON</label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
          <input id="evDevPin" class="dev-input" type="password" inputmode="numeric" placeholder="Server PIN (live sync)" style="max-width:190px;margin:0" />
          <button id="evSaveSyncBtn" class="btn btn-primary btn-sm" type="button">💾 Save &amp; Sync All Live</button>
          <span id="evDevMsg" style="font-size:0.78rem;color:#9ff0bf;font-weight:700"></span>
        </div>
        <div id="evPledgeList" style="display:flex;flex-direction:column;gap:6px">
          ${pledges.length ? pledges.slice(0, 12).map((p) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface-2);font-size:0.78rem;flex-wrap:wrap">
              <span><strong>${esc(p.id)}</strong> • ${esc(p.category)} (${p.amount}) • ${esc(p.donorName)} (${esc(p.city)}) — <strong>${esc(p.status)}</strong></span>
              ${p.status === 'PENDING' ? `
                <div style="display:flex;gap:6px">
                  <button data-pv="${esc(p.id)}|VERIFY" class="btn btn-primary btn-sm" type="button">✅ Verify</button>
                  <button data-pv="${esc(p.id)}|REJECT" class="btn btn-danger btn-sm" type="button">✕</button>
                </div>
              ` : ''}
            </div>
          `).join('') : '<div style="font-size:0.78rem;color:var(--muted)">No donation pledges waiting review.</div>'}
        </div>
      </div>
    `;
    host.appendChild(wrap);

    const msg = (t, warn) => {
      const el = document.getElementById('evDevMsg');
      if (!el) return;
      el.style.color = warn ? '#FCD34D' : '#9ff0bf';
      el.textContent = t;
    };

    document.getElementById('evBnrAddBtn')?.addEventListener('click', () => {
      const title = String(document.getElementById('evBnrTitle')?.value || '').trim();
      if (!title) { msg('Enter banner title first.', true); return; }
      const s = getState();
      s.banners.unshift({
        id: 'bnr-' + Date.now().toString(36),
        title: title.slice(0, 80),
        sponsor: String(document.getElementById('evBnrSponsor')?.value || '').trim().slice(0, 60),
        imageUrl: safeUrl(document.getElementById('evBnrUrl')?.value || ''),
        theme: document.getElementById('evBnrTheme')?.value || 'emerald',
        active: true
      });
      saveState(s);
      document.getElementById('evBnrTitle').value = '';
      msg('✅ Banner added locally! Click Save & Sync All Live.');
    });

    document.getElementById('evAddBtn')?.addEventListener('click', () => {
      const title = String(document.getElementById('evTitle')?.value || '').trim();
      if (!title) { msg('Enter event title first.', true); return; }
      const s = getState();
      s.events.unshift({
        id: 'evt-' + Date.now().toString(36),
        title: title.slice(0, 90),
        city: String(document.getElementById('evCity')?.value || 'Chennai').trim().slice(0, 40),
        organizer: String(document.getElementById('evOrg')?.value || 'Eco Group').trim().slice(0, 60),
        dateTime: document.getElementById('evTime')?.value || '',
        status: document.getElementById('evStatus')?.value || 'UPCOMING',
        story: String(document.getElementById('evStory')?.value || '').trim().slice(0, 320),
        bottles: Math.max(0, Number(document.getElementById('evBottles')?.value || 0)),
        volunteers: Math.max(0, Number(document.getElementById('evVols')?.value || 0)),
        trees: Math.max(0, Number(document.getElementById('evTrees')?.value || 0)),
        theme: document.getElementById('evStatus')?.value === 'ACHIEVED' ? 'tree' : 'cleanup',
        active: true
      });
      saveState(s);
      document.getElementById('evTitle').value = '';
      msg('✅ Event added locally! Click Save & Sync All Live.');
    });

    document.getElementById('evSaveSyncBtn')?.addEventListener('click', async () => {
      const s = getState();
      s.donationConfig.cashEnabled = Boolean(document.getElementById('donCashOn')?.checked);
      s.donationConfig.seedsEnabled = Boolean(document.getElementById('donSeedsOn')?.checked);
      s.donationConfig.nurseryEnabled = Boolean(document.getElementById('donNurseryOn')?.checked);
      s.donationConfig.petCareEnabled = Boolean(document.getElementById('donPetOn')?.checked);
      saveState(s);
      const pin = (document.getElementById('evDevPin')?.value || '').trim();
      if (!pin) { msg('✅ Saved locally! Enter Server PIN to sync live.'); return; }
      try {
        const res = await fetch(`${apiBase()}/api/dev/events`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
          body: JSON.stringify(s)
        });
        if (res.ok) msg('✅ Events, Banners & Donation rules synced LIVE to all users!');
        else msg(`⚠️ Saved locally. Backend sync failed (HTTP ${res.status}).`, true);
      } catch (_) {
        msg('⚠️ Saved locally. Could not reach backend.', true);
      }
    });

    wrap.querySelectorAll('button[data-pv]').forEach((b) => {
      b.addEventListener('click', () => {
        const [pid, act] = b.getAttribute('data-pv').split('|');
        verifyPledgeLocal(pid, act);
        wrap.remove();
        mountDevStudio();
      });
    });
  }

  window.SG_EVENTS = {
    DONATION_CATS,
    getState,
    saveState,
    toggleRsvp,
    submitPledge,
    verifyPledgeLocal,
    syncFromBackend,
    renderPublicBoard,
    openBackdropModal,
    openDonateModal,
    openEventsTab,
    closeEventsTab,
    mountDevStudio
  };

  const path = String(window.location.pathname || '');
  const init = () => {
    if (/developer\.html/i.test(path)) mountDevStudio();
    else if (/welcome\.html/i.test(path)) mountWebsiteSection();
    else injectUserNavTabs();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 420));
  } else {
    setTimeout(init, 420);
  }
})();


;
/* === app.js === */
// ScrapGenius V2 — Jolly Interactive PWA Controller
// Integrates camera/upload, 30 paper-to-building items, XP Score Levels, 4 Skill Levels,
// Surprise Spin roulette, Scrapy mascot, emoji reactions, sounds & PNG share cards.
(function () {
  const STORAGE_KEY = 'scrapgenius_saves_v1';
  const PREFS_KEY = 'scrapgenius_prefs_v1';
  const G = window.SG_GAME;
  const V = window.SG_VISION;
  const S = window.SG_SOCIAL;
  const GN = window.SG_GENIUS;
  const AI = window.SG_AI;
  const GD = window.SG_GUARD;
  const SA = window.SG_AUDIT;
  const NET = window.SG_NET;
  const AU = window.SG_AUTH;
  const BL = window.SG_BILLING;
  const VC = window.SG_VOICE;
  const MK = window.SG_MARKET;
  const SC = window.SG_SHOWCASE;
  const SH = window.SG_SHIELD;
  const FN = window.SG_FUN;
  const TR = window.SG_TREE;
  const PA = window.SG_PHOTO_AUDIT;

  const state = {
    lang: 'tanglish',
    mode: 'comedy',
    scaleFilter: 'all',
    feedFilter: 'all',
    marketFilter: 'all',
    mktAngles: {},
    mktAngleMap: {},
    auctionAngle: 'front',
    auctionTimer: null,
    auditFilter: 'ALL',
    billingCycle: 'monthly',
    cleanupPhoto: null,
    cleanupLoc: null,
    cleanupDup: null,
    cleanupAudit: null,
    lastScanAudit: null,
    pendingFileName: '',
    rtPendingAudit: null,
    ciPendingAudit: null,
    view: 'home',
    currentItem: null,
    currentPhoto: null,
    currentGeo: null,
    refScale: 'auto',
    peekMax: false,
    selectedCond: 'empty',
    selectedGoal: 'useful',
    pendingCandidateId: null,
    pendingLoc: null,
    lastAi: null,
    lastAiBoxes: [],
    lastDup: null,
    isDupPreviewOnly: false,
    auditBaselineSig: null,
    auditPrevFrameSig: null,
    auditSteadyStreak: 0,
    auditLastEval: null,
    stepProofs: {},
    guideStepIdx: 0,
    guideStream: null,
    guideLoop: null,
    camHudLoop: null,
    camAiLoop: null,
    roastIdx: 0,
    tierIdx: 0,
    checkedSteps: {},
    timerSec: 120,
    timerRunning: false,
    timerHandle: null,
    cameraStream: null,
    facingMode: 'environment',
    pendingPhoto: null,
    saved: [],
    deferredPrompt: null,
    completedTiers: {}
  };

  try {
    const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    if (prefs.lang && window.SG_I18N[prefs.lang]) state.lang = prefs.lang;
    if (prefs.dark) document.body.classList.add('dark');
    state.saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(state.saved)) state.saved = [];
  } catch (_) {}

  const $ = (id) => document.getElementById(id);
  const t = () => window.SG_I18N[state.lang] || window.SG_I18N.tanglish;
  const pick = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.tanglish || obj.english || Object.values(obj)[0] || '';
  };

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        lang: state.lang,
        dark: document.body.classList.contains('dark')
      }));
    } catch (_) {}
  }

  function persistSaved() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved)); } catch (_) {}
  }

  // Register Service Worker safely — NEVER force-reload while camera/guide session is active!
  let swRegRef = null;
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        swRegRef = reg;
        if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
      }).catch(() => {});
    });
    let swRefreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const busyInCamera = ($('cameraModal') && !$('cameraModal').hidden) || ($('guideModal') && !$('guideModal').hidden);
      if (busyInCamera) {
        if (NET) NET.setPendingSwReload(true);
        if ($('updateReadyBtn')) $('updateReadyBtn').hidden = false;
        showToast('✨ Update ready — finish camera step then tap Refresh');
        return;
      }
      if (swRefreshing) return;
      swRefreshing = true;
      window.location.reload();
    });
  }

  if ($('updateReadyBtn')) {
    $('updateReadyBtn').addEventListener('click', () => window.location.reload());
  }

  if (NET) {
    NET.onStatus(({ status, retryCount, pendingSwReload }) => {
      const pill = $('netStatusPill');
      const lbl = $('netStatusText');
      if (!pill || !lbl) return;
      pill.classList.remove('offline', 'reconnecting');
      if (status === 'offline') {
        pill.classList.add('offline');
        lbl.textContent = 'Offline';
      } else if (status === 'reconnecting') {
        pill.classList.add('reconnecting');
        lbl.textContent = retryCount > 0 ? `Retry ${retryCount}/5` : 'Syncing...';
      } else {
        lbl.textContent = 'Online';
      }
      if ($('updateReadyBtn') && pendingSwReload) $('updateReadyBtn').hidden = false;
    });

    NET.onReconnect(() => {
      if (swRegRef && typeof swRegRef.update === 'function') swRegRef.update().catch(() => {});
      if (AI && AI.getStatus && AI.getStatus() === 'offline') {
        AI.resetAndRetry().then((ok) => {
          if (ok) showToast('🤖 Real AI Vision reconnected!');
        }).catch(() => {});
      }
    });

    if ($('netStatusPill')) {
      $('netStatusPill').addEventListener('click', async () => {
        showToast('🔄 Checking connection & reconnecting...');
        const ok = await NET.checkNow();
        showToast(ok ? '✅ Back online & synced!' : '⚠️ Still offline — offline mode active');
      });
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    $('installBtn').hidden = false;
  });

  $('installBtn').addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    try { await state.deferredPrompt.userChoice; } catch (_) {}
    state.deferredPrompt = null;
    $('installBtn').hidden = true;
  });

  // Phase 2 Real Vision AI integration hook
  async function analyzeWithRealVisionAI(_imageDataUrl) {
    // Plug in your secure backend endpoint (Gemini Vision API) here.
    return null;
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2500);
  }

  function triggerConfetti(count = 34) {
    const layer = $('confettiLayer');
    const colors = ['#1F7A54', '#F5A623', '#D9533D', '#2B7BB9', '#39B07C'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.25 + 's';
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function grantXp(amount, skillKey, anchorEl, challengeType) {
    if (AU && !AU.isLoggedIn()) return null;
    let finalAmount = amount;
    if (window.SG_MONITOR) {
      if (AU && AU.isLoggedIn()) {
        const cur = AU.getCurrentUser();
        if (cur && window.SG_MONITOR.isUserFrozen(cur.email || cur.userId)) {
          showToast('🧊 Account is under Developer review — points paused.');
          return null;
        }
      }
      if (typeof window.SG_MONITOR.evaluateXpGrant === 'function') {
        const lvInfo = G.getScoreLevelInfo ? G.getScoreLevelInfo() : { curr: { level: 1 } };
        const currLv = (lvInfo && lvInfo.curr && lvInfo.curr.level) || 1;
        const paceRes = window.SG_MONITOR.evaluateXpGrant(amount, currLv, challengeType || skillKey || 'task');
        if (!paceRes.allow) return null;
        finalAmount = paceRes.granted;
      }
    }
    const res = G.addXp(finalAmount, skillKey, anchorEl);
    try {
      if (window.SG_COMMUNITY && typeof window.SG_COMMUNITY.markDailyTaskDone === 'function') window.SG_COMMUNITY.markDailyTaskDone();
      if (window.SG_CHAT_GATE && typeof window.SG_CHAT_GATE.markTaskDone === 'function') window.SG_CHAT_GATE.markTaskDone();
      if (window.SG_REFERRAL && typeof window.SG_REFERRAL.onVerifiedTask === 'function') window.SG_REFERRAL.onVerifiedTask();
      if (window.SG_ECO_CUP && typeof window.SG_ECO_CUP.addVerifiedCredit === 'function') window.SG_ECO_CUP.addVerifiedCredit(1);
    } catch (_) {}
    if (challengeType) {
      const ch = G.progressChallenge(challengeType);
      if (ch && ch.completed) {
        setTimeout(() => {
          let bonusAmt = ch.challenge.reward;
          if (window.SG_MONITOR && typeof window.SG_MONITOR.evaluateXpGrant === 'function') {
            const lvNow = G.getScoreLevelInfo();
            const lvNum = (lvNow && lvNow.curr && lvNow.curr.level) || 1;
            const paceBonus = window.SG_MONITOR.evaluateXpGrant(bonusAmt, lvNum, 'challenge_bonus');
            if (!paceBonus.allow) return;
            bonusAmt = paceBonus.granted;
          }
          G.playSfx('win');
          triggerConfetti(28);
          showToast(`🎯 Challenge Complete! +${bonusAmt} Bonus XP`);
          const bonus = G.addXp(bonusAmt, 'comedy', $('challengeChip'));
          renderHud();
          if (bonus.leveledUp) openLevelUp(bonus.newLevel);
        }, 420);
      }
    }
    renderHud();
    if (res.leveledUp) {
      if (state.currentItem && state.view === 'result') renderGeometryPanel();
      setTimeout(() => openLevelUp(res.newLevel), 260);
    }
  }

  function openLevelUp(lvObj) {
    G.playSfx('levelup');
    triggerConfetti(48);
    $('levelUpMascot').innerHTML = G.getMascotSvg('cool');
    $('levelUpHeading').textContent = `Lv.${lvObj.level} — ${pick(lvObj.title)}`;
    $('levelUpSub').textContent = state.lang === 'tamil'
      ? 'செம மாஸ்! தொடர்ந்து ஸ்கேன் செய்து புது சாதனை படைக்கலாம்!'
      : 'Mass panra bro! Keep turning scrap & spaces into genius.';
    $('levelUpModal').hidden = false;
  }

  function renderHud() {
    const info = G.getScoreLevelInfo();
    const d = G.getData();
    $('hudLevelBadge').textContent = `Lv.${info.curr.level}`;
    $('hudRankTitle').textContent = `${info.curr.badge} ${pick(info.curr.title)}`;
    $('hudStreak').textContent = `🔥 ${d.streak}d`;
    $('hudXpBar').style.width = `${info.pct}%`;
    $('hudXpText').textContent = info.next ? `${info.xp} / ${info.next.minXp} XP` : `${info.xp} XP • MAX!`;
    $('hudScore').textContent = Number(d.score || 0).toLocaleString('en-IN');

    $('hudSkillsMini').innerHTML = G.getAllSkills().map((sk) => `
      <span class="hud-sk-pill" title="${pick(sk.meta.name)}">${sk.meta.icon} Lv.${sk.level}</span>
    `).join('');

    const ch = G.getChallenge();
    const chBtn = $('challengeChip');
    chBtn.classList.toggle('done', ch.claimed);
    chBtn.disabled = !!ch.claimed;
    $('challengeText').textContent = ch.claimed
      ? 'Today’s Task Done ✅'
      : `${pick(ch.label)} (${ch.progress}/${ch.target})`;

    $('soundIcon').textContent = d.soundOn ? '🔊' : '🔇';
  }

  function renderMascot() {
    $('homeMascotSlot').innerHTML = G.getMascotSvg('happy');
    $('profileMascot').innerHTML = G.getMascotSvg('cool');
    const mood = state.mode === 'comedy' ? 'wink' : 'cool';
    $('resultMascotSlot').innerHTML = G.getMascotSvg(mood);
  }

  function formatMoney(n) {
    if (n >= 100000) return '₹' + (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L+';
    if (n >= 10000) return '₹' + Math.round(n / 1000) + 'k';
    return '₹' + Number(n || 0).toLocaleString('en-IN');
  }

  function getScaleLabel(scale) {
    const d = t();
    if (scale === 'macro') return d.scaleMacro;
    if (scale === 'midi') return d.scaleMidi;
    return d.scaleMicro;
  }

  function getDiffLabel(diff) {
    const d = t();
    if (diff === 'pro') return d.difficultyPro;
    if (diff === 'med') return d.difficultyMed;
    return d.difficultyEasy;
  }

  function getTimeLabel(tier) {
    if (tier.timeLabel) return tier.timeLabel;
    return `${tier.minutes} ${t().minutesLabel}`;
  }

  function applyI18N() {
    const d = t();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (d[key]) el.textContent = d[key];
    });
    $('itemSearchInput').placeholder = d.orType;
    $('confirmItemInput').placeholder = d.customPlaceholder;
    $('headerTagline').textContent = state.lang === 'tamil' ? 'பேப்பர் முதல் பில்டிங் வரை' : 'Paper to Buildings';
    $('surpriseLabel').textContent = state.lang === 'tamil' ? 'சர்ப்ரைஸ் ஸ்பின்' : 'Surprise Spin';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    $('themeIcon').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    updateSavedBadge();
    renderHud();
    renderMascot();
    renderCatalog();
    if (state.currentItem) renderResult();
    renderSavedView();
    renderSocialView();
  }

  function switchView(name) {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if (!loggedIn && name !== 'market') {
      showToast('🔐 Please sign in (Free or Paid) to unlock Scan, Tasks & Live!');
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      return;
    }
    state.view = name;
    document.body.classList.toggle('on-saved-view', name === 'saved');
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const targetId = name === 'home' ? 'viewHome'
      : name === 'result' ? 'viewResult'
      : name === 'social' ? 'viewSocial'
      : name === 'market' ? 'viewMarket'
      : name === 'fun' ? 'viewFun'
      : name === 'saved' ? 'viewSaved'
      : 'viewRoadmap';
    $(targetId).classList.add('active');

    document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
      const match = btn.dataset.view === (name === 'result' ? 'home' : name);
      btn.classList.toggle('active', match);
    });

    if (name === 'saved') renderSavedView();
    if (name === 'social') {
      renderSocialView();
      if (window.SG_ECO_MAP) {
        setTimeout(() => window.SG_ECO_MAP.renderMap('ecoHaloMapCanvas'), 80);
        document.querySelectorAll('[data-halo-filter]').forEach((btn) => {
          if (btn.dataset.haloBound === '1') return;
          btn.dataset.haloBound = '1';
          btn.addEventListener('click', () => {
            document.querySelectorAll('[data-halo-filter]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            window.SG_ECO_MAP.setFilter(btn.dataset.haloFilter);
          });
        });
        const locBtn = $('ecoMapLocateBtn');
        if (locBtn && locBtn.dataset.locBound !== '1') {
          locBtn.dataset.locBound = '1';
          locBtn.addEventListener('click', () => window.SG_ECO_MAP.locateUserLive(true));
        }
      }
    }
    if (name === 'market') renderMarketView();
    if (name === 'fun' && typeof renderFunAndTree === 'function') renderFunAndTree();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateSavedBadge() {
    const badge = $('savedBadgeCount');
    badge.textContent = state.saved.length;
    badge.hidden = state.saved.length === 0;
  }

  function renderCatalog() {
    const grid = $('itemGrid');
    const items = window.SG_ITEMS.filter((it) => state.scaleFilter === 'all' || it.scale === state.scaleFilter);

    grid.innerHTML = items.map((item) => {
      const scClass = item.scale === 'macro' ? 'scale-macro' : item.scale === 'midi' ? 'scale-midi' : 'scale-micro';
      return `
        <button class="item-card" type="button" data-item-id="${item.id}">
          <div class="item-card-top">
            <span class="item-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="scale-chip ${scClass}">${getScaleLabel(item.scale)}</span>
          </div>
          <h3 class="item-name">${pick(item.name)}</h3>
          <div class="item-foot">
            <span>${item.category}</span>
            <span class="item-save">${item.savingsLabel || formatMoney(item.maxSavings)}</span>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.item-card').forEach((card) => {
      card.addEventListener('click', () => {
        G.playSfx('pop');
        const found = window.SG_ITEMS.find((x) => x.id === card.dataset.itemId);
        if (found) runScan(found, null, false);
      });
    });

    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.scale === state.scaleFilter);
    });
  }

  function matchItemFromQuery(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return null;
    let best = null;
    let bestScore = 0;
    for (const item of window.SG_ITEMS) {
      let score = 0;
      const names = [item.name.english, item.name.tanglish, item.name.tamil].join(' ').toLowerCase();
      if (names.includes(q)) score += 10;
      for (const kw of item.keywords || []) {
        const k = kw.toLowerCase();
        if (q === k) score += 12;
        else if (q.includes(k) || k.includes(q)) score += Math.min(k.length, 6);
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore >= 3 ? best : window.SG_buildCustomItem(query);
  }

  function runSurpriseSpin(anchorEl) {
    stopTimer();
    const pool = window.SG_ITEMS;
    const overlay = $('scanOverlay');
    const media = $('scanPreviewMedia');
    const status = $('scanStatusText');
    if ($('scanBrainSteps')) $('scanBrainSteps').innerHTML = '';
    overlay.hidden = false;
    let ticks = 0;
    let chosen = pool[0];

    const iv = setInterval(() => {
      chosen = pool[Math.floor(Math.random() * pool.length)];
      media.innerHTML = `<span aria-hidden="true">${chosen.emoji}</span>`;
      status.textContent = `🎲 ${pick(chosen.name)}...`;
      G.playSfx('spin');
      ticks += 1;
      if (ticks >= 10) {
        clearInterval(iv);
        overlay.hidden = true;
        finishScan(chosen, null, anchorEl, true);
      }
    }, 105);
  }

  function runScan(item, photoDataUrl, fromSpin, geoData, initialTier) {
    stopTimer();
    const overlay = $('scanOverlay');
    const media = $('scanPreviewMedia');
    const status = $('scanStatusText');
    const stepsWrap = $('scanBrainSteps');
    const lines = t().loadingLines;
    const chain = GN ? GN.getThinkingChain(item, state.lang, state.selectedCond, state.selectedGoal) : [];

    media.innerHTML = photoDataUrl
      ? `<img src="${photoDataUrl}" alt="Scanning preview" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    if (stepsWrap && chain.length) {
      stepsWrap.innerHTML = chain.map((s, i) => `
        <div class="scan-brain-step ${i === 0 ? 'active' : ''}" data-think-idx="${i}">
          <span>${s.icon}</span>
          <span>${s.label}</span>
          <span class="scan-brain-state">${i === 0 ? '⚡' : '•'}</span>
        </div>
      `).join('');
    }

    let stepIdx = 0;
    status.textContent = lines[0];
    overlay.hidden = false;
    G.playSfx('scan');

    const interval = setInterval(() => {
      stepIdx += 1;
      status.textContent = lines[stepIdx % lines.length];
      if (stepsWrap && chain.length) {
        stepsWrap.querySelectorAll('.scan-brain-step').forEach((el, idx) => {
          const isDone = idx < stepIdx;
          const isAct = idx === stepIdx;
          el.classList.toggle('done', isDone);
          el.classList.toggle('active', isAct);
          const st = el.querySelector('.scan-brain-state');
          if (st) st.textContent = isDone ? '✅' : isAct ? '⚡' : '•';
        });
      }
      G.playSfx('think', stepIdx);
    }, 340);

    setTimeout(() => {
      clearInterval(interval);
      G.playSfx('cheer');
      overlay.hidden = true;
      finishScan(item, photoDataUrl, null, fromSpin, geoData, initialTier);
    }, 1480);
  }

  function finishScan(item, photoDataUrl, anchorEl, fromSpin, geoData, initialTier) {
    state.currentItem = item;
    state.currentPhoto = photoDataUrl;
    state.currentGeo = geoData || (photoDataUrl ? state.currentGeo : null);
    state.peekMax = false;
    state.roastIdx = 0;
    state.tierIdx = typeof initialTier === 'number' ? initialTier : (state.selectedGoal === 'big' ? 2 : state.selectedGoal === 'useful' ? 1 : 0);
    state.checkedSteps = {};
    resetTimerToTier();
    renderResult();
    switchView('result');
    G.playSfx('roast');
    if (state.isDupPreviewOnly) {
      showToast('ℹ️ Duplicate photo — Preview Only (0 XP added)');
      state.isDupPreviewOnly = false;
      return;
    }
    const skKey = G.skillForScale(item.scale);
    grantXp(item.scale === 'macro' ? 25 : 15, skKey, anchorEl || $('resultSkillReward'), fromSpin ? 'spin' : (item.scale === 'macro' ? 'macro' : null));
    if (fromSpin && item.scale === 'macro') G.progressChallenge('macro');
    triggerDailyTask('scan', $('resultSkillReward'));
  }

  function renderResult() {
    const item = state.currentItem;
    if (!item) return;

    const media = $('resultMedia');
    media.innerHTML = state.currentPhoto
      ? `<img src="${state.currentPhoto}" alt="${pick(item.name)}" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;

    $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool');

    const sc = $('resultScaleTag');
    sc.textContent = getScaleLabel(item.scale);
    sc.className = `scale-chip ${item.scale === 'macro' ? 'scale-macro' : item.scale === 'midi' ? 'scale-midi' : 'scale-micro'}`;

    $('resultCategoryTag').textContent = item.category;
    const skKey = G.skillForScale(item.scale);
    const skMeta = G.SKILL_META[skKey];
    $('resultSkillReward').textContent = `${skMeta.icon} ${pick(skMeta.name)}`;
    $('resultName').textContent = pick(item.name);

    const quoteEl = $('resultQuote');
    const roasts = (item.roasts && item.roasts[state.lang]) || (item.roasts && item.roasts.tanglish) || ['Ready to reuse!'];
    if (state.mode === 'comedy') {
      quoteEl.textContent = `“${roasts[state.roastIdx % roasts.length]}”`;
      quoteEl.classList.remove('serious');
      $('roastAgainBtn').hidden = false;
    } else {
      quoteEl.textContent = t().seriousNote;
      quoteEl.classList.add('serious');
      $('roastAgainBtn').hidden = true;
    }

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });

    // Update reaction counts
    $('reactionBar').querySelectorAll('[data-rcount]').forEach((b) => {
      b.textContent = G.getReactionCount(item.id, b.dataset.rcount);
    });

    $('statKuppai').textContent = `${item.kuppaiScore}/10`;
    $('statPotential').textContent = `${item.potentialScore}%`;
    $('statSavings').textContent = item.savingsLabel || formatMoney(item.maxSavings);
    $('statImpact').textContent = item.impactText || (item.weightKg ? `${item.weightKg} kg` : 'High');

    if (item.safety) {
      $('safetyBanner').hidden = false;
      $('safetyText').textContent = pick(item.safety);
    } else {
      $('safetyBanner').hidden = true;
    }

    document.querySelectorAll('.tier-tab').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === state.tierIdx);
    });

    renderTransformShowcase();
    renderGeometryPanel();
    renderTier();
  }

  function getCondLabel(c) {
    if (c === 'broken') return 'Broken / Torn';
    if (c === 'old') return 'Old / Unused';
    if (c === 'street') return 'Street Waste';
    return 'Empty / Spare';
  }

  function getTierOutcomeIcon(tierIdx, scale) {
    if (scale === 'macro') return tierIdx === 0 ? '🎨' : tierIdx === 1 ? '☕' : '☀️';
    if (tierIdx === 0) return '⚡';
    if (tierIdx === 1) return '🌱';
    return '🏆';
  }

  function renderTransformShowcase() {
    const item = state.currentItem;
    if (!item || !$('transformCard')) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const geo = state.currentGeo || syntheticGeoForItem(item);

    $('tfBeforeMedia').innerHTML = state.currentPhoto
      ? `<img src="${state.currentPhoto}" alt="${pick(item.name)}" />`
      : `<span aria-hidden="true">${item.emoji}</span>`;
    $('tfBeforeName').textContent = pick(item.name);
    $('tfBeforeMeta').textContent = `${getCondLabel(state.selectedCond)} • ${geo.dims}`;

    $('tfAfterIcon').textContent = getTierOutcomeIcon(state.tierIdx, item.scale);
    $('tfAfterName').textContent = pick(tier.title);
    $('tfAfterMeta').textContent = `Saves ${formatMoney(tier.savings)} • ${getTimeLabel(tier)}`;

    const row = $('tfOptionsRow');
    row.innerHTML = item.tiers.map((tr, i) => `
      <button type="button" class="tf-opt-card ${i === state.tierIdx ? 'active' : ''}" data-tf-idx="${i}">
        <div class="tf-opt-top">
          <span>${getTierOutcomeIcon(i, item.scale)} Option ${i + 1}</span>
          <span>⏱️ ${getTimeLabel(tr)}</span>
        </div>
        <div class="tf-opt-title">${pick(tr.title)}</div>
        <div class="tf-opt-save">Save ${formatMoney(tr.savings)}</div>
      </button>
    `).join('');

    row.querySelectorAll('.tf-opt-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        G.playSfx('pop');
        state.tierIdx = Number(btn.dataset.tfIdx);
        resetTimerToTier();
        renderResult();
      });
    });
  }

  function renderGeniusBrainCard() {
    const item = state.currentItem;
    const card = $('geniusBrainCard');
    if (!item || !card || !GN) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const geo = state.currentGeo || syntheticGeoForItem(item);
    const lvInfo = G.getScoreLevelInfo();
    const playerLv = lvInfo.curr.level;
    const tm = G.getTierMeta(state.tierIdx);
    const isUnlocked = playerLv >= tm.minLevel;
    const bp = GN.getGeniusBlueprint(item, tier, state.tierIdx, geo, state.lang, state.selectedCond, state.selectedGoal, playerLv);
    const reqs = (tm.reqs && tm.reqs[state.lang]) || (tm.reqs && tm.reqs.english) || [];
    const planAllowed = !BL || BL.canAccessTier(state.tierIdx);
    const reqPlanName = state.tierIdx === 2 ? 'Master & Seller' : 'Pro Maker';
    const acctPreview = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { discountPct: 0, score: 0 };

    card.innerHTML = `
      ${!planAllowed ? `
        <div class="paywall-banner">
          <span>🔒 <strong>${reqPlanName}</strong> unlocks full ${tm.band} access &amp; ${tm.xpMult}× XP! Your Eco Score (${acctPreview.score}/100) gives <strong>${acctPreview.discountPct}% off</strong>.</span>
          <button id="inlineUnlockPlanBtn" class="btn btn-primary btn-sm" type="button">💎 View Plans</button>
        </div>
      ` : ''}
      <div class="gb-band-row">
        <span class="gb-band-pill" style="background:${tm.color}">${tm.stars} ${tm.band} • ${tm.xpMult}× XP</span>
        <span class="tier-diff-chip">🎯 ${bp.precisionTarget}</span>
        ${isUnlocked
          ? `<span class="tier-diff-chip" style="background:var(--primary-soft);color:var(--primary)">✅ Unlocked (Lv.${playerLv})</span>`
          : `<span class="gb-lock-note">👀 Challenge Preview • Full Unlock at Lv.${tm.minLevel}</span>`}
      </div>
      <div class="gb-head">
        ${GN.getBrainSvg(bp.iqScore)}
        <div class="gb-head-text">
          <span class="gb-kicker">🧠 ${bp.geniusLabel}</span>
          <h3>${pick(tier.title)}</h3>
          <p>${pick({ tanglish: 'Why this works, pro hack, swap & earn idea — level-ku yethamathiri deep guidance!', tamil: 'உங்கள் நிலைக்கு ஏற்ப ஆழமான யோசனை, ப்ரோ ஹேக், மாற்று பொருள் & வருமான வழி!', english: 'Why it works, pro upgrade, swaps & earn spark — tailored to your mastery level!' })}</p>
        </div>
      </div>
      <div class="gb-meters">
        ${bp.meters.map((m) => `
          <div class="gb-meter">
            <div class="gb-meter-top"><span>${m.icon} ${m.name}</span><span>${m.val}%</span></div>
            <div class="gb-meter-track"><div class="gb-meter-fill" style="width:${m.val}%;background:${m.color}"></div></div>
          </div>
        `).join('')}
      </div>
      <div class="gb-cards-grid">
        ${bp.cards.map((c) => `
          <div class="gb-card">
            <div class="gb-card-title"><span>${c.icon}</span><span>${c.title}</span></div>
            <p>${c.body}</p>
          </div>
        `).join('')}
      </div>
      ${bp.masterBrief ? `
        <div class="gb-master-brief">
          <strong>${bp.masterBrief.title}</strong>
          <p>${bp.masterBrief.body}</p>
        </div>
      ` : ''}
      <div class="gb-req-box">
        <div class="gb-req-title">
          <span>📋 ${pick(tm.label)} Mastery Criteria (${reqs.length} checks)</span>
          <span style="color:var(--primary)">+${tm.stepXp} XP/step • +${tm.completeXp} XP Trophy</span>
        </div>
        <ul class="gb-req-list">
          ${reqs.map((r) => `<li class="gb-req-item"><span>◆</span><span>${r}</span></li>`).join('')}
        </ul>
      </div>
      <div class="gb-safety">🛡️ ${bp.safetyTip}</div>
    `;
    const unlockBtn = $('inlineUnlockPlanBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', () => openPlansModal('tier_gate'));
  }

  function showStepHype(stepIdx, totalSteps) {
    const banner = $('stepHypeBanner');
    const txtEl = $('stepHypeText');
    const icoEl = $('stepHypeMascot');
    if (!banner || !txtEl || !GN) return;
    const item = state.currentItem;
    const msg = GN.getStepHypeReply(stepIdx, totalSteps, state.lang, item ? pick(item.name) : '');
    const icons = ['🚀', '⚡', '🔥', '🌟', '🏆'];
    icoEl.textContent = stepIdx >= totalSteps - 1 ? '🏆' : icons[stepIdx % (icons.length - 1)];
    txtEl.textContent = msg;
    banner.hidden = false;
    banner.style.animation = 'none';
    void banner.offsetWidth;
    banner.style.animation = '';
  }

  function openCongratsModal(totalSteps, bonusXp) {
    const item = state.currentItem;
    const modal = $('congratsModal');
    if (!item || !modal || !GN) return;
    const tier = item.tiers[state.tierIdx] || item.tiers[0];
    const tm = G.getTierMeta(state.tierIdx);
    const reward = typeof bonusXp === 'number' ? bonusXp : tm.completeXp;
    const savedTxt = formatMoney(tier.savings);
    const copy = GN.getCongratsCopy(state.lang, pick(item.name), pick(tier.title), reward, savedTxt);

    $('congratsTrophySlot').innerHTML = `<div class="congrats-emblem-row"><img src="./assets/genius-emblem.jpg" alt="ScrapGenius Champion" class="emblem-img" />${GN.getTrophySvg()}</div>`;
    $('congratsKicker').textContent = `${tm.stars} ${tm.band} • ${copy.kicker}`;
    $('congratsTitle').textContent = copy.title;
    $('congratsSub').textContent = copy.sub;
    $('congratsStats').innerHTML = `
      <div class="congrats-stat"><span>STEPS DONE</span><strong>${totalSteps}/${totalSteps} ✅</strong></div>
      <div class="congrats-stat"><span>VALUE SAVED</span><strong>${savedTxt}</strong></div>
      <div class="congrats-stat"><span>BONUS XP</span><strong>+${reward} XP 🎉</strong></div>
    `;
    modal.hidden = false;
  }

  function renderTier() {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    if (!tier) return;
    const tm = G.getTierMeta(state.tierIdx);

    renderGeniusBrainCard();

    $('tierTitle').textContent = pick(tier.title);
    $('tierTimePill').textContent = `⏱️ ${getTimeLabel(tier)}`;
    $('tierDiffPill').textContent = `${tm.stars} ${pick(tm.label)}`;
    $('tierSavePill').textContent = `💰 ${formatMoney(tier.savings)}`;

    const mats = (tier.materials && tier.materials[state.lang]) || (tier.materials && tier.materials.english) || [];
    $('materialsList').innerHTML = mats.map((m) => `<li>${m}</li>`).join('');

    const steps = (tier.steps && tier.steps[state.lang]) || (tier.steps && tier.steps.english) || [];
    const tierKey = `${item.id}_${state.tierIdx}`;
    const checks = state.checkedSteps[tierKey] || {};
    if ($('stepHypeBanner')) {
      const doneSoFar = Object.values(checks).filter(Boolean).length;
      if (doneSoFar === 0) $('stepHypeBanner').hidden = true;
    }

    $('stepsList').innerHTML = steps.map((step, i) => {
      const done = Boolean(checks[i]);
      return `
        <li class="step-item ${done ? 'done' : ''}" data-step="${i}">
          <input type="checkbox" ${done ? 'checked' : ''} aria-label="Step ${i + 1}" />
          <span><strong>${i + 1}.</strong> ${step}</span>
        </li>
      `;
    }).join('');

    $('stepsList').querySelectorAll('.step-item').forEach((li) => {
      li.addEventListener('click', (e) => {
        const idx = Number(li.dataset.step);
        const cb = li.querySelector('input');
        if (e.target !== cb) cb.checked = !cb.checked;
        if (!state.checkedSteps[tierKey]) state.checkedSteps[tierKey] = {};
        const wasDone = Boolean(state.checkedSteps[tierKey][idx]);
        state.checkedSteps[tierKey][idx] = cb.checked;
        li.classList.toggle('done', cb.checked);
        const allDone = updateChecklistProgress(steps.length, state.checkedSteps[tierKey]);

        if (cb.checked && !wasDone) {
          const doneCount = Object.values(state.checkedSteps[tierKey]).filter(Boolean).length;
          G.playSfx('step', doneCount);
          showStepHype(doneCount - 1, steps.length);
          if ($('resultMascotSlot')) {
            $('resultMascotSlot').innerHTML = G.getMascotSvg('wow');
            setTimeout(() => { $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool'); }, 900);
          }
          // Anti-cheat: Manual checkbox ticks give 0 XP — use Live/Photo Audited Guide for real step XP!
          if (allDone) {
            state.completedTiers[tierKey] = true;
            setTimeout(() => {
              G.playSfx('congrats');
              triggerConfetti(58);
              openCongratsModal(steps.length, 0);
            }, 340);
          } else {
            triggerConfetti(10);
          }
        }
      });
    });

    updateChecklistProgress(steps.length, checks);
    updateTimerDisplay();
  }

  function updateChecklistProgress(total, checks) {
    const doneCount = Object.values(checks || {}).filter(Boolean).length;
    $('checklistProgressText').textContent = `${doneCount}/${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $('checklistProgressBar').style.width = `${pct}%`;
    return total > 0 && doneCount === total;
  }

  // Timer
  function resetTimerToTier() {
    stopTimer();
    const tier = state.currentItem && state.currentItem.tiers[state.tierIdx];
    state.timerSec = (tier ? Math.max(1, tier.minutes || 5) : 5) * 60;
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    const m = String(Math.floor(state.timerSec / 60)).padStart(2, '0');
    const s = String(state.timerSec % 60).padStart(2, '0');
    $('timerDisplay').textContent = `${m}:${s}`;
    $('timerToggleBtn').textContent = state.timerRunning ? t().pauseTimer : t().startTimer;
  }

  function stopTimer() {
    state.timerRunning = false;
    if (state.timerHandle) { clearInterval(state.timerHandle); state.timerHandle = null; }
    updateTimerDisplay();
  }

  $('timerToggleBtn').addEventListener('click', () => {
    if (state.timerRunning) { stopTimer(); return; }
    G.playSfx('pop');
    state.timerRunning = true;
    updateTimerDisplay();
    state.timerHandle = setInterval(() => {
      if (state.timerSec > 0) { state.timerSec -= 1; updateTimerDisplay(); }
      else {
        stopTimer();
        G.playSfx('win');
        triggerConfetti();
        showToast('⏰ Time up! Mass build ready!');
      }
    }, 1000);
  });

  $('timerResetBtn').addEventListener('click', resetTimerToTier);

  // Save Build
  $('saveBuildBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    state.saved.unshift({
      uid: Date.now().toString(36),
      itemId: item.id,
      emoji: item.emoji,
      scale: item.scale,
      itemName: item.name,
      tierTitle: tier.title,
      savings: tier.savings || 0,
      weightKg: item.weightKg || 0,
      photo: state.currentPhoto ? state.currentPhoto.slice(0, 220000) : null,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    });
    persistSaved();
    updateSavedBadge();
    G.playSfx('win');
    triggerConfetti(38);
    showToast(t().builtDone);
    const tm = G.getTierMeta(state.tierIdx);
    const baseXp = item.scale === 'macro' ? 120 : item.scale === 'midi' ? 80 : 60;
    const xpGain = Math.round(baseXp * tm.xpMult);
    grantXp(xpGain, G.skillForScale(item.scale), $('saveBuildBtn'), 'save');
    if (AU) AU.logEvent('BUILD_SAVED', 'ECO', `${pick(item.name)} — ${pick(tier.title)} (${tm.band}, +${xpGain} XP)`);
  });

  function renderSavedView() {
    const info = G.getScoreLevelInfo();
    const d = G.getData();
    if (window.SG_PROFILE && typeof window.SG_PROFILE.renderProfileHero === 'function') {
      window.SG_PROFILE.renderProfileHero();
    } else {
      $('profileMascot').innerHTML = `<img src="./assets/genius-emblem.jpg" alt="ScrapGenius mascot" class="emblem-img" />`;
    }
    $('profileLvBadge').textContent = `Lv.${info.curr.level}`;
    $('profileStreakBadge').textContent = `🔥 ${d.streak} Day Streak`;
    $('profileRankName').textContent = `${info.curr.badge} ${pick(info.curr.title)}`;
    $('profileXpBar').style.width = `${info.pct}%`;
    $('profileXpText').textContent = info.next ? `${info.xp} / ${info.next.minXp} XP` : `${info.xp} XP • MAX!`;
    $('profileScoreVal').textContent = Number(d.score || 0).toLocaleString('en-IN');
    renderAccountAuditPanel();

    if ($('masteryRoadmap')) {
      $('masteryRoadmap').innerHTML = G.SCORE_LEVELS.map((lv) => {
        const unlocked = info.xp >= lv.minXp;
        const isCurrent = info.curr.level === lv.level;
        return `
          <div class="mr-node ${unlocked ? 'unlocked' : ''} ${isCurrent ? 'current' : ''}">
            <div class="mr-top">
              <span>${lv.badge} Lv.${lv.level}</span>
              <span class="mr-band" style="background:${lv.color}">${lv.band}</span>
            </div>
            <div class="mr-title">${pick(lv.title)}</div>
            <div class="mr-unlock">${pick(lv.unlock)}</div>
            <div class="mr-xp">${unlocked ? (isCurrent ? '🔥 Current Rank' : '✅ Mastered') : `🔒 ${lv.minXp.toLocaleString('en-IN')} XP`}</div>
          </div>
        `;
      }).join('');
    }

    $('skillsGrid').innerHTML = G.getAllSkills().map((sk) => `
      <div class="skill-card">
        <div class="skill-head">
          <span class="skill-ico">${sk.meta.icon}</span>
          <div>
            <strong>${pick(sk.meta.name)}</strong>
            <small>${pick(sk.meta.desc)}</small>
          </div>
          <span class="skill-lv">Lv.${sk.level}</span>
        </div>
        <div class="skill-track">
          <div class="skill-bar" style="width:${sk.pct}%;background:${sk.meta.color}"></div>
        </div>
        <div class="skill-foot">${sk.xp} XP ${sk.nextMin ? `• Next at ${sk.nextMin} XP` : '• MAXED!'}</div>
      </div>
    `).join('');

    const totalRs = state.saved.reduce((sum, x) => sum + Number(x.savings || 0), 0);
    const totalKg = state.saved.reduce((sum, x) => sum + Number(x.weightKg || 0), 0);
    const stats = { count: state.saved.length, savedRs: totalRs, weightKg: totalKg };

    $('sumCount').textContent = stats.count;
    $('sumSavings').textContent = formatMoney(totalRs);
    $('sumWeight').textContent = `${totalKg.toFixed(1)} kg`;

    $('badgesGrid').innerHTML = window.SG_BADGES.map((b) => {
      const unlocked = b.req(stats);
      return `
        <div class="badge-card ${unlocked ? 'unlocked' : ''}">
          <span class="badge-ico" aria-hidden="true">${b.icon}</span>
          <div>
            <strong>${pick(b.name)}</strong>
            <span>${pick(b.desc)}</span>
          </div>
        </div>
      `;
    }).join('');

    const list = $('savedList');
    if (state.saved.length === 0) {
      list.innerHTML = `<div class="saved-empty">${t().savedEmpty}</div>`;
      return;
    }

    list.innerHTML = state.saved.map((entry) => `
      <div class="saved-row">
        <div class="saved-thumb">
          ${entry.photo ? `<img src="${entry.photo}" alt="" />` : `<span aria-hidden="true">${entry.emoji || '✨'}</span>`}
        </div>
        <div class="saved-meta">
          <strong>${pick(entry.tierTitle)}</strong>
          <span>${pick(entry.itemName)} • ${formatMoney(entry.savings)} • ${entry.createdAt}</span>
        </div>
        <button class="btn btn-ghost btn-sm" data-del-uid="${entry.uid}" type="button">${t().deleteItem}</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-del-uid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.saved = state.saved.filter((x) => x.uid !== btn.dataset.delUid);
        persistSaved();
        updateSavedBadge();
        renderSavedView();
      });
    });
  }

  // Build synthetic geometry for catalog/text items without photo
  function syntheticGeoForItem(item) {
    const scale = state.refScale !== 'auto' ? state.refScale : (item.scale || 'micro');
    const isMacro = scale === 'macro';
    const isMidi = scale === 'midi';
    const aspectRatio = isMacro ? 1.55 : item.id === 'plastic_bottle' || item.id === 'shampoo_bottle' ? 0.48 : 1.18;
    const box = aspectRatio < 0.7
      ? { x: 0.32, y: 0.12, w: 0.36, h: 0.76 }
      : isMacro
      ? { x: 0.1, y: 0.16, w: 0.8, h: 0.68 }
      : { x: 0.2, y: 0.18, w: 0.6, h: 0.64 };
    const dims = isMacro ? '~14 × 9 m' : isMidi ? '~95 × 68 cm' : (aspectRatio < 0.7 ? '~9 × 22 cm' : '~20 × 15 cm');
    const areaText = isMacro ? '~126 m²' : isMidi ? '~0.65 m²' : '~280 cm²';
    return {
      box, centerX: 0.5, centerY: 0.5, offsetDist: 0, fillRatio: 52, aspectRatio,
      brightness: 72, sharpness: 68, tiltDeg: 0,
      swatches: isMacro
        ? [{ hex: '#8B918E' }, { hex: '#C68B59' }, { hex: '#4B7B5C' }]
        : isMidi
        ? [{ hex: '#5D7D9A' }, { hex: '#9E734E' }, { hex: '#39403C' }]
        : [{ hex: '#39B07C' }, { hex: '#F5A623' }, { hex: '#DCE3DD' }],
      materialTone: isMacro ? 'concrete_metal' : isMidi ? 'cardboard_wood' : 'plastic_denim',
      shapeClass: aspectRatio < 0.7 ? 'tall_vertical' : isMacro ? 'wide_horizontal' : 'boxy',
      estimatedScale: scale,
      dims, areaText,
      cutHint: isMacro ? 'Zone split: 35% public / 65% utility' : (aspectRatio < 0.7 ? 'Primary cut at 35% from top' : 'Fold / cut along 50% axis'),
      tolerance: isMacro ? 'Verify load limit, drainage & fire exit width' : isMidi ? 'Sand edges ±2 mm; test load' : 'Trim cleanly ±3 mm; tape sharp edge',
      co2Text: isMacro ? '~1,800 kg CO₂ saved vs rebuild' : isMidi ? '~8.2 kg CO₂ saved' : '~0.65 kg CO₂ saved',
      candidateId: item.id, alignmentStatus: 'centered', lightingStatus: 'good', confidence: 92,
      cutLine: isMacro ? { type: 'grid', ratio: 0.5, label: 'ZONE GRID' }
        : aspectRatio < 0.7 ? { type: 'horizontal', ratio: 0.35, label: 'CUT 35%' }
        : { type: 'diagonal', ratio: 0.45, label: 'FOLD / CUT' }
    };
  }

  function effectiveGeniusLevel() {
    if (state.peekMax) return 6;
    return G.getScoreLevelInfo().curr.level;
  }

  function renderGeometryPanel() {
    const item = state.currentItem;
    if (!item || !V) return;
    if (!state.currentGeo) state.currentGeo = syntheticGeoForItem(item);
    const geo = state.currentGeo;
    const lv = effectiveGeniusLevel();

    // Update scale ref buttons
    document.querySelectorAll('.ref-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.ref === state.refScale);
    });
    $('peekMaxBtn').textContent = state.peekMax ? '🔒 Back to My Level' : '👀 Peek Lv.6 Details';

    // Draw schematic or photo with live blueprint overlay
    const cv = $('geoCanvas');
    const drawWithBg = (imgEl) => {
      if (imgEl) {
        V.drawGeometryOverlay(cv, imgEl, geo, lv, 0);
        if (AI && state.lastAiBoxes && state.lastAiBoxes.length) {
          AI.drawAiBoxes(cv, state.lastAiBoxes);
        }
      } else {
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#182A21';
        ctx.fillRect(0, 0, cv.width, cv.height);
        // subtle drafting blueprint ticks
        ctx.strokeStyle = 'rgba(203, 231, 216, 0.12)';
        ctx.lineWidth = 1;
        for (let x = 24; x < cv.width; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cv.height); ctx.stroke(); }
        for (let y = 24; y < cv.height; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke(); }
        ctx.font = '88px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.emoji, cv.width / 2, cv.height / 2 + 28);
        ctx.textAlign = 'left';
        V.drawGeometryOverlay(cv, null, geo, lv, 0);
      }
    };

    if (state.currentPhoto) {
      const img = new Image();
      img.onload = () => drawWithBg(img);
      img.src = state.currentPhoto;
    } else {
      drawWithBg(null);
    }

    // Progressive Genius Level Metrics
    const metrics = [
      { minLv: 1, k: 'Shape / Class', v: geo.shapeClass.replace(/_/g, ' ') },
      { minLv: 1, k: 'Confidence', v: `${geo.confidence}%` },
      { minLv: 2, k: 'Aspect Ratio', v: `${geo.aspectRatio} : 1` },
      { minLv: 2, k: 'Guide Cut-Line', v: geo.cutHint },
      { minLv: 3, k: 'Est. Size', v: geo.dims },
      { minLv: 3, k: 'Surface Area', v: geo.areaText },
      { minLv: 4, k: 'Tolerance / Check', v: geo.tolerance },
      { minLv: 4, k: 'CO₂ Impact', v: geo.co2Text },
      { minLv: 5, k: 'Tilt & Sharpness', v: `${geo.tiltDeg}° • ${geo.sharpness}%` },
      { minLv: 6, k: 'Master Tip', v: state.currentItem.scale === 'macro' ? 'Solar + Rainwater = Double Savings!' : 'Modular join = zero glue waste!' }
    ];

    $('geoMetricsGrid').innerHTML = metrics.map((m) => {
      const ok = lv >= m.minLv;
      return `
        <div class="geo-metric ${ok ? '' : 'locked'}">
          <span>${m.k} ${ok ? '' : `• 🔒 Lv.${m.minLv}`}</span>
          <strong>${ok ? m.v : 'Level up to unlock'}</strong>
        </div>
      `;
    }).join('');

    $('geoSwatchesRow').innerHTML = `
      <span>Material tones:</span>
      ${geo.swatches.map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.hex}"></span>`).join('')}
      <span>(${geo.materialTone.replace(/_/g, ' ')})</span>
    `;

    $('geniusUnlockList').innerHTML = V.GENIUS_UNLOCKS.map((u) => {
      const ok = lv >= u.level;
      return `
        <div class="unlock-row ${ok ? 'unlocked' : 'locked'}">
          <span class="unlock-lv">Lv.${u.level}</span>
          <strong>${pick(u.name)}</strong>
          <span>${ok ? '✅' : '🔒'} ${pick(u.desc)}</span>
        </div>
      `;
    }).join('');
  }

  // Accurate Photo/Snap Flow: Run REAL AI Vision + Strict 2-Pass Photo Audit + duplicate guard + geometry!
  async function analyzeAndLaunchPhoto(dataUrl, fileName = '') {
    showToast('🔍 Running 2-Pass Photo Audit & item scan...');
    state.pendingFileName = fileName || '';
    const auditPromise = PA
      ? PA.runTwoPassAudit({
          dataUrl,
          fileName: state.pendingFileName,
          purpose: 'scan'
        }).catch(() => null)
      : Promise.resolve(null);

    const [aiHook, geo, aiRes, auditRes] = await Promise.all([
      analyzeWithRealVisionAI(dataUrl).catch(() => null),
      V.analyzeDataUrl(dataUrl, state.refScale).catch(() => null),
      AI ? AI.detectDataUrl(dataUrl).catch(() => null) : Promise.resolve(null),
      auditPromise
    ]);

    const dupRes = auditRes
      ? { isDuplicate: Boolean(auditRes.pass1 && (auditRes.pass1.reasons || []).some((r) => /duplicate/i.test(r))), sameDay: Boolean(auditRes.pass1 && (auditRes.pass1.reasons || []).some((r) => /today/i.test(r))), fp: auditRes.fp || null }
      : (GD ? await GD.checkDuplicate(dataUrl, 'scan').catch(() => null) : null);

    state.lastAi = aiRes;
    state.lastAiBoxes = (aiRes && aiRes.boxes) || [];
    state.lastDup = dupRes;
    state.lastScanAudit = auditRes;
    state.pendingLoc = null;

    let matched = aiHook || null;
    if (!matched && aiRes && aiRes.topLabel) {
      if (aiRes.mappedItemId) {
        matched = window.SG_ITEMS.find((x) => x.id === aiRes.mappedItemId) || null;
      }
      if (!matched) {
        // Honest recognition: build custom blueprint using the EXACT detected AI object name!
        matched = window.SG_buildCustomItem(aiRes.topLabel);
      }
    }
    if (!matched && geo) {
      matched = window.SG_ITEMS.find((x) => x.id === geo.candidateId) || null;
    }
    if (!matched) matched = window.SG_ITEMS[0];

    state.currentGeo = geo || syntheticGeoForItem(matched);
    state.pendingPhoto = dataUrl;
    state.pendingCandidateId = matched.id;
    openPhotoConfirm(dataUrl, matched, state.currentGeo, aiRes, dupRes, auditRes);
  }

  // Full-Screen helpers (safe across Chrome, Android WebView, and iOS Safari)
  function setCameraScrollLock(locked) {
    document.documentElement.classList.toggle('camera-open', locked);
    document.body.classList.toggle('camera-open', locked);
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterElementFullscreen(el) {
    if (!el || isFullscreenActive()) return;
    try {
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn) {
        const res = fn.call(el);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function exitElementFullscreen() {
    if (!isFullscreenActive()) return;
    try {
      const fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (fn) {
        const res = fn.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function toggleFullscreenFor(el, btn) {
    if (isFullscreenActive()) {
      exitElementFullscreen();
      if (btn) btn.classList.remove('active');
    } else {
      enterElementFullscreen(el);
      if (btn) btn.classList.add('active');
    }
  }

  function syncHudCanvas(canvas) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  let currentCamZoom = 1;
  let camZoomBadgeTimer = null;

  function applyCameraZoom(zoomVal, showBadge = false) {
    const z = Math.max(1, Math.min(4, Math.round(Number(zoomVal || 1) * 10) / 10));
    currentCamZoom = z;
    const vid = $('cameraVideo');
    const badge = $('camZoomBadge');
    if (badge && showBadge) {
      badge.textContent = `${z.toFixed(1)}×`;
      badge.hidden = false;
      if (camZoomBadgeTimer) clearTimeout(camZoomBadgeTimer);
      camZoomBadgeTimer = setTimeout(() => {
        badge.hidden = true;
      }, 1100);
    }

    // Try native hardware optical/digital zoom on primary lens first; otherwise CSS scale VIDEO ONLY
    let appliedHardware = false;
    if (state.cameraStream) {
      const track = state.cameraStream.getVideoTracks()[0];
      if (track && typeof track.getCapabilities === 'function' && typeof track.applyConstraints === 'function') {
        try {
          const caps = track.getCapabilities();
          if (caps && caps.zoom) {
            const hw = Math.max(caps.zoom.min, Math.min(caps.zoom.max, z));
            track.applyConstraints({ advanced: [{ zoom: hw }] }).catch(() => {});
            appliedHardware = true;
          }
        } catch (_) {}
      }
    }
    if (vid) {
      vid.style.transform = appliedHardware ? 'scale(1)' : `scale(${z})`;
    }
  }

  async function requestCameraStream() {
    const isPortrait = window.innerHeight >= window.innerWidth;
    const resW = isPortrait ? 1080 : 1280;
    const resH = isPortrait ? 1280 : 720;

    // Step 1: Prefer explicit primary back/rear camera label when available (skip front/ultra-wide/macro)
    try {
      if (navigator.mediaDevices.enumerateDevices) {
        const devs = await navigator.mediaDevices.enumerateDevices();
        const vids = devs.filter((d) => d.kind === 'videoinput');
        const rearCandidates = vids.filter((d) => {
          const lbl = (d.label || '').toLowerCase();
          return lbl && !/front|user|selfie/.test(lbl) && (/back|rear|environment|main|camera 0/.test(lbl));
        });
        const primaryRear = rearCandidates.find((d) => !/ultra|wide|macro|tele|depth/.test((d.label || '').toLowerCase()))
          || rearCandidates[0];
        if (primaryRear && primaryRear.deviceId) {
          return await navigator.mediaDevices.getUserMedia({
            video: { deviceId: { exact: primaryRear.deviceId }, width: { ideal: resW }, height: { ideal: resH } },
            audio: false
          });
        }
      }
    } catch (_) {}

    // Step 2: Strict rear environment lens first, then ideal fallback (never default to selfie if rear exists)
    const attempts = [
      { video: { facingMode: { exact: 'environment' }, width: { ideal: resW }, height: { ideal: resH } }, audio: false },
      { video: { facingMode: { exact: 'environment' } }, audio: false },
      { video: { facingMode: { ideal: 'environment' }, width: { ideal: resW }, height: { ideal: resH } }, audio: false },
      { video: { facingMode: { ideal: 'environment' } }, audio: false },
      { video: true, audio: false }
    ];
    let lastErr = null;
    for (const constraints of attempts) {
      try {
        return await navigator.mediaDevices.getUserMedia(constraints);
      } catch (err) {
        lastErr = err;
        if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) break;
      }
    }
    throw lastErr || new Error('Camera unavailable');
  }

  function describeCameraError(err) {
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      return 'HTTPS required: open the live https:// link to use direct camera.';
    }
    const name = (err && err.name) || '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return 'Camera permission was denied. Tap the lock icon in browser bar → Allow Camera → Retry.';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return 'No camera detected on this device.';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return 'Camera is currently busy in another app. Close other camera apps & tap Retry.';
    }
    return 'Live camera could not open in this view. Tap Direct Phone Camera below!';
  }

  // Full-Screen Camera Handling: call getUserMedia FIRST (before fullscreen!) so browsers never block permission prompt.
  async function startCamera() {
    stopCamera(false);
    $('cameraErrorBox').hidden = true;
    $('cameraActions').hidden = false;
    $('cameraVideo').hidden = false;
    $('cameraHudCanvas').hidden = false;
    $('cameraModal').hidden = false;
    $('cameraLiveStatus').textContent = 'Starting camera...';
    setCameraScrollLock(true);
    syncHudCanvas($('cameraHudCanvas'));

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $('cameraVideo').hidden = true;
      $('cameraHudCanvas').hidden = true;
      $('cameraActions').hidden = true;
      if ($('cameraErrorReason')) $('cameraErrorReason').textContent = describeCameraError(null);
      $('cameraErrorBox').hidden = false;
      return;
    }

    try {
      const stream = await requestCameraStream(state.facingMode);
      state.cameraStream = stream;
      const vid = $('cameraVideo');
      vid.srcObject = stream;
      await new Promise((res) => {
        if (vid.readyState >= 1) { res(); return; }
        vid.onloadedmetadata = () => res();
        setTimeout(res, 1200);
      });
      try { await vid.play(); } catch (_) {}
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = true;
      if (camWatchdog) camWatchdog.attach(stream);

      // Preload real AI model in background without slowing camera start!
      let liveLabelText = 'Point at any item — AI loading...';
      if (AI) {
        AI.ensureModels((msg) => { liveLabelText = msg; }).then((ok) => {
          liveLabelText = ok ? '🤖 Real AI Ready — aim at item' : '📐 Offline mode — aim & snap';
        });
      }

      state.camHudLoop = setInterval(() => {
        if (!vid.videoWidth || $('cameraModal').hidden) return;
        const geo = V.analyzeSource(vid, state.refScale);
        const hud = $('cameraHudCanvas');
        syncHudCanvas(hud);
        V.drawGeometryOverlay(hud, null, geo, effectiveGeniusLevel(), 0);
        if (AI && state.lastAiBoxes && state.lastAiBoxes.length) {
          AI.drawAiBoxes(hud, state.lastAiBoxes);
        }
        let edgeInfo = '';
        if (window.SG_EDGE_GUIDE && typeof window.SG_EDGE_GUIDE.analyzeFrame === 'function') {
          const er = window.SG_EDGE_GUIDE.analyzeFrame(vid);
          window.SG_EDGE_GUIDE.drawGuideOverlay(hud, er);
          edgeInfo = ` • Edge ${er.score}%`;
        }
        const alignMsg = geo.alignmentStatus === 'centered' ? 'Centered ✅' : 'Center 🎯';
        const lightMsg = geo.lightingStatus === 'dark' ? 'More light 💡' : 'Light OK';
        $('cameraLiveStatus').textContent = `${liveLabelText} • ${alignMsg} • ${lightMsg}${edgeInfo}`;
      }, 360);

      // Run real AI object recognition smoothly every ~1.2s on live frames
      if (AI) {
        state.camAiLoop = setInterval(async () => {
          if (!vid.videoWidth || $('cameraModal').hidden || AI.getStatus() !== 'ready') return;
          try {
            const det = await AI.detectElement(vid);
            state.lastAiBoxes = det.boxes || [];
            if (det.topLabel) {
              liveLabelText = `🤖 ${det.topLabel} (${det.confidence}%)`;
            }
          } catch (_) {}
        }, 1250);
      }
    } catch (err) {
      $('cameraVideo').hidden = true;
      $('cameraHudCanvas').hidden = true;
      $('cameraActions').hidden = true;
      $('cameraLiveStatus').textContent = 'Camera unavailable — use options below';
      if ($('cameraErrorReason')) $('cameraErrorReason').textContent = describeCameraError(err);
      $('cameraErrorBox').hidden = false;
    }
  }

  const camWatchdog = NET ? NET.createCameraWatchdog({
    getVideo: () => $('cameraVideo'),
    isActive: () => $('cameraModal') && !$('cameraModal').hidden,
    onReconnectStart: (attempt, max) => {
      $('cameraLiveStatus').textContent = `🔄 Camera dropped — reconnecting (${attempt}/${max})...`;
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = false;
    },
    onReconnectFail: () => {
      $('cameraLiveStatus').textContent = '⚠️ Camera paused — tap Reconnect Camera Now';
      if ($('camReconnectBtn')) $('camReconnectBtn').hidden = false;
    },
    restartFn: () => startCamera()
  }) : null;

  function stopCamera(unlockAndExit = true) {
    if (camWatchdog) camWatchdog.stop();
    if (state.camHudLoop) { clearInterval(state.camHudLoop); state.camHudLoop = null; }
    if (state.camAiLoop) { clearInterval(state.camAiLoop); state.camAiLoop = null; }
    state.lastAiBoxes = [];
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((tr) => tr.stop());
      state.cameraStream = null;
    }
    $('cameraVideo').srcObject = null;
    if ($('cameraVideo')) $('cameraVideo').style.transform = 'scale(1)';
    currentCamZoom = 1;
    if ($('camZoomBadge')) $('camZoomBadge').hidden = true;
    if (unlockAndExit) {
      setCameraScrollLock(false);
      exitElementFullscreen();
    }
  }

  $('openCameraBtn').addEventListener('click', startCamera);
  if ($('retryCameraBtn')) $('retryCameraBtn').addEventListener('click', startCamera);
  if ($('camReconnectBtn')) $('camReconnectBtn').addEventListener('click', () => {
    if (camWatchdog) camWatchdog.triggerNow();
    else startCamera();
  });
  $('closeCameraBtn').addEventListener('click', () => { stopCamera(true); $('cameraModal').hidden = true; });
  $('flipCameraBtn').addEventListener('click', () => {
    G.playSfx('pop');
    showToast('📷 Primary Rear Camera locked for accurate scale & AI scans!');
  });
  // Touch-Only Pinch Zoom In/Out + Double-Tap Quick Zoom (buttons & UI options NEVER zoom!)
  const camStage = document.querySelector('#cameraModal .fs-video-stage');
  if (camStage) {
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let lastTapAt = 0;
    const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    camStage.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = touchDist(e.touches[0], e.touches[1]);
        pinchStartZoom = currentCamZoom;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapAt < 280) {
          applyCameraZoom(currentCamZoom > 1.2 ? 1 : 2, true);
          lastTapAt = 0;
        } else {
          lastTapAt = now;
        }
      }
    }, { passive: true });
    camStage.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 10) {
        e.preventDefault();
        const ratio = touchDist(e.touches[0], e.touches[1]) / pinchStartDist;
        applyCameraZoom(pinchStartZoom * ratio, true);
      }
    }, { passive: false });
    camStage.addEventListener('touchend', () => { pinchStartDist = 0; }, { passive: true });
  }
  if ($('camFitToggleBtn')) {
    $('camFitToggleBtn').addEventListener('click', () => {
      const vid = $('cameraVideo');
      const isFit = vid.classList.toggle('fit-contain');
      $('camFitToggleBtn').classList.toggle('active', isFit);
      showToast(isFit ? 'Wide uncropped view' : 'Full screen fill view');
    });
  }
  if ($('camFullscreenBtn')) {
    $('camFullscreenBtn').addEventListener('click', () => toggleFullscreenFor($('cameraModal'), $('camFullscreenBtn')));
  }
  if ($('guideFullscreenBtn')) {
    $('guideFullscreenBtn').addEventListener('click', () => toggleFullscreenFor($('guideModal'), $('guideFullscreenBtn')));
  }
  const syncFsButtons = () => {
    const active = isFullscreenActive();
    if ($('camFullscreenBtn')) $('camFullscreenBtn').classList.toggle('active', active);
    if ($('guideFullscreenBtn')) $('guideFullscreenBtn').classList.toggle('active', active);
  };
  document.addEventListener('fullscreenchange', syncFsButtons);
  document.addEventListener('webkitfullscreenchange', syncFsButtons);
  window.addEventListener('resize', () => {
    if (!$('cameraModal').hidden) syncHudCanvas($('cameraHudCanvas'));
    if (!$('guideModal').hidden) syncHudCanvas($('guideCanvas'));
  });

  document.querySelectorAll('.cam-ref-pill, .ref-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.refScale = btn.dataset.camref || btn.dataset.ref || 'auto';
      document.querySelectorAll('.cam-ref-pill').forEach((x) => x.classList.toggle('active', x.dataset.camref === state.refScale));
      document.querySelectorAll('.ref-pill').forEach((x) => x.classList.toggle('active', x.dataset.ref === state.refScale));
      if (state.currentPhoto && state.currentItem) {
        V.analyzeDataUrl(state.currentPhoto, state.refScale).then((g) => {
          state.currentGeo = g;
          renderGeometryPanel();
          renderTransformShowcase();
        }).catch(() => {});
      } else if (state.currentItem) {
        state.currentGeo = syntheticGeoForItem(state.currentItem);
        renderGeometryPanel();
        renderTransformShowcase();
      }
    });
  });

  $('peekMaxBtn').addEventListener('click', () => {
    G.playSfx('pop');
    state.peekMax = !state.peekMax;
    renderGeometryPanel();
  });

  $('swapItemBtn').addEventListener('click', () => openPhotoConfirm(state.currentPhoto || '', state.currentItem, state.currentGeo));
  if ($('tfStartBtn')) $('tfStartBtn').addEventListener('click', openGuideModal);

  $('capturePhotoBtn').addEventListener('click', () => {
    const video = $('cameraVideo');
    const canvas = $('captureCanvas');
    if (!video.videoWidth) return;
    const maxW = 960;
    const scale = Math.min(1, maxW / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    $('cameraModal').hidden = true;
    analyzeAndLaunchPhoto(dataUrl, 'camera_capture.jpg');
  });

  function handleIncomingPhotoFile(file) {
    if (!file) return;
    stopCamera(true);
    $('cameraModal').hidden = true;
    const reader = new FileReader();
    reader.onload = () => analyzeAndLaunchPhoto(reader.result, file.name || '');
    reader.readAsDataURL(file);
  }

  $('photoUploadInput').addEventListener('change', (e) => {
    handleIncomingPhotoFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });
  if ($('directCameraInput')) {
    $('directCameraInput').addEventListener('change', (e) => {
      handleIncomingPhotoFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
  }

  function openPhotoConfirm(dataUrl, suggestedItem, geo, aiRes, dupRes, auditRes) {
    state.pendingPhoto = dataUrl || null;
    const item = suggestedItem || state.currentItem || window.SG_ITEMS[0];
    state.pendingCandidateId = item.id;
    const g = geo || state.currentGeo || syntheticGeoForItem(item);
    const ai = aiRes !== undefined ? aiRes : state.lastAi;
    const dup = dupRes !== undefined ? dupRes : state.lastDup;
    const audit = auditRes !== undefined ? auditRes : state.lastScanAudit;

    const hasPhoto = Boolean(dataUrl);
    $('confirmPreviewImg').hidden = !hasPhoto;
    $('intakeEmojiBox').hidden = hasPhoto;
    if (hasPhoto) $('confirmPreviewImg').src = dataUrl;
    else $('intakeEmojiBox').textContent = item.emoji || '📦';

    // AI Engine badge (honest: shows real AI model vs offline geometry fallback!)
    const badge = $('intakeAiBadge');
    if (badge) {
      if (ai && ai.engine && ai.engine !== 'offline' && ai.topLabel) {
        badge.className = 'ai-engine-badge real';
        badge.textContent = `🤖 AI: ${ai.engine} (${ai.confidence}%)`;
      } else {
        badge.className = 'ai-engine-badge';
        badge.textContent = '📐 Offline Shape Mode (verify item below)';
      }
    }

    $('intakeShapeSummary').textContent = (ai && ai.topLabel)
      ? `${ai.topLabel} • ${g.dims} (${ai.confidence}% AI)`
      : `${g.shapeClass.replace(/_/g, ' ')} • ${g.dims}`;
    $('intakeSwatches').innerHTML = (g.swatches || []).slice(0, 4).map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.hex}"></span>`).join('');
    $('confirmItemInput').value = (ai && ai.topLabel && !ai.mappedItemId) ? ai.topLabel : pick(item.name);

    // Top real AI guesses as 1-tap chips
    const guessesWrap = $('intakeAiGuesses');
    if (guessesWrap) {
      if (ai && ai.predictions && ai.predictions.length) {
        guessesWrap.hidden = false;
        guessesWrap.innerHTML = ai.predictions.slice(0, 4).map((p) => `
          <button type="button" class="ai-guess-chip" data-ai-label="${p.label}" data-ai-id="${p.mappedItemId || ''}">
            ${p.label} • ${p.score}%
          </button>
        `).join('');
        guessesWrap.querySelectorAll('.ai-guess-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            G.playSfx('pop');
            $('confirmItemInput').value = btn.dataset.aiLabel;
            state.pendingCandidateId = btn.dataset.aiId || null;
          });
        });
      } else {
        guessesWrap.hidden = true;
        guessesWrap.innerHTML = '';
      }
    }

    // Strict 2-Pass Photo Audit & Duplicate Guard banner
    const dupBanner = $('intakeDupBanner');
    const confirmSubmitBtn = $('submitConfirmBtn');
    state.isDupPreviewOnly = false;
    if (dupBanner) {
      if (hasPhoto && audit && PA) {
        PA.renderBanner(dupBanner, audit);
        if (!audit.ok) {
          state.isDupPreviewOnly = true;
          if (confirmSubmitBtn) {
            confirmSubmitBtn.disabled = true;
            confirmSubmitBtn.textContent = '🚫 Audit Failed — Retake Clear Photo';
          }
        } else if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      } else if (hasPhoto && dup && dup.isDuplicate) {
        dupBanner.hidden = false;
        state.isDupPreviewOnly = true;
        if (GD) GD.recordBlocked(dup.sameDay);
        dupBanner.className = dup.sameDay ? 'dup-banner warn' : 'dup-banner old';
        dupBanner.textContent = dup.sameDay
          ? `⛔ Same-day duplicate photo blocked! Already submitted today at ${dup.match.timeStr} (${dup.match.label}).`
          : `⚠️ Duplicate photo seen earlier on ${dup.match.dateStr} (${dup.match.label}).`;
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = true;
          confirmSubmitBtn.textContent = '🚫 Duplicate Blocked — Retake';
        }
      } else if (hasPhoto && dup) {
        dupBanner.hidden = false;
        dupBanner.className = 'dup-banner';
        dupBanner.textContent = '✅ Fresh unique photo verified! Ready to scan.';
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      } else {
        dupBanner.hidden = true;
        if (confirmSubmitBtn) {
          confirmSubmitBtn.disabled = false;
          confirmSubmitBtn.textContent = '✨ Show What It Becomes!';
        }
      }
    }

    // Reset GPS display for each new photo
    if ($('intakeGpsText')) {
      $('intakeGpsText').className = state.pendingLoc ? 'gps-status ok' : 'gps-status';
      $('intakeGpsText').textContent = state.pendingLoc
        ? `📍 ${state.pendingLoc.lat}, ${state.pendingLoc.lng} (±${state.pendingLoc.accuracy}m)`
        : 'Optional • stored locally for clean data & duplicate check';
    }

    const chipsWrap = $('confirmQuickChips');
    chipsWrap.innerHTML = window.SG_ITEMS.map((it) => `
      <button class="quick-chip ${it.id === item.id ? 'cleanup-chip active' : ''}" type="button" data-pick-id="${it.id}">${it.emoji} ${pick(it.name)}</button>
    `).join('');
    chipsWrap.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const found = window.SG_ITEMS.find((x) => x.id === chip.dataset.pickId);
        if (!found) return;
        state.pendingCandidateId = found.id;
        $('confirmItemInput').value = pick(found.name);
        if (!state.pendingPhoto) $('intakeEmojiBox').textContent = found.emoji;
        chipsWrap.querySelectorAll('.quick-chip').forEach((c) => c.classList.remove('cleanup-chip', 'active'));
        chip.classList.add('cleanup-chip', 'active');
      });
    });

    // Condition & Goal pills sync
    document.querySelectorAll('#intakeCondRow .intake-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.cond === state.selectedCond);
    });
    document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.goal === state.selectedGoal);
    });

    $('confirmModal').hidden = false;
  }

  if ($('intakeGpsBtn')) {
    $('intakeGpsBtn').addEventListener('click', async () => {
      if (!GD) return;
      $('intakeGpsText').textContent = '📍 Getting GPS location...';
      try {
        const loc = await GD.requestLocation();
        state.pendingLoc = loc;
        $('intakeGpsText').className = 'gps-status ok';
        const near = GD.checkNearbyRepeat(loc);
        $('intakeGpsText').textContent = `📍 ${loc.lat}, ${loc.lng} (±${loc.accuracy}m)${near ? ` • Same spot (${near.meters}m)` : ' • Tagged ✅'}`;
        G.playSfx('bonus');
      } catch (err) {
        $('intakeGpsText').className = 'gps-status';
        $('intakeGpsText').textContent = '⚠️ GPS unavailable / denied (you can still continue)';
      }
    });
  }

  document.querySelectorAll('#intakeCondRow .intake-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.selectedCond = btn.dataset.cond;
      document.querySelectorAll('#intakeCondRow .intake-pill').forEach((p) => p.classList.toggle('active', p === btn));
      if (state.selectedCond === 'street') {
        state.selectedGoal = 'bin';
        document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => p.classList.toggle('active', p.dataset.goal === 'bin'));
      }
    });
  });

  document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.selectedGoal = btn.dataset.goal;
      document.querySelectorAll('#intakeGoalRow .intake-pill').forEach((p) => p.classList.toggle('active', p === btn));
    });
  });

  // Live Camera Guided Coach with REAL-TIME LIVE STEP AUDIT & NEXT-STEP PERMISSION GATE!
  function currentTierKey() {
    return state.currentItem ? `${state.currentItem.id}_${state.tierIdx}` : '';
  }

  function isGuideStepConfirmed(idx = state.guideStepIdx) {
    const tk = currentTierKey();
    return Boolean(tk && state.checkedSteps[tk] && state.checkedSteps[tk][idx]);
  }

  function syncGuideGateUi() {
    const item = state.currentItem;
    if (!item) return;
    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    const confirmed = isGuideStepConfirmed(state.guideStepIdx);
    const isLast = state.guideStepIdx >= steps.length - 1;

    const gate = $('guideGateBadge');
    if (gate) {
      if (confirmed) {
        gate.className = 'guide-gate-badge unlocked';
        gate.textContent = isLast ? '🏆 ALL AUDITS PASSED — Finishing!' : `✅ AUDIT CONFIRMED — Step ${state.guideStepIdx + 2} Unlocked!`;
      } else {
        gate.className = 'guide-gate-badge';
        gate.textContent = `🔒 ${isLast ? 'FINAL STEP LOCKED' : 'NEXT STEP LOCKED'} — Pass Live Audit`;
      }
    }

    const nextBtn = $('guideNextBtn');
    if (nextBtn) {
      nextBtn.classList.toggle('guide-next-locked', !confirmed || isLast);
      nextBtn.classList.toggle('guide-next-unlocked', confirmed && !isLast);
      nextBtn.textContent = isLast ? 'Done ✓' : (confirmed ? '🔓 Next Step →' : '🔒 Next →');
      nextBtn.setAttribute('aria-disabled', String(!confirmed || isLast));
    }

    const bar = $('guideAuditBar');
    if (bar && confirmed) {
      bar.style.width = '100%';
      bar.classList.add('confirmed');
    } else if (bar && !confirmed) {
      bar.classList.remove('confirmed');
    }

    const verBtn = $('guideVerifyBtn');
    if (verBtn) {
      verBtn.textContent = confirmed ? '🔁 Re-audit Step' : '✅ Audit & Confirm';
    }
  }

  function renderAuditEvalUi(ev) {
    if (!ev) return;
    const map = { light: 'gaLight', frame: 'gaFrame', steady: 'gaSteady', proof: 'gaProof' };
    ev.checks.forEach((c) => {
      const el = $(map[c.id]);
      if (!el) return;
      el.className = `audit-pill ${c.ok ? 'ok' : 'fail'}`;
      el.textContent = `${c.ok ? '✅' : c.icon} ${c.label} (${c.detail})`;
    });
    const confirmed = isGuideStepConfirmed(state.guideStepIdx);
    const bar = $('guideAuditBar');
    if (bar && !confirmed) {
      const steadyBoost = Math.min(100, Math.round(ev.scorePct * 0.6 + (state.auditSteadyStreak / 4) * 40));
      bar.style.width = `${steadyBoost}%`;
    }
    if (!confirmed) {
      $('guideFeedbackText').textContent = ev.passed
        ? `Hold steady to auto-confirm (${state.auditSteadyStreak}/4)...`
        : ev.summary;
    }
  }

  function confirmGuideStepWithProof(sourceEl, evalRes, sourceMode = 'live-camera') {
    const item = state.currentItem;
    if (!item) return;
    const tk = currentTierKey();
    if (!state.checkedSteps[tk]) state.checkedSteps[tk] = {};
    if (!state.stepProofs[tk]) state.stepProofs[tk] = {};
    const alreadyDone = Boolean(state.checkedSteps[tk][state.guideStepIdx]);

    // Save this step's confirmed visual signature as the baseline for NEXT step!
    if (SA && sourceEl) {
      const snapSig = SA.sampleSignature(sourceEl);
      if (snapSig) state.auditBaselineSig = snapSig;
      const thumb = SA.snapshotDataUrl(sourceEl, 360);
      if (thumb) state.stepProofs[tk][state.guideStepIdx] = thumb;
    }

    state.checkedSteps[tk][state.guideStepIdx] = true;
    state.auditSteadyStreak = 0;

    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    const doneCount = Object.values(state.checkedSteps[tk]).filter(Boolean).length;
    const hypeMsg = GN ? GN.getStepHypeReply(state.guideStepIdx, steps.length, state.lang, pick(item.name)) : '✅ Step confirmed!';
    const diffNote = evalRes ? (state.guideStepIdx === 0 ? `Fill ${evalRes.checks[3].detail}` : `Change ${evalRes.changePct}%`) : 'Verified';

    G.playSfx('step', doneCount);
    triggerConfetti(28);
    $('guideFeedbackText').textContent = `✅ LIVE AUDIT CONFIRMED (${diffNote})! ${hypeMsg}`;
    if (VC && VC.isActive() && BL && BL.canUseVoiceCoach()) {
      const nextMsg = doneCount >= steps.length
        ? 'Congratulations! All steps finished! You are a true ScrapGenius!'
        : `Step ${state.guideStepIdx + 1} confirmed! Step ${state.guideStepIdx + 2} is unlocked. Say next when ready!`;
      VC.speak(nextMsg, state.lang);
    }
    syncGuideGateUi();

    if (!alreadyDone) {
      const tm = G.getTierMeta(state.tierIdx);
      grantXp(tm.stepXp, G.skillForScale(item.scale), $('guideVerifyBtn'));
      if (GD) {
        GD.recordSubmission({
          dHash: '',
          sha256: '',
          label: `${pick(item.name)} — Step ${state.guideStepIdx + 1}`,
          itemId: item.id,
          scale: item.scale,
          mode: 'step-audit',
          engine: sourceMode,
          confidence: evalRes ? evalRes.scorePct : 100,
          loc: state.pendingLoc,
          area: `Step ${state.guideStepIdx + 1} (${diffNote})`
        });
      }
    }

    renderTier();
    showStepHype(state.guideStepIdx, steps.length);

    if (doneCount >= steps.length) {
      const tm = G.getTierMeta(state.tierIdx);
      setTimeout(() => {
        stopGuideCamera(true);
        $('guideModal').hidden = true;
        G.playSfx('congrats');
        triggerConfetti(60);
        openCongratsModal(steps.length, tm.completeXp);
      }, 950);
    }
  }

  function syncVoiceCoachBtn() {
    const btn = $('guideVoiceBtn');
    const strip = $('voiceHudStrip');
    if (!btn) return;
    const allowed = Boolean(BL && BL.canUseVoiceCoach());
    const active = Boolean(VC && VC.isActive());
    btn.classList.toggle('active', active);
    btn.classList.toggle('locked', !allowed);
    btn.textContent = !allowed ? '🔒 Voice' : (active ? '🎙️ Listening' : '🎙️ Voice');
    if (strip) strip.hidden = !(allowed && active);
  }

  if ($('guideVoiceBtn')) {
    $('guideVoiceBtn').addEventListener('click', () => {
      if (!BL || !BL.canUseVoiceCoach()) {
        G.playSfx('roast');
        if (AU) AU.logEvent('VOICE_PAYWALL', 'BILLING', 'Tapped Voice Coach on Free plan');
        openPlansModal('voice_gate');
        showToast('🎙️ Real-Time 2-Way Voice Coach is for Pro & Master subscribers!');
        return;
      }
      if (!VC) return;
      if (VC.isActive()) {
        VC.stop();
        syncVoiceCoachBtn();
        showToast('🎙️ Voice Coach paused.');
      } else {
        VC.setLang(state.lang);
        VC.start({
          onState: (st) => {
            if ($('voiceWaves')) $('voiceWaves').classList.toggle('speaking', st === 'speaking' || st === 'listening');
          },
          onTranscript: (txt) => {
            if ($('voiceHudText')) $('voiceHudText').textContent = `Heard: "${txt}"`;
          },
          onCommand: (cmd) => {
            if (AU) AU.logEvent('VOICE_CMD', 'VOICE', `Voice command: ${cmd}`);
            if (cmd === 'next' && $('guideNextBtn') && !$('guideNextBtn').classList.contains('guide-next-locked')) $('guideNextBtn').click();
            else if (cmd === 'prev' && $('guidePrevBtn')) $('guidePrevBtn').click();
            else if (cmd === 'audit' && $('guideVerifyBtn')) $('guideVerifyBtn').click();
            else if (cmd === 'stop') { VC.stop(); syncVoiceCoachBtn(); }
            else if (cmd === 'repeat' && $('guideStepText')) VC.speak($('guideStepText').textContent, state.lang);
          }
        });
        if (AU) AU.logEvent('VOICE_COACH_START', 'VOICE', 'Started paid 2-way voice guidance');
        syncVoiceCoachBtn();
        if ($('guideStepText')) VC.speak($('guideStepText').textContent, state.lang);
      }
    });
  }

  async function openGuideModal() {
    if (!state.currentItem) return;
    state.guideStepIdx = 0;
    state.auditBaselineSig = null;
    state.auditPrevFrameSig = null;
    state.auditSteadyStreak = 0;
    state.auditLastEval = null;
    $('guideFeedbackText').textContent = 'Starting live camera audit...';
    $('guideModal').hidden = false;
    setCameraScrollLock(true);
    syncHudCanvas($('guideCanvas'));
    updateGuideStepUi();
    syncVoiceCoachBtn();
    stopGuideCamera(false);

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        // Call getUserMedia FIRST (before fullscreen) so mobile permission prompt never gets blocked!
        const stream = await requestCameraStream('environment');
        state.guideStream = stream;
        const vid = $('guideVideo');
        vid.srcObject = stream;
        await new Promise((res) => {
          if (vid.readyState >= 1) { res(); return; }
          vid.onloadedmetadata = () => res();
          setTimeout(res, 1200);
        });
        try { await vid.play(); } catch (_) {}

        $('guideFeedbackText').textContent = 'Show this step to camera — all 4 audit checks will auto-confirm!';
        state.guideLoop = setInterval(() => {
          if (!vid.videoWidth || $('guideModal').hidden) return;
          const geo = V.analyzeSource(vid, state.refScale);
          const cv = $('guideCanvas');
          syncHudCanvas(cv);
          V.drawGeometryOverlay(cv, null, geo, effectiveGeniusLevel(), state.guideStepIdx);
          updateGuidePills(geo);

          if (SA) {
            const currSig = SA.sampleSignature(vid);
            const ev = SA.evaluateFrame(geo, currSig, state.auditPrevFrameSig, state.auditBaselineSig, state.guideStepIdx);
            state.auditPrevFrameSig = currSig;
            state.auditLastEval = ev;

            if (!isGuideStepConfirmed(state.guideStepIdx)) {
              if (ev.passed) {
                state.auditSteadyStreak += 1;
              } else {
                state.auditSteadyStreak = Math.max(0, state.auditSteadyStreak - 1);
              }
              renderAuditEvalUi(ev);
              // AUTO-CONFIRM live once all 4 checks stay green for 4 steady frames (~1.1s)!
              if (ev.passed && state.auditSteadyStreak >= 4) {
                confirmGuideStepWithProof(vid, ev, 'live-audit');
              }
            } else {
              renderAuditEvalUi(ev);
            }
          }
        }, 280);
        return;
      } catch (_) {}
    }

    $('guideFeedbackText').textContent = '📷 Live camera unavailable — tap 📸 Proof Photo to audit & unlock each step!';
    const geo = state.currentGeo || syntheticGeoForItem(state.currentItem);
    updateGuidePills(geo);
    renderGuideFallbackCanvas(geo);
  }

  function renderGuideFallbackCanvas(geo) {
    const cv = $('guideCanvas');
    syncHudCanvas(cv);
    if (state.currentPhoto) {
      const img = new Image();
      img.onload = () => V.drawGeometryOverlay(cv, img, geo, effectiveGeniusLevel(), state.guideStepIdx);
      img.src = state.currentPhoto;
    } else {
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#14221B';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.font = '130px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.currentItem.emoji, cv.width / 2, cv.height / 2 + 30);
      ctx.textAlign = 'left';
      V.drawGeometryOverlay(cv, null, geo, effectiveGeniusLevel(), state.guideStepIdx);
    }
  }

  function updateGuidePills(geo) {
    const lp = $('gpLight');
    lp.textContent = geo.lightingStatus === 'dark' ? '💡 Dark' : geo.lightingStatus === 'bright' ? '💡 Glare' : '💡 Light OK';
    lp.className = `gp-pill ${geo.lightingStatus === 'good' ? 'ok' : 'warn'}`;

    const cp = $('gpCenter');
    cp.textContent = geo.alignmentStatus === 'centered' ? '🎯 Centered' : '🎯 Center';
    cp.className = `gp-pill ${geo.alignmentStatus === 'centered' ? 'ok' : 'warn'}`;

    const tp = $('gpTilt');
    tp.textContent = `📐 ${geo.tiltDeg}°`;
    tp.className = `gp-pill ${Math.abs(geo.tiltDeg) <= 5 ? 'ok' : 'warn'}`;
  }

  function updateGuideStepUi() {
    const tier = state.currentItem && state.currentItem.tiers[state.tierIdx];
    if (!tier) return;
    const steps = (tier.steps && tier.steps[state.lang]) || (tier.steps && tier.steps.english) || [];
    state.guideStepIdx = Math.max(0, Math.min(steps.length - 1, state.guideStepIdx));
    state.auditSteadyStreak = 0;
    state.auditLastEval = null;
    $('guideStepBadge').textContent = `Step ${state.guideStepIdx + 1}/${steps.length}`;
    $('guideStepText').textContent = steps[state.guideStepIdx] || '';
    const bar = $('guideAuditBar');
    if (bar && !isGuideStepConfirmed(state.guideStepIdx)) bar.style.width = '0%';
    ['gaLight', 'gaFrame', 'gaSteady', 'gaProof'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.className = isGuideStepConfirmed(state.guideStepIdx) ? 'audit-pill ok' : 'audit-pill';
    });
    if ($('gaProof')) {
      $('gaProof').textContent = state.guideStepIdx === 0 ? '👁️ Visible' : '🔄 Changed';
    }
    syncGuideGateUi();
    if (!state.guideStream) renderGuideFallbackCanvas(state.currentGeo || syntheticGeoForItem(state.currentItem));
  }

  async function reconnectGuideStreamOnly() {
    const stream = await requestCameraStream('environment');
    if (state.guideStream) {
      state.guideStream.getTracks().forEach((tr) => tr.stop());
    }
    state.guideStream = stream;
    const vid = $('guideVideo');
    vid.srcObject = stream;
    await new Promise((res) => {
      if (vid.readyState >= 1) { res(); return; }
      vid.onloadedmetadata = () => res();
      setTimeout(res, 1200);
    });
    try { await vid.play(); } catch (_) {}
    if (guideWatchdog) guideWatchdog.attach(stream);
    $('guideFeedbackText').textContent = `✅ Camera reconnected! Continue Step ${state.guideStepIdx + 1} audit.`;
  }

  const guideWatchdog = NET ? NET.createCameraWatchdog({
    getVideo: () => $('guideVideo'),
    isActive: () => $('guideModal') && !$('guideModal').hidden,
    onReconnectStart: (attempt, max) => {
      $('guideFeedbackText').textContent = `🔄 Live camera dropped — reconnecting (${attempt}/${max})...`;
    },
    onReconnectFail: () => {
      $('guideFeedbackText').textContent = '⚠️ Camera paused — tap 📸 Proof Photo or reopen Guide.';
    },
    restartFn: reconnectGuideStreamOnly
  }) : null;

  function stopGuideCamera(unlockScroll = true) {
    if (guideWatchdog) guideWatchdog.stop();
    if (state.guideLoop) { clearInterval(state.guideLoop); state.guideLoop = null; }
    if (state.guideStream) { state.guideStream.getTracks().forEach((tr) => tr.stop()); state.guideStream = null; }
    $('guideVideo').srcObject = null;
    if (unlockScroll) {
      setCameraScrollLock(false);
      exitElementFullscreen();
    }
  }

  $('openGuideBtn').addEventListener('click', openGuideModal);
  $('bpGuideBtn').addEventListener('click', openGuideModal);
  $('closeGuideBtn').addEventListener('click', () => { stopGuideCamera(); $('guideModal').hidden = true; });
  $('guidePrevBtn').addEventListener('click', () => {
    if (state.guideStepIdx <= 0) return;
    state.guideStepIdx -= 1;
    updateGuideStepUi();
  });
  $('guideNextBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const steps = item.tiers[state.tierIdx].steps[state.lang] || item.tiers[state.tierIdx].steps.english || [];
    if (state.guideStepIdx >= steps.length - 1) return;
    if (!isGuideStepConfirmed(state.guideStepIdx)) {
      G.playSfx('roast');
      const reason = state.auditLastEval && !state.auditLastEval.passed
        ? `🔒 Audit not passed yet! ${state.auditLastEval.summary}`
        : `🔒 Finish & audit Step ${state.guideStepIdx + 1} first to unlock Step ${state.guideStepIdx + 2}!`;
      $('guideFeedbackText').textContent = reason;
      showToast('🔒 Pass current step live audit first!');
      return;
    }
    G.playSfx('pop');
    state.guideStepIdx += 1;
    updateGuideStepUi();
    $('guideFeedbackText').textContent = `Show Step ${state.guideStepIdx + 1} changes to camera for live audit!`;
  });

  $('guideVerifyBtn').addEventListener('click', () => {
    const item = state.currentItem;
    if (!item) return;
    const vid = $('guideVideo');
    if (state.guideStream && vid.videoWidth && SA) {
      const geo = V.analyzeSource(vid, state.refScale);
      const currSig = SA.sampleSignature(vid);
      const ev = SA.evaluateFrame(geo, currSig, state.auditPrevFrameSig, state.auditBaselineSig, state.guideStepIdx);
      state.auditLastEval = ev;
      renderAuditEvalUi(ev);
      if (!ev.passed) {
        G.playSfx('roast');
        $('guideFeedbackText').textContent = `⛔ Cannot unlock yet! ${ev.summary}`;
        showToast('Fix the highlighted checks & try again!');
        return;
      }
      confirmGuideStepWithProof(vid, ev, 'live-audit-manual');
      return;
    }
    // No live camera -> require real Proof Photo upload instead of fake pass!
    G.playSfx('roast');
    $('guideFeedbackText').textContent = '📸 No live camera — please tap "Proof Photo" to audit this step and unlock Next!';
    showToast('📸 Upload a proof photo to audit this step!');
  });

  if ($('guideProofInput')) {
    $('guideProofInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        if (PA) {
          $('guideFeedbackText').textContent = '🔍 Running 2-Pass Photo Audit on step proof...';
          const audit = await PA.runTwoPassAudit({
            dataUrl,
            fileName: file.name || '',
            purpose: 'scan'
          });
          if (!audit.ok) {
            G.playSfx('roast');
            $('guideFeedbackText').textContent = `🚫 ${audit.blockedReason}`;
            showToast(`🚫 ${audit.blockedReason}`);
            return;
          }
          // Goal-Lock Check: ensure user didn't drift to a different item/goal!
          if (AI && state.currentItem && typeof AI.detectDataUrl === 'function' && typeof AI.verifyGoalMatch === 'function') {
            const proofAi = await AI.detectDataUrl(dataUrl).catch(() => null);
            const gm = AI.verifyGoalMatch(state.currentItem.id, proofAi);
            if (gm && !gm.matched) {
              G.playSfx('roast');
              $('guideFeedbackText').textContent = `🎯 Goal Lock: ${gm.reason}`;
              showToast(`🎯 Stay on "${pick(state.currentItem.name)}"! Upload proof of the same item.`);
              return;
            }
          }
          if (GD && audit.fp) {
            GD.recordSubmission({
              fp: audit.fp,
              label: `Guide Step ${state.guideStepIdx + 1}: ${state.currentItem ? pick(state.currentItem.name) : 'build'}`,
              itemId: (state.currentItem && state.currentItem.id) || 'guide_step',
              scale: (state.currentItem && state.currentItem.scale) || 'micro',
              mode: 'guide-proof',
              engine: (audit.pass2 && audit.pass2.engine) || 'photo-audit-v2',
              confidence: 100,
              loc: null,
              area: ''
            });
          }
        }
        const img = new Image();
        img.onload = () => {
          const geo = V.analyzeSource(img, state.refScale);
          const currSig = SA ? SA.sampleSignature(img) : null;
          const ev = SA ? SA.evaluateFrame(geo, currSig, null, state.auditBaselineSig, state.guideStepIdx) : { passed: true, checks: [], scorePct: 100, changePct: 100, summary: 'Verified' };
          // Relax steady check on static photo uploads (only Light, Frame & Change matter!)
          const staticFail = ev.checks.filter((c) => c.id !== 'steady' && !c.ok);
          ev.passed = staticFail.length === 0;
          ev.failedLabels = staticFail.map((c) => `${c.icon} ${c.label}`);
          ev.summary = ev.passed ? `Proof photo verified (${ev.changePct}% change)!` : `Proof rejected — fix: ${ev.failedLabels.join(' • ')}`;
          state.auditLastEval = ev;
          renderAuditEvalUi(ev);
          const cv = $('guideCanvas');
          syncHudCanvas(cv);
          V.drawGeometryOverlay(cv, img, geo, effectiveGeniusLevel(), state.guideStepIdx);

          if (!ev.passed) {
            G.playSfx('roast');
            $('guideFeedbackText').textContent = `⛔ ${ev.summary}`;
            showToast('⛔ Step photo did not pass audit!');
            return;
          }
          confirmGuideStepWithProof(img, ev, 'photo-proof-audit');
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  $('closeConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('cancelConfirmBtn').addEventListener('click', () => { $('confirmModal').hidden = true; });
  $('submitConfirmBtn').addEventListener('click', () => {
    if (state.pendingPhoto && ((state.lastScanAudit && !state.lastScanAudit.ok) || state.isDupPreviewOnly)) {
      G.playSfx('roast');
      showToast((state.lastScanAudit && state.lastScanAudit.blockedReason) || '🚫 Photo failed 2-Pass Audit! Please take a new clear photo.');
      return;
    }
    const val = $('confirmItemInput').value.trim();
    const matched = matchItemFromQuery(val || 'scrap paper');
    $('confirmModal').hidden = true;
    if (state.selectedGoal === 'bin') {
      openCleanupModal();
      if (state.pendingPhoto) {
        const forwardedPhoto = state.pendingPhoto;
        const forwardedName = state.pendingFileName || '';
        state.cleanupLoc = state.pendingLoc;
        if (state.cleanupLoc && $('cleanupGpsText')) {
          $('cleanupGpsText').className = 'gps-status ok';
          $('cleanupGpsText').textContent = `📍 ${state.cleanupLoc.lat}, ${state.cleanupLoc.lng} (±${state.cleanupLoc.accuracy}m)`;
        }
        runCleanupPhotoAudit(forwardedPhoto, forwardedName);
      }
      $('cleanupCaptionInput').value = `${pick(matched.name)} put into the dustbin!`;
      G.playSfx('bonus');
      return;
    }

    // Record clean unique photo submission for analytics & future duplicate blocking
    if (GD && state.pendingPhoto && (!state.lastScanAudit || state.lastScanAudit.ok) && !state.isDupPreviewOnly) {
      GD.recordSubmission({
        fp: (state.lastScanAudit && state.lastScanAudit.fp) || (state.lastDup && state.lastDup.fp),
        label: val || pick(matched.name),
        itemId: matched.id,
        scale: matched.scale,
        mode: 'scan',
        engine: (state.lastAi && state.lastAi.engine) || 'offline',
        confidence: (state.lastAi && state.lastAi.confidence) || (state.currentGeo && state.currentGeo.confidence) || 0,
        loc: state.pendingLoc,
        area: ''
      });
    }

    const targetTier = state.selectedGoal === 'big' ? 2 : state.selectedGoal === 'useful' ? 1 : 0;
    runScan(matched, state.pendingPhoto, false, state.currentGeo, targetTier);
  });

  // Share Card Canvas Generator (with Score Level & Rank stamp!)
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || '').split(/\s+/);
    let line = '';
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + lineCount * lineHeight);
        line = words[i];
        lineCount++;
        if (maxLines && lineCount >= maxLines - 1) break;
      } else line = test;
    }
    if (line) ctx.fillText(line, x, y + lineCount * lineHeight);
    return y + (lineCount + 1) * lineHeight;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function renderShareCard() {
    const item = state.currentItem;
    if (!item) return;
    const canvas = $('shareCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const lv = G.getScoreLevelInfo();

    ctx.fillStyle = '#FBF7EE';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1F7A54';
    ctx.fillRect(0, 0, W, 134);

    ctx.fillStyle = '#FBF7EE';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText('ScrapGenius', 42, 66);
    ctx.fillStyle = '#CBE7D8';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText('Paper to Buildings • Reimagined', 42, 100);

    // Player rank pill on header right
    ctx.fillStyle = '#F5A623';
    drawRoundRect(ctx, W - 245, 36, 205, 62, 16);
    ctx.fill();
    ctx.fillStyle = '#241A08';
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(`Lv.${lv.curr.level} • ${G.getData().score} pts`, W - 224, 74);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E5DAC4';
    ctx.lineWidth = 3;
    drawRoundRect(ctx, 40, 166, W - 80, 178, 24);
    ctx.fill();
    ctx.stroke();

    ctx.font = '84px system-ui, sans-serif';
    ctx.fillText(item.emoji, 72, 282);
    ctx.fillStyle = '#1F7A54';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(getScaleLabel(item.scale).toUpperCase(), 190, 222);
    ctx.fillStyle = '#1E2521';
    ctx.font = 'bold 34px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(item.name), 190, 268, 450, 40, 2);

    const roasts = (item.roasts && item.roasts[state.lang]) || ['Ready to reuse!'];
    const quote = state.mode === 'comedy' ? `“${roasts[state.roastIdx % roasts.length]}”` : t().seriousNote;

    ctx.fillStyle = '#FFF1D6';
    drawRoundRect(ctx, 40, 378, W - 80, 172, 22);
    ctx.fill();
    ctx.fillStyle = '#F5A623';
    ctx.fillRect(40, 378, 12, 172);
    ctx.fillStyle = '#1E2521';
    ctx.font = '600 25px system-ui, sans-serif';
    wrapCanvasText(ctx, quote, 76, 434, W - 140, 36, 4);

    const tier = item.tiers[state.tierIdx];
    const metrics = [
      { k: 'POTENTIAL', v: `${item.potentialScore}%` },
      { k: 'WASTE LVL', v: `${item.kuppaiScore}/10` },
      { k: 'EST. VALUE', v: item.savingsLabel || formatMoney(item.maxSavings) }
    ];
    metrics.forEach((m, i) => {
      const bx = 40 + i * 220;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E5DAC4';
      drawRoundRect(ctx, bx, 584, 200, 110, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#58635C';
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.fillText(m.k, bx + 20, 624);
      ctx.fillStyle = i === 0 ? '#1F7A54' : i === 2 ? '#C87F0B' : '#1E2521';
      ctx.font = '800 33px system-ui, sans-serif';
      ctx.fillText(m.v, bx + 20, 670);
    });

    ctx.fillStyle = '#1F7A54';
    drawRoundRect(ctx, 40, 725, W - 80, 112, 20);
    ctx.fill();
    ctx.fillStyle = '#CBE7D8';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText('TOP REIMAGINATION BLUEPRINT', 68, 764);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px system-ui, sans-serif';
    wrapCanvasText(ctx, pick(tier.title), 68, 806, W - 140, 34, 1);

    ctx.fillStyle = '#58635C';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText(`Rank: ${pick(lv.curr.title)} • ScrapGenius`, 190, 876);

    $('nativeShareBtn').hidden = !navigator.share;
  }

  $('openShareBtn').addEventListener('click', () => {
    renderShareCard();
    $('shareModal').hidden = false;
    G.playSfx('pop');
  });
  $('closeShareBtn').addEventListener('click', () => { $('shareModal').hidden = true; });
  $('downloadShareBtn').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `scrapgenius-${state.currentItem ? state.currentItem.id : 'card'}.png`;
    link.href = $('shareCanvas').toDataURL('image/png');
    link.click();
    showToast('PNG downloaded!');
  });
  $('copyShareBtn').addEventListener('click', async () => {
    const item = state.currentItem;
    if (!item) return;
    const tier = item.tiers[state.tierIdx];
    const roasts = (item.roasts && item.roasts[state.lang]) || [''];
    const txt = `ScrapGenius Verdict: ${pick(item.name)} (${getScaleLabel(item.scale)})\n${roasts[state.roastIdx % roasts.length]}\nTop Idea: ${pick(tier.title)} (${formatMoney(tier.savings)} value!)`;
    try { await navigator.clipboard.writeText(txt); showToast(t().copied); } catch (_) { showToast(txt.slice(0, 60) + '...'); }
  });
  $('nativeShareBtn').addEventListener('click', async () => {
    const item = state.currentItem;
    if (!item || !navigator.share) return;
    const tier = item.tiers[state.tierIdx];
    try { await navigator.share({ title: `ScrapGenius — ${pick(item.name)}`, text: `${pick(item.name)} → ${pick(tier.title)}` }); } catch (_) {}
  });

  // Wire UI Events
  $('brandBtn').addEventListener('click', () => { G.playSfx('pop'); switchView('home'); });
  $('backHomeBtn').addEventListener('click', () => { G.playSfx('pop'); switchView('home'); });
  $('closeLevelUpBtn').addEventListener('click', () => { $('levelUpModal').hidden = true; });
  if ($('congratsShareBtn')) {
    $('congratsShareBtn').addEventListener('click', () => {
      $('congratsModal').hidden = true;
      renderShareCard();
      $('shareModal').hidden = false;
      G.playSfx('cheer');
    });
  }
  if ($('congratsNextBtn')) {
    $('congratsNextBtn').addEventListener('click', () => {
      $('congratsModal').hidden = true;
      G.playSfx('pop');
      switchView('home');
    });
  }

  $('mascotBtn').addEventListener('click', () => {
    G.playSfx('roast');
    const moods = ['wink', 'cool', 'wow', 'happy'];
    $('homeMascotSlot').innerHTML = G.getMascotSvg(moods[Math.floor(Math.random() * moods.length)]);
    $('mascotBubble').textContent = G.getMascotQuote(state.lang);
    grantXp(5, 'comedy', $('mascotBtn'));
  });

  $('surpriseBtn').addEventListener('click', () => runSurpriseSpin($('surpriseBtn')));
  $('surpriseResultBtn').addEventListener('click', () => runSurpriseSpin($('surpriseResultBtn')));

  $('challengeChip').addEventListener('click', () => {
    G.playSfx('pop');
    const ch = G.getChallenge();
    if (ch.id === 'macro') {
      state.scaleFilter = 'macro';
      switchView('home');
      renderCatalog();
      $('quickPickHeading').scrollIntoView({ behavior: 'smooth' });
    } else if (ch.id === 'spin') {
      runSurpriseSpin($('challengeChip'));
    } else {
      switchView('saved');
    }
  });

  $('reactionBar').querySelectorAll('.react-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!state.currentItem) return;
      const emoji = btn.dataset.emoji;
      const count = G.addReaction(state.currentItem.id, emoji);
      btn.querySelector('[data-rcount]').textContent = count;
      G.playSfx('pop');
      $('resultMascotSlot').innerHTML = G.getMascotSvg('wow');
      setTimeout(() => { $('resultMascotSlot').innerHTML = G.getMascotSvg(state.mode === 'comedy' ? 'wink' : 'cool'); }, 900);
    });
  });

  $('soundBtn').addEventListener('click', () => {
    const on = G.toggleSound();
    $('soundIcon').textContent = on ? '🔊' : '🔇';
    if (on) G.playSfx('pop');
    showToast(on ? 'Sound ON 🔊' : 'Sound muted 🔇');
  });

  document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => { G.playSfx('pop'); switchView(btn.dataset.view); });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.lang = btn.dataset.lang;
      if (VC) VC.setLang(state.lang);
      savePrefs();
      applyI18N();
    });
  });

  $('themeBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    $('themeIcon').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    savePrefs();
  });

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      G.playSfx('pop');
      state.scaleFilter = pill.dataset.scale;
      renderCatalog();
    });
  });

  document.querySelectorAll('.spectrum-step').forEach((step) => {
    step.addEventListener('click', () => {
      G.playSfx('pop');
      state.scaleFilter = step.dataset.scaleJump;
      renderCatalog();
      $('quickPickHeading').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('itemSearchInput').value.trim();
    if (!val) { $('itemSearchInput').focus(); return; }
    const found = matchItemFromQuery(val);
    if (found) runScan(found, null, false);
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.mode = btn.dataset.mode;
      renderResult();
    });
  });

  $('roastAgainBtn').addEventListener('click', () => {
    G.playSfx('roast');
    state.roastIdx += 1;
    renderResult();
  });

  document.querySelectorAll('.tier-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.tierIdx = Number(btn.dataset.tier);
      resetTimerToTier();
      renderResult();
    });
  });

  // Record Daily Task progress (cleanup | scan | cheer) with bonus popups
  function triggerDailyTask(actionId, anchorEl) {
    if (!S) return;
    const res = S.recordDailyAction(actionId);
    if (res.rewarded > 0) {
      setTimeout(() => {
        G.playSfx('win');
        triggerConfetti(28);
        showToast(`🎯 Daily Task Done! +${res.rewarded} Bonus XP!`);
        grantXp(res.rewarded, res.mission.skill, anchorEl || $('dailyBonusBadge'));
      }, 360);
    }
    if (res.grandReward > 0) {
      setTimeout(() => {
        G.playSfx('levelup');
        triggerConfetti(54);
        showToast(`👑 ALL 3 DAILY TASKS DONE! +${res.grandReward} Champion Bonus XP!`);
        grantXp(res.grandReward, 'cleanup', $('dailyBonusBadge'));
      }, 880);
    }
    if (state.view === 'social') renderSocialView();
  }

  function renderSocialView() {
    if (!S || !$('socialFeedList')) return;
    const daily = S.getDailyStatus();
    const doneCount = daily.missions.filter((m) => m.done).length;
    $('dailyBonusBadge').textContent = daily.allDone ? '👑 3/3 Champion!' : `${doneCount}/3 Done`;

    $('dailyMissionsGrid').innerHTML = daily.missions.map((m) => `
      <div class="daily-task ${m.done ? 'done' : ''}">
        <div class="daily-task-top">
          <span>${m.icon}</span>
          <span class="daily-reward">${m.done ? '✅ Claimed' : `+${m.reward} XP`}</span>
        </div>
        <strong>${pick(m.title)}</strong>
        <p>${pick(m.desc)}</p>
        <div class="daily-task-foot">
          <span>${m.progress}/${m.target}</span>
          <button class="btn btn-secondary btn-sm" data-daily-go="${m.id}" type="button">${m.done ? 'Done' : (m.id === 'cleanup' ? 'Go Live' : m.id === 'scan' ? 'Scan' : 'Cheer ↓')}</button>
        </div>
      </div>
    `).join('');

    $('dailyMissionsGrid').querySelectorAll('[data-daily-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.dailyGo;
        if (id === 'cleanup') openCleanupModal();
        else if (id === 'scan') switchView('home');
        else $('socialFeedList').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.feed-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.feed === state.feedFilter);
    });

    const posts = S.getPosts(state.feedFilter);
    $('socialFeedList').innerHTML = posts.map((post) => {
      const postComments = S.getComments(post.id);
      return `
        <article class="post-card" data-post-id="${post.id}">
          <div class="post-head">
            <span class="post-avatar">${post.avatar || '🌍'}</span>
            <div class="post-user">
              <strong>${post.user}</strong>
              <span>📍 ${post.area} • ${post.time}</span>
            </div>
            <span class="${post.live ? 'post-live-tag' : 'post-tag'}">${post.live ? '🔴 LIVE' : post.tag}</span>
          </div>
          <h4 class="post-title">${post.emoji || ''} ${pick(post.title)}</h4>
          <p class="post-caption">${pick(post.caption)}</p>
          ${post.photo ? `<img class="post-photo" src="${post.photo}" alt="Clean-up proof" />` : ''}
          <div class="post-actions">
            ${['👏', '🔥', '🌍'].map((em) => `
              <button class="cheer-btn ${S.hasCheered(post.id, em) ? 'cheered' : ''}" data-cheer-post="${post.id}" data-cheer-em="${em}" type="button">
                ${em} <span>${S.getCheerCount(post, em)}</span>
              </button>
            `).join('')}
            <span class="post-xp">+${post.xpEarned || 60} XP</span>
            ${post.isMine ? `<button class="btn btn-ghost btn-sm" data-del-post="${post.id}" type="button">Delete</button>` : ''}
          </div>
          ${postComments.length ? `<div class="post-comments">${postComments.map((c) => `<div class="comment-line"><strong>${c.author}:</strong> ${c.text}</div>`).join('')}</div>` : ''}
          <form class="comment-form" data-comment-form="${post.id}">
            <input type="text" placeholder="Say Mass / Respect bro!..." autocomplete="off" />
            <button class="btn btn-secondary btn-sm" type="submit">Send</button>
          </form>
        </article>
      `;
    }).join('');

    $('socialFeedList').querySelectorAll('[data-cheer-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = S.toggleCheer(btn.dataset.cheerPost, btn.dataset.cheerEm);
        G.playSfx('pop');
        if (res.added) {
          grantXp(5, 'cleanup', btn);
          triggerDailyTask('cheer', btn);
        }
        renderSocialView();
      });
    });

    $('socialFeedList').querySelectorAll('[data-del-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.deletePost(btn.dataset.delPost);
        renderSocialView();
      });
    });

    $('socialFeedList').querySelectorAll('[data-comment-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = form.querySelector('input');
        const txt = inp.value.trim();
        if (!txt) return;
        S.addComment(form.dataset.commentForm, txt);
        inp.value = '';
        G.playSfx('pop');
        grantXp(5, 'comedy', form);
        renderSocialView();
      });
    });

    // Leaderboard with Rare Earth Element Ranks & Rare Tree Credits
    const myTree = TR ? TR.getStatus().credit : { icon: '🌿', name: 'Neem Sapling' };
    const myLabel = (AU && AU.getCurrentUser()) ? AU.getCurrentUser().name : 'You';
    const leaders = S.getLeaderboard(G.getData().score, myLabel, `${myTree.icon} ${myTree.name}`);
    $('leaderboardList').innerHTML = leaders.map((r) => `
      <div class="lb-row ${r.isMe ? 'me' : ''}">
        <span class="lb-rank">${r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : r.rank}</span>
        <span>${r.avatar}</span>
        <div class="lb-meta">
          <strong>${r.name}${r.isMe ? ' (You)' : ''} <span class="element-pill" style="background:${r.element.bg};color:${r.element.color}">${r.element.icon} ${r.element.name}</span></strong>
          <span>${r.area} • ${r.cleanups} clean-ups • ${r.treeBadge || '🌿 Neem'}</span>
        </div>
        <strong class="lb-score">${Number(r.score).toLocaleString('en-IN')}</strong>
      </div>
    `).join('');

    renderAnalyticsCard();
  }

  function renderAnalyticsCard() {
    if (!GD || !$('analyticsStatsGrid')) return;
    const a = GD.getAnalytics();
    $('analyticsStatsGrid').innerHTML = `
      <div class="an-stat"><span>UNIQUE PHOTOS</span><strong>${a.totalVerified}</strong></div>
      <div class="an-stat blocked"><span>DUP BLOCKED</span><strong>${a.duplicatesBlocked}</strong></div>
      <div class="an-stat"><span>GPS TAGGED</span><strong>${a.locationsTracked}</strong></div>
      <div class="an-stat"><span>CLEAN-UPS</span><strong>${a.cleanupCount}</strong></div>
    `;

    const maxCount = (a.topLabels[0] && a.topLabels[0].count) || 1;
    $('analyticsTopLabels').innerHTML = a.topLabels.length
      ? a.topLabels.map((t) => `
          <div class="an-bar-row">
            <span>${t.label}</span><span>${t.count}</span>
            <div class="an-bar-track"><div class="an-bar-fill" style="width:${Math.round((t.count / maxCount) * 100)}%"></div></div>
          </div>
        `).join('')
      : `<p class="an-log-meta">Scan or upload photos to start clean waste analytics!</p>`;

    $('analyticsRecentLog').innerHTML = a.recent.length
      ? a.recent.map((e) => `
          <div class="an-log-item">
            <div>
              <strong>${e.mode === 'cleanup' ? '🗑️' : '♻️'} ${e.label}</strong>
              <div class="an-log-meta">${e.dateStr} ${e.timeStr} • ${e.engine}${e.loc ? ` • 📍 ${e.loc.lat},${e.loc.lng}` : (e.area ? ` • 📍 ${e.area}` : '')}</div>
            </div>
            <span class="an-hash" title="Unique photo check ID">✅ #${(e.dHash || e.sha256 || 'ok').slice(0, 5)}</span>
          </div>
        `).join('')
      : `<p class="an-log-meta">No verified photo submissions yet.</p>`;
  }

  function downloadTextFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if ($('exportCsvBtn')) {
    $('exportCsvBtn').addEventListener('click', () => {
      if (!GD) return;
      downloadTextFile(GD.exportCsv(), 'scrapgenius-analytics.csv', 'text/csv;charset=utf-8');
      showToast('📊 CSV exported!');
    });
  }
  if ($('exportJsonBtn')) {
    $('exportJsonBtn').addEventListener('click', () => {
      if (!GD) return;
      downloadTextFile(GD.exportJson(), 'scrapgenius-analytics.json', 'application/json');
      showToast('📊 JSON exported!');
    });
  }

  function updateCleanupDupUi(dup) {
    const banner = $('cleanupDupBanner');
    const btn = $('submitCleanupBtn');
    if (!banner) return;
    if (!dup) { banner.hidden = true; if (btn) btn.disabled = false; return; }
    if (dup.isDuplicate && dup.sameDay) {
      banner.hidden = false;
      banner.className = 'dup-banner warn';
      banner.textContent = `⛔ Duplicate photo blocked! Same photo already uploaded today at ${dup.match.timeStr}. Please take a NEW photo to claim +80 XP!`;
      if (btn) btn.disabled = true;
    } else if (dup.isDuplicate) {
      banner.hidden = false;
      banner.className = 'dup-banner old';
      banner.textContent = `⚠️ This photo was already uploaded on ${dup.match.dateStr}. Please snap a fresh clean-up photo for bonus points!`;
      if (btn) btn.disabled = true;
    } else {
      banner.hidden = false;
      banner.className = 'dup-banner';
      banner.textContent = '✅ Fresh clean-up proof photo verified!';
      if (btn) btn.disabled = false;
    }
  }

  function openCleanupModal() {
    state.cleanupPhoto = null;
    state.cleanupLoc = null;
    state.cleanupDup = null;
    state.cleanupAudit = null;
    $('cleanupPreviewImg').hidden = true;
    $('cleanupPlaceholder').hidden = false;
    updateCleanupDupUi(null);
    if ($('submitCleanupBtn')) $('submitCleanupBtn').disabled = false;
    if ($('cleanupGpsText')) {
      $('cleanupGpsText').className = 'gps-status';
      $('cleanupGpsText').style.color = '';
      $('cleanupGpsText').style.fontWeight = '';
      $('cleanupGpsText').textContent = 'Required for Live Clean-Up — tap to share location!';
    }
    $('cleanupModal').hidden = false;
  }

  async function runCleanupPhotoAudit(dataUrl, fileName = '') {
    const banner = $('cleanupDupBanner');
    const submitBtn = $('submitCleanupBtn');
    state.cleanupPhoto = null;
    state.cleanupDup = null;
    state.cleanupAudit = null;
    $('cleanupPreviewImg').hidden = true;
    $('cleanupPlaceholder').hidden = false;
    if (submitBtn) submitBtn.disabled = true;

    if (PA) {
      const audit = await PA.runTwoPassAudit({
        dataUrl,
        fileName,
        purpose: 'cleanup',
        onProgress: (msg) => PA.renderBanner(banner, null, msg)
      });
      state.cleanupAudit = audit;
      state.cleanupDup = { isDuplicate: !audit.ok && Boolean(audit.pass1 && (audit.pass1.reasons || []).some((r) => /duplicate/i.test(r))), fp: audit.fp || null };
      PA.renderBanner(banner, audit);
      if (!audit.ok) {
        G.playSfx('roast');
        showToast(`🚫 ${audit.blockedReason}`);
        if (submitBtn) submitBtn.disabled = true;
        return false;
      }
      state.cleanupPhoto = dataUrl;
      $('cleanupPreviewImg').src = dataUrl;
      $('cleanupPreviewImg').hidden = false;
      $('cleanupPlaceholder').hidden = true;
      if (submitBtn) submitBtn.disabled = false;
      G.playSfx('bonus');
      return true;
    }

    // Fallback if PA unavailable
    state.cleanupPhoto = dataUrl;
    $('cleanupPreviewImg').src = dataUrl;
    $('cleanupPreviewImg').hidden = false;
    $('cleanupPlaceholder').hidden = true;
    if (GD) {
      const dup = await GD.checkDuplicate(dataUrl, 'cleanup');
      state.cleanupDup = dup;
      if (dup.isDuplicate) {
        GD.recordBlocked(dup.sameDay);
        showToast('⛔ Duplicate photo detected! Please snap a new photo.');
      }
      updateCleanupDupUi(dup);
    }
    return true;
  }

  function handleCleanupPhotoFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await runCleanupPhotoAudit(reader.result, file.name || '');
    };
    reader.readAsDataURL(file);
  }

  $('openCleanupBtn').addEventListener('click', openCleanupModal);
  $('openCleanupHeroBtn').addEventListener('click', openCleanupModal);
  $('closeCleanupBtn').addEventListener('click', () => { $('cleanupModal').hidden = true; });
  $('cancelCleanupBtn').addEventListener('click', () => { $('cleanupModal').hidden = true; });

  $('cleanupFileInput').addEventListener('change', (e) => {
    handleCleanupPhotoFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });
  if ($('cleanupCameraInput')) {
    $('cleanupCameraInput').addEventListener('change', (e) => {
      handleCleanupPhotoFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
  }

  if ($('cleanupGpsBtn')) {
    $('cleanupGpsBtn').addEventListener('click', async () => {
      if (!GD) return;
      $('cleanupGpsText').textContent = '📍 Getting GPS location...';
      try {
        const loc = await GD.requestLocation();
        state.cleanupLoc = loc;
        $('cleanupGpsText').className = 'gps-status ok';
        $('cleanupGpsText').style.color = '';
        $('cleanupGpsText').style.fontWeight = '';
        const near = GD.checkNearbyRepeat(loc);
        $('cleanupGpsText').textContent = `📍 ${loc.lat}, ${loc.lng} (±${loc.accuracy}m)${near ? ` • Near recent spot (${near.meters}m)` : ' • Tagged ✅'}`;
        if (!$('cleanupAreaInput').value.trim()) {
          $('cleanupAreaInput').value = `GPS ${loc.lat}, ${loc.lng}`;
        }
        G.playSfx('bonus');
      } catch (_) {
        $('cleanupGpsText').className = 'gps-status';
        $('cleanupGpsText').textContent = '⚠️ Location is required for Live Clean-Up! Allow location access & retry.';
      }
    });
  }

  if ($('cleanupLiveCheck')) {
    $('cleanupLiveCheck').addEventListener('change', (e) => {
      if (state.cleanupLoc || !$('cleanupGpsText')) return;
      $('cleanupGpsText').textContent = e.target.checked
        ? 'Required for Live Clean-Up — tap to share location!'
        : 'Optional when not posting as Live Clean-Up';
    });
  }

  document.querySelectorAll('.cleanup-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cleanup-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      $('cleanupCaptionInput').value = chip.dataset.cleanTxt;
    });
  });

  $('submitCleanupBtn').addEventListener('click', () => {
    if (!state.cleanupPhoto) {
      G.playSfx('roast');
      showToast('📸 Please capture or upload a clear clean-up photo that passes 2-Pass Audit!');
      return;
    }
    if (state.cleanupAudit && !state.cleanupAudit.ok) {
      G.playSfx('roast');
      showToast(`🚫 ${state.cleanupAudit.blockedReason}`);
      return;
    }
    if (state.cleanupDup && state.cleanupDup.isDuplicate) {
      showToast('⛔ Duplicate photo blocked! Snap a NEW clean-up photo.');
      return;
    }
    const isLive = $('cleanupLiveCheck').checked;
    // Mandatory location guard for every Live Clean-Up post!
    if (isLive && (!state.cleanupLoc || typeof state.cleanupLoc.lat !== 'number' || typeof state.cleanupLoc.lng !== 'number')) {
      G.playSfx('roast');
      if ($('cleanupGpsText')) {
        $('cleanupGpsText').className = 'gps-status';
        $('cleanupGpsText').style.color = '#C0392B';
        $('cleanupGpsText').style.fontWeight = '800';
        $('cleanupGpsText').textContent = '📍 Location required! Tap "Share Location (Required)" before posting Live.';
      }
      if ($('cleanupGpsBtn')) $('cleanupGpsBtn').scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('📍 Live Clean-Up-ku location kattayam! Share location first.');
      return;
    }
    const title = $('cleanupCaptionInput').value.trim() || 'Put street litter in the dustbin!';
    const area = $('cleanupAreaInput').value.trim() || (state.cleanupLoc ? `GPS ${state.cleanupLoc.lat}, ${state.cleanupLoc.lng}` : 'My Street');
    const curUser = AU ? AU.getCurrentUser() : null;
    S.addPost({
      type: 'cleanup',
      user: curUser ? curUser.name : 'You',
      area,
      title,
      caption: 'Small clean-up action, big street vibe! Keep our neighborhood clean.',
      emoji: '🗑️',
      photo: state.cleanupPhoto,
      xpEarned: 80,
      live: isLive,
      tag: state.cleanupLoc ? 'Street Hero • Location Verified' : 'Street Hero • Verified'
    });
    if (GD && state.cleanupPhoto) {
      GD.recordSubmission({
        fp: state.cleanupDup && state.cleanupDup.fp,
        label: title,
        itemId: 'street_cleanup',
        scale: 'micro',
        mode: 'cleanup',
        engine: 'cleanup-proof',
        confidence: 100,
        loc: state.cleanupLoc,
        area
      });
    }
    $('cleanupModal').hidden = true;
    state.feedFilter = 'all';
    G.playSfx('win');
    triggerConfetti(42);
    switchView('social');
    grantXp(80, 'cleanup', $('openCleanupBtn'));
    triggerDailyTask('cleanup', $('dailyBonusBadge'));
    if (AU) AU.logEvent('CLEANUP_POST', 'ECO', `${title} @ ${area}${state.cleanupLoc ? ' (Location verified)' : ''}`);
    showToast(isLive ? '🌍 Live Street Clean-Up Posted (Location Verified)! +80 XP!' : '🌍 Clean-Up Posted! +80 XP!');
  });

  document.querySelectorAll('.feed-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      G.playSfx('pop');
      state.feedFilter = pill.dataset.feed;
      renderSocialView();
    });
  });

  // ========================================================
  // Step 1: Secure-Structured Auth, Eco Accountability & Audit Log
  // ========================================================
  function syncAuthHeader() {
    if (!AU || !$('authNavBtn') || !$('authNavLabel')) return;
    const user = AU.getCurrentUser();
    $('authNavBtn').classList.toggle('signed-in', Boolean(user));
    $('authNavLabel').textContent = user ? `👤 ${user.name.split(' ')[0]}` : '🔐 Login';
  }

  function openAuthModal() {
    if (!AU || !$('authModal')) return;
    const user = AU.getCurrentUser();
    const sess = AU.getSession();
    $('authErrorMsg').hidden = true;
    $('authSessionView').hidden = !user;
    $('authFormsView').hidden = Boolean(user);

    if (user && sess) {
      $('authUserName').textContent = `👤 ${user.name}`;
      if ($('authUserCode')) $('authUserCode').textContent = `User ID: ${user.userCode || 'SG-NEW'}`;
      $('authUserEmail').textContent = user.email;
      if ($('authUserPhone')) $('authUserPhone').textContent = user.phone ? `📱 ${user.phone}` : '📱 Phone not added';
      const sub = BL ? BL.getCurrentSub() : null;
      $('authUserPlan').textContent = sub ? `Plan: ${sub.plan.badge} ${sub.plan.name}` : 'Plan: Beginner Free (Lv.1–Lv.5)';
      if ($('authReverifyDate')) {
        const nextDt = user.nextReverifyAt ? new Date(user.nextReverifyAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '60 days';
        $('authReverifyDate').textContent = `🛡️ Next 2-month OTP check: ${nextDt}`;
      }
      const hrsLeft = Math.max(1, Math.round((sess.expiresAt - Date.now()) / 3600000));
      $('authSessionExp').textContent = `Session active • expires in ~${hrsLeft}h`;
    }
    $('authModal').hidden = false;
  }

  function switchAuthTab(mode) {
    const isLogin = mode === 'login';
    $('authTabLogin').classList.toggle('active', isLogin);
    $('authTabSignup').classList.toggle('active', !isLogin);
    $('loginForm').hidden = !isLogin;
    $('signupForm').hidden = isLogin;
    $('authErrorMsg').hidden = true;
  }

  if ($('authNavBtn')) $('authNavBtn').addEventListener('click', openAuthModal);
  if ($('openAuthFromProfileBtn')) $('openAuthFromProfileBtn').addEventListener('click', openAuthModal);
  if ($('closeAuthBtn')) $('closeAuthBtn').addEventListener('click', () => { $('authModal').hidden = true; });
  if ($('authTabLogin')) $('authTabLogin').addEventListener('click', () => switchAuthTab('login'));
  if ($('authTabSignup')) $('authTabSignup').addEventListener('click', () => switchAuthTab('signup'));

  if ($('loginForm')) {
    $('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signIn({
        email: $('loginEmailInput').value,
        password: $('loginPassInput').value
      });
      if (!res.ok) {
        G.playSfx('roast');
        $('authErrorMsg').textContent = res.error;
        $('authErrorMsg').hidden = false;
        renderAccountAuditPanel();
        return;
      }
      G.playSfx('win');
      $('loginPassInput').value = '';
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      showToast(`👋 Welcome back, ${res.user.name}!`);
    });
  }

  if ($('signupForm')) {
    $('signupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signUp({
        name: $('signupNameInput').value,
        email: $('signupEmailInput').value,
        password: $('signupPassInput').value
      });
      if (!res.ok) {
        G.playSfx('roast');
        $('authErrorMsg').textContent = res.error;
        $('authErrorMsg').hidden = false;
        return;
      }
      G.playSfx('congrats');
      triggerConfetti(32);
      $('signupPassInput').value = '';
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      showToast(`🎉 Account ready, ${res.user.name}! Beginner Lv.1–Lv.5 is Free!`);
    });
  }

  if ($('authLogoutBtn')) {
    $('authLogoutBtn').addEventListener('click', async () => {
      if (!AU) return;
      await AU.signOut();
      $('authModal').hidden = true;
      syncAuthHeader();
      renderAccountAuditPanel();
      if (typeof syncAuthGate === 'function') syncAuthGate(true);
      G.playSfx('pop');
      showToast('🚪 Signed out securely.');
    });
  }

  if ($('authViewLogBtn')) {
    $('authViewLogBtn').addEventListener('click', () => {
      $('authModal').hidden = true;
      switchView('saved');
      if ($('accountAuditCard')) $('accountAuditCard').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function renderAccountAuditPanel() {
    if (!AU || !$('accountabilityScoreBox') || !$('auditLogList')) return;
    const guardStats = GD ? GD.getAnalytics() : null;
    const acct = AU.getAccountability(guardStats, state.saved.length);
    const user = AU.getCurrentUser();

    const activeSub = BL ? BL.getCurrentSub() : null;
    const rightPillTxt = acct.discountPct > 0
      ? `🎉 ${acct.discountPct}% Eco Discount`
      : (activeSub ? `${activeSub.plan.badge} ${activeSub.plan.name}` : 'Beginner Free');
    $('accountabilityScoreBox').innerHTML = `
      <div class="acct-score-circle">
        <span>${acct.score}</span>
        <small>/100</small>
      </div>
      <div class="acct-meta">
        <strong>${acct.badge} ${acct.tierName} ${user ? `• ${user.name}` : '(Guest)'}</strong>
        <p>${acct.optionNote}</p>
        <p style="font-size:0.71rem;margin-top:3px">Scans: ${acct.breakdown.uniqueScans} • Audited Steps: ${acct.breakdown.auditedSteps} • Clean-Ups: ${acct.breakdown.cleanups} • Saves: ${acct.breakdown.savedCount} • Dup Blocked: ${acct.breakdown.dupBlocked}</p>
      </div>
      <span class="acct-discount-pill">${rightPillTxt}</span>
    `;

    const allLogs = AU.getLogs().slice().reverse();
    const filtered = state.auditFilter === 'ALL'
      ? allLogs
      : allLogs.filter((l) => l.category === state.auditFilter);

    $('auditLogList').innerHTML = filtered.length
      ? filtered.slice(0, 60).map((e) => `
          <div class="audit-row">
            <div>
              <span class="audit-cat ${e.category}">${e.category}</span>
              <strong>${e.action}</strong>
              <div class="an-log-meta">${e.detail} • ${e.userEmail} • ${e.timeStr}</div>
            </div>
            <span class="an-hash" title="Verified activity record">🛡️ #${(e.hash || '').slice(0, 5)}</span>
          </div>
        `).join('')
      : `<p class="an-log-meta" style="padding:8px">No audit events recorded for this filter yet.</p>`;

    document.querySelectorAll('.audit-filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.auditCat === state.auditFilter);
    });
  }

  document.querySelectorAll('.audit-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      G.playSfx('pop');
      state.auditFilter = btn.dataset.auditCat;
      renderAccountAuditPanel();
    });
  });

  if ($('verifyAuditBtn')) {
    $('verifyAuditBtn').addEventListener('click', async () => {
      if (!AU) return;
      const res = await AU.verifyChain();
      const badge = $('auditIntegrityBadge');
      if (badge) {
        badge.className = `audit-integrity-badge ${res.ok ? '' : 'tampered'}`;
        badge.textContent = res.ok
          ? `✅ Chain Verified (${res.count} intact)`
          : `⛔ Tamper detected at row #${res.brokenAt + 1}`;
      }
      G.playSfx(res.ok ? 'cheer' : 'roast');
      showToast(res.ok ? `✅ Audit log intact (${res.count} events)` : '⛔ Audit log integrity mismatch!');
    });
  }

  if ($('exportAuditCsvBtn')) {
    $('exportAuditCsvBtn').addEventListener('click', () => {
      if (!AU) return;
      downloadTextFile(AU.exportAuditCsv(), 'scrapgenius-audit-log.csv', 'text/csv;charset=utf-8');
      showToast('🛡️ Audit Log CSV exported!');
    });
  }
  if ($('exportAuditJsonBtn')) {
    $('exportAuditJsonBtn').addEventListener('click', () => {
      if (!AU) return;
      downloadTextFile(AU.exportAuditJson(), 'scrapgenius-audit-log.json', 'application/json');
      showToast('🛡️ Audit Log JSON exported!');
    });
  }

  // ========================================================
  // Step 2: Accountability-Based Subscription Plans & Paywall
  // ========================================================
  function syncPlansHeader() {
    if (!BL || !$('plansNavLabel')) return;
    const sub = BL.getCurrentSub();
    $('plansNavLabel').textContent = sub.planId === 'master' ? '👑 Master' : sub.planId === 'pro' ? '⚡ Pro' : '💎 Plans';
    syncVoiceCoachBtn();
  }

  function openPlansModal(source = 'header') {
    if (!BL || !$('plansModal')) return;
    renderPlansGrid();
    $('plansModal').hidden = false;
    if (AU && source === 'tier_gate') {
      AU.logEvent('PAYWALL_VIEW', 'BILLING', `Opened subscription plans from locked tier gate`);
    }
  }

  function renderPlansGrid() {
    if (!BL || !$('plansGrid')) return;
    const sub = BL.getCurrentSub();
    const acct = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { score: 0, discountPct: 0, badge: '🌱', tierName: 'Starter' };
    if ($('plansDiscountBadge')) {
      $('plansDiscountBadge').textContent = `${acct.badge} Eco Score: ${acct.score}/100 • ${acct.discountPct}% Discount`;
    }
    if ($('cycleMonthlyBtn')) $('cycleMonthlyBtn').classList.toggle('active', state.billingCycle === 'monthly');
    if ($('cycleYearlyBtn')) $('cycleYearlyBtn').classList.toggle('active', state.billingCycle === 'yearly');

    $('plansGrid').innerHTML = BL.PLANS.map((plan) => {
      const pr = BL.computePrice(plan.id, state.billingCycle, acct.discountPct);
      const isCurrent = sub.planId === plan.id;
      const canTrial = acct.score >= 85 && plan.id !== 'beginner_free' && !isCurrent;
      return `
        <div class="plan-card ${isCurrent ? 'current' : ''} ${plan.id === 'pro' ? 'featured' : ''}">
          <div class="plan-head">
            <strong>${plan.badge} ${plan.name}</strong>
            <span class="tier-diff-chip">${plan.maxLevelLabel}</span>
          </div>
          <div class="plan-price-row">
            <span class="plan-price">${pr.finalInr === 0 ? 'FREE' : `₹${pr.finalInr}`}</span>
            ${pr.discountRs > 0 ? `<span class="plan-strike">₹${pr.baseInr}</span>` : ''}
            ${pr.baseInr > 0 ? `<span class="plan-period">${pr.periodLabel}</span>` : ''}
          </div>
          <ul class="plan-features">
            ${plan.features.map((f) => `<li><span>✅</span><span>${f}</span></li>`).join('')}
          </ul>
          ${isCurrent
            ? `<button class="btn btn-secondary btn-sm" type="button" disabled>✅ Current Plan</button>`
            : `<button class="btn btn-primary btn-sm" type="button" data-select-plan="${plan.id}">${plan.id === 'beginner_free' ? 'Switch to Free' : `Activate Demo (${pr.finalInr === 0 ? 'Free' : `₹${pr.finalInr}${pr.periodLabel}`})`}</button>`}
          ${canTrial ? `<button class="btn btn-accent btn-sm" type="button" data-trial-plan="${plan.id}">👑 Use 7-Day Hero Trial</button>` : ''}
        </div>
      `;
    }).join('');

    $('plansGrid').querySelectorAll('[data-select-plan]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.selectPlan;
        const pricing = BL.computePrice(pid, state.billingCycle, acct.discountPct);
        // Hook for real Razorpay/UPI checkout in Backend Step 4
        const real = await BL.startRealCheckout(pid, state.billingCycle, pricing);
        if (real && real.handled) return;
        const res = BL.activateDemoPlan(pid, state.billingCycle, acct.discountPct, false);
        if (res.ok) {
          if (AU) AU.logEvent('PLAN_CHANGE', 'BILLING', `Switched to ${res.sub.plan.name} (${state.billingCycle}, ₹${pricing.finalInr}, ${acct.discountPct}% Eco Discount, demo mode)`);
          syncPlansHeader();
          renderPlansGrid();
          if (state.currentItem) renderGeniusBrainCard();
          G.playSfx(pid === 'beginner_free' ? 'pop' : 'congrats');
          if (pid !== 'beginner_free') triggerConfetti(36);
          showToast(`${res.sub.plan.badge} ${res.sub.plan.name} activated (Demo Mode)!`);
        }
      });
    });

    $('plansGrid').querySelectorAll('[data-trial-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.trialPlan;
        const res = BL.activateDemoPlan(pid, state.billingCycle, acct.discountPct, true);
        if (res.ok) {
          if (AU) AU.logEvent('PLAN_CHANGE', 'BILLING', `Activated 7-day Eco Hero Trial for ${res.sub.plan.name} (Score ${acct.score}/100)`);
          syncPlansHeader();
          renderPlansGrid();
          if (state.currentItem) renderGeniusBrainCard();
          G.playSfx('congrats');
          triggerConfetti(42);
          showToast(`👑 7-Day Hero Trial unlocked for ${res.sub.plan.name}!`);
        }
      });
    });
  }

  if ($('openPlansNavBtn')) $('openPlansNavBtn').addEventListener('click', () => openPlansModal('header'));
  if ($('closePlansBtn')) $('closePlansBtn').addEventListener('click', () => { $('plansModal').hidden = true; });
  if ($('cycleMonthlyBtn')) $('cycleMonthlyBtn').addEventListener('click', () => { state.billingCycle = 'monthly'; renderPlansGrid(); });
  if ($('cycleYearlyBtn')) $('cycleYearlyBtn').addEventListener('click', () => { state.billingCycle = 'yearly'; renderPlansGrid(); });

  // ========================================================
  // Step 3 (v19): 360° Craft Studio Marketplace, Funny Quotes,
  //               Strict Visitor/Free Bid Lock & Weekly Auction
  // ========================================================
  const ANGLE_KEYS = ['front', 'back', 'left', 'right'];
  const ANGLE_LABELS = { front: 'Front', back: 'Back', left: 'Left', right: 'Right' };
  const SIDE_FUN_LABELS = {
    front: '😎 Mass Front',
    back: '🕵️ Back Proof',
    left: '👈 Left Curve',
    right: '✨ Right Polish'
  };
  const MKT_JOKES = [
    '🤣 "Idhu second-hand illa bro… SECOND CHANCE luxury!"',
    '😂 "Amma thooki podra munnaadi Market-la ₹500 tag podunga!"',
    '😎 "Broken mug-la pen potta → ₹250 Vintage Studio Decor!"',
    '🪑 "Old chair solradhu: Boss, ennai sell pannunga, retire aagaren!"',
    '💸 "Kuppai-um kooda 4 side photo potta VIP product aagum!"',
    '🏆 "Indha week trash, next Sunday Weekly Auction star macha!"',
    '😄 "Plastic bottle: Naan dustbin-ku poga maaten, balcony-la poven!"',
    '🛒 "Budget-friendly? Illa bro, FUN-friendly & Earth-friendly!"'
  ];
  let mktJokeIdx = 0;
  const studioModeMap = {}; // id -> 'slide' | 'split' | 'spin'
  const studioAutoMap = {}; // id -> intervalId

  function refreshMktComedy() {
    if ($('mktComedyText')) $('mktComedyText').textContent = MKT_JOKES[mktJokeIdx % MKT_JOKES.length];
  }
  if ($('mktComedyNextBtn')) {
    $('mktComedyNextBtn').addEventListener('click', () => {
      mktJokeIdx = (mktJokeIdx + 1) % MKT_JOKES.length;
      refreshMktComedy();
      G.playSfx('pop');
    });
  }

  function renderAngleVisual(angleObj) {
    if (!angleObj) return MK.makeAngleCardSvg('No Photo', 'Side not uploaded yet', '#58635C');
    if (typeof angleObj === 'string' && angleObj.startsWith('data:image')) {
      return `<img src="${angleObj}" alt="Creation side" draggable="false" />`;
    }
    if (angleObj.dataUrl) {
      return `<img src="${angleObj.dataUrl}" alt="${angleObj.label || 'Side'}" draggable="false" />`;
    }
    if (angleObj.photoUrl) {
      return `<img src="${angleObj.photoUrl}" alt="${angleObj.label || 'Side'}" draggable="false" />`;
    }
    return MK.makeAngleCardSvg(angleObj.label || 'Side', angleObj.note || '', angleObj.color || '#1F7A54');
  }

  function buildStudioHtml(id, anglesObj, activeKey) {
    const mode = studioModeMap[id] || 'slide';
    const isAuto = Boolean(studioAutoMap[id]);
    const idx = Math.max(0, ANGLE_KEYS.indexOf(activeKey));
    const currKey = ANGLE_KEYS[idx];
    const currObj = (anglesObj && anglesObj[currKey]) || null;

    let stageHtml = '';
    if (mode === 'split') {
      stageHtml = `<div class="studio-split-grid">
        ${ANGLE_KEYS.map((k) => `
          <div class="studio-split-cell" data-studio-pick="${id}" data-side="${k}" title="Tap to open ${ANGLE_LABELS[k]}">
            ${renderAngleVisual(anglesObj && anglesObj[k])}
            <span class="studio-split-tag">${SIDE_FUN_LABELS[k]}</span>
          </div>
        `).join('')}
      </div>`;
    } else if (mode === 'spin') {
      stageHtml = `<div class="studio-spin-stage" data-studio-spin="${id}">
        <div class="studio-spin-card" data-spin-card="${id}">
          ${renderAngleVisual(currObj)}
        </div>
        <span class="studio-side-pill">${SIDE_FUN_LABELS[currKey]} (${idx + 1}/4)</span>
        <span class="studio-spin-hint">🌀 Drag Left / Right to Spin Sides!</span>
      </div>`;
    } else {
      stageHtml = `<div class="studio-slide-stage">
        <div class="studio-slide-inner">${renderAngleVisual(currObj)}</div>
        <span class="studio-side-pill">${SIDE_FUN_LABELS[currKey]} (${idx + 1}/4)</span>
        <button type="button" class="studio-arrow prev" data-studio-step="${id}" data-dir="-1" aria-label="Previous side">‹</button>
        <button type="button" class="studio-arrow next" data-studio-step="${id}" data-dir="1" aria-label="Next side">›</button>
        <div class="studio-dots">
          ${ANGLE_KEYS.map((k, i) => `<button type="button" class="studio-dot ${i === idx ? 'active' : ''}" data-studio-pick="${id}" data-side="${k}" aria-label="View ${ANGLE_LABELS[k]}"></button>`).join('')}
        </div>
      </div>`;
    }

    return `<div class="studio-wrap" data-studio-root="${id}">
      <div class="studio-mode-bar">
        <div class="studio-modes">
          <button type="button" class="studio-mode-btn ${mode === 'slide' ? 'active' : ''}" data-studio-mode="${id}" data-mode="slide">🎞️ Slide</button>
          <button type="button" class="studio-mode-btn ${mode === 'split' ? 'active' : ''}" data-studio-mode="${id}" data-mode="split">↔️ Side-by-Side</button>
          <button type="button" class="studio-mode-btn ${mode === 'spin' ? 'active' : ''}" data-studio-mode="${id}" data-mode="spin">🌀 3D Spin</button>
        </div>
        <button type="button" class="studio-auto-btn ${isAuto ? 'active' : ''}" data-studio-auto="${id}">${isAuto ? '⏸ Stop Auto' : '▶ Auto Slide'}</button>
      </div>
      ${stageHtml}
    </div>`;
  }

  function bindStudioEvents(container, id, getCurrKey, setCurrKey, rerenderFn) {
    if (!container) return;
    container.querySelectorAll(`[data-studio-mode="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        studioModeMap[id] = btn.dataset.mode;
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-step="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir || 1);
        const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
        setCurrKey(ANGLE_KEYS[(i + dir + ANGLE_KEYS.length) % ANGLE_KEYS.length]);
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-pick="${id}"]`).forEach((el) => {
      el.addEventListener('click', () => {
        setCurrKey(el.dataset.side);
        if (studioModeMap[id] === 'split') studioModeMap[id] = 'slide';
        G.playSfx('pop');
        rerenderFn();
      });
    });
    container.querySelectorAll(`[data-studio-auto="${id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (studioAutoMap[id]) {
          clearInterval(studioAutoMap[id]);
          delete studioAutoMap[id];
        } else {
          studioModeMap[id] = 'slide';
          studioAutoMap[id] = setInterval(() => {
            if (!$('viewMarket') || !$('viewMarket').classList.contains('active')) return;
            const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
            setCurrKey(ANGLE_KEYS[(i + 1) % ANGLE_KEYS.length]);
            rerenderFn();
          }, 1800);
        }
        G.playSfx('pop');
        rerenderFn();
      });
    });

    // Interactive 3D Drag / Swipe Spin
    const spinStage = container.querySelector(`[data-studio-spin="${id}"]`);
    const spinCard = container.querySelector(`[data-spin-card="${id}"]`);
    if (spinStage && spinCard) {
      let startX = null;
      const start = (x) => { startX = x; };
      const move = (x) => {
        if (startX === null) return;
        const dx = x - startX;
        const deg = Math.max(-28, Math.min(28, dx * 0.25));
        spinCard.style.transform = `rotateY(${deg}deg) scale(1.02)`;
      };
      const end = (x) => {
        if (startX === null) return;
        const dx = x - startX;
        startX = null;
        spinCard.style.transform = 'rotateY(0deg)';
        if (Math.abs(dx) > 36) {
          const dir = dx < 0 ? 1 : -1;
          const i = Math.max(0, ANGLE_KEYS.indexOf(getCurrKey()));
          setCurrKey(ANGLE_KEYS[(i + dir + ANGLE_KEYS.length) % ANGLE_KEYS.length]);
          G.playSfx('pop');
          rerenderFn();
        }
      };
      spinStage.addEventListener('pointerdown', (e) => start(e.clientX));
      spinStage.addEventListener('pointermove', (e) => move(e.clientX));
      spinStage.addEventListener('pointerup', (e) => end(e.clientX));
      spinStage.addEventListener('pointerleave', () => { startX = null; spinCard.style.transform = 'rotateY(0deg)'; });
    }
  }

  function renderAuctionArena() {
    if (!MK || !$('auctionArena')) return;
    const auc = MK.getAuction();
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    const canBid = Boolean(loggedIn && BL && BL.canBidAuction());

    $('auctionTitle').textContent = `${auc.emoji} ${auc.title}`;
    $('auctionSellerMeta').textContent = `By ${auc.seller} • 📍 ${auc.area} • Min +₹${auc.minStep}/bid`;
    $('auctionCountdown').textContent = auc.countdown;
    $('auctionCurrentBid').textContent = `₹${Number(auc.currentBid).toLocaleString('en-IN')}`;
    $('auctionLeaderTag').textContent = `👑 ${auc.highestBidder}`;

    // STRICTLY lock rate-quote input box for Visitors & Free users!
    const bidForm = $('auctionBidForm');
    const bidInp = $('auctionBidInput');
    const bidBtn = $('auctionBidBtn');
    const lockedBox = $('auctionLockedBox');
    const lockedText = $('auctionLockedText');
    const unlockBtn = $('auctionUnlockBtn');

    if (canBid) {
      if (bidForm) bidForm.hidden = false;
      if (bidInp) {
        bidInp.disabled = false;
        bidInp.placeholder = `Min ₹${auc.minNextBid}`;
        if (!Number(bidInp.value) || Number(bidInp.value) < auc.minNextBid) bidInp.value = String(auc.minNextBid);
      }
      if (bidBtn) { bidBtn.disabled = false; bidBtn.textContent = '🔨 Place Bid'; }
      if (lockedBox) lockedBox.hidden = true;
      $('auctionAccessNote').textContent = `✅ Paid member (${BL.getCurrentSub().plan.name}) — You can quote & bid live!`;
    } else {
      if (bidForm) bidForm.hidden = true;
      if (bidInp) { bidInp.disabled = true; bidInp.value = ''; }
      if (bidBtn) bidBtn.disabled = true;
      if (lockedBox) lockedBox.hidden = false;
      if (!loggedIn) {
        $('auctionAccessNote').textContent = '👀 Visitor Read-Only — Rate quoting disabled!';
        if (lockedText) lockedText.textContent = '🔒 Login required (Pro or Master) to quote a bid rate or participate in the Weekly Auction.';
        if (unlockBtn) unlockBtn.textContent = '🔐 Sign In / Join Free';
      } else {
        $('auctionAccessNote').textContent = '👀 Free Plan Viewer — Watch live auction only!';
        if (lockedText) lockedText.textContent = '🔒 Free users can watch only — upgrade to Pro or Master to quote bids!';
        if (unlockBtn) unlockBtn.textContent = '💎 Upgrade to Bid';
      }
    }

    if (unlockBtn && !unlockBtn.dataset.bound) {
      unlockBtn.dataset.bound = '1';
      unlockBtn.addEventListener('click', () => {
        if (!AU || !AU.isLoggedIn()) {
          G.playSfx('pop');
          if (typeof syncAuthGate === 'function') syncAuthGate(false);
        } else {
          openPlansModal('auction_gate');
        }
      });
    }

    // Creative 360° Studio viewer for weekly auction
    const actAngle = state.auctionAngle || 'front';
    if ($('auctionStudioWrap')) {
      $('auctionStudioWrap').innerHTML = buildStudioHtml('__auction__', auc.angles, actAngle);
      bindStudioEvents(
        $('auctionStudioWrap'),
        '__auction__',
        () => state.auctionAngle || 'front',
        (k) => { state.auctionAngle = k; },
        renderAuctionArena
      );
    }

    $('auctionBidHistory').innerHTML = (auc.bids || []).slice().reverse().slice(0, 6).map((b, i) => `
      <div class="auc-bid-row">
        <span>${i === 0 ? '👑 ' : ''}${b.bidder}</span>
        <strong>₹${Number(b.amount).toLocaleString('en-IN')} <small style="color:var(--text-muted)">${b.time}</small></strong>
      </div>
    `).join('');

    if (!state.auctionTimer) {
      state.auctionTimer = setInterval(() => {
        if ($('viewMarket') && $('viewMarket').classList.contains('active') && $('auctionCountdown')) {
          $('auctionCountdown').textContent = MK.getAuction().countdown;
        }
      }, 1000);
    }
  }

  function renderMarketView() {
    if (!MK || !$('marketGrid')) return;
    refreshMktComedy();
    renderAuctionArena();

    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if ($('openMarketPostBtn')) {
      $('openMarketPostBtn').textContent = loggedIn ? '📸 Post 360° Item' : '🔒 Login to Sell / Post';
    }

    document.querySelectorAll('.mkt-filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.mktFilter === state.marketFilter);
    });

    const posts = MK.getPosts(state.marketFilter);
    $('marketGrid').innerHTML = posts.map((p) => {
      const sc = MK.computeQualityScore(p);
      const currAngle = state.mktAngleMap[p.id] || 'front';
      const liked = MK.hasLiked(p.id);

      const buyBtnHtml = p.forSale
        ? (loggedIn
            ? `<button type="button" class="btn btn-primary btn-sm" data-mkt-buy="${p.id}">🛒 Reserve (₹${p.priceInr})</button>`
            : `<button type="button" class="btn btn-secondary btn-sm mkt-buy-locked" data-mkt-buy="${p.id}">🔒 Login to Buy (₹${p.priceInr})</button>`)
        : '';

      const commentAreaHtml = loggedIn
        ? `<form class="comment-form" data-mkt-comment="${p.id}">
            <input type="text" placeholder="Drop a funny or helpful comment..." autocomplete="off" />
            <button class="btn btn-secondary btn-sm" type="submit">Send</button>
          </form>`
        : `<div class="mkt-locked-comment">
            <span>🔒 Sign in (Free or Paid) to comment!</span>
            <button type="button" class="btn btn-secondary btn-sm" data-mkt-login="1">Login</button>
          </div>`;

      return `
        <article class="mkt-card" data-mkt-id="${p.id}">
          <div class="mkt-head">
            <div class="mkt-seller">
              <strong>${p.emoji} ${p.title}</strong>
              <span>By ${p.seller} • 📍 ${p.area} • ${p.createdAt}</span>
            </div>
            <div class="mkt-badges">
              ${p.forSale ? `<span class="mkt-sale-tag">🏷️ FOR SALE • ₹${p.priceInr}</span>` : `<span class="mkt-show-tag">✨ Showcase</span>`}
              <span class="mkt-score-pill">⭐ ${sc.total}/100 (${sc.grade})</span>
            </div>
          </div>

          ${buildStudioHtml(p.id, p.angles, currAngle)}

          <p class="post-caption" style="margin:0">${p.desc || ''}</p>
          <div class="mkt-score-breakdown">
            Score: 🌀 ${sc.anglePts}/40 (${sc.angleCount}/4 sides) • 🛡️ ${sc.trustPts}/25 Trust • ✅ ${sc.verifiedPts}/15 Verified • ❤️ ${sc.engagementPts}/20 Likes/Shares
          </div>

          <div class="mkt-actions">
            <button type="button" class="mkt-act-btn ${liked ? 'liked' : ''}" data-mkt-like="${p.id}">
              ${liked ? '❤️' : '🤍'} <span>${p.likes || 0}</span>
            </button>
            <button type="button" class="mkt-act-btn" data-mkt-share="${p.id}">
              📤 Share <span>${p.shares || 0}</span>
            </button>
            ${buyBtnHtml}
          </div>

          ${(p.comments && p.comments.length) ? `
            <div class="post-comments">
              ${p.comments.map((c) => `<div class="comment-line"><strong>${c.author}:</strong> ${c.text} <small style="color:var(--text-muted)">(${c.time})</small></div>`).join('')}
            </div>
          ` : ''}

          ${commentAreaHtml}
        </article>
      `;
    }).join('');

    // Bind 360° Craft Studio controls for each card
    posts.forEach((p) => {
      const cardEl = $('marketGrid').querySelector(`[data-mkt-id="${p.id}"]`);
      bindStudioEvents(
        cardEl,
        p.id,
        () => state.mktAngleMap[p.id] || 'front',
        (k) => { state.mktAngleMap[p.id] = k; },
        renderMarketView
      );
    });

    function requireLoginForMarket(actionLabel) {
      if (AU && AU.isLoggedIn()) return true;
      G.playSfx('roast');
      showToast(`🔐 Sign in (Free or Paid) required to ${actionLabel}!`);
      if (typeof syncAuthGate === 'function') syncAuthGate(false);
      return false;
    }

    $('marketGrid').querySelectorAll('[data-mkt-login]').forEach((btn) => {
      btn.addEventListener('click', () => requireLoginForMarket('comment & participate'));
    });

    $('marketGrid').querySelectorAll('[data-mkt-like]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requireLoginForMarket('like posts')) return;
        const res = MK.toggleLike(btn.dataset.mktLike);
        G.playSfx('pop');
        if (res.liked) grantXp(5, 'comedy', btn);
        renderMarketView();
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-share]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireLoginForMarket('share posts')) return;
        const pid = btn.dataset.mktShare;
        MK.recordShare(pid);
        const post = MK.getPosts('all').find((x) => x.id === pid);
        const txt = post ? `Check out "${post.title}" on ScrapGenius 360° Craft Studio! ${post.forSale ? `₹${post.priceInr}` : 'Showcase'}` : 'ScrapGenius Marketplace';
        try {
          if (navigator.share) await navigator.share({ title: 'ScrapGenius Market', text: txt });
          else if (navigator.clipboard) await navigator.clipboard.writeText(txt);
        } catch (_) {}
        G.playSfx('cheer');
        showToast('📤 Shared & +1 share score added!');
        renderMarketView();
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requireLoginForMarket('buy / reserve items')) return;
        const user = AU ? AU.getCurrentUser() : null;
        const ord = MK.reserveItem(btn.dataset.mktBuy, user ? user.name : 'Guest');
        if (ord) {
          if (AU) AU.logEvent('MARKET_ORDER', 'MARKET', `Reserved "${ord.title}" (₹${ord.priceInr}) from ${ord.seller}`);
          G.playSfx('win');
          triggerConfetti(26);
          showToast(`🛒 Reserved "${ord.title}" (Demo Order)!`);
        }
      });
    });

    $('marketGrid').querySelectorAll('[data-mkt-comment]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!requireLoginForMarket('comment on posts')) return;
        const inp = form.querySelector('input');
        const txt = inp.value.trim();
        if (!txt) return;
        const user = AU ? AU.getCurrentUser() : null;
        MK.addComment(form.dataset.mktComment, user ? user.name : 'You', txt);
        inp.value = '';
        G.playSfx('pop');
        grantXp(5, 'comedy', form);
        renderMarketView();
      });
    });
  }

  document.querySelectorAll('.mkt-filter-pill').forEach((p) => {
    p.addEventListener('click', () => {
      G.playSfx('pop');
      state.marketFilter = p.dataset.mktFilter;
      renderMarketView();
    });
  });

  if ($('auctionBidForm')) {
    $('auctionBidForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!AU || !AU.isLoggedIn()) {
        G.playSfx('roast');
        showToast('🔐 Sign in required to bid in the Weekly Auction!');
        if (typeof syncAuthGate === 'function') syncAuthGate(false);
        return;
      }
      if (!BL || !BL.canBidAuction()) {
        G.playSfx('roast');
        if (AU) AU.logEvent('PAYWALL_VIEW', 'BILLING', 'Tapped Weekly Auction Bid on Free plan');
        openPlansModal('auction_gate');
        showToast('🔨 Upgrade to Pro or Master to bid in the Weekly Auction!');
        return;
      }
      const user = AU ? AU.getCurrentUser() : null;
      const amt = Number($('auctionBidInput').value || 0);
      const res = MK.placeBid({ bidder: user ? user.name : 'Pro Member', amount: amt, isPaid: true });
      if (!res.ok) {
        G.playSfx('roast');
        showToast(res.error);
        return;
      }
      if (AU) AU.logEvent('AUCTION_BID', 'MARKET', `Placed bid ₹${amt} on Weekly Auction`);
      G.playSfx('congrats');
      triggerConfetti(32);
      showToast(`🔨 Bid placed! You lead at ₹${amt}!`);
      renderAuctionArena();
    });
  }

  // 4-Angle Post Composer Modal
  function resetMarketComposer() {
    state.mktAngles = {};
    if ($('mktTitleInput')) $('mktTitleInput').value = '';
    if ($('mktDescInput')) $('mktDescInput').value = '';
    if ($('mktAreaInput')) $('mktAreaInput').value = '';
    if ($('mktForSaleCheck')) $('mktForSaleCheck').checked = false;
    if ($('mktPriceRow')) $('mktPriceRow').hidden = true;
    if ($('mktAuditBanner')) $('mktAuditBanner').hidden = true;
    ANGLE_KEYS.forEach((k) => {
      const cap = k[0].toUpperCase() + k.slice(1);
      if ($('prev' + cap)) $('prev' + cap).hidden = true;
      if ($('slot' + cap)) $('slot' + cap).classList.remove('filled');
    });
  }

  if ($('openMarketPostBtn')) {
    $('openMarketPostBtn').addEventListener('click', () => {
      if (!AU || !AU.isLoggedIn()) {
        G.playSfx('roast');
        showToast('🔐 Sign in required to sell or publish 4-angle posts!');
        if (typeof syncAuthGate === 'function') syncAuthGate(false);
        return;
      }
      resetMarketComposer();
      $('marketPostModal').hidden = false;
    });
  }
  if ($('closeMarketPostBtn')) $('closeMarketPostBtn').addEventListener('click', () => { $('marketPostModal').hidden = true; });
  if ($('cancelMarketPostBtn')) $('cancelMarketPostBtn').addEventListener('click', () => { $('marketPostModal').hidden = true; });

  if ($('mktForSaleCheck')) {
    $('mktForSaleCheck').addEventListener('change', (e) => {
      if (e.target.checked && BL && !BL.canListForSale()) {
        e.target.checked = false;
        $('mktPriceRow').hidden = true;
        if (AU) AU.logEvent('PAYWALL_VIEW', 'BILLING', 'Tapped Selling Tag without Master & Seller plan');
        openPlansModal('seller_gate');
        showToast('👑 Master & Seller plan unlocks FOR SALE listing tags!');
        return;
      }
      $('mktPriceRow').hidden = !e.target.checked;
    });
  }

  ANGLE_KEYS.forEach((k) => {
    const cap = k[0].toUpperCase() + k.slice(1);
    const inp = $('angle' + cap + 'Input');
    if (!inp) return;
    inp.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        const banner = $('mktAuditBanner');
        const extraHashes = ANGLE_KEYS
          .filter((ok) => ok !== k && state.mktAngles[ok] && state.mktAngles[ok].dHash)
          .map((ok) => state.mktAngles[ok].dHash);

        if (PA) {
          const audit = await PA.runTwoPassAudit({
            dataUrl,
            fileName: file.name || '',
            purpose: 'market',
            extraHashes,
            onProgress: (msg) => PA.renderBanner(banner, null, `[${ANGLE_LABELS[k]}] ${msg}`)
          });
          PA.renderBanner(banner, audit);
          if (!audit.ok) {
            delete state.mktAngles[k];
            $('prev' + cap).hidden = true;
            $('slot' + cap).classList.remove('filled');
            G.playSfx('roast');
            showToast(`🚫 ${ANGLE_LABELS[k]} blocked: ${audit.blockedReason}`);
            return;
          }
          state.mktAngles[k] = {
            label: ANGLE_LABELS[k],
            dataUrl,
            dHash: audit.fp && audit.fp.dHash,
            fp: audit.fp || null,
            auditOk: true
          };
        } else if (GD) {
          const fp = await GD.computeFingerprints(dataUrl);
          const clash = extraHashes.some((h) => h && fp.dHash && GD.hammingDist(fp.dHash, h) <= 5);
          if (clash) {
            showToast('⚠️ That looks like the same angle photo! Please upload a different side.');
            return;
          }
          state.mktAngles[k] = { label: ANGLE_LABELS[k], dataUrl, dHash: fp.dHash, fp, auditOk: true };
        } else {
          state.mktAngles[k] = { label: ANGLE_LABELS[k], dataUrl, auditOk: true };
        }
        $('prev' + cap).src = dataUrl;
        $('prev' + cap).hidden = false;
        $('slot' + cap).classList.add('filled');
        G.playSfx('pop');
      };
      reader.readAsDataURL(file);
    });
  });

  if ($('submitMarketPostBtn')) {
    $('submitMarketPostBtn').addEventListener('click', () => {
      const title = ($('mktTitleInput').value || '').trim();
      const angleCount = ANGLE_KEYS.filter((k) => Boolean(state.mktAngles[k])).length;
      const auditedCount = ANGLE_KEYS.filter((k) => Boolean(state.mktAngles[k] && state.mktAngles[k].auditOk)).length;
      if (!title) { showToast('Please add a title for your creation!'); return; }
      if (angleCount < 4) {
        showToast(`📸 Please upload all 4 sides (${angleCount}/4 uploaded: Front, Back, Left, Right)!`);
        return;
      }
      if (auditedCount < 4) {
        G.playSfx('roast');
        showToast('🚫 All 4 side photos must pass the 2-Pass Photo Audit before publishing!');
        return;
      }
      const forSale = Boolean($('mktForSaleCheck').checked && BL && BL.canListForSale());
      const priceInr = forSale ? Number($('mktPriceInput').value || 0) : 0;
      const minPrice = window.SG_PRICING ? window.SG_PRICING.getRules().minPriceInr : 150;
      if (forSale && priceInr < minPrice) {
        showToast(`Minimum selling price is ₹${minPrice.toFixed(2)}!`);
        return;
      }
      const user = AU ? AU.getCurrentUser() : null;
      const acct = AU ? AU.getAccountability(GD ? GD.getAnalytics() : null, state.saved.length) : { score: 50 };
      const post = MK.addPost({
        title,
        desc: $('mktDescInput').value.trim(),
        seller: user ? user.name : 'You',
        area: $('mktAreaInput').value.trim() || 'My City',
        emoji: forSale ? '🏷️' : '✨',
        forSale,
        priceInr,
        condition: $('mktCondInput').value.trim() || 'Newly Made',
        verifiedBuild: true,
        sellerTrust: acct.score,
        angles: { ...state.mktAngles }
      });
      if (GD) {
        ANGLE_KEYS.forEach((k) => {
          const side = state.mktAngles[k];
          if (side && side.fp) {
            GD.recordSubmission({
              fp: side.fp,
              label: `${title} (${ANGLE_LABELS[k]})`,
              itemId: 'market_' + post.id,
              scale: 'midi',
              mode: 'market',
              engine: 'photo-audit-v2',
              confidence: 100,
              loc: null,
              area: $('mktAreaInput').value.trim() || ''
            });
          }
        });
      }
      if (AU) AU.logEvent('MARKET_LIST', 'MARKET', `Posted "${post.title}" (4 angles, ${forSale ? `FOR SALE ₹${priceInr}` : 'Showcase'})`);
      $('marketPostModal').hidden = true;
      state.marketFilter = 'all';
      G.playSfx('congrats');
      triggerConfetti(42);
      grantXp(40, 'craft', $('openMarketPostBtn'));
      renderMarketView();
      showToast(`🚀 4-Angle post published! Quality Score: ${MK.computeQualityScore(post).total}/100`);
    });
  }

  // ========================================================
  // v17: First-Page Trending Showcase Login Gate & Screen Protection Shield
  // ========================================================
  let gateTimer = null;
  let gateTickElapsed = 0;
  let gatePaused = false;
  const GATE_TICK_MS = 250;

  function renderLoginGate(payload) {
    if (!SC || !$('loginGateScreen')) return;
    const data = payload || SC.getCurrent();
    const { item, meta } = data;
    const sched = (meta && meta.schedule) || SC.getScheduleInfo();
    if ($('gateSchedulePill')) $('gateSchedulePill').textContent = `${sched.badge} ${sched.label}`;
    if ($('gateSlotTimer')) $('gateSlotTimer').textContent = `Next slot in ${sched.nextLabel}`;
    if ($('gateCyclePill')) $('gateCyclePill').textContent = `Cycle #${meta.cycle} • ${meta.index}/${meta.total}`;

    if (!item) return;
    if ($('gateRankBadge')) {
      $('gateRankBadge').textContent = meta.rank === 1
        ? '🔥 #1 MOST LIKED & SHARED'
        : `⭐ #${meta.rank} TRENDING • TOP PICK`;
    }
    if ($('gateHeroImg')) {
      $('gateHeroImg').src = item.photoUrl;
      $('gateHeroImg').alt = item.title;
    }
    if ($('gateSaleTag')) {
      if (item.isAuction) {
        $('gateSaleTag').textContent = `🔨 LIVE AUCTION • ₹${Number(item.priceInr).toLocaleString('en-IN')}`;
      } else if (item.forSale) {
        $('gateSaleTag').textContent = `🏷️ FOR SALE • ₹${Number(item.priceInr).toLocaleString('en-IN')}`;
      } else {
        $('gateSaleTag').textContent = '✨ COMMUNITY SHOWCASE';
      }
    }
    if ($('gateGradeTag')) $('gateGradeTag').textContent = `⭐ ${item.grade} (${item.qualityScore}/100)`;
    if ($('gateItemTitle')) $('gateItemTitle').textContent = `${item.emoji} ${item.title}`;
    if ($('gateItemMeta')) $('gateItemMeta').textContent = `By ${item.seller} • 📍 ${item.area} • ${item.angleCount}-Angle Verified`;
    if ($('gateLikesChip')) $('gateLikesChip').textContent = `❤️ ${item.likes} Likes`;
    if ($('gateSharesChip')) $('gateSharesChip').textContent = `📤 ${item.shares} Shares`;
    if ($('gateConditionChip')) {
      $('gateConditionChip').textContent = item.isAuction ? '⏰ Sunday 8 PM IST' : (item.forSale ? '⚡ Selling Fast' : '💡 DIY Idea');
    }
    if ($('gateItemDesc')) $('gateItemDesc').textContent = item.desc;

    if ($('gateUpNextRow')) {
      const nextList = meta.upNext || [];
      $('gateUpNextRow').innerHTML = nextList.length
        ? nextList.map((n) => `
          <div class="gate-mini-card" title="${n.title}">
            <img src="${n.photoUrl}" alt="${n.title}" draggable="false" />
            <div class="gate-mini-body">
              <strong>${n.title}</strong>
              <span>${n.isAuction ? `Bid ₹${n.priceInr}` : (n.forSale ? `₹${n.priceInr} • ❤️${n.likes}` : `❤️${n.likes} • 📤${n.shares}`)}</span>
            </div>
          </div>
        `).join('')
        : '<p style="font-size:0.74rem;color:var(--text-muted);margin:0">Cycle complete! Next tap reshuffles fresh picks.</p>';
    }
  }

  function resetGateProgress() {
    gateTickElapsed = 0;
    if ($('gateProgressBar')) $('gateProgressBar').style.width = '0%';
  }

  function stopShowcaseTimer() {
    if (gateTimer) {
      clearInterval(gateTimer);
      gateTimer = null;
    }
  }

  function startShowcaseTimer() {
    stopShowcaseTimer();
    if (!SC || !document.body.classList.contains('auth-locked')) return;
    resetGateProgress();
    const rotateMs = SC.ROTATE_MS || 6000;
    gateTimer = setInterval(() => {
      if (gatePaused || document.hidden || !document.body.classList.contains('auth-locked')) return;
      gateTickElapsed += GATE_TICK_MS;
      const pct = Math.min(100, (gateTickElapsed / rotateMs) * 100);
      if ($('gateProgressBar')) $('gateProgressBar').style.width = `${pct}%`;
      if (gateTickElapsed >= rotateMs) {
        resetGateProgress();
        renderLoginGate(SC.next());
      }
    }, GATE_TICK_MS);
  }

  function enterVisitorMarket() {
    state.visitorMode = true;
    stopShowcaseTimer();
    document.body.classList.remove('auth-locked');
    document.body.classList.add('visitor-mode');
    if ($('loginGateScreen')) $('loginGateScreen').hidden = true;
    if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = false;
    switchView('market');
    if (SH) SH.updateWatermark();
    G.playSfx('pop');
    showToast('👀 Visitor Read-Only Mode — Sign in to Buy, Sell or Bid!');
  }

  function syncAuthGate(advanceFresh = false) {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    if (loggedIn) {
      state.visitorMode = false;
      document.body.classList.remove('auth-locked', 'visitor-mode');
      if ($('loginGateScreen')) $('loginGateScreen').hidden = true;
      if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = true;
      stopShowcaseTimer();
      if (SH) SH.updateWatermark();
    } else {
      state.visitorMode = false;
      document.body.classList.remove('visitor-mode');
      document.body.classList.add('auth-locked');
      if ($('loginGateScreen')) $('loginGateScreen').hidden = false;
      if ($('visitorMarketBanner')) $('visitorMarketBanner').hidden = true;
      // Close any open in-app modals & halt live camera/voice on logout
      document.querySelectorAll('.modal-backdrop, .fs-camera-modal').forEach((m) => { m.hidden = true; });
      if (VC && typeof VC.stop === 'function') { try { VC.stop(); } catch (_) {} }
      try { stopCamera(true); } catch (_) {}
      try { stopGuideCamera(true); } catch (_) {}
      if ($('gateLoginPass')) $('gateLoginPass').value = '';
      if ($('gateSignupPass')) $('gateSignupPass').value = '';
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      // Reset view to home behind the gate so next login lands cleanly on Home
      state.view = 'home';
      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      if ($('viewHome')) $('viewHome').classList.add('active');
      document.querySelectorAll('.nav-tab, .bnav-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.view === 'home');
      });
      if (SC) renderLoginGate(advanceFresh ? SC.next() : SC.getCurrent());
      startShowcaseTimer();
      if (SH) SH.updateWatermark();
    }
  }

  if ($('gateVisitorBtn')) $('gateVisitorBtn').addEventListener('click', enterVisitorMarket);
  if ($('visitorSignInBtn')) $('visitorSignInBtn').addEventListener('click', () => syncAuthGate(false));

  let pendingReverifyUser = null;

  function switchGateTab(mode) {
    const isLogin = mode === 'login';
    const isSignup = mode === 'signup';
    const isForgot = mode === 'forgot';
    const isReverify = mode === 'reverify';
    const isResetPw = mode === 'resetpw';
    if ($('gateTabLogin')) $('gateTabLogin').classList.toggle('active', isLogin);
    if ($('gateTabSignup')) $('gateTabSignup').classList.toggle('active', isSignup);
    if ($('gateLoginForm')) $('gateLoginForm').hidden = !isLogin;
    if ($('gateSignupForm')) $('gateSignupForm').hidden = !isSignup;
    if ($('gateForgotForm')) $('gateForgotForm').hidden = !isForgot;
    if ($('gateReverifyForm')) $('gateReverifyForm').hidden = !isReverify;
    if ($('gateResetPwForm')) $('gateResetPwForm').hidden = !isResetPw;
    if ($('gateAuthError')) $('gateAuthError').hidden = true;
  }

  function showGateErr(msg) {
    if (!$('gateAuthError')) return;
    $('gateAuthError').textContent = msg;
    $('gateAuthError').hidden = false;
  }

  if ($('gateTabLogin')) $('gateTabLogin').addEventListener('click', () => switchGateTab('login'));
  if ($('gateTabSignup')) $('gateTabSignup').addEventListener('click', () => switchGateTab('signup'));
  if ($('gateResetPwOpenBtn')) $('gateResetPwOpenBtn').addEventListener('click', () => {
    if ($('gateResetHint')) $('gateResetHint').hidden = true;
    if ($('gateResetOtpInput')) $('gateResetOtpInput').value = '';
    if ($('gateResetNewPass')) $('gateResetNewPass').value = '';
    if ($('gateResetConfirmPass')) $('gateResetConfirmPass').value = '';
    if ($('gateResetContact') && $('gateLoginEmail')) $('gateResetContact').value = $('gateLoginEmail').value || '';
    switchGateTab('resetpw');
  });
  if ($('gateResetBackBtn')) $('gateResetBackBtn').addEventListener('click', () => switchGateTab('login'));
  if ($('gateToggleResetPw')) {
    $('gateToggleResetPw').addEventListener('click', () => {
      const inp = $('gateResetNewPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }
  if ($('gateResetSendBtn')) {
    $('gateResetSendBtn').addEventListener('click', async () => {
      if (!AU) return;
      const contact = ($('gateResetContact').value || '').trim();
      const res = await AU.requestPasswordResetOtp(contact);
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateResetHint')) {
        $('gateResetHint').hidden = false;
        $('gateResetHint').textContent = `📩 Reset OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 Password Reset OTP: ${res.demoCode}`);
    });
  }
  if ($('gateResetPwForm')) {
    $('gateResetPwForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const contact = ($('gateResetContact').value || '').trim();
      const code = ($('gateResetOtpInput').value || '').trim();
      const newPassword = ($('gateResetNewPass').value || '');
      const confirmPass = ($('gateResetConfirmPass').value || '');
      if (newPassword !== confirmPass) {
        G.playSfx('roast');
        showGateErr('New password and Confirm password do not match!');
        return;
      }
      const res = await AU.resetPasswordWithOtp({ contact, code, newPassword });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateLoginEmail')) $('gateLoginEmail').value = res.userCode || res.email;
      if ($('gateLoginPass')) $('gateLoginPass').value = '';
      switchGateTab('login');
      G.playSfx('congrats');
      triggerConfetti(24);
      showToast(`✅ Password updated for ${res.name}! Sign in with your new password.`);
    });
  }

  if ($('gateForgotOpenBtn')) $('gateForgotOpenBtn').addEventListener('click', () => {
    if ($('gateForgotResult')) $('gateForgotResult').hidden = true;
    if ($('gateForgotHint')) $('gateForgotHint').hidden = true;
    switchGateTab('forgot');
  });
  if ($('gateForgotBackBtn')) $('gateForgotBackBtn').addEventListener('click', () => switchGateTab('login'));
  if ($('gateReverifyBackBtn')) $('gateReverifyBackBtn').addEventListener('click', () => {
    pendingReverifyUser = null;
    switchGateTab('login');
  });

  if ($('gateToggleLoginPw')) {
    $('gateToggleLoginPw').addEventListener('click', () => {
      const inp = $('gateLoginPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }
  if ($('gateToggleSignupPw')) {
    $('gateToggleSignupPw').addEventListener('click', () => {
      const inp = $('gateSignupPass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }

  if ($('gatePrevBtn')) {
    $('gatePrevBtn').addEventListener('click', () => {
      if (!SC) return;
      G.playSfx('pop');
      resetGateProgress();
      renderLoginGate(SC.prev());
    });
  }
  if ($('gateNextBtn')) {
    $('gateNextBtn').addEventListener('click', () => {
      if (!SC) return;
      G.playSfx('pop');
      resetGateProgress();
      renderLoginGate(SC.next());
    });
  }
  if ($('gatePauseBtn')) {
    $('gatePauseBtn').addEventListener('click', () => {
      gatePaused = !gatePaused;
      $('gatePauseBtn').textContent = gatePaused ? '▶ Resume' : '⏸ Pause';
    });
  }

  // Send 6-Digit One-Time OTP (Email OR Phone) for Signup
  if ($('gateSendOtpBtn')) {
    $('gateSendOtpBtn').addEventListener('click', async () => {
      if (!AU) return;
      const chanEl = document.querySelector('input[name="gateOtpChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const target = channel === 'phone' ? ($('gateSignupPhone').value || '') : ($('gateSignupEmail').value || '');
      const res = await AU.requestOtp({ target, channel, purpose: 'signup' });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateOtpHint')) {
        $('gateOtpHint').hidden = false;
        $('gateOtpHint').textContent = `📩 OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode} • valid 5 min)`;
      }
      G.playSfx('cheer');
      showToast(`📩 Preview OTP for ${channel}: ${res.demoCode}`);
    });
  }

  if ($('gateLoginForm')) {
    $('gateLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const res = await AU.signIn({
        email: $('gateLoginEmail').value,
        password: $('gateLoginPass').value
      });
      if (!res.ok) {
        if (res.needsReverify) {
          pendingReverifyUser = res;
          if ($('gateReverifyMeta')) {
            $('gateReverifyMeta').textContent = `Hi ${res.name} (${res.userCode})! It's been 60 days — verify OTP via Email or Phone to stay protected.`;
          }
          if ($('gateReverifyHint')) $('gateReverifyHint').hidden = true;
          if ($('gateReverifyOtpInput')) $('gateReverifyOtpInput').value = '';
          switchGateTab('reverify');
          showToast('🗓️ 2-month OTP check needed to continue!');
          return;
        }
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      G.playSfx('win');
      $('gateLoginPass').value = '';
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`👋 Welcome back, ${res.user.name} (${res.user.userCode})!`);
    });
  }

  if ($('gateSignupForm')) {
    $('gateSignupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const chanEl = document.querySelector('input[name="gateOtpChan"]:checked');
      const otpChannel = chanEl ? chanEl.value : 'email';
      const res = await AU.signUp({
        name: $('gateSignupName').value,
        email: $('gateSignupEmail').value,
        phone: $('gateSignupPhone').value,
        password: $('gateSignupPass').value,
        otpChannel,
        otpCode: ($('gateSignupOtpInput') ? $('gateSignupOtpInput').value : '')
      });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      G.playSfx('congrats');
      triggerConfetti(36);
      $('gateSignupPass').value = '';
      if ($('gateSignupOtpInput')) $('gateSignupOtpInput').value = '';
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`🎉 Verified! Welcome ${res.user.name} — Your User ID is ${res.user.userCode}!`);
    });
  }

  // Forgot Username / User ID OTP flow
  if ($('gateForgotSendBtn')) {
    $('gateForgotSendBtn').addEventListener('click', async () => {
      if (!AU) return;
      const contact = ($('gateForgotContact').value || '').trim();
      const res = await AU.requestForgotOtp(contact);
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateForgotHint')) {
        $('gateForgotHint').hidden = false;
        $('gateForgotHint').textContent = `📩 Recovery OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 Recovery OTP: ${res.demoCode}`);
    });
  }
  if ($('gateForgotForm')) {
    $('gateForgotForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU) return;
      const contact = ($('gateForgotContact').value || '').trim();
      const code = ($('gateForgotOtpInput').value || '').trim();
      const res = await AU.verifyForgotAndReveal({ contact, code });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      const r = res.recovered;
      if ($('gateForgotResult')) {
        $('gateForgotResult').hidden = false;
        $('gateForgotResult').innerHTML = `
          <strong>✅ Account Found!</strong><br/>
          Username: <strong>${r.name}</strong><br/>
          User ID: <strong>${r.userCode}</strong><br/>
          Email: ${r.maskedEmail} • Phone: ${r.maskedPhone}
        `;
      }
      if ($('gateLoginEmail')) $('gateLoginEmail').value = r.userCode;
      G.playSfx('win');
      showToast(`🔑 Recovered! User ID ${r.userCode} copied to login box.`);
    });
  }

  // 2-Month (60-day) Re-Verification OTP flow
  if ($('gateReverifySendBtn')) {
    $('gateReverifySendBtn').addEventListener('click', async () => {
      if (!AU || !pendingReverifyUser) return;
      const chanEl = document.querySelector('input[name="gateReverifyChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const target = channel === 'phone' ? pendingReverifyUser.phone : pendingReverifyUser.email;
      const res = await AU.requestOtp({ target, channel, purpose: 'reverify' });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      if ($('gateAuthError')) $('gateAuthError').hidden = true;
      if ($('gateReverifyHint')) {
        $('gateReverifyHint').hidden = false;
        $('gateReverifyHint').textContent = `📩 Check OTP sent to ${res.maskedTarget} (Preview code: ${res.demoCode})`;
      }
      G.playSfx('cheer');
      showToast(`📩 60-day Check OTP: ${res.demoCode}`);
    });
  }
  if ($('gateReverifyForm')) {
    $('gateReverifyForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!AU || !pendingReverifyUser) return;
      const chanEl = document.querySelector('input[name="gateReverifyChan"]:checked');
      const channel = chanEl ? chanEl.value : 'email';
      const code = ($('gateReverifyOtpInput').value || '').trim();
      const res = await AU.completeReverifyLogin({ userId: pendingReverifyUser.userId, channel, code });
      if (!res.ok) {
        G.playSfx('roast');
        showGateErr(res.error);
        return;
      }
      pendingReverifyUser = null;
      G.playSfx('congrats');
      triggerConfetti(28);
      syncAuthHeader();
      syncPlansHeader();
      renderAccountAuditPanel();
      syncAuthGate(false);
      showToast(`✅ Ownership re-verified for next 60 days! Welcome back, ${res.user.name}!`);
    });
  }

  // Init Screen Protection Shield & Watermark on every page
  if (SH) {
    SH.init({
      getWatermarkText: () => {
        const u = AU ? AU.getCurrentUser() : null;
        return u ? `SCRAPGENIUS • ${u.email}` : 'SCRAPGENIUS • PROTECTED';
      },
      onEvent: (action, detail) => {
        if (AU && typeof AU.logEvent === 'function') {
          AU.logEvent(action, 'SECURITY', detail);
        }
      }
    });
  }

  // ========================================================
  // v20: My Living Eco Tree + Fun Zone (Vidukathai, Kadi Jokes, Picture Guess & Timed Challenge)
  // ========================================================
  let activeFunTab = 'vidukathai';
  let riddleIdx = 0;
  let kadiIdx = 0;
  let kadiRevealed = false;
  let picIdx = 0;
  let picRevealed = false;
  let qcIdx = 0;
  let qcTimer = null;
  let qcSecsLeft = 45;

  function stopQcTimer() {
    if (qcTimer) { clearInterval(qcTimer); qcTimer = null; }
  }

  function renderTreeCard() {
    if (!TR || !$('ecoTreeSvgSlot')) return;
    const st = TR.getStatus();
    $('ecoTreeSvgSlot').innerHTML = TR.getTreeSvg(st.growth);
    if ($('ecoTreeName')) $('ecoTreeName').textContent = st.treeName;
    if ($('treeNameInput') && document.activeElement !== $('treeNameInput')) $('treeNameInput').value = st.treeName;
    if ($('ecoTreeCreditBadge')) {
      $('ecoTreeCreditBadge').textContent = `${st.credit.icon} ${st.credit.name} • ${st.credit.rarity}`;
    }
    const nextGoal = st.nextTree ? st.nextTree.minGrowth : st.stage.next;
    const pct = Math.min(100, Math.round((st.growth / Math.max(1, nextGoal)) * 100));
    if ($('ecoTreeBar')) $('ecoTreeBar').style.width = `${pct}%`;
    if ($('ecoTreeProgressTxt')) {
      $('ecoTreeProgressTxt').textContent = st.nextTree
        ? `${st.growth} / ${st.nextTree.minGrowth} growth (${st.nextTree.icon} next)`
        : `${st.growth} growth • MAX LEGEND!`;
    }
    if ($('ecoTreeMeta')) {
      $('ecoTreeMeta').textContent = `🔥 ${st.streak}-day routine streak • ${st.doneCount}/${st.totalTasks} daily tasks done • 🪙 ${st.credits} Tree Credits`;
    }
    if ($('ecoTreeTasksGrid')) {
      $('ecoTreeTasksGrid').innerHTML = st.tasks.map((tk) => `
        <button type="button" class="tree-task-btn ${tk.done ? 'done' : ''}" data-tree-task="${tk.id}" ${tk.done ? 'disabled' : ''}>
          <span style="font-size:1.35rem">${tk.done ? '✅' : tk.icon}</span>
          <div>
            <strong>${tk.label} (+${tk.growth}🌱)</strong>
            <small>${tk.done ? 'Done for today!' : `${tk.hint} (+${tk.xp} XP)`}</small>
          </div>
        </button>
      `).join('');
      $('ecoTreeTasksGrid').querySelectorAll('[data-tree-task]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const res = TR.completeTask(btn.dataset.treeTask);
          if (!res.ok) return;
          grantXp(res.xpReward, 'cleanup', btn);
          G.playSfx(res.unlockedNewTree || res.allDone ? 'congrats' : 'cheer');
          if (res.unlockedNewTree || res.allDone) triggerConfetti(36);
          if (AU) AU.logEvent('TREE_TASK', 'ECO', `Completed "${res.task.label}" (+${res.gainedGrowth} growth)`);
          showToast(res.unlockedNewTree
            ? `🌺 Rare Tree Unlocked: ${res.unlockedNewTree.icon} ${res.unlockedNewTree.name}!`
            : res.allDone
              ? `🎉 All 4 Tree Tasks Complete! +${res.xpReward} XP Bonus!`
              : `🌳 ${res.task.label} done! Tree grew +${res.gainedGrowth} (+${res.xpReward} XP)`);
          renderTreeCard();
        });
      });
    }
  }

  if ($('treeRenameBtn')) {
    $('treeRenameBtn').addEventListener('click', () => {
      if (!TR || !$('treeNameInput')) return;
      if (TR.renameTree($('treeNameInput').value)) {
        G.playSfx('pop');
        renderTreeCard();
        showToast('🌳 Tree name saved!');
      }
    });
  }
  if ($('shareTreeBtn')) {
    $('shareTreeBtn').addEventListener('click', async () => {
      if (!TR) return;
      const st = TR.getStatus();
      const txt = `🌳 My ScrapGenius Eco Tree "${st.treeName}" is a ${st.credit.icon} ${st.credit.name} (${st.growth} growth, ${st.streak}-day streak, ${st.credits} Tree Credits)! Grow yours daily!`;
      try {
        if (navigator.share) await navigator.share({ title: 'My ScrapGenius Eco Tree', text: txt });
        else if (navigator.clipboard) await navigator.clipboard.writeText(txt);
      } catch (_) {}
      G.playSfx('cheer');
      showToast('📤 Tree card shared!');
    });
  }

  function renderFunStatsPill() {
    if (!FN || !$('funStatsPill')) return;
    const s = FN.getStats();
    $('funStatsPill').textContent = `🧩 ${s.riddlesSolved} • 🤣 ${s.jokesLaughed} • 🖼️ ${s.picturesGuessed} • ⚡ ${s.quickWins}`;
  }

  function pickLangText(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.tanglish || obj.english || '';
  }

  function renderFunZone() {
    if (!FN || !$('funStageBox')) return;
    stopQcTimer();
    renderFunStatsPill();
    document.querySelectorAll('.fun-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.funTab === activeFunTab);
    });
    const box = $('funStageBox');
    const userLv = (G.getScoreLevelInfo ? G.getScoreLevelInfo().curr.level : 1);

    if (activeFunTab === 'vidukathai') {
      const r = FN.VIDUKATHAI[riddleIdx % FN.VIDUKATHAI.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🧩 Vidukathai #${(riddleIdx % FN.VIDUKATHAI.length) + 1}/${FN.VIDUKATHAI.length}</span>
        <p class="fun-q-text">${pickLangText(r.q)}</p>
        <div class="fun-opts-grid">
          ${r.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-rid-opt="${idx}">${opt}</button>`).join('')}
        </div>
        <div id="funFeedback" class="fun-result-box" hidden></div>
        <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Vidukathai →</button>
      `;
      box.querySelectorAll('[data-rid-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ok = Number(btn.dataset.ridOpt) === r.answer;
          box.querySelectorAll('[data-rid-opt]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.ridOpt) === r.answer) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          const fb = $('funFeedback');
          fb.hidden = false;
          if (ok) {
            FN.recordRiddleWin();
            grantXp(25, 'comedy', btn);
            G.playSfx('win');
            renderFunStatsPill();
            fb.innerHTML = `<strong>🎉 Semma Genius! Correct! (+25 XP)</strong><span>${pickLangText(r.tip)}</span>`;
          } else {
            G.playSfx('roast');
            fb.innerHTML = `<strong>😄 Close try! Answer: ${r.options[r.answer]}</strong><span>${pickLangText(r.tip)}</span>`;
          }
        });
      });
      $('funNextBtn').addEventListener('click', () => { riddleIdx += 1; G.playSfx('pop'); renderFunZone(); });
      return;
    }

    if (activeFunTab === 'kadi') {
      const j = FN.KADI_JOKES[kadiIdx % FN.KADI_JOKES.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🤣 Kadi Joke #${(kadiIdx % FN.KADI_JOKES.length) + 1}/${FN.KADI_JOKES.length}</span>
        <p class="fun-q-text">${pickLangText(j.q)}</p>
        ${kadiRevealed
          ? `<div class="fun-result-box"><strong style="font-size:1rem">${pickLangText(j.a)}</strong></div>`
          : `<button id="revealKadiBtn" class="btn btn-primary" type="button" style="align-self:flex-start">😂 Reveal Punchline!</button>`}
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="laughKadiBtn" class="btn btn-fun btn-sm" type="button">🤣 HaHa!</button>
          <button id="nextKadiBtn" class="btn btn-secondary btn-sm" type="button">Next Joke →</button>
        </div>
      `;
      if ($('revealKadiBtn')) $('revealKadiBtn').addEventListener('click', () => { kadiRevealed = true; G.playSfx('cheer'); renderFunZone(); });
      $('laughKadiBtn').addEventListener('click', () => {
        FN.recordJokeLaugh();
        G.playSfx('cheer');
        renderFunStatsPill();
        showToast('🤣 Glad you laughed!');
      });
      $('nextKadiBtn').addEventListener('click', async () => {
        G.playSfx('pop');
        if (window.SG_FUN_ONLINE && typeof window.SG_FUN_ONLINE.fetchFreshJoke === 'function') {
          try {
            const fresh = await window.SG_FUN_ONLINE.fetchFreshJoke();
            if (fresh && fresh.setup && fresh.punchline) {
              FN.KADI_JOKES.push({
                q: { tanglish: fresh.setup, tamil: fresh.setup, english: fresh.setup },
                a: { tanglish: fresh.punchline, tamil: fresh.punchline, english: fresh.punchline }
              });
              kadiIdx = FN.KADI_JOKES.length - 1;
              kadiRevealed = false;
              renderFunZone();
              return;
            }
          } catch (_) {}
        }
        kadiIdx += 1;
        kadiRevealed = false;
        renderFunZone();
      });
      return;
    }

    if (activeFunTab === 'picture') {
      const p = FN.PICTURE_GUESSES[picIdx % FN.PICTURE_GUESSES.length];
      box.innerHTML = `
        <span class="fun-timer-pill">🖼️ Picture Guess #${(picIdx % FN.PICTURE_GUESSES.length) + 1}/${FN.PICTURE_GUESSES.length}</span>
        <div class="pic-guess-wrap">
          <img src="${p.img}" alt="Guess the upcycled scrap" class="pic-guess-img ${picRevealed ? '' : 'blurred'}" draggable="false" />
        </div>
        <p class="fun-q-text">${pickLangText(p.clue)}</p>
        <div class="fun-opts-grid">
          ${p.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-pic-opt="${idx}">${opt}</button>`).join('')}
        </div>
        <div id="funFeedback" class="fun-result-box" hidden></div>
        <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Picture →</button>
      `;
      box.querySelectorAll('[data-pic-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          picRevealed = true;
          const img = box.querySelector('.pic-guess-img');
          if (img) img.classList.remove('blurred');
          const ok = Number(btn.dataset.picOpt) === p.answer;
          box.querySelectorAll('[data-pic-opt]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.picOpt) === p.answer) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          const fb = $('funFeedback');
          fb.hidden = false;
          const buyTxt = p.marketPrice > 0
            ? `🛒 Want to own "${p.marketTitle}"? Only ₹${p.marketPrice} in Market!`
            : `✨ Love "${p.marketTitle}"? See all sides in Market!`;
          fb.innerHTML = `
            <strong>${ok ? '🎯 Spot On! (+35 XP)' : `😄 Answer: ${p.options[p.answer]}`}</strong>
            <span>${buyTxt}</span>
            <button type="button" class="btn btn-primary btn-sm" id="picToMarketBtn" style="align-self:flex-start">🛒 Open in 360° Market →</button>
          `;
          if (ok) {
            FN.recordPictureWin();
            grantXp(35, 'craft', btn);
            G.playSfx('win');
            renderFunStatsPill();
          } else {
            G.playSfx('roast');
          }
          if ($('picToMarketBtn')) $('picToMarketBtn').addEventListener('click', () => switchView('market'));
        });
      });
      $('funNextBtn').addEventListener('click', () => { picIdx += 1; picRevealed = false; G.playSfx('pop'); renderFunZone(); });
      return;
    }

    // Timed Quick Skill Challenge (speed scales with Level 1–25!)
    const qc = FN.QUICK_CHALLENGES[qcIdx % FN.QUICK_CHALLENGES.length];
    qcSecsLeft = FN.getChallengeSeconds(userLv);
    box.innerHTML = `
      <span id="qcTimerPill" class="fun-timer-pill">⏱️ ${qcSecsLeft}s left • Lv.${userLv} Speed</span>
      <p class="fun-q-text">${pickLangText(qc.q)}</p>
      <div class="fun-opts-grid">
        ${qc.options.map((opt, idx) => `<button type="button" class="fun-opt-btn" data-qc-opt="${idx}">${opt}</button>`).join('')}
      </div>
      <div id="funFeedback" class="fun-result-box" hidden></div>
      <button id="funNextBtn" class="btn btn-secondary btn-sm" type="button" style="align-self:flex-end">Next Challenge →</button>
    `;
    qcTimer = setInterval(() => {
      qcSecsLeft -= 1;
      if ($('qcTimerPill')) $('qcTimerPill').textContent = `⏱️ ${Math.max(0, qcSecsLeft)}s left • Lv.${userLv} Speed`;
      if (qcSecsLeft <= 0) {
        stopQcTimer();
        box.querySelectorAll('[data-qc-opt]').forEach((b) => { b.disabled = true; });
        const fb = $('funFeedback');
        if (fb) {
          fb.hidden = false;
          fb.innerHTML = `<strong>⏰ Time’s Up! Answer: ${qc.options[qc.answer]}</strong><span>Try the next challenge to beat the clock!</span>`;
        }
      }
    }, 1000);
    box.querySelectorAll('[data-qc-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopQcTimer();
        const ok = Number(btn.dataset.qcOpt) === qc.answer;
        box.querySelectorAll('[data-qc-opt]').forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.qcOpt) === qc.answer) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        const fb = $('funFeedback');
        fb.hidden = false;
        if (ok) {
          FN.recordQuickWin();
          const speedBonus = Math.min(25, Math.max(5, Math.floor(qcSecsLeft / 2)));
          grantXp(30 + speedBonus, qc.skill, btn);
          G.playSfx('congrats');
          triggerConfetti(18);
          renderFunStatsPill();
          const bonus = FN.getLevelBonusCard(userLv, state.lang);
          fb.innerHTML = `<strong>⚡ Fast Win! +${30 + speedBonus} XP (includes +${speedBonus} speed bonus)</strong><span>🤣 Bonus Joke: ${bonus.jokeQ} — ${bonus.jokeA}</span>`;
        } else {
          G.playSfx('roast');
          fb.innerHTML = `<strong>😄 Nice try! Answer: ${qc.options[qc.answer]}</strong>`;
        }
      });
    });
    $('funNextBtn').addEventListener('click', () => { qcIdx += 1; G.playSfx('pop'); renderFunZone(); });
  }

  document.querySelectorAll('.fun-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFunTab = btn.dataset.funTab;
      kadiRevealed = false;
      picRevealed = false;
      G.playSfx('pop');
      renderFunZone();
    });
  });

  // ========================================================
  // v21: Real-World Tree Monthly GPS Growth Tracker Controller
  // ========================================================
  let rtPendingLoc = null;
  let rtPendingPhoto = '';
  let rtPendingHash = '';
  let ciActiveTreeId = null;
  let ciPendingLoc = null;
  let ciPendingPhoto = '';
  let ciPendingHash = '';

  function captureLiveGps(statusEl, onSuccess) {
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = '⚠️ Location not supported on this device.';
      return;
    }
    if (statusEl) statusEl.textContent = '⏳ Getting your exact location...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          acc: Math.round(pos.coords.accuracy || 0)
        };
        onSuccess(loc);
      },
      (err) => {
        if (statusEl) {
          statusEl.textContent = err && err.code === 1
            ? '⚠️ Location permission denied — allow location & retry.'
            : '⚠️ Could not get location. Move outdoors & retry.';
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }

  function handleTreeFile(file, previewEl, bannerEl, extraHashes, onReady, onFail) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      if (PA) {
        if (previewEl) previewEl.hidden = true;
        if (onFail) onFail();
        const audit = await PA.runTwoPassAudit({
          dataUrl,
          fileName: file.name || '',
          purpose: 'tree',
          extraHashes: Array.isArray(extraHashes) ? extraHashes : [],
          onProgress: (msg) => PA.renderBanner(bannerEl, null, msg)
        });
        PA.renderBanner(bannerEl, audit);
        if (!audit.ok) {
          G.playSfx('roast');
          showToast(`🚫 ${audit.blockedReason}`);
          if (onFail) onFail(audit);
          return;
        }
        const hash = (audit.fp && (audit.fp.dHash || audit.fp.sha256)) || '';
        if (previewEl) {
          previewEl.src = dataUrl;
          previewEl.hidden = false;
        }
        onReady(dataUrl, hash, audit);
        G.playSfx('pop');
        return;
      }

      let hash = '';
      if (GD && typeof GD.computeFingerprints === 'function') {
        try {
          const fp = await GD.computeFingerprints(dataUrl);
          hash = fp.dHash || fp.sha256 || '';
        } catch (_) {}
      }
      if (previewEl) {
        previewEl.src = dataUrl;
        previewEl.hidden = false;
      }
      onReady(dataUrl, hash, null);
      G.playSfx('pop');
    };
    reader.readAsDataURL(file);
  }

  function collectAllTreePhotoHashes() {
    if (!TR) return [];
    const hashes = [];
    (TR.getRealTrees() || []).forEach((t) => {
      if (t.photoHash) hashes.push(t.photoHash);
      (t.checkIns || []).forEach((c) => { if (c.photoHash) hashes.push(c.photoHash); });
    });
    return hashes;
  }

  function renderRealTrees() {
    if (!TR || !$('realTreesList')) return;
    const list = TR.getRealTrees();
    if (!list.length) {
      $('realTreesList').innerHTML = `<div class="rt-empty-box">
        <strong>🌱 No real-world tree planted yet!</strong><br/>
        Tap <strong>Plant Real Tree (+100 XP)</strong> above, pin its spot once, and check in monthly as it grows tall!
      </div>`;
      return;
    }
    $('realTreesList').innerHTML = list.map((t) => `
      <div class="rt-item-card">
        <div class="rt-item-top">
          <div>
            <strong>${t.species.split(' ')[0]} ${t.name}</strong>
            <span>${t.species} • 📍 ${t.area} • Planted ${t.plantedDate}</span>
            <span style="display:block;margin-top:2px;color:var(--primary)">📏 ${t.currentHeightCm} cm • 🗓️ ${t.monthsTracked} month(s) tracked • ⭐ ${t.totalXpEarned} XP earned</span>
          </div>
          <button type="button" class="btn ${t.checkedThisMonth ? 'btn-secondary' : 'btn-primary'} btn-sm" data-rt-checkin="${t.id}" ${t.checkedThisMonth ? 'disabled' : ''}>
            ${t.checkedThisMonth ? `✅ Done (${t.nextDueDays}d)` : '📍 Monthly Check-In'}
          </button>
        </div>
        <div class="rt-timeline">
          ${(t.checkIns || []).map((c) => `
            <div class="rt-month-chip">
              ${c.photoUrl ? `<img src="${c.photoUrl}" alt="Month ${c.monthNum}" draggable="false" />` : `<div class="rt-month-placeholder">🌱</div>`}
              <strong>Month ${c.monthNum}</strong>
              <span>${c.heightCm} cm ${c.deltaCm > 0 ? `(+${c.deltaCm}↑)` : ''}</span>
              <span class="rt-gps-badge ${c.gpsStatus === 'nearby' ? 'nearby' : ''}">
                ${c.gpsStatus === 'verified' ? `📍 Verified` : `⚠️ ${TR.formatDist(c.distMeters)}`}
              </span>
              <small style="color:var(--text-muted)">+${c.xpEarned} XP</small>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    $('realTreesList').querySelectorAll('[data-rt-checkin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tree = list.find((x) => x.id === btn.dataset.rtCheckin);
        if (!tree) return;
        ciActiveTreeId = tree.id;
        ciPendingLoc = null;
        ciPendingPhoto = '';
        ciPendingHash = '';
        state.ciPendingAudit = null;
        if ($('ciModalTitle')) $('ciModalTitle').textContent = `📍 Monthly Check-In: ${tree.name}`;
        if ($('ciModalSub')) $('ciModalSub').textContent = `Last height: ${tree.currentHeightCm} cm • Visit within 500 m for points!`;
        if ($('ciHeightInput')) $('ciHeightInput').value = String(tree.currentHeightCm + 5);
        if ($('ciGpsStatus')) $('ciGpsStatus').textContent = 'Tap button to verify your spot';
        if ($('ciPreviewImg')) $('ciPreviewImg').hidden = true;
        if ($('ciAuditBanner')) $('ciAuditBanner').hidden = true;
        if ($('ciErrorMsg')) $('ciErrorMsg').hidden = true;
        if ($('checkInTreeModal')) $('checkInTreeModal').hidden = false;
      });
    });
  }

  // Plant Real-World Tree Modal events
  if ($('openPlantTreeBtn')) {
    $('openPlantTreeBtn').addEventListener('click', () => {
      rtPendingLoc = null;
      rtPendingPhoto = '';
      rtPendingHash = '';
      state.rtPendingAudit = null;
      if ($('rtNameInput')) $('rtNameInput').value = '';
      if ($('rtAreaInput')) $('rtAreaInput').value = '';
      if ($('rtHeightInput')) $('rtHeightInput').value = '35';
      if ($('rtGpsStatus')) $('rtGpsStatus').textContent = 'Required to verify monthly visits';
      if ($('rtPreviewImg')) $('rtPreviewImg').hidden = true;
      if ($('rtAuditBanner')) $('rtAuditBanner').hidden = true;
      if ($('plantTreeModal')) $('plantTreeModal').hidden = false;
    });
  }
  if ($('closePlantTreeBtn')) $('closePlantTreeBtn').addEventListener('click', () => { $('plantTreeModal').hidden = true; });
  if ($('cancelPlantTreeBtn')) $('cancelPlantTreeBtn').addEventListener('click', () => { $('plantTreeModal').hidden = true; });
  if ($('rtPinGpsBtn')) {
    $('rtPinGpsBtn').addEventListener('click', () => {
      captureLiveGps($('rtGpsStatus'), (loc) => {
        rtPendingLoc = loc;
        $('rtGpsStatus').textContent = `✅ Spot pinned! (±${loc.acc}m accuracy)`;
        G.playSfx('win');
      });
    });
  }
  ['rtCameraInput', 'rtUploadInput'].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        e.target.value = '';
        handleTreeFile(
          f,
          $('rtPreviewImg'),
          $('rtAuditBanner'),
          collectAllTreePhotoHashes(),
          (url, hash, audit) => { rtPendingPhoto = url; rtPendingHash = hash; state.rtPendingAudit = audit; },
          (audit) => { rtPendingPhoto = ''; rtPendingHash = ''; state.rtPendingAudit = audit || null; }
        );
      });
    }
  });
  if ($('submitPlantTreeBtn')) {
    $('submitPlantTreeBtn').addEventListener('click', () => {
      if (!TR) return;
      if (!rtPendingPhoto || (state.rtPendingAudit && !state.rtPendingAudit.ok)) {
        G.playSfx('roast');
        showToast((state.rtPendingAudit && state.rtPendingAudit.blockedReason) || '🌱 Please capture a clear real tree photo that passes 2-Pass Audit!');
        return;
      }
      const res = TR.plantRealTree({
        name: $('rtNameInput').value,
        species: $('rtSpeciesSelect').value,
        area: $('rtAreaInput').value,
        heightCm: Number($('rtHeightInput').value || 35),
        photoUrl: rtPendingPhoto,
        photoHash: rtPendingHash,
        loc: rtPendingLoc
      });
      if (!res.ok) {
        G.playSfx('roast');
        showToast(res.error);
        return;
      }
      if (GD && state.rtPendingAudit && state.rtPendingAudit.fp) {
        GD.recordSubmission({
          fp: state.rtPendingAudit.fp,
          label: `Tree: ${res.tree.name} (${res.tree.species})`,
          itemId: 'tree_' + res.tree.id,
          scale: 'macro',
          mode: 'tree',
          engine: (state.rtPendingAudit.pass2 && state.rtPendingAudit.pass2.engine) || 'photo-audit-v2',
          confidence: 100,
          loc: rtPendingLoc,
          area: $('rtAreaInput').value.trim() || ''
        });
      }
      $('plantTreeModal').hidden = true;
      grantXp(res.xpReward, 'cleanup', $('openPlantTreeBtn'));
      if (AU) AU.logEvent('REAL_TREE_PLANTED', 'ECO', `Planted real tree "${res.tree.name}" (${res.tree.species})`);
      G.playSfx('congrats');
      triggerConfetti(42);
      renderTreeCard();
      renderRealTrees();
      showToast(`🌱 "${res.tree.name}" pinned! +${res.xpReward} XP & +${res.creditsReward} Tree Credits!`);
    });
  }

  // Monthly Check-In Modal events
  if ($('closeCheckInBtn')) $('closeCheckInBtn').addEventListener('click', () => { $('checkInTreeModal').hidden = true; });
  if ($('cancelCheckInBtn')) $('cancelCheckInBtn').addEventListener('click', () => { $('checkInTreeModal').hidden = true; });
  if ($('ciGpsBtn')) {
    $('ciGpsBtn').addEventListener('click', () => {
      captureLiveGps($('ciGpsStatus'), (loc) => {
        ciPendingLoc = loc;
        const tree = TR ? TR.getRealTrees().find((x) => x.id === ciActiveTreeId) : null;
        if (tree) {
          const d = TR.haversineMeters(tree.pin.lat, tree.pin.lng, loc.lat, loc.lng);
          $('ciGpsStatus').textContent = d <= TR.VERIFIED_RADIUS_M
            ? `✅ Verified same spot! (${TR.formatDist(d)} away)`
            : d <= TR.NEARBY_RADIUS_M
              ? `⚠️ Nearby spot (${TR.formatDist(d)} away — partial bonus)`
              : `❌ Too far (${TR.formatDist(d)} away — visit your tree!)`;
        } else {
          $('ciGpsStatus').textContent = `✅ Location ready (±${loc.acc}m)`;
        }
        G.playSfx('pop');
      });
    });
  }
  if ($('ciSelfieInput')) {
    $('ciSelfieInput').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f || !window.SG_TREE_VERIFY) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const res = await window.SG_TREE_VERIFY.verifyOwnerSelfie(reader.result);
        ciSelfieVerified = Boolean(res.ok);
        if ($('ciSelfieStatus')) {
          $('ciSelfieStatus').textContent = res.ok ? `✅ ${res.reason}` : `🚫 ${res.reason}`;
          $('ciSelfieStatus').style.color = res.ok ? '#1E8449' : '#C0392B';
        }
        G.playSfx(res.ok ? 'win' : 'roast');
        if (!res.ok) showToast(`🚫 ${res.reason}`);
      };
      reader.readAsDataURL(f);
    });
  }

  ['ciCameraInput', 'ciUploadInput'].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        e.target.value = '';
        handleTreeFile(
          f,
          $('ciPreviewImg'),
          $('ciAuditBanner'),
          collectAllTreePhotoHashes(),
          (url, hash, audit) => { ciPendingPhoto = url; ciPendingHash = hash; state.ciPendingAudit = audit; if ($('ciErrorMsg')) $('ciErrorMsg').hidden = true; },
          (audit) => { ciPendingPhoto = ''; ciPendingHash = ''; state.ciPendingAudit = audit || null; }
        );
      });
    }
  });
  if ($('submitCheckInBtn')) {
    $('submitCheckInBtn').addEventListener('click', () => {
      if (!TR || !ciActiveTreeId) return;
      if (!ciPendingPhoto || (state.ciPendingAudit && !state.ciPendingAudit.ok)) {
        const msg = (state.ciPendingAudit && state.ciPendingAudit.blockedReason) || '🌱 Please take a fresh real tree photo that passes 2-Pass Audit!';
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = msg;
          $('ciErrorMsg').hidden = false;
        }
        showToast(msg);
        return;
      }
      if (window.SG_TREE_VERIFY && !ciSelfieVerified) {
        const msg = '🤳 Owner Selfie match required! Tap "Verify Owner Selfie (Required)" first.';
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = msg;
          $('ciErrorMsg').hidden = false;
        }
        showToast(msg);
        return;
      }
      const res = TR.addMonthlyCheckIn({
        treeId: ciActiveTreeId,
        heightCm: Number($('ciHeightInput').value || 0),
        health: $('ciHealthSelect').value,
        photoUrl: ciPendingPhoto,
        photoHash: ciPendingHash,
        loc: ciPendingLoc
      });
      if (!res.ok) {
        G.playSfx('roast');
        if ($('ciErrorMsg')) {
          $('ciErrorMsg').textContent = res.error;
          $('ciErrorMsg').hidden = false;
        }
        showToast(res.error);
        return;
      }
      if (GD && state.ciPendingAudit && state.ciPendingAudit.fp) {
        GD.recordSubmission({
          fp: state.ciPendingAudit.fp,
          label: `Tree Month ${res.record.monthNum}: ${res.tree.name}`,
          itemId: 'tree_ci_' + res.tree.id + '_' + res.record.monthNum,
          scale: 'macro',
          mode: 'tree',
          engine: (state.ciPendingAudit.pass2 && state.ciPendingAudit.pass2.engine) || 'photo-audit-v2',
          confidence: 100,
          loc: ciPendingLoc,
          area: res.tree.area || ''
        });
      }
      $('checkInTreeModal').hidden = true;
      grantXp(res.xpReward, 'cleanup', $('openPlantTreeBtn'));
      if (AU) AU.logEvent('REAL_TREE_CHECKIN', 'ECO', `Month ${res.record.monthNum} check-in for "${res.tree.name}" (${res.record.heightCm} cm, ${TR.formatDist(res.distMeters)})`);
      G.playSfx('congrats');
      triggerConfetti(38);
      renderTreeCard();
      renderRealTrees();
      showToast(res.unlockedNewTree
        ? `🌺 Rare Tree Unlocked: ${res.unlockedNewTree.icon} ${res.unlockedNewTree.name}! (+${res.xpReward} XP)`
        : `📍 Month ${res.record.monthNum} verified! +${res.xpReward} XP & +${res.creditsReward} Tree Credits!`);
    });
  }

  // ========================================================
  // v23: Fun & Tree Eligibility Gate
  // Requires: (1) Daily Login Today, (2) 1 Make/Reuse/Clean-Up Today,
  //           (3) 1 Buy or Sell in Market, (4) Lv.3+ OR Score >= 280
  // ========================================================
  const MIN_FUN_LEVEL = 3;
  const MIN_FUN_SCORE = 280;

  function checkFunTreeAccess() {
    const loggedIn = Boolean(AU && AU.isLoggedIn());
    const daily = S ? S.getDailyStatus() : { missions: [] };
    const scanM = daily.missions.find((m) => m.id === 'scan');
    const cleanM = daily.missions.find((m) => m.id === 'cleanup');
    const madeToday = Boolean((scanM && scanM.progress > 0) || (cleanM && cleanM.progress > 0));
    const ordersCount = MK ? (MK.getOrders() || []).length : 0;
    const myListingsCount = MK ? (MK.getPosts('all') || []).filter((p) => p.isMine).length : 0;
    const hasBuyOrSell = (ordersCount + myListingsCount) > 0;
    const lvInfo = G.getScoreLevelInfo ? G.getScoreLevelInfo() : { curr: { level: 1 } };
    const currLevel = (lvInfo && lvInfo.curr && lvInfo.curr.level) || 1;
    const currScore = (G.getData && G.getData().score) || 0;
    const meetsScoreLevel = currLevel >= MIN_FUN_LEVEL || currScore >= MIN_FUN_SCORE;

    const checks = [
      { id: 'login', ok: loggedIn, title: '🔐 Daily Login Today', detail: loggedIn ? 'Signed in today!' : 'Login is compulsory every day', cta: 'Sign In', action: () => { if (typeof syncAuthGate === 'function') syncAuthGate(false); } },
      { id: 'make', ok: madeToday, title: '🛠️ Make / Scan 1 Item Today', detail: madeToday ? 'Daily activity completed!' : 'Scan a reuse build or post a Live Clean-Up', cta: 'Scan & Make', action: () => switchView('home') },
      { id: 'market', ok: hasBuyOrSell, title: '🛒 Buy or Sell 1 Item', detail: hasBuyOrSell ? `${ordersCount} bought • ${myListingsCount} listed` : 'Reserve or post 1 creation in 360° Market', cta: 'Open Market', action: () => switchView('market') },
      { id: 'score', ok: meetsScoreLevel, title: `⭐ Reach Lv.${MIN_FUN_LEVEL} or ${MIN_FUN_SCORE}+ Score`, detail: `Current: Lv.${currLevel} • ${currScore} pts`, cta: 'Earn Score', action: () => switchView('social') }
    ];
    const doneCount = checks.filter((c) => c.ok).length;
    return {
      allowed: doneCount === checks.length,
      doneCount,
      total: checks.length,
      currLevel,
      currScore,
      checks
    };
  }

  function renderFunAndTree() {
    const gate = $('funLockGate');
    const content = $('funUnlockedContent');
    if (!gate || !content) return;
    const access = checkFunTreeAccess();

    if (!access.allowed) {
      stopQcTimer();
      gate.hidden = false;
      content.hidden = true;
      const pct = Math.round((access.doneCount / access.total) * 100);
      if ($('funUnlockBar')) $('funUnlockBar').style.width = `${pct}%`;
      if ($('funUnlockPct')) $('funUnlockPct').textContent = `${access.doneCount} / ${access.total} Done`;
      if ($('funLockChecklist')) {
        $('funLockChecklist').innerHTML = access.checks.map((c) => `
          <div class="fun-lock-item ${c.ok ? 'done' : ''}">
            <div>
              <strong>${c.ok ? '✅' : '🔒'} ${c.title}</strong>
              <small>${c.detail}</small>
            </div>
            ${c.ok ? '' : `<button type="button" class="btn btn-primary btn-sm" data-fun-unlock="${c.id}">${c.cta}</button>`}
          </div>
        `).join('');
        $('funLockChecklist').querySelectorAll('[data-fun-unlock]').forEach((btn) => {
          const item = access.checks.find((x) => x.id === btn.dataset.funUnlock);
          if (item) btn.addEventListener('click', item.action);
        });
      }
      return;
    }

    gate.hidden = true;
    content.hidden = false;
    if ($('funAccessPill')) {
      $('funAccessPill').textContent = `👑 VIP Unlocked • Lv.${access.currLevel} • ${access.currScore.toLocaleString('en-IN')} pts`;
    }
    renderTreeCard();
    renderRealTrees();
    renderFunZone();
  }

  // Init
  syncAuthHeader();
  syncPlansHeader();
  applyI18N();
  syncAuthGate(false);
})();

