/* ScrapGenius — Kids Eco Zone (v105)
 * Safe, zero-PII, Parent-PIN-protected Kids Mode with:
 *   - Login 2-card choice (Eco Maker 13+ vs Kids Eco Zone)
 *   - Interactive Friendly Voice Buddy ("Kutti Eco") in Tanglish / Tamil / English
 *   - "Call Amma / Appa!" Parent Safety Shield for important/physical steps
 *   - Easy Lv.1–10 DIY Crafts, My First Eco Tree Project, Be Kind to Animals (Pet Awareness)
 *   - Private Sticker Book & downloadable Zero-PII "My Eco School Project" Certificate PNG
 *   - First 30 Days Free -> Developer-set Paid Plan (server-synced & Parent-PIN-gated)
 *   - Developer Console Controls (ON/OFF, Trial Days, Amount ₹, Billing Cycle, Family Overrides)
 */
window.SG_KIDS = (function () {
  'use strict';

  const PROFILE_KEY = 'sg_kids_profile_v1';
  const PROGRESS_KEY = 'sg_kids_progress_v1';
  const TRIAL_KEY = 'sg_kids_trial_v1';
  const CONFIG_KEY = 'sg_kids_config_v1';
  const TIMER_KEY = 'sg_kids_timer_v1';
  const FAMILY_ID_KEY = 'sg_kids_family_id_v1';

  const AVATARS = ['🐼', '🐯', '🦊', '🐰', '🐨', '🦁', '🐸', '🐧'];
  const DEFAULT_CONFIG = {
    enabled: true,
    trialDays: 30,
    planAmountInr: 49,
    billingCycle: 'monthly',
    planLabel: 'Kids Eco Buddy Family Pass'
  };

  const LANGS = {
    tanglish: {
      code: 'en-IN',
      label: 'Tanglish',
      buddyName: 'Kutti Eco',
      welcome: (n) => `Hai ${n} chellam! Naan Kutti Eco. Innaikku namma oru cute eco project pannalama?`,
      callParentTitle: 'Amma / Appa va koopidunga! 👨‍👩‍👧',
      callParentBtn: '👨‍👩‍👧 Parent is here — Continue',
      doneBtn: '✅ Panniten!',
      helpBtn: '🤔 Help venum',
      trialEnded: '30 Free Days mudinjudhu! Amma / Appa va koopidunga! Ungaloda Stickers & School Card keezha safe-ah irukku!'
    },
    tamil: {
      code: 'ta-IN',
      label: 'தமிழ்',
      buddyName: 'குட்டி ஈகோ',
      welcome: (n) => `ஹாய் ${n} செல்லம்! நான் குட்டி ஈகோ. இன்னைக்கு நம்ம ஒரு அழகான இயற்கை புராஜெக்ட் பண்ணலாமா?`,
      callParentTitle: 'அம்மா / அப்பாவை கூப்பிடுங்கள்! 👨‍👩‍👧',
      callParentBtn: '👨‍👩‍👧 பெற்றோர் இருக்கிறார்கள் — தொடர்',
      doneBtn: '✅ முடித்தேன்!',
      helpBtn: '🤔 உதவி வேண்டும்',
      trialEnded: '30 இலவச நாட்கள் முடிந்தது! அம்மா / அப்பாவை கூப்பிடுங்கள்! உங்கள் ஸ்டிக்கர்களும் கார்டும் பாதுகாப்பாக உள்ளன!'
    },
    en: {
      code: 'en-IN',
      label: 'English',
      buddyName: 'Kutti Eco',
      welcome: (n) => `Hi sweetie ${n}! I am Kutti Eco, your little eco buddy. Shall we make something fun today?`,
      callParentTitle: 'Please Call Mom or Dad! 👨‍👩‍👧',
      callParentBtn: '👨‍👩‍👧 Parent is here — Continue',
      doneBtn: '✅ I did it!',
      helpBtn: '🤔 I need help',
      trialEnded: 'Your 30 free days are complete! Ask Mom or Dad to unlock new adventures. Your Stickers & Project Card are always safe!'
    }
  };

  const CRAFTS = [
    {
      id: 'paper-boat-box',
      lv: 1,
      icon: '⛵',
      sticker: '🎨 Paper Captain',
      title: { tanglish: 'Paper Desk Organizer', tamil: 'காகித மேசை பெட்டி', en: 'Paper Desk Organizer' },
      steps: [
        { needParent: false, txt: { tanglish: 'Old newspaper illa magazine sheet onnu edu.', tamil: 'பழைய நியூஸ்பேப்பர் ஒரு தாள் எடுங்க.', en: 'Pick one old newspaper or magazine page.' }, check: { tanglish: 'Paper eduthutiya?', tamil: 'தாள் எடுத்துவிட்டீர்களா?', en: 'Got your paper?' } },
        { needParent: false, txt: { tanglish: 'Paper-ai square-ah madi, edges nalla press pannu!', tamil: 'தாளை சதுரமாக மடித்து நன்றாக அழுத்துங்க!', en: 'Fold the paper into a box shape and press firmly!' }, check: { tanglish: 'Box shape vandhucha?', tamil: 'பெட்டி வடிவம் வந்ததா?', en: 'Does it look like a cute box?' } },
        { needParent: false, txt: { tanglish: 'Crayons vechu smiley face & leaves varai!', tamil: 'கிரேயான் வைத்து ஸ்மைலி மற்றும் இலை வரையுங்க!', en: 'Draw a happy smiley and green leaves with crayons!' }, check: { tanglish: 'Pencils pottu test panniyaacha?', tamil: 'பென்சில் போட்டு பார்த்தீர்களா?', en: 'Did you test it with crayons or pencils?' } }
      ]
    },
    {
      id: 'bottle-bird-feeder',
      lv: 2,
      icon: '🐦',
      sticker: '🐦 Bird Chef',
      title: { tanglish: 'Bottle Bird Feeder', tamil: 'பறவை உணவு பாட்டில்', en: 'Bottle Bird Feeder' },
      steps: [
        { needParent: false, txt: { tanglish: 'Oru empty plastic bottle nalla kazhuvi kaiyila edu.', tamil: 'காலி பிளாஸ்டிக் பாட்டிலை நன்றாக கழுவி எடுங்க.', en: 'Rinse one empty plastic bottle until it is clean.' }, check: { tanglish: 'Bottle clean-ah irukka?', tamil: 'பாட்டில் சுத்தமாக உள்ளதா?', en: 'Is the bottle clean and dry?' } },
        { needParent: true, txt: { tanglish: 'Scissors use panni small hole podanum — Amma / Appa help oda mattum pannu!', tamil: 'கத்தரிக்கோல் கொண்டு ஓட்டை போடணும் — பெற்றோர் உதவியுடன் மட்டும் செய்யவும்!', en: 'Making a hole uses scissors — Mom or Dad must do this step with you!' }, check: { tanglish: 'Parent hole pottu kuduthutaangala?', tamil: 'பெற்றோர் உதவி செய்தார்களா?', en: 'Did a parent safely cut the opening?' } },
        { needParent: false, txt: { tanglish: 'Chinna grains & balcony-la safe-ah thonga vidu!', tamil: 'தானியங்கள் போட்டு பாதுகாப்பான இடத்தில் மாட்டுங்க!', en: 'Add grains and hang it safely near a window or balcony!' }, check: { tanglish: 'Birds ku ready-aa?', tamil: 'பறவைகளுக்கு தயாரா?', en: 'Ready for little bird visitors?' } }
      ]
    },
    {
      id: 'box-pencil-holder',
      lv: 3,
      icon: '📦',
      sticker: '✏️ Desk Hero',
      title: { tanglish: 'Cereal Box Pencil Stand', tamil: 'அட்டைப்பெட்டி பென்சில் ஸ்டாண்ட்', en: 'Box Pencil Stand' },
      steps: [
        { needParent: true, txt: { tanglish: 'Cardboard box-ai paadhiya cut panna Amma / Appa va koopidu!', tamil: 'அட்டைப்பெட்டியை வெட்ட அம்மா / அப்பாவை கூப்பிடுங்கள்!', en: 'Ask Mom or Dad to cut the cardboard box in half!' }, check: { tanglish: 'Half box ready-aa?', tamil: 'அரை பெட்டி தயாரா?', en: 'Is the box half ready with smooth edges?' } },
        { needParent: false, txt: { tanglish: 'Colour paper illa old gift wrap otti alagu pannu!', tamil: 'வண்ணத் தாள் ஒட்டி அழகுபடுத்துங்க!', en: 'Wrap it with scrap colour paper or old gift wrap!' }, check: { tanglish: 'Super-ah decorate pannitiya?', tamil: 'அழகாக அலங்கரித்தீர்களா?', en: 'Is it decorated nicely?' } }
      ]
    },
    {
      id: 'leaf-art-bookmark',
      lv: 4,
      icon: '🍃',
      sticker: '🍃 Leaf Artist',
      title: { tanglish: 'Fallen Leaf Bookmark', tamil: 'விழுந்த இலை புக்மார்க்', en: 'Fallen Leaf Bookmark' },
      steps: [
        { needParent: true, txt: { tanglish: 'Keela vizhundha kaanja ilai mattum edu (marathula irundhu parikka koodadhu!).', tamil: 'கீழே விழுந்த இலையை மட்டும் பெற்றோருடன் எடுங்க (பறிக்க வேண்டாம்!).', en: 'Pick only fallen leaves from the ground with a parent — never pluck live leaves!' }, check: { tanglish: 'Fallen leaf kidaichudha?', tamil: 'விழுந்த இலை கிடைத்ததா?', en: 'Found a pretty fallen leaf?' } },
        { needParent: false, txt: { tanglish: 'Old notebook strip-la otti bookmark ready pannu!', tamil: 'பழைய அட்டை துண்டில் ஒட்டி புக்மார்க் செய்யுங்க!', en: 'Paste it on a scrap cardboard strip to make your bookmark!' }, check: { tanglish: 'Book-la vachu paathiya?', tamil: 'புத்தகத்தில் வைத்துப் பார்த்தீர்களா?', en: 'Ready to save your book page?' } }
      ]
    },
    {
      id: 'egg-cup-planter',
      lv: 5,
      icon: '🌱',
      sticker: '🌱 Mini Gardener',
      title: { tanglish: 'Egg Carton Seed Cup', tamil: 'முட்டை அட்டை விதை கோப்பை', en: 'Seed Cup Starter' },
      steps: [
        { needParent: true, txt: { tanglish: 'Oru chinna cup-la soil podumbodhu Amma / Appa kooda irukattum!', tamil: 'மண் போடும்போது அம்மா / அப்பாவுடன் செய்யவும்!', en: 'Scoop a little garden soil into the cup with Mom or Dad!' }, check: { tanglish: 'Soil & seed pottutiya?', tamil: 'மண்ணும் விதையும் போட்டீர்களா?', en: 'Did you plant one tiny seed?' } },
        { needParent: false, txt: { tanglish: '2 spoon water oothi soap pottu kai kazhuvu!', tamil: 'கொஞ்சம் தண்ணீர் ஊற்றிவிட்டு சோப்பு போட்டு கை கழுவுங்க!', en: 'Add 2 spoons of water and wash your hands with soap!' }, check: { tanglish: 'Hands clean-ah kazhuvitiya?', tamil: 'கை நன்றாக கழுவினீர்களா?', en: 'Are your hands clean with soap?' } }
      ]
    },
    {
      id: 'sock-puppet-buddy',
      lv: 6,
      icon: '🧦',
      sticker: '🎭 Story Star',
      title: { tanglish: 'Old Sock Eco Puppet', tamil: 'பழைய சாக்ஸ் பொம்மை', en: 'Old Sock Eco Puppet' },
      steps: [
        { needParent: false, txt: { tanglish: 'Clean old single sock-ai kaiyila pottu paaru.', tamil: 'சுத்தமான பழைய சாக்ஸை கையில் போட்டுப் பாருங்க.', en: 'Slide a clean single old sock onto your hand!' }, check: { tanglish: 'Puppet vaai open aagudha?', tamil: 'பொம்மை வாய் திறக்கிறதா?', en: 'Can your puppet say hello?' } },
        { needParent: false, txt: { tanglish: 'Paper circles ottivechu eyes ready panni oru eco story sollu!', tamil: 'காகித கண்கள் ஒட்டி இயற்கை கதை சொல்லுங்க!', en: 'Stick paper eyes and tell a funny story about saving water!' }, check: { tanglish: 'Story solli mudichitiya?', tamil: 'கதை சொல்லி முடித்தீர்களா?', en: 'Did your puppet tell a happy eco story?' } }
      ]
    },
    {
      id: 'spoon-flower-lamp',
      lv: 7,
      icon: '🌸',
      sticker: '💡 Glow Artist',
      title: { tanglish: 'Spoon Flower Lamp', tamil: 'ஸ்பூன் மலர் விளக்கு', en: 'Spoon Flower Lamp' },
      steps: [
        { needParent: true, txt: { tanglish: 'Clean plastic spoons-ai bottle mela otti petals ready pannu — Amma/Appa help oda!', tamil: 'ஸ்பூன்களை பாட்டிலில் ஒட்ட பெற்றோர் உதவியுடன் செய்!', en: 'Attach clean scrap spoon petals around a bottle with Mom or Dad!' }, check: { tanglish: 'Flower petals azhagaa vandhucha?', tamil: 'பூ இதழ்கள் அழகாக வந்ததா?', en: 'Do the petals look like a blooming flower?' } },
        { needParent: false, txt: { tanglish: 'LED tea-light mattum ulla vai (real fire koodadhu!) & glow paarunga!', tamil: 'சின்ன LED விளக்கு மட்டும் உள்ளே வை (நெருப்பு வேண்டாம்)!', en: 'Place a battery LED light inside (never real fire!) and enjoy the glow!' }, check: { tanglish: 'Glow super-ah irukka?', tamil: 'விளக்கு அழகாக ஒளிர்கிறதா?', en: 'Does your flower lamp glow softly?' } }
      ]
    },
    {
      id: 'tin-can-herb',
      lv: 8,
      icon: '🌿',
      sticker: '🪴 Herb Keeper',
      title: { tanglish: 'Tin Can Herb Planter', tamil: 'டின் மூலிகை தொட்டி', en: 'Tin Can Herb Planter' },
      steps: [
        { needParent: true, txt: { tanglish: 'Smooth edges irukka clean tin can-ai Amma/Appa check panni kudukkattum!', tamil: 'சுத்தமான டின் ஓரங்களை பெற்றோர் சரிபார்த்து கொடுக்கட்டும்!', en: 'Have Mom or Dad check the tin can rim is smooth and paint it bright!' }, check: { tanglish: 'Safe smooth tin ready-aa?', tamil: 'பாதுகாப்பான டின் தயாரா?', en: 'Is the painted tin smooth and safe?' } },
        { needParent: false, txt: { tanglish: 'Coriander / mint seed pottu daily morning water & sunlight kodu!', tamil: 'கொத்தமல்லி / புதினா விதை போட்டு தண்ணீர் ஊற்று!', en: 'Plant mint or coriander seeds and place in gentle morning sun!' }, check: { tanglish: 'Soap pottu hands kazhuvitiya?', tamil: 'சோப்பு போட்டு கை கழுவினீர்களா?', en: 'Did you wash your hands with soap?' } }
      ]
    },
    {
      id: 'cardboard-eco-house',
      lv: 9,
      icon: '🏠',
      sticker: '🏗️ Eco Architect',
      title: { tanglish: 'Cardboard Eco House', tamil: 'அட்டை இயற்கை வீடு', en: 'Cardboard Eco House' },
      steps: [
        { needParent: true, txt: { tanglish: 'Old carton box-la door & windows cut panna Amma/Appa va koopidu!', tamil: 'அட்டைப்பெட்டியில் கதவு, ஜன்னல் வெட்ட பெற்றோரை கூப்பிடு!', en: 'Ask Mom or Dad to cut tiny doors and windows in the box!' }, check: { tanglish: 'Mini house shape vandhucha?', tamil: 'சிறிய வீடு வடிவம் வந்ததா?', en: 'Does your mini house stand neatly?' } },
        { needParent: false, txt: { tanglish: 'Roof mela green leaves varai — solar panel sticker pottu alagu pannu!', tamil: 'கூரையில் பச்சை இலை மற்றும் சோலார் பேனல் வரை!', en: 'Draw a green rooftop garden and pretend solar panels!' }, check: { tanglish: 'Green home ready-aa?', tamil: 'பசுமை வீடு தயாரா?', en: 'Is your eco house ready to show parents?' } }
      ]
    },
    {
      id: 'bottle-rain-gauge',
      lv: 10,
      icon: '🌧️',
      sticker: '🏆 Junior Grand Master',
      title: { tanglish: 'Bottle Rain Gauge (Lv.10)', tamil: 'மழை அளவி (Lv.10)', en: 'Bottle Rain Gauge' },
      steps: [
        { needParent: true, txt: { tanglish: 'Bottle-la ruler lines mark panni balcony-la safe-ah vai (Parent help)!', tamil: 'பாட்டிலில் அளவு கோடுகள் போட்டு பெற்றோருடன் பால்கனியில் வை!', en: 'Mark centimeter lines on a cut bottle with Mom or Dad and place outside safely!' }, check: { tanglish: 'Ruler marks clear-ah theriyudha?', tamil: 'அளவு கோடுகள் தெளிவாக தெரிகிறதா?', en: 'Are the ruler lines clear to read?' } },
        { needParent: false, txt: { tanglish: 'Mazhai vandha evlo cm water serndhadhu-nu diary-la ezhudhu — Lv.10 Champion!', tamil: 'மழை வந்தால் எத்தனை செ.மீ என்று குறி — Lv.10 வெற்றியாளர்!', en: 'Record how much rain falls in your eco diary — you are a Lv.10 Champion!' }, check: { tanglish: 'Grand Master badge ready-aa?', tamil: 'Lv.10 சாதனை முடிந்ததா?', en: 'Ready to claim your Junior Grand Master badge?' } }
      ]
    }
  ];

  const TREES = [
    { id: 'tulsi', icon: '🌿', name: 'Tulsi', fact: { tanglish: 'Tulsi kaathai suththama vachukkum & cold-ku nalladhu!', tamil: 'துளசி காற்றை சுத்தப்படுத்தும்!', en: 'Tulsi keeps the air fresh and smells wonderful!' } },
    { id: 'neem', icon: '🌳', name: 'Neem (Veppam)', fact: { tanglish: 'Neem tree nalla cool nizhal & oxygen tharum!', tamil: 'வேப்ப மரம் குளிர்ந்த நிழலும் ஆக்ஸிஜனும் தரும்!', en: 'Neem trees give cool shade and clean oxygen!' } },
    { id: 'mango', icon: '🥭', name: 'Mango', fact: { tanglish: 'Mango tree birds-ku veedu & tasty fruits tharum!', tamil: 'மாமரம் பறவைகளுக்கு வீடும் பழமும் தரும்!', en: 'Mango trees shelter birds and grow sweet fruits!' } },
    { id: 'sunflower', icon: '🌻', name: 'Sunflower', fact: { tanglish: 'Sunflower eppavum suriyan pakkam thirumbi sirikkum!', tamil: 'சூரியகாந்தி எப்போதும் சூரியனை பார்த்து பூக்கும்!', en: 'Sunflowers turn to smile at the morning sun!' } }
  ];

  const PET_BUDDIES = [
    { id: 'puppy', icon: '🐶', name: 'Puppy' },
    { id: 'kitten', icon: '🐱', name: 'Kitten' },
    { id: 'sparrow', icon: '🐦', name: 'Sparrow' },
    { id: 'turtle', icon: '🐢', name: 'Turtle' }
  ];

  const PET_MISSIONS = [
    { id: 'water-bowl', icon: '💧', needParent: true, label: { tanglish: 'Birds / dogs ku clean water bowl vainga (Parent help oda)', tamil: 'பறவைகள்/நாய்களுக்கு சுத்தமான தண்ணீர் வைங்க (பெற்றோருடன்)', en: 'Keep a clean water bowl outside for birds or dogs (with parent)' } },
    { id: 'safe-food', icon: '🍎', needParent: true, label: { tanglish: 'Pets ku safe food enna-nu Amma / Appa kitta kelunga', tamil: 'விலங்குகளுக்கு பாதுகாப்பான உணவு பற்றி கேளுங்க', en: 'Ask a parent which foods are safe for animals' } },
    { id: 'gentle-touch', icon: '🤲', needParent: false, label: { tanglish: 'Gentle rule: Thoongura animals-ai disturb pannama iruppen', tamil: 'தூங்கும் விலங்குகளை மெதுவாக மதிப்பேன்', en: 'Gentle rule: Never shout at or scare resting animals' } },
    { id: 'hand-wash', icon: '🧼', needParent: false, label: { tanglish: 'Pets / soil thottadhuku apuram soap pottu kai kazhuvunen', tamil: 'மண்/விலங்குகளை தொட்ட பின் சோப்பு போட்டு கை கழுவினேன்', en: 'Washed hands with soap after touching soil or pets' } }
  ];

  const PET_QUIZ = [
    {
      q: { tanglish: 'Dogs ku chocolate kudukkalama?', tamil: 'நாய்களுக்கு சாக்லேட் கொடுக்கலாமா?', en: 'Can we feed chocolate to dogs?' },
      ans: false,
      why: { tanglish: 'No! Chocolate dogs ku romba harmful. Always ask parents!', tamil: 'கூடாது! சாக்லேட் நாய்களுக்கு ஆபத்தானது!', en: 'No! Chocolate is harmful to dogs. Always ask an adult!' }
    },
    {
      q: { tanglish: 'Summer-la birds ku clean water bowl vaikkalama?', tamil: 'வெயில் காலத்தில் பறவைகளுக்கு தண்ணீர் வைக்கலாமா?', en: 'Should we keep clean water for birds in summer?' },
      ans: true,
      why: { tanglish: 'Yes! Birds-ku romba happy & help aagum!', tamil: 'ஆம்! பறவைகளுக்கு மிகவும் உதவியாக இருக்கும்!', en: 'Yes! Cool clean water helps thirsty birds stay safe!' }
    },
    {
      q: { tanglish: 'Theriyadha / kobaama irukkura stray dog kitta thaniya pogalama?', tamil: 'தெரியாத தெரு நாயிடம் தனியாக போகலாமா?', en: 'Should kids walk alone near unknown stray animals?' },
      ans: false,
      why: { tanglish: 'No! Eppavum Amma / Appa va koopidunga — stay safe!', tamil: 'கூடாது! எப்போதும் பெற்றோரை கூப்பிடுங்கள்!', en: 'No! Always stay back and call Mom or Dad!' }
    },
    {
      q: { tanglish: 'Soil illa pet thottadhuku apuram soap pottu kai kazhuvanumaa?', tamil: 'மண் அல்லது செல்லப்பிராணியை தொட்ட பின் கை கழுவ வேண்டுமா?', en: 'Should we wash hands with soap after touching soil or pets?' },
      ans: true,
      why: { tanglish: 'Yes! Soap wash germs-ai remove panni healthy-aa vachukkum!', tamil: 'ஆம்! சோப்பு கழுவினால் கிருமிகள் போகும்!', en: 'Yes! Soap keeps your hands clean and healthy!' }
    },
    {
      q: { tanglish: 'Onions / spicy food puppies ku safe-aa?', tamil: 'வெங்காயம் / கார உணவு நாய்க்குட்டிகளுக்கு பாதுகாப்பானதா?', en: 'Are onions and spicy foods safe for puppies?' },
      ans: false,
      why: { tanglish: 'No! Spicy food & onions pets-ku stomach pain varum!', tamil: 'கூடாது! அது விலங்குகளுக்கு வயிற்று வலி தரும்!', en: 'No! Onions and spicy food can hurt pets.' }
    }
  ];

  // ---------- Storage Helpers ----------
  function safeJson(key, fb) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fb;
    } catch (_) { return fb; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  // Simple deterministic salted hash so Parent PIN is never saved in plain text
  function hashPin(pin) {
    const str = 'SG_KIDS_PIN_SALT_V1::' + String(pin || '');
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
  function getFamilyId() {
    let id = '';
    try { id = localStorage.getItem(FAMILY_ID_KEY) || ''; } catch (_) {}
    if (!id || id.length < 8) {
      id = 'FAM-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      try { localStorage.setItem(FAMILY_ID_KEY, id); } catch (_) {}
    }
    return id;
  }

  function getProfile() {
    return safeJson(PROFILE_KEY, null);
  }
  function getProgress() {
    const p = safeJson(PROGRESS_KEY, {});
    return {
      craftsDone: Array.isArray(p.craftsDone) ? p.craftsDone : [],
      stickers: Array.isArray(p.stickers) ? p.stickers : [],
      treeType: p.treeType || 'tulsi',
      treeDays: Number(p.treeDays || 0),
      lastTreeDay: p.lastTreeDay || '',
      leafCount: Number(p.leafCount || 0),
      treePhoto: typeof p.treePhoto === 'string' ? p.treePhoto : '',
      petType: p.petType || 'puppy',
      petMissions: Array.isArray(p.petMissions) ? p.petMissions : [],
      quizDone: Array.isArray(p.quizDone) ? p.quizDone : [],
      stars: Number(p.stars || 0)
    };
  }
  function saveProgress(next) { saveJson(PROGRESS_KEY, next); }

  function getConfig() {
    const c = safeJson(CONFIG_KEY, {});
    return {
      enabled: typeof c.enabled === 'boolean' ? c.enabled : DEFAULT_CONFIG.enabled,
      trialDays: Math.max(1, Math.min(365, Number(c.trialDays || DEFAULT_CONFIG.trialDays))),
      planAmountInr: Math.max(1, Number(c.planAmountInr || DEFAULT_CONFIG.planAmountInr)),
      billingCycle: ['monthly', 'yearly', 'onetime'].includes(c.billingCycle) ? c.billingCycle : DEFAULT_CONFIG.billingCycle,
      planLabel: String(c.planLabel || DEFAULT_CONFIG.planLabel)
    };
  }

  function getTrialState() {
    const cfg = getConfig();
    if (!cfg.enabled) return { status: 'DISABLED', daysLeft: 0, daysUsed: 0, trialDays: cfg.trialDays };
    let t = safeJson(TRIAL_KEY, null);
    if (!t || !t.trialStartedAt) {
      t = { trialStartedAt: Date.now(), paidUntil: null, serverStatus: null, lastSynced: 0 };
      saveJson(TRIAL_KEY, t);
    }
    const now = Date.now();
    if (t.serverStatus === 'EXPIRED' && !(t.paidUntil === 'LIFETIME' || (t.paidUntil && Number(t.paidUntil) > now))) {
      return { status: 'EXPIRED', daysLeft: 0, daysUsed: Number(t.serverDaysUsed || cfg.trialDays), trialDays: Number(t.serverTrialDays || cfg.trialDays) };
    }
    if (t.paidUntil === 'LIFETIME' || (t.paidUntil && Number(t.paidUntil) > now)) {
      const left = t.paidUntil === 'LIFETIME' ? 9999 : Math.max(1, Math.ceil((Number(t.paidUntil) - now) / 86400000));
      return { status: 'ACTIVE_PAID', daysLeft: left, daysUsed: Math.max(0, Math.floor((now - Number(t.trialStartedAt)) / 86400000)), trialDays: cfg.trialDays };
    }
    const effectiveDays = Number(t.serverTrialDays || cfg.trialDays);
    const daysUsed = Math.max(0, Math.floor((now - Number(t.trialStartedAt)) / 86400000));
    const daysLeft = Math.max(0, effectiveDays - daysUsed);
    return { status: daysLeft > 0 ? 'TRIAL' : 'EXPIRED', daysLeft, daysUsed, trialDays: effectiveDays };
  }

  function isTrialBlocked() {
    const st = getTrialState();
    return st.status === 'EXPIRED' || st.status === 'DISABLED';
  }

  function cycleText(cycle) {
    if (cycle === 'yearly') return 'year';
    if (cycle === 'onetime') return 'one-time';
    return 'month';
  }

  // ---------- Voice Buddy ("Kutti Eco" — Soft, Cute & Gentle) ----------
  let voiceMuted = false;
  let voiceStyle = 'soft'; // 'soft' | 'playful'
  let lastSpoken = '';
  function speak(text) {
    lastSpoken = String(text || '');
    const bubble = document.getElementById('sgkBuddyText');
    if (bubble) bubble.textContent = lastSpoken;
    if (voiceMuted || typeof window === 'undefined') return false;
    const langKey = (getProfile() && getProfile().lang) || 'tanglish';
    if (window.SG_VOICE && typeof window.SG_VOICE.speakCute === 'function') {
      window.SG_VOICE.speakCute(lastSpoken, langKey, voiceStyle);
      return true;
    }
    if (!('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const cleaned = lastSpoken
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
        .replace(/[*#`~_]/g, '')
        .replace(/\s*\/\s*/g, ' or ')
        .replace(/\s{2,}/g, ' ')
        .trim();
      const u = new SpeechSynthesisUtterance(cleaned);
      u.lang = (LANGS[langKey] || LANGS.tanglish).code;
      u.rate = voiceStyle === 'playful' ? 0.94 : 0.89;
      u.pitch = voiceStyle === 'playful' ? 1.24 : 1.18;
      u.volume = 0.90;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const prefix = u.lang.slice(0, 2).toLowerCase();
      const softMatch =
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && /google|natural|female|neerja|heera|pallavi|vani|kavya|aditi|samantha/i.test(v.name || '')) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (softMatch) u.voice = softMatch;
      window.speechSynthesis.speak(u);
      return true;
    } catch (_) { return false; }
  }

  // ---------- Screen-Time Timer ----------
  let timerTick = null;
  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function getTimer() {
    const prof = getProfile();
    const limitMin = (prof && Number(prof.dailyLimitMin)) || 30;
    let tm = safeJson(TIMER_KEY, null);
    if (!tm || tm.date !== todayStr()) {
      tm = { date: todayStr(), usedSec: 0 };
      saveJson(TIMER_KEY, tm);
    }
    const leftSec = Math.max(0, limitMin * 60 - Number(tm.usedSec || 0));
    return { limitMin, usedSec: Number(tm.usedSec || 0), leftSec };
  }
  function fmtSec(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }
  function startTimer() {
    if (timerTick) clearInterval(timerTick);
    timerTick = setInterval(() => {
      if (!document.body.classList.contains('kids-mode-active')) return;
      const tm = getTimer();
      saveJson(TIMER_KEY, { date: todayStr(), usedSec: tm.usedSec + 1 });
      const pill = document.getElementById('sgkTimerPill');
      if (pill) pill.textContent = `⏱ ${fmtSec(Math.max(0, tm.leftSec - 1))}`;
      if (tm.leftSec - 1 <= 0) {
        clearInterval(timerTick);
        timerTick = null;
        showTimeUpOverlay();
      }
    }, 1000);
  }

  // ---------- Styles ----------
  function injectStyles() {
    if (document.getElementById('sgKidsStyles')) return;
    const st = document.createElement('style');
    st.id = 'sgKidsStyles';
    st.textContent = `
      .sgk-login-picker{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
      .sgk-pick-card{border:2px solid #d1fae5;background:#f0fdf4;border-radius:14px;padding:10px 8px;text-align:center;cursor:pointer;font-family:inherit;color:#065f46;transition:transform .15s,border-color .15s}
      .sgk-pick-card:hover{transform:translateY(-1px)}
      .sgk-pick-card.active{border-color:#059669;background:#dcfce7;box-shadow:0 4px 12px rgba(5,150,105,.18)}
      .sgk-pick-card.kids{border-color:#fde68a;background:linear-gradient(135deg,#fffbeb,#fef3c7);color:#92400e}
      .sgk-pick-card strong{display:block;font-size:.86rem;margin-top:2px}
      .sgk-pick-card small{display:block;font-size:.69rem;opacity:.85}
      body.kids-mode-active > *:not(#sgKidsShell):not(#sgKidsModal):not(#sgkLiveStudio):not(#sgkTripodModal){display:none !important}
      body.kids-mode-active{margin:0;padding:0;background:linear-gradient(160deg,#fefce8,#ecfdf5 55%,#eff6ff) !important;overflow-x:hidden}
      #sgKidsShell{min-height:100vh;padding:12px 12px 92px;max-width:640px;margin:0 auto;font-family:'Fredoka','Plus Jakarta Sans',system-ui,sans-serif;color:#1f2937;box-sizing:border-box}
      .sgk-top{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:2px solid #86efac;border-radius:20px;padding:10px 12px;box-shadow:0 6px 18px rgba(16,185,129,.12);flex-wrap:wrap}
      .sgk-top-left{display:flex;align-items:center;gap:8px}
      .sgk-avatar{font-size:1.85rem;background:#fef3c7;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fbbf24}
      .sgk-pill{font-size:.72rem;font-weight:700;padding:4px 9px;border-radius:999px;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;white-space:nowrap}
      .sgk-pill.warn{background:#fef3c7;color:#92400e;border-color:#fcd34d}
      .sgk-pill.bad{background:#fee2e2;color:#991b1b;border-color:#fca5a5}
      .sgk-top-right{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .sgk-btn{border:none;border-radius:14px;padding:9px 13px;font-weight:700;font-size:.82rem;cursor:pointer;font-family:inherit;background:#10b981;color:#fff;box-shadow:0 3px 0 #047857}
      .sgk-btn:active{transform:translateY(2px);box-shadow:none}
      .sgk-btn.yellow{background:#f59e0b;box-shadow:0 3px 0 #b45309}
      .sgk-btn.blue{background:#3b82f6;box-shadow:0 3px 0 #1d4ed8}
      .sgk-btn.gray{background:#e5e7eb;color:#1f2937;box-shadow:0 3px 0 #9ca3af}
      .sgk-btn.red{background:#ef4444;box-shadow:0 3px 0 #b91c1c}
      .sgk-btn.sm{padding:6px 10px;font-size:.74rem;border-radius:11px}
      .sgk-buddy{margin:12px 0;background:linear-gradient(135deg,#fff,#ecfdf5);border:2px solid #34d399;border-radius:20px;padding:12px;display:flex;gap:10px;align-items:center}
      .sgk-buddy-ico{font-size:2.3rem;flex:0 0 auto}
      .sgk-buddy-body{flex:1;min-width:0}
      .sgk-buddy-body p{margin:3px 0 8px;font-size:.88rem;line-height:1.38;font-weight:600;color:#065f46}
      .sgk-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
      .sgk-tab{border:2px solid #cbd5e1;background:#fff;border-radius:14px;padding:9px 4px;font-size:.76rem;font-weight:700;cursor:pointer;font-family:inherit;color:#334155}
      .sgk-tab.active{border-color:#10b981;background:#d1fae5;color:#065f46}
      .sgk-card{background:#fff;border:2px solid #e2e8f0;border-radius:18px;padding:14px;margin-bottom:10px;box-shadow:0 4px 12px rgba(15,23,42,.05)}
      .sgk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px}
      .sgk-tree-stage{text-align:center;padding:14px;background:linear-gradient(180deg,#e0f2fe,#dcfce7);border-radius:18px;margin-bottom:10px}
      .sgk-tree-big{font-size:3.5rem;line-height:1.1}
      .sgk-lock-box{background:linear-gradient(135deg,#fffbeb,#fee2e2);border:2px dashed #f59e0b;border-radius:20px;padding:16px;text-align:center;margin-bottom:12px}
      .sgk-modal-bg{position:fixed;inset:0;background:rgba(15,23,42,.62);z-index:10050;display:flex;align-items:center;justify-content:center;padding:14px}
      .sgk-modal{background:#fff;border-radius:22px;padding:18px;max-width:410px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 45px rgba(0,0,0,.3);font-family:'Fredoka','Plus Jakarta Sans',system-ui,sans-serif;color:#1f2937}
      .sgk-input{width:100%;box-sizing:border-box;padding:10px 12px;border:2px solid #cbd5e1;border-radius:12px;font-size:.9rem;font-family:inherit;margin:5px 0 10px}
      .sgk-av-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 12px}
      .sgk-av-opt{font-size:1.5rem;padding:6px;border:2px solid #e2e8f0;border-radius:12px;background:#f8fafc;cursor:pointer}
      .sgk-av-opt.sel{border-color:#10b981;background:#d1fae5}
      .sgk-stickers{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
      .sgk-sticker{background:#fef3c7;border:2px solid #fbbf24;border-radius:999px;padding:5px 10px;font-size:.76rem;font-weight:700;color:#92400e}
      .sgk-quiz-opt{display:flex;gap:8px;margin-top:8px}
      .sgk-lang-row{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}
      @media (max-width:420px){
        .sgk-tabs{gap:4px}.sgk-tab{font-size:.7rem;padding:8px 2px}
        .sgk-top{padding:8px 10px}
      }
    `;
    document.head.appendChild(st);
  }

  // ---------- Modal Helpers ----------
  function closeModal() {
    const m = document.getElementById('sgKidsModal');
    if (m) m.remove();
  }
  function openModal(html) {
    closeModal();
    injectStyles();
    const bg = document.createElement('div');
    bg.id = 'sgKidsModal';
    bg.className = 'sgk-modal-bg';
    bg.innerHTML = `<div class="sgk-modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(bg);
    return bg;
  }

  // ---------- Parent Safety Call & PIN Gate ----------
  function askParentHere(message, onConfirm) {
    const langKey = (getProfile() && getProfile().lang) || 'tanglish';
    const L = LANGS[langKey] || LANGS.tanglish;
    speak(`${L.callParentTitle} ${message}`);
    const m = openModal(`
      <div style="text-align:center">
        <div style="font-size:3rem">👨‍👩‍👧</div>
        <h3 style="margin:6px 0;color:#b45309">${esc(L.callParentTitle)}</h3>
        <p style="font-size:.9rem;line-height:1.45;color:#374151">${esc(message)}</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
          <button id="sgkParentOkBtn" class="sgk-btn yellow" type="button">${esc(L.callParentBtn)}</button>
          <button id="sgkParentCancelBtn" class="sgk-btn gray" type="button">Cancel</button>
        </div>
      </div>
    `);
    m.querySelector('#sgkParentOkBtn').addEventListener('click', () => { closeModal(); if (onConfirm) onConfirm(); });
    m.querySelector('#sgkParentCancelBtn').addEventListener('click', closeModal);
  }

  function askParentPin(title, onVerified, onCancel) {
    const prof = getProfile();
    if (!prof || !prof.pinHash) { if (onVerified) onVerified(); return; }
    const m = openModal(`
      <div style="text-align:center">
        <div style="font-size:2.4rem">🔐</div>
        <h3 style="margin:6px 0">${esc(title || 'Parent PIN Required')}</h3>
        <p style="font-size:.82rem;color:#64748b;margin:0 0 8px">Ask Mom or Dad to enter the 4-digit PIN.</p>
        <input id="sgkPinVerifyInput" class="sgk-input" type="password" inputmode="numeric" maxlength="6" placeholder="4-digit Parent PIN" style="text-align:center;font-size:1.2rem;letter-spacing:6px" />
        <p id="sgkPinErr" style="color:#b91c1c;font-size:.78rem;margin:0 0 8px" hidden>Wrong PIN. Try again!</p>
        <div style="display:flex;gap:8px;justify-content:center">
          <button id="sgkPinCancel" class="sgk-btn gray" type="button">Cancel</button>
          <button id="sgkPinGo" class="sgk-btn blue" type="button">Unlock</button>
        </div>
      </div>
    `);
    const verify = () => {
      const val = (m.querySelector('#sgkPinVerifyInput').value || '').trim();
      if (hashPin(val) === prof.pinHash) {
        closeModal();
        if (onVerified) onVerified();
      } else {
        m.querySelector('#sgkPinErr').hidden = false;
      }
    };
    const cancel = () => {
      closeModal();
      if (typeof onCancel === 'function') onCancel();
    };
    m.querySelector('#sgkPinGo').addEventListener('click', verify);
    m.querySelector('#sgkPinVerifyInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') verify(); });
    m.querySelector('#sgkPinCancel').addEventListener('click', cancel);
  }

  function showTimeUpOverlay() {
    if (timerTick) { clearInterval(timerTick); timerTick = null; }
    if (window.SG_KIDS_LIVE && typeof window.SG_KIDS_LIVE.closeStudio === 'function') {
      try { window.SG_KIDS_LIVE.closeStudio(); } catch (_) {}
    }
    speak('Play time mudinjudhu! Well done today! Amma / Appa va koopidunga!');
    const m = openModal(`
      <div style="text-align:center">
        <div style="font-size:3.2rem">🌙</div>
        <h3 style="margin:6px 0;color:#1d4ed8">Great Job Today! Time's Up!</h3>
        <p style="font-size:.88rem;color:#475569">Rest your eyes, drink water, and play outside! Play mode stays locked until Mom or Dad unlocks it.</p>
        <button id="sgkTimeParentBtn" class="sgk-btn blue" type="button" style="width:100%;margin-top:8px">👨‍👩‍👧 Parent Corner (PIN)</button>
      </div>
    `);
    m.querySelector('#sgkTimeParentBtn').addEventListener('click', () => {
      askParentPin('Parent Corner', openParentCorner, showTimeUpOverlay);
    });
  }

  // ---------- Server Trial & Config Sync ----------
  async function syncServerTrial() {
    const prof = getProfile();
    const fid = getFamilyId();
    try {
      const res = await fetch(`${apiBase()}/api/kids/trial/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ familyId: fid, nickname: (prof && prof.nickname) || 'Eco Kid' })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        if (data.config) saveJson(CONFIG_KEY, data.config);
        if (data.trial) {
          const prev = safeJson(TRIAL_KEY, {});
          saveJson(TRIAL_KEY, {
            trialStartedAt: prev.trialStartedAt || Date.now(),
            paidUntil: data.trial.paidUntil || null,
            serverStatus: data.trial.status,
            serverDaysUsed: data.trial.daysUsed,
            serverTrialDays: data.trial.trialDays,
            lastSynced: Date.now()
          });
        }
        return data;
      }
    } catch (_) {}
    return null;
  }

  // ---------- Parent Setup Modal (Zero-PII) ----------
  function openSetupModal() {
    const cfg = getConfig();
    let selAv = AVATARS[0];
    const m = openModal(`
      <h3 style="margin:0 0 4px">🧒 Kids Eco Zone Setup</h3>
      <p style="margin:0 0 10px;font-size:.78rem;color:#059669;font-weight:700">
        🎁 First ${cfg.trialDays} Days FREE • Then ₹${cfg.planAmountInr}/${cycleText(cfg.billingCycle)} (Parent PIN required)
      </p>
      <label style="font-size:.78rem;font-weight:700">Cute Nickname ONLY (no full name / school / phone)</label>
      <input id="sgkNickInput" class="sgk-input" maxlength="20" placeholder="e.g. Chutty, Kutty, Tiger" />
      <label style="font-size:.78rem;font-weight:700">Pick Cartoon Avatar</label>
      <div class="sgk-av-row">${AVATARS.map((a, i) => `<button type="button" class="sgk-av-opt ${i === 0 ? 'sel' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
      <label style="font-size:.78rem;font-weight:700">Language</label>
      <select id="sgkLangSel" class="sgk-input">
        <option value="tanglish">Tanglish (Friendly)</option>
        <option value="tamil">தமிழ் (Tamil)</option>
        <option value="en">English</option>
      </select>
      <label style="font-size:.78rem;font-weight:700">Parent 4-Digit PIN (Required to exit or pay)</label>
      <input id="sgkSetPin" class="sgk-input" type="password" inputmode="numeric" maxlength="6" placeholder="Create 4-digit PIN (e.g. 4321)" />
      <label style="font-size:.78rem;font-weight:700">Daily Play Timer</label>
      <select id="sgkLimitSel" class="sgk-input">
        <option value="15">15 minutes / day</option>
        <option value="20">20 minutes / day</option>
        <option value="30" selected>30 minutes / day</option>
        <option value="45">45 minutes / day</option>
      </select>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:.74rem;color:#334155;margin:6px 0 12px">
        <input id="sgkConsentChk" type="checkbox" style="margin-top:2px" />
        <span>I am a parent/guardian. I confirm Kids Mode collects <strong>zero phone, GPS, selfie, or chat data</strong>, and blocks Market/Donations/Ads.</span>
      </label>
      <p id="sgkSetupErr" style="color:#b91c1c;font-size:.78rem;margin:0 0 8px" hidden></p>
      <div style="display:flex;gap:8px">
        <button id="sgkSetupCancel" class="sgk-btn gray" type="button">Cancel</button>
        <button id="sgkSetupSave" class="sgk-btn" type="button" style="flex:1">🚀 Start Kids Eco Zone</button>
      </div>
    `);
    m.querySelectorAll('.sgk-av-opt').forEach((b) => {
      b.addEventListener('click', () => {
        m.querySelectorAll('.sgk-av-opt').forEach((x) => x.classList.remove('sel'));
        b.classList.add('sel');
        selAv = b.dataset.av;
      });
    });
    m.querySelector('#sgkSetupCancel').addEventListener('click', closeModal);
    m.querySelector('#sgkSetupSave').addEventListener('click', () => {
      const nick = (m.querySelector('#sgkNickInput').value || '').replace(/[<>"'`@]/g, '').trim().slice(0, 20);
      const pin = (m.querySelector('#sgkSetPin').value || '').trim();
      const consent = m.querySelector('#sgkConsentChk').checked;
      const err = m.querySelector('#sgkSetupErr');
      if (!nick) { err.textContent = 'Please enter a cute nickname!'; err.hidden = false; return; }
      if (/^\d{10}$/.test(nick) || /\d{5,}/.test(nick)) { err.textContent = 'For safety, do not put phone numbers in nickname!'; err.hidden = false; return; }
      if (!/^\d{4,6}$/.test(pin)) { err.textContent = 'Please set a 4 to 6 digit numeric Parent PIN.'; err.hidden = false; return; }
      if (!consent) { err.textContent = 'Please tick the parent permission checkbox.'; err.hidden = false; return; }
      saveJson(PROFILE_KEY, {
        nickname: nick,
        avatar: selAv,
        lang: m.querySelector('#sgkLangSel').value || 'tanglish',
        pinHash: hashPin(pin),
        dailyLimitMin: Number(m.querySelector('#sgkLimitSel').value || 30),
        consentAt: new Date().toISOString()
      });
      if (!safeJson(TRIAL_KEY, null)) {
        saveJson(TRIAL_KEY, { trialStartedAt: Date.now(), paidUntil: null });
      }
      closeModal();
      enterKidsMode();
    });
  }

  // ---------- Parent Corner & Plan Renewal ----------
  function openParentCorner() {
    const prof = getProfile();
    const cfg = getConfig();
    const tr = getTrialState();
    const statusTxt = tr.status === 'ACTIVE_PAID'
      ? `✅ Active Family Pass (${tr.daysLeft > 900 ? 'Lifetime' : tr.daysLeft + ' days left'})`
      : tr.status === 'TRIAL'
        ? `🎁 Free Trial — ${tr.daysLeft} of ${tr.trialDays} days left`
        : '🔒 Free Trial Ended — Renewal Needed';
    const m = openModal(`
      <h3 style="margin:0 0 6px">👨‍👩‍👧 Parent Corner</h3>
      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:14px;padding:10px;font-size:.8rem;margin-bottom:10px">
        <strong>Plan Status:</strong> ${esc(statusTxt)}<br/>
        <strong>Family ID:</strong> <code>${esc(getFamilyId())}</code><br/>
        <strong>Price after Trial:</strong> ₹${cfg.planAmountInr} / ${cycleText(cfg.billingCycle)}
      </div>
      <label style="font-size:.78rem;font-weight:700">Daily Play Timer</label>
      <select id="sgkParentLimit" class="sgk-input">
        ${[15, 20, 30, 45, 60].map((v) => `<option value="${v}" ${prof.dailyLimitMin === v ? 'selected' : ''}>${v} minutes / day</option>`).join('')}
      </select>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
        <button id="sgkParentSaveTimer" class="sgk-btn sm" type="button">💾 Save & Reset Today Timer</button>
        <button id="sgkParentRenewBtn" class="sgk-btn yellow sm" type="button">💳 Unlock / Renew (₹${cfg.planAmountInr})</button>
      </div>
      <div style="background:#ECFDF5;border:1px solid #86EFAC;border-radius:10px;padding:6px 10px;font-size:.71rem;font-weight:800;color:#065F46;text-align:center;margin-bottom:8px">
        🛡️ Zero Ads • Zero External Links • Zero Child Purchases
      </div>
      ${(window.SG_COMPANY && window.SG_COMPANY.getPaymentWarningHtml) ? window.SG_COMPANY.getPaymentWarningHtml(prof.lang || 'tanglish', { compact: true }) : ''}
      <p style="font-size:.72rem;color:#64748b;margin:0 0 10px">
        <strong>Zero-PII Promise:</strong> No GPS, no child selfie uploads, no public chat, no strangers, no ads. Stickers &amp; School Project Certificate stay accessible even after trial ends. Parents can pause or stop renewal anytime by exiting or emailing official support. OS-level phone lock requires Android Family Link.
      </p>
      <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap">
        <button id="sgkExitToMain" class="sgk-btn red sm" type="button">🚪 Exit to Eco Maker (13+)</button>
        <button id="sgkDeleteKidBtn" class="sgk-btn red sm" type="button" style="background:#7F1D1D">🗑️ Delete Child Data</button>
        <button id="sgkParentClose" class="sgk-btn gray sm" type="button">Back to Kid</button>
      </div>
    `);
    m.querySelector('#sgkDeleteKidBtn')?.addEventListener('click', async () => {
      if (prompt('Type DELETE to permanently remove this child profile and progress:') !== 'DELETE') return;
      const fid = getFamilyId();
      try {
        await fetch(`${apiBase()}/api/account/delete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ confirm: 'DELETE', familyId: fid })
        });
      } catch (_) {}
      [PROFILE_KEY, PROGRESS_KEY, TIMER_KEY, TRIAL_KEY, 'sg_parent_receipt_email_v1'].forEach((k) => {
        try { localStorage.removeItem(k); } catch (_) {}
      });
      closeModal();
      exitKidsMode();
    });
    m.querySelector('#sgkParentSaveTimer').addEventListener('click', () => {
      const p = getProfile();
      p.dailyLimitMin = Number(m.querySelector('#sgkParentLimit').value || 30);
      saveJson(PROFILE_KEY, p);
      saveJson(TIMER_KEY, { date: todayStr(), usedSec: 0 });
      closeModal();
      startTimer();
      renderShell();
    });
    m.querySelector('#sgkParentRenewBtn').addEventListener('click', startParentCheckout);
    m.querySelector('#sgkExitToMain').addEventListener('click', () => {
      closeModal();
      exitKidsMode();
    });
    m.querySelector('#sgkParentClose').addEventListener('click', () => {
      if (getTimer().leftSec <= 0) {
        showTimeUpOverlay();
      } else {
        closeModal();
      }
    });
  }

  async function startParentCheckout() {
    const cfg = getConfig();
    const fid = getFamilyId();
    const prof = getProfile() || {};
    const m = openModal(`
      <h3 style="margin:0 0 6px">💳 ${esc(cfg.planLabel)}</h3>
      <p style="font-size:.86rem;color:#334155;margin:0 0 6px">Amount set by Developer: <strong>₹${cfg.planAmountInr} / ${cycleText(cfg.billingCycle)}</strong></p>
      ${(window.SG_COMPANY && window.SG_COMPANY.getPaymentWarningHtml) ? window.SG_COMPANY.getPaymentWarningHtml(prof.lang || 'tanglish', { compact: true }) : ''}
      <label style="display:block;font-size:.75rem;color:#334155;margin-top:8px">Optional Parent Receipt Email (NOT stored in Kid profile)
        <input id="sgkParentReceiptEmail" class="sgk-input" type="email" maxlength="80" placeholder="parent@example.com (optional)" style="margin:4px 0 6px" />
      </label>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:.74rem;color:#1E293B;background:#FFFBEB;border:1px solid #FCD34D;border-radius:10px;padding:8px;margin-bottom:8px">
        <input id="sgkParentPayConsent" type="checkbox" style="margin-top:2px" />
        <span>I am the parent/guardian. I confirm I am paying <strong>ONLY through the official ScrapGenius checkout</strong> (not via any third party, agent, or personal UPI).</span>
      </label>
      <div id="sgkPayMsg" style="font-size:.8rem;color:#065f46;margin:10px 0">Contacting secure server...</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="sgkPayCancel" class="sgk-btn gray" type="button">Cancel</button>
        <button id="sgkPayConfirm" class="sgk-btn" type="button" hidden disabled>✅ Complete Family Pass</button>
      </div>
    `);
    m.querySelector('#sgkPayCancel').addEventListener('click', closeModal);
    const msgEl = m.querySelector('#sgkPayMsg');
    const goBtn = m.querySelector('#sgkPayConfirm');
    const consentChk = m.querySelector('#sgkParentPayConsent');
    const emailInp = m.querySelector('#sgkParentReceiptEmail');
    if (consentChk && goBtn) {
      consentChk.addEventListener('change', () => {
        goBtn.disabled = !consentChk.checked;
        if (consentChk.checked && emailInp && emailInp.value.trim()) {
          try { localStorage.setItem('sg_parent_receipt_email_v1', emailInp.value.trim().slice(0, 80)); } catch (_) {}
        }
      });
    }
    try {
      const res = await fetch(`${apiBase()}/api/kids/plan/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ familyId: fid })
      });
      const ord = await res.json().catch(() => ({}));
      if (!res.ok || !ord.ok) {
        msgEl.textContent = ord.error || 'Server offline — try again in a minute.';
        return;
      }
      if (ord.mode === 'live-razorpay') {
        const sdkReady = window.Razorpay
          ? true
          : (window.SG_BILLING && typeof window.SG_BILLING.ensureRazorpaySdk === 'function'
            ? await window.SG_BILLING.ensureRazorpaySdk()
            : false);
        if (!sdkReady || !window.Razorpay) {
          msgEl.textContent = 'Razorpay checkout could not load. Please disable ad-blockers and check internet connection.';
          return;
        }
        msgEl.textContent = 'Opening secure Razorpay checkout...';
        const rzp = new window.Razorpay({
          key: ord.keyId,
          amount: ord.amountPaise,
          currency: ord.currency || 'INR',
          name: 'ScrapGenius Kids Eco Zone',
          description: ord.planLabel,
          order_id: ord.orderId,
          theme: { color: '#1F7A54' },
          handler: async (resp) => {
            await verifyKidsOrder(fid, ord.orderId, resp, msgEl);
          },
          modal: {
            ondismiss: () => {
              msgEl.textContent = 'Payment cancelled. No money was charged.';
            }
          }
        });
        rzp.open();
        return;
      }
      msgEl.innerHTML = `<strong>Preview Sandbox Mode:</strong> No real money charged right now. Tap below to test unlocking <strong>₹${(ord.amountPaise / 100).toFixed(2)}/${cycleText(ord.billingCycle)}</strong>.`;
      goBtn.hidden = false;
      goBtn.addEventListener('click', async () => {
        goBtn.disabled = true;
        await verifyKidsOrder(fid, ord.orderId, {}, msgEl);
      });
    } catch (_) {
      msgEl.textContent = 'Could not reach server. Please check internet connection.';
    }
  }

  async function verifyKidsOrder(familyId, orderId, rzpResp, msgEl) {
    try {
      const res = await fetch(`${apiBase()}/api/kids/plan/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ familyId, orderId, ...(rzpResp || {}) })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.trial) {
        const prev = safeJson(TRIAL_KEY, {});
        saveJson(TRIAL_KEY, {
          trialStartedAt: prev.trialStartedAt || Date.now(),
          paidUntil: data.trial.paidUntil || (Date.now() + 30 * 86400000),
          serverStatus: 'ACTIVE_PAID',
          serverDaysUsed: data.trial.daysUsed,
          serverTrialDays: data.trial.trialDays,
          lastSynced: Date.now()
        });
        closeModal();
        speak('Thank you Amma and Appa! Kids Eco Zone full adventures unlocked!');
        renderShell();
        return;
      }
      if (msgEl) msgEl.textContent = data.error || 'Verification failed.';
    } catch (_) {
      if (msgEl) msgEl.textContent = 'Verification failed. Please retry.';
    }
  }

  // ---------- Zero-PII School Project Card PNG Generator ----------
  function downloadSchoolCertificate() {
    const prof = getProfile() || { nickname: 'Eco Kid', avatar: '🐼' };
    const prog = getProgress();
    const treeMeta = TREES.find((t) => t.id === prog.treeType) || TREES[0];
    const petMeta = PET_BUDDIES.find((p) => p.id === prog.petType) || PET_BUDDIES[0];
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1350;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, '#fef9c3');
    grad.addColorStop(0.55, '#dcfce7');
    grad.addColorStop(1, '#dbeafe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 22;
    ctx.strokeRect(42, 42, 996, 1266);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('🏆 MY ECO SCHOOL PROJECT', 540, 155);

    ctx.font = '140px sans-serif';
    ctx.fillText(prof.avatar || '🐼', 540, 325);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(String(prof.nickname || 'Eco Kid').slice(0, 20), 540, 420);

    ctx.fillStyle = '#047857';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('Junior Earth Hero • ScrapGenius Kids Zone', 540, 480);

    const rows = [
      { ico: '🎨', label: 'Easy Eco Crafts Done', val: `${prog.craftsDone.length} / ${CRAFTS.length}` },
      { ico: treeMeta.icon, label: `My Tree (${treeMeta.name})`, val: `${prog.treeDays} care days • ${prog.leafCount} leaves` },
      { ico: petMeta.icon, label: `Pet Kindness (${petMeta.name})`, val: `${prog.petMissions.length}/${PET_MISSIONS.length} missions • ${prog.stars} ⭐` },
      { ico: '🏅', label: 'Stickers Collected', val: `${prog.stickers.length} Badges` }
    ];
    let y = 570;
    rows.forEach((r) => {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fillRect(110, y, 860, 130);
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 4;
      ctx.strokeRect(110, y, 860, 130);
      ctx.textAlign = 'left';
      ctx.font = '56px sans-serif';
      ctx.fillText(r.ico, 145, y + 83);
      ctx.fillStyle = '#065f46';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(r.label, 235, y + 58);
      ctx.fillStyle = '#334155';
      ctx.font = '32px sans-serif';
      ctx.fillText(r.val, 235, y + 104);
      y += 160;
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#475569';
    ctx.font = '26px sans-serif';
    ctx.fillText('Safe Kids Certificate • Zero Personal Info / No GPS / No Face Photo', 540, 1245);

    const a = document.createElement('a');
    a.download = 'my-eco-school-project.png';
    a.href = c.toDataURL('image/png');
    a.click();
    speak('Super! Un school project certificate download aayiduchu! Amma Appa & Teacher kitta kaattu!');
  }

  // ---------- Main Kids Shell ----------
  let activeTab = 'crafts';
  let activeCraftId = null;
  let activeCraftStep = 0;
  const quizFeedback = {};

  function renderShell() {
    injectStyles();
    const prof = getProfile();
    if (!prof) return;
    const L = LANGS[prof.lang] || LANGS.tanglish;
    const tr = getTrialState();
    const cfg = getConfig();
    const tm = getTimer();
    const blocked = isTrialBlocked();
    const prog = getProgress();

    let shell = document.getElementById('sgKidsShell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'sgKidsShell';
      document.body.appendChild(shell);
    }

    const trialPillCls = tr.status === 'ACTIVE_PAID' ? 'sgk-pill' : (tr.status === 'TRIAL' && tr.daysLeft > 5 ? 'sgk-pill warn' : 'sgk-pill bad');
    const trialPillTxt = tr.status === 'ACTIVE_PAID'
      ? `⭐ Active`
      : tr.status === 'TRIAL'
        ? `🎁 ${tr.daysLeft}d Free`
        : tr.status === 'DISABLED' ? 'Paused' : '🔒 Trial Ended';

    shell.innerHTML = `
      <header class="sgk-top">
        <div class="sgk-top-left">
          <div class="sgk-avatar">${esc(prof.avatar)}</div>
          <div>
            <strong style="display:block;font-size:1rem">${esc(prof.nickname)}</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <span class="${trialPillCls}">${trialPillTxt}</span>
              <span id="sgkTimerPill" class="sgk-pill">⏱ ${fmtSec(tm.leftSec)}</span>
              <span class="sgk-pill">⭐ ${prog.stars}</span>
            </div>
          </div>
        </div>
        <div class="sgk-top-right">
          <button id="sgkParentBtn" class="sgk-btn blue sm" type="button">👨‍👩‍👧 Parent</button>
        </div>
      </header>

      <section class="sgk-buddy">
        <div class="sgk-buddy-ico">🤖</div>
        <div class="sgk-buddy-body">
          <strong style="font-size:.82rem;color:#047857">${esc(L.buddyName)} — Your Friendly Eco Buddy</strong>
          <p id="sgkBuddyText">${esc(lastSpoken || L.welcome(prof.nickname))}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button id="sgkSpeakBtn" class="sgk-btn sm" type="button">🔊 Hear</button>
            <button id="sgkMuteBtn" class="sgk-btn gray sm" type="button">${voiceMuted ? '🔇 Muted' : '🔊 Sound ON'}</button>
            <button id="sgkToneBtn" class="sgk-btn gray sm" type="button">${voiceStyle === 'playful' ? '🎵 Playful' : '🌸 Soft Cute'}</button>
            ${Object.keys(LANGS).map((k) => `<button class="sgk-btn sm ${prof.lang === k ? 'yellow' : 'gray'}" data-sgk-lang="${k}" type="button">${LANGS[k].label}</button>`).join('')}
          </div>
        </div>
      </section>

      ${blocked ? `
        <div class="sgk-lock-box">
          <div style="font-size:2.4rem">👨‍👩‍👧🔒</div>
          <h3 style="margin:6px 0;color:#92400e">${tr.status === 'DISABLED' ? 'Kids Zone Paused by Developer' : '30 Free Days Complete!'}</h3>
          <p style="font-size:.85rem;color:#78350f;margin:0 0 10px">${esc(L.trialEnded)}</p>
          ${tr.status !== 'DISABLED' ? `<button id="sgkTrialUnlockBtn" class="sgk-btn yellow" type="button">👨‍👩‍👧 Parent Unlock (₹${cfg.planAmountInr}/${cycleText(cfg.billingCycle)})</button>` : ''}
        </div>
      ` : ''}

      <nav class="sgk-tabs" role="tablist">
        <button class="sgk-tab ${activeTab === 'crafts' ? 'active' : ''}" data-sgk-tab="crafts" type="button">🎨 Crafts</button>
        <button class="sgk-tab ${activeTab === 'tree' ? 'active' : ''}" data-sgk-tab="tree" type="button">🌳 My Tree</button>
        <button class="sgk-tab ${activeTab === 'pet' ? 'active' : ''}" data-sgk-tab="pet" type="button">🐾 Pet Care</button>
        <button class="sgk-tab ${activeTab === 'project' ? 'active' : ''}" data-sgk-tab="project" type="button">📓 Project</button>
      </nav>

      <main id="sgkBody"></main>
    `;

    shell.querySelector('#sgkParentBtn').addEventListener('click', () => askParentPin('Parent Corner', openParentCorner));
    shell.querySelector('#sgkSpeakBtn').addEventListener('click', () => speak(lastSpoken || L.welcome(prof.nickname)));
    shell.querySelector('#sgkMuteBtn').addEventListener('click', () => { voiceMuted = !voiceMuted; if (voiceMuted) { if (window.SG_VOICE && window.SG_VOICE.stop) window.SG_VOICE.stop(); if (window.speechSynthesis) window.speechSynthesis.cancel(); } renderShell(); });
    shell.querySelector('#sgkToneBtn').addEventListener('click', () => {
      voiceStyle = voiceStyle === 'soft' ? 'playful' : 'soft';
      speak(L.welcome(prof.nickname));
      renderShell();
    });
    shell.querySelectorAll('[data-sgk-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = getProfile();
        p.lang = b.dataset.sgkLang;
        saveJson(PROFILE_KEY, p);
        speak((LANGS[p.lang] || LANGS.tanglish).welcome(p.nickname));
        renderShell();
      });
    });
    const ub = shell.querySelector('#sgkTrialUnlockBtn');
    if (ub) ub.addEventListener('click', () => askParentPin('Parent Unlock Plan', startParentCheckout));
    shell.querySelectorAll('[data-sgk-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.sgkTab;
        activeCraftId = null;
        renderShell();
      });
    });

    const body = shell.querySelector('#sgkBody');
    if (activeTab === 'project') renderProjectTab(body, prog);
    else if (blocked) {
      body.innerHTML = `<div class="sgk-card" style="text-align:center"><p style="margin:0;color:#475569">Tap <strong>📓 Project</strong> above to view &amp; download your Stickers and School Certificate anytime! 🏅</p></div>`;
    } else if (activeTab === 'crafts') renderCraftsTab(body, prog, L);
    else if (activeTab === 'tree') renderTreeTab(body, prog, L);
    else if (activeTab === 'pet') renderPetTab(body, prog, L);
  }

  function addSticker(prog, name) {
    if (!prog.stickers.includes(name)) prog.stickers.push(name);
  }

  let customCraftObj = null;

  function renderCraftsTab(body, prog, L) {
    const langKey = (getProfile() && getProfile().lang) || 'tanglish';
    if (activeCraftId) {
      const c = activeCraftId === '__custom__' ? customCraftObj : CRAFTS.find((x) => x.id === activeCraftId);
      const step = c && c.steps[activeCraftStep];
      if (!c || !step) { activeCraftId = null; renderShell(); return; }
      const matHtml = (c.materials && c.materials.length)
        ? `<div style="background:#f0fdf4;border:1px solid #86efac;border-radius:12px;padding:8px 10px;margin-bottom:8px;font-size:.76rem;color:#065f46"><strong>🎒 Needs:</strong> ${c.materials.map((m) => esc(m)).join(' • ')}</div>`
        : '';
      const warnHtml = c.safetyWarning
        ? `<div style="background:#fff7ed;border:1.5px solid #fb923c;border-radius:12px;padding:8px 10px;margin-bottom:8px;font-size:.76rem;color:#9a3412"><strong>🛡️ Safety Note:</strong> ${esc(c.safetyWarning)}</div>`
        : '';
      const visualHtml = c.isCustom
        ? `<div style="background:linear-gradient(135deg,#e0f2fe,#dcfce7);border:2px solid #86efac;border-radius:16px;padding:18px;text-align:center;margin-bottom:10px;cursor:pointer" id="sgkStepSvgBox" title="Tap to hear"><div style="font-size:3rem">${esc(step.visualCue || c.icon || '✨')}</div><small style="font-weight:700;color:#065f46">Step ${activeCraftStep + 1} • Tap to hear</small></div>`
        : (window.SG_KIDS_LIVE ? `<div id="sgkStepSvgBox" style="cursor:pointer;margin-bottom:10px" title="Tap to hear">${window.SG_KIDS_LIVE.getStepSvg(c.id, activeCraftStep, step.needParent)}</div>` : '');
      body.innerHTML = `
        <div class="sgk-card">
          <button id="sgkCraftBack" class="sgk-btn gray sm" type="button">← Back</button>
          <h3 style="margin:10px 0 4px">${esc(c.icon)} ${esc(c.title[langKey] || c.title.en)} <small style="color:#64748b">${c.isCustom ? '(Custom Safe Guide)' : `(Lv.${c.lv})`}</small></h3>
          <p style="font-size:.78rem;color:#047857;font-weight:700;margin:0 0 8px">Step ${activeCraftStep + 1} of ${c.steps.length}</p>
          ${activeCraftStep === 0 ? warnHtml + matHtml : ''}
          ${visualHtml}
          ${step.needParent ? `<div style="background:#fef3c7;border:2px solid #f59e0b;border-radius:14px;padding:9px;font-size:.82rem;color:#92400e;margin-bottom:10px"><strong>👨‍👩‍👧 Safety Step!</strong> Call Mom or Dad before doing this!</div>` : ''}
          <p style="font-size:1rem;font-weight:600;line-height:1.45">${esc(step.txt[langKey] || step.txt.en)}</p>
          <div style="background:#eff6ff;border-radius:14px;padding:10px;margin:10px 0">
            <strong style="font-size:.8rem;color:#1d4ed8">🤖 Quick Check:</strong> ${esc(step.check[langKey] || step.check.en)}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <button id="sgkStepDoneBtn" class="sgk-btn" type="button">${esc(L.doneBtn)}</button>
            <button id="sgkStepHelpBtn" class="sgk-btn yellow" type="button">${esc(L.helpBtn)}</button>
          </div>
          ${window.SG_KIDS_LIVE ? `<button id="sgkOpenLiveBtn" class="sgk-btn blue" type="button" style="width:100%">🎥 Hands-Free Studio (Tripod • Voice • AI Check)</button>` : ''}
        </div>
      `;
      body.querySelector('#sgkCraftBack').addEventListener('click', () => { activeCraftId = null; renderShell(); });
      const svgBox = body.querySelector('#sgkStepSvgBox');
      if (svgBox) svgBox.addEventListener('click', () => speak(step.txt[langKey] || step.txt.en));
      const liveBtn = body.querySelector('#sgkOpenLiveBtn');
      if (liveBtn && window.SG_KIDS_LIVE) {
        liveBtn.addEventListener('click', () => {
          askParentPin('Parent PIN to Open Camera & Mic Studio', () => {
            window.SG_KIDS_LIVE.openTripodSetup({
              craft: c,
              stepIdx: activeCraftStep,
              langKey,
              requestParentPin: (title, onOk, onCancel) => askParentPin(title, onOk, onCancel),
              onStepComplete: (finishedCraft) => {
                const p2 = getProgress();
                if (!p2.craftsDone.includes(finishedCraft.id)) {
                  p2.craftsDone.push(finishedCraft.id);
                  p2.stars += 2;
                  addSticker(p2, finishedCraft.sticker);
                  saveProgress(p2);
                }
                activeCraftId = null;
                renderShell();
              }
            });
          });
        });
      }
      body.querySelector('#sgkStepHelpBtn').addEventListener('click', () => askParentHere(step.txt[langKey] || step.txt.en));
      body.querySelector('#sgkStepDoneBtn').addEventListener('click', () => {
        const proceed = () => {
          if (activeCraftStep + 1 < c.steps.length) {
            activeCraftStep += 1;
            const ns = c.steps[activeCraftStep];
            speak(ns.txt[langKey] || ns.txt.en);
          } else {
            if (!prog.craftsDone.includes(c.id)) {
              prog.craftsDone.push(c.id);
              prog.stars += 2;
              addSticker(prog, c.sticker);
              saveProgress(prog);
            }
            speak(`Yayy! Super star! You unlocked ${c.sticker}!`);
            activeCraftId = null;
          }
          renderShell();
        };
        if (step.needParent) askParentHere('Please confirm you helped with this safety step!', proceed);
        else proceed();
      });
      return;
    }

    const gateRules = (window.SG_GATE && window.SG_GATE.getRules) ? window.SG_GATE.getRules() : { kidsFreeAdvLv: 5 };
    const freeBanner = (trBlockedCheck()) ? '' : `<div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:14px;padding:8px 10px;margin-bottom:10px;font-size:.78rem;color:#92400e;font-weight:700;text-align:center">🎁 Kids Levels 1–${gateRules.kidsFreeAdvLv} FREE • Levels ${gateRules.kidsFreeAdvLv + 1}–10 need Parent Family Pass!</div>`;
    const askPlaceholder = langKey === 'tamil'
      ? 'என்ன செய்ய வேண்டும்? (எ.கா: பேப்பர் ராக்கெட்)'
      : 'What do you want to make? (e.g. Paper rocket)';
    const askCard = `
      <div class="sgk-card" style="background:linear-gradient(135deg,#ecfdf5,#eff6ff);border:2px solid #34d399;margin-bottom:12px">
        <div style="font-size:.86rem;font-weight:800;color:#065f46;margin-bottom:6px">✨ Ask Kutti Eco — Make ANY Safe Craft!</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <input id="sgkCustomItemInp" class="sgk-input" type="text" maxlength="90" placeholder="${esc(askPlaceholder)}" style="flex:1;min-width:170px;margin:0" />
          <button id="sgkCustomMicBtn" class="sgk-btn yellow sm" type="button" title="Speak">🎤</button>
          <button id="sgkCustomGoBtn" class="sgk-btn sm" type="button">✨ Guide Me!</button>
        </div>
        <div id="sgkCustomStatus" style="font-size:.74rem;color:#047857;margin-top:6px">🛡️ Same Kids Safety Rules ON • No sharp/fire/glass items!</div>
      </div>`;
    body.innerHTML = `${freeBanner}${askCard}<div class="sgk-grid">${CRAFTS.map((c) => {
      const done = prog.craftsDone.includes(c.id);
      const gate = (window.SG_GATE && window.SG_GATE.canUseKidsAdvanced)
        ? window.SG_GATE.canUseKidsAdvanced(c.lv)
        : { allowed: c.lv <= 5 };
      const locked = !gate.allowed;
      return `
        <div class="sgk-card" style="text-align:center;border-color:${done ? '#34d399' : (locked ? '#fbbf24' : '#e2e8f0')};opacity:${locked ? '.92' : '1'}">
          <div style="font-size:2.3rem">${locked ? '🔒' : c.icon}</div>
          <strong style="display:block;font-size:.86rem;margin:4px 0">${esc(c.title[langKey] || c.title.en)}</strong>
          <small style="display:block;color:${locked ? '#b45309' : '#64748b'};margin-bottom:8px">Lv.${c.lv}/10 ${done ? '• ✅ Done!' : (locked ? '• Family Pass' : '• FREE')}</small>
          <button class="sgk-btn sm ${locked ? 'yellow' : (done ? 'gray' : '')}" data-craft-go="${c.id}" data-craft-locked="${locked ? '1' : '0'}" type="button">${locked ? '👨‍👩‍👧 Unlock' : (done ? 'Play Again' : 'Start!')}</button>
        </div>
      `;
    }).join('')}</div>`;
    const customInp = body.querySelector('#sgkCustomItemInp');
    const customMic = body.querySelector('#sgkCustomMicBtn');
    const customGo = body.querySelector('#sgkCustomGoBtn');
    const customStatus = body.querySelector('#sgkCustomStatus');
    if (customMic && customInp) {
      customMic.addEventListener('click', () => {
        const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
        if (!Rec) { customStatus.textContent = 'Voice input not supported — type your craft name!'; return; }
        const r = new Rec();
        r.lang = langKey === 'tamil' ? 'ta-IN' : 'en-IN';
        r.continuous = false;
        r.interimResults = false;
        customStatus.textContent = '🎤 Listening chellam... say what you want to make!';
        r.onresult = (ev) => {
          const heard = (ev.results?.[0]?.[0]?.transcript || '').trim();
          if (heard) { customInp.value = heard; customStatus.textContent = `Heard: "${heard}" — tap Guide Me!`; }
        };
        r.onerror = () => { customStatus.textContent = 'Could not hear clearly — try typing!'; };
        try { r.start(); } catch (_) {}
      });
    }
    if (customGo && customInp) {
      customGo.addEventListener('click', async () => {
        const wanted = customInp.value.trim();
        if (!wanted) { customStatus.textContent = 'Type or say an item first!'; return; }
        customGo.disabled = true;
        customStatus.textContent = '✨ Kutti Eco is making your safe step-by-step guide...';
        try {
          const res = await fetch(`${apiBase()}/api/diy/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item: wanted, kidsMode: true, lang: langKey, level: prog.level || 1 })
          });
          const data = await res.json().catch(() => ({}));
          const bp = data && data.blueprint;
          if (!res.ok || !bp || !Array.isArray(bp.steps) || !bp.steps.length) {
            customStatus.textContent = (data && data.error) || 'Could not create guide right now. Try a preset craft!';
            customGo.disabled = false;
            return;
          }
          customCraftObj = {
            id: '__custom__',
            isCustom: true,
            lv: Math.min(5, Math.max(1, prog.level || 1)),
            icon: bp.icon || '✨',
            sticker: '✨ Custom Maker Star',
            materials: bp.materials || [],
            safetyWarning: bp.safetyWarning || '',
            title: { en: bp.title, tanglish: bp.title, tamil: bp.title },
            steps: bp.steps.map((st) => ({
              txt: { en: st.text, tanglish: st.text, tamil: st.text },
              check: { en: st.check, tanglish: st.check, tamil: st.check },
              needParent: Boolean(st.needParent),
              visualCue: st.visualCue || '✨'
            }))
          };
          activeCraftId = '__custom__';
          activeCraftStep = 0;
          if (data.blocked && bp.safetyWarning) speak(bp.safetyWarning);
          else speak(bp.steps[0].text);
          renderShell();
        } catch (_) {
          customStatus.textContent = 'Internet slow — try again or pick a preset craft!';
          customGo.disabled = false;
        }
      });
    }
    body.querySelectorAll('[data-craft-go]').forEach((b) => {
      b.addEventListener('click', () => {
        const c = CRAFTS.find((x) => x.id === b.dataset.craftGo);
        if (!c) return;
        if (b.dataset.craftLocked === '1') {
          speak(langKey === 'tamil'
            ? `லெவல் ${c.lv} அன்லாக் பண்ண அம்மா அல்லது அப்பாவை கூப்பிடுங்கள்!`
            : `Level ${c.lv} unlocks with the Family Pass! Ask Mom or Dad chellam!`);
          askParentPin('Parent PIN to Unlock Lv.6–Lv.10', startParentCheckout);
          return;
        }
        activeCraftId = c.id;
        activeCraftStep = 0;
        speak(c.steps[0].txt[langKey] || c.steps[0].txt.en);
        renderShell();
      });
    });
  }
  function trBlockedCheck() {
    try { return getTrialState().status === 'ACTIVE_PAID'; } catch (_) { return false; }
  }

  function renderTreeTab(body, prog) {
    const langKey = (getProfile() && getProfile().lang) || 'tanglish';
    const tree = TREES.find((t) => t.id === prog.treeType) || TREES[0];
    const stage = prog.treeDays >= 14 ? { ico: '🌳', lbl: 'Happy Big Tree!' }
      : prog.treeDays >= 7 ? { ico: '🪴', lbl: 'Growing Plant!' }
      : prog.treeDays >= 2 ? { ico: '🌱', lbl: 'Cute Sprout!' }
      : { ico: '🌰', lbl: 'Little Seed!' };
    const checkedToday = prog.lastTreeDay === todayStr();

    body.innerHTML = `
      <div class="sgk-card">
        <h3 style="margin:0 0 8px">🌳 My First Eco Tree Project</h3>
        <div class="sgk-tree-stage">
          <div class="sgk-tree-big">${stage.ico}</div>
          <strong>${esc(tree.name)} — ${stage.lbl}</strong>
          <div style="font-size:.82rem;color:#065f46;margin-top:4px">${prog.treeDays} Care Days • ${prog.leafCount} Leaves</div>
          <p style="font-size:.8rem;color:#334155;margin:8px 0 0">💡 ${esc(tree.fact[langKey] || tree.fact.en)}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          ${TREES.map((t) => `<button class="sgk-btn sm ${t.id === prog.treeType ? 'yellow' : 'gray'}" data-tree-pick="${t.id}" type="button">${t.icon} ${esc(t.name)}</button>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
          <button id="sgkTreeCheckBtn" class="sgk-btn" type="button" ${checkedToday ? 'disabled style="opacity:.6"' : ''}>${checkedToday ? '✅ Cared Today!' : '💧 Water + Sun Check'}</button>
          <button id="sgkLeafPlusBtn" class="sgk-btn blue" type="button">🍃 +1 New Leaf</button>
        </div>
        <div style="background:#fef3c7;border-radius:14px;padding:9px;font-size:.76rem;color:#92400e">
          <strong>📸 Optional Local-Only Plant Photo:</strong> Take a photo of your <em>plant only</em> (NO child face, NO GPS, never uploaded online!).
          <div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <label class="sgk-btn sm yellow" style="cursor:pointer">📷 Save Plant Photo<input id="sgkTreePhotoInp" type="file" accept="image/jpeg,image/png,image/webp" hidden /></label>
            <span id="sgkTreePhotoMsg"></span>
          </div>
          ${prog.treePhoto ? `<img src="${prog.treePhoto}" alt="My plant" style="width:100%;max-height:180px;object-fit:cover;border-radius:12px;margin-top:8px" />` : ''}
        </div>
      </div>
    `;
    body.querySelectorAll('[data-tree-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        prog.treeType = b.dataset.treePick;
        saveProgress(prog);
        const t = TREES.find((x) => x.id === prog.treeType);
        if (t) speak(t.fact[langKey] || t.fact.en);
        renderShell();
      });
    });
    const cb = body.querySelector('#sgkTreeCheckBtn');
    if (cb && !checkedToday) {
      cb.addEventListener('click', () => {
        askParentHere('Did you water the plant and check sunlight safely with a parent?', () => {
          prog.treeDays += 1;
          prog.lastTreeDay = todayStr();
          prog.stars += 1;
          addSticker(prog, '🌱 Plant Helper');
          saveProgress(prog);
          speak(`Super! Day ${prog.treeDays} tree care done! You earned a Plant Helper star!`);
          renderShell();
        });
      });
    }
    body.querySelector('#sgkLeafPlusBtn').addEventListener('click', () => {
      prog.leafCount += 1;
      saveProgress(prog);
      speak(`Wow! ${prog.leafCount} green leaves! Your plant loves you!`);
      renderShell();
    });
    body.querySelector('#sgkTreePhotoInp').addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      const msg = body.querySelector('#sgkTreePhotoMsg');
      if (!f) return;
      if (window.SG_SENTINEL && typeof window.SG_SENTINEL.scanFile === 'function') {
        const chk = window.SG_SENTINEL.scanFile(f);
        if (!chk.safe) { msg.textContent = chk.reason || 'Unsafe file blocked.'; return; }
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 5 * 1024 * 1024) {
        msg.textContent = 'Only JPG/PNG/WEBP under 5MB allowed.';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        prog.treePhoto = String(reader.result || '');
        saveProgress(prog);
        speak('Nice plant photo saved privately on this phone!');
        renderShell();
      };
      reader.readAsDataURL(f);
    });
  }

  function renderPetTab(body, prog) {
    const langKey = (getProfile() && getProfile().lang) || 'tanglish';
    const pet = PET_BUDDIES.find((p) => p.id === prog.petType) || PET_BUDDIES[0];
    body.innerHTML = `
      <div class="sgk-card">
        <div style="text-align:center">
          <div style="font-size:3rem">${pet.icon}</div>
          <h3 style="margin:2px 0">Be Kind to Animals — ${esc(pet.name)}</h3>
          <p style="font-size:.76rem;color:#b45309;background:#fef3c7;border-radius:12px;padding:6px 10px;margin:6px 0 10px">
            🛑 <strong>Safety Rule:</strong> Never go near unknown or angry stray animals alone — always call Mom or Dad! (Education only — zero live pet trading.)
          </p>
          <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:10px">
            ${PET_BUDDIES.map((p) => `<button class="sgk-btn sm ${p.id === prog.petType ? 'yellow' : 'gray'}" data-pet-pick="${p.id}" type="button">${p.icon} ${esc(p.name)}</button>`).join('')}
          </div>
        </div>
        ${window.SG_KIDS_LIVE ? window.SG_KIDS_LIVE.getDoDontCardHtml(langKey) : ''}
        <h4 style="margin:8px 0 6px;font-size:.9rem">Kindness Missions</h4>
        ${PET_MISSIONS.map((ms) => {
          const done = prog.petMissions.includes(ms.id);
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px;border:1px solid ${done ? '#86efac' : '#e2e8f0'};border-radius:12px;margin-bottom:6px;background:${done ? '#f0fdf4' : '#fff'}">
            <span style="font-size:.82rem">${ms.icon} ${esc(ms.label[langKey] || ms.label.en)}</span>
            <button class="sgk-btn sm ${done ? 'gray' : ''}" data-pet-ms="${ms.id}" type="button" ${done ? 'disabled' : ''}>${done ? '✅' : 'Done'}</button>
          </div>`;
        }).join('')}
      </div>

      <div class="sgk-card">
        <h4 style="margin:0 0 8px;font-size:.92rem">🎮 True or False? Animal Safety Quiz</h4>
        ${PET_QUIZ.map((qz, idx) => {
          const solved = prog.quizDone.includes(idx);
          const attempt = quizFeedback[idx] || null;
          const yesLbl = langKey === 'tamil' ? '✅ ஆம் (Yes)' : (langKey === 'tanglish' ? '✅ Aama (Yes)' : '✅ Yes / True');
          const noLbl = langKey === 'tamil' ? '❌ இல்லை (No)' : (langKey === 'tanglish' ? '❌ Illa (No)' : '❌ No / False');
          const ansTag = qz.ans
            ? (langKey === 'tamil' ? 'ஆம் ✅' : 'YES ✅')
            : (langKey === 'tamil' ? 'இல்லை ❌' : 'NO ❌');
          const rightHead = langKey === 'tamil'
            ? `🎉 சரியான பதில்! (${ansTag})`
            : (langKey === 'tanglish' ? `🎉 Correct answer! (${ansTag})` : `🎉 Correct! Answer: ${ansTag}`);
          const wrongHead = attempt && !attempt.correct
            ? (langKey === 'tamil'
                ? `💡 இது சரியில்லை (நீங்கள் ${attempt.picked ? 'ஆம்' : 'இல்லை'} தேர்ந்தெடுத்தீர்கள்) — மீண்டும் யோசித்து முயற்சி செய்!`
                : (langKey === 'tanglish'
                    ? `💡 Nice try chellam! Neenga ${attempt.picked ? 'Aama (Yes)' : 'Illa (No)'} click panneenga — innoru thadava try pannu!`
                    : `💡 Oops! You picked ${attempt.picked ? 'Yes' : 'No'} — try the other answer!`))
            : '';
          return `<div style="padding:9px;border:2px solid ${solved ? '#34d399' : (attempt && !attempt.correct ? '#f59e0b' : '#e2e8f0')};border-radius:12px;margin-bottom:8px;background:${solved ? '#f0fdf4' : (attempt && !attempt.correct ? '#fffbeb' : '#f8fafc')}">
            <div style="font-size:.84rem;font-weight:700">${idx + 1}. ${esc(qz.q[langKey] || qz.q.en)}</div>
            ${solved ? `
              <div style="font-size:.76rem;color:#047857;font-weight:700;margin-top:5px">${esc(rightHead)}</div>
              <div style="font-size:.75rem;color:#065f46;margin-top:2px">${esc(qz.why[langKey] || qz.why.en)}</div>
            ` : `
              ${wrongHead ? `<div style="font-size:.75rem;color:#b45309;font-weight:700;margin-top:5px">${esc(wrongHead)}</div>` : ''}
              <div class="sgk-quiz-opt">
                <button class="sgk-btn sm" data-qz="${idx}" data-ans="true" type="button">${yesLbl}</button>
                <button class="sgk-btn sm red" data-qz="${idx}" data-ans="false" type="button">${noLbl}</button>
              </div>
            `}
          </div>`;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('[data-pet-pick]').forEach((b) => {
      b.addEventListener('click', () => { prog.petType = b.dataset.petPick; saveProgress(prog); renderShell(); });
    });
    body.querySelectorAll('[data-pet-ms]').forEach((b) => {
      b.addEventListener('click', () => {
        const ms = PET_MISSIONS.find((x) => x.id === b.dataset.petMs);
        if (!ms) return;
        const finish = () => {
          if (!prog.petMissions.includes(ms.id)) {
            prog.petMissions.push(ms.id);
            prog.stars += 1;
            addSticker(prog, '🐾 Kind Heart');
            saveProgress(prog);
            speak(langKey === 'tamil' ? 'அருமை செல்லம்! உனக்கு ஒரு கருணை நட்சத்திரம் கிடைத்தது!' : 'Aww! Romba kind chellam! You earned a Kind Heart star!');
            renderShell();
          }
        };
        if (ms.needParent) askParentHere('Please confirm Mom or Dad was with you for this animal kindness step!', finish);
        else finish();
      });
    });
    body.querySelectorAll('[data-qz]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.qz);
        const ans = b.dataset.ans === 'true';
        const qz = PET_QUIZ[idx];
        if (!qz) return;
        if (ans === qz.ans) {
          quizFeedback[idx] = { picked: ans, correct: true };
          if (!prog.quizDone.includes(idx)) { prog.quizDone.push(idx); prog.stars += 1; }
          if (prog.quizDone.length >= 3) addSticker(prog, '🐦 Bird Friend');
          saveProgress(prog);
          const sayOk = langKey === 'tamil'
            ? `சரியான பதில்! ${qz.why.tamil}`
            : (langKey === 'tanglish' ? `Super correct! ${qz.why.tanglish}` : `Yay, correct! ${qz.why.en}`);
          speak(sayOk);
          renderShell();
        } else {
          quizFeedback[idx] = { picked: ans, correct: false };
          const sayNo = langKey === 'tamil'
            ? `அது சரியில்லை செல்லம்! ${ans ? 'ஆம்' : 'இல்லை'} இல்லை, இன்னொரு பதிலை முயற்சி செய்!`
            : (langKey === 'tanglish'
                ? `Oops, adhu illa chellam! ${ans ? 'Aama' : 'Illa'} illa, innoru button click panni try pannu!`
                : `Oops, not ${ans ? 'Yes' : 'No'}! Try the other button, sweetie!`);
          speak(sayNo);
          renderShell();
        }
      });
    });
  }

  function renderProjectTab(body, prog) {
    const prof = getProfile() || { nickname: 'Eco Kid', avatar: '🐼' };
    body.innerHTML = `
      <div class="sgk-card" style="text-align:center">
        <h3 style="margin:0 0 6px">📓 ${esc(prof.nickname)}'s Eco School Project</h3>
        <p style="font-size:.82rem;color:#475569;margin:0 0 10px">Always FREE to view &amp; print — even after the 30-day trial!</p>
        <div class="sgk-grid" style="margin-bottom:12px">
          <div style="background:#f0fdf4;border-radius:14px;padding:10px"><strong>🎨 Crafts</strong><br/>${prog.craftsDone.length} / ${CRAFTS.length}</div>
          <div style="background:#eff6ff;border-radius:14px;padding:10px"><strong>🌳 Tree Care</strong><br/>${prog.treeDays} days • ${prog.leafCount} leaves</div>
          <div style="background:#fef3c7;border-radius:14px;padding:10px"><strong>🐾 Kindness</strong><br/>${prog.petMissions.length}/${PET_MISSIONS.length} missions</div>
          <div style="background:#fce7f3;border-radius:14px;padding:10px"><strong>⭐ Stars</strong><br/>${prog.stars} Stars</div>
        </div>
        <div style="text-align:left;margin-bottom:12px">
          <strong style="font-size:.86rem">🏅 My Sticker Book (${prog.stickers.length})</strong>
          <div class="sgk-stickers">${prog.stickers.length ? prog.stickers.map((s) => `<span class="sgk-sticker">${esc(s)}</span>`).join('') : '<span style="font-size:.8rem;color:#64748b">Complete a craft, tree check, or quiz to win stickers!</span>'}</div>
        </div>
        <button id="sgkDownloadCertBtn" class="sgk-btn yellow" type="button" style="width:100%">📄 Download My School Project Card (PNG)</button>
        <p style="font-size:.7rem;color:#64748b;margin:6px 0 0">Zero personal data — only your nickname &amp; cartoon avatar appear on the card.</p>
      </div>
    `;
    body.querySelector('#sgkDownloadCertBtn').addEventListener('click', downloadSchoolCertificate);
  }

  // ---------- Enter / Exit ----------
  function enterKidsMode() {
    document.body.classList.add('kids-mode-active');
    const prof = getProfile();
    const L = LANGS[(prof && prof.lang) || 'tanglish'] || LANGS.tanglish;
    renderShell();
    if (getTimer().leftSec <= 0) {
      showTimeUpOverlay();
    } else {
      speak(L.welcome((prof && prof.nickname) || 'Friend'));
      startTimer();
    }
    syncServerTrial().then((d) => {
      if (d && document.body.classList.contains('kids-mode-active')) {
        renderShell();
        if (getTimer().leftSec <= 0) showTimeUpOverlay();
      }
    });
  }

  function exitKidsMode() {
    if (timerTick) { clearInterval(timerTick); timerTick = null; }
    if (window.SG_KIDS_LIVE && typeof window.SG_KIDS_LIVE.closeStudio === 'function') {
      try { window.SG_KIDS_LIVE.closeStudio(); } catch (_) {}
    }
    if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (_) {}
    document.body.classList.remove('kids-mode-active');
    const sh = document.getElementById('sgKidsShell');
    if (sh) sh.remove();
  }

  // ---------- Login Gate 2-Card Picker ----------
  function mountLoginPicker() {
    if (typeof document === 'undefined') return;
    const card = document.querySelector('#loginGateScreen .gate-auth-card');
    if (!card || card.querySelector('.sgk-login-picker')) return;
    const cfg = getConfig();
    if (!cfg.enabled) return;
    injectStyles();
    const picker = document.createElement('div');
    picker.className = 'sgk-login-picker';
    picker.innerHTML = `
      <button type="button" class="sgk-pick-card active" id="sgkPickAdultBtn">
        <span style="font-size:1.35rem">🛠️</span>
        <strong>Eco Maker (13+)</strong>
        <small>Full app &amp; Market</small>
      </button>
      <button type="button" class="sgk-pick-card kids" id="sgkPickKidsBtn">
        <span style="font-size:1.35rem">🧒</span>
        <strong>Kids Eco Zone</strong>
        <small>${cfg.trialDays} Days Free • Safe</small>
      </button>
    `;
    const head = card.querySelector('.gate-auth-head');
    if (head && head.nextSibling) card.insertBefore(picker, head.nextSibling);
    else card.prepend(picker);

    picker.querySelector('#sgkPickKidsBtn').addEventListener('click', () => {
      if (getProfile()) enterKidsMode();
      else openSetupModal();
    });
  }

  // ---------- Developer Console Panel (#panel-controls) ----------
  function mountDevPanel() {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('panel-controls');
    if (!panel || document.getElementById('sgkDevCard')) return;
    const cfg = getConfig();
    const card = document.createElement('div');
    card.id = 'sgkDevCard';
    card.className = 'section-card';
    card.innerHTML = `
      <div class="section-head">
        <div>
          <h2>🧒 Kids Eco Zone &amp; 30-Day Trial Pricing (Developer Controlled)</h2>
          <p>First <strong>N free days</strong> (default 30), then Parent-PIN paid pass at your exact ₹ price. Live syncs via Render backend.</p>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px">
        <label style="font-size:.76rem;color:var(--muted)">Kids Mode
          <select id="sgkDevEnabled" class="dev-input" style="margin:4px 0 0">
            <option value="true" ${cfg.enabled ? 'selected' : ''}>ON (Visible on Login)</option>
            <option value="false" ${!cfg.enabled ? 'selected' : ''}>OFF (Hidden)</option>
          </select>
        </label>
        <label style="font-size:.76rem;color:var(--muted)">Free Trial Days
          <input id="sgkDevTrialDays" class="dev-input" type="number" min="1" max="365" value="${cfg.trialDays}" style="margin:4px 0 0" />
        </label>
        <label style="font-size:.76rem;color:var(--muted)">Amount After Trial (₹)
          <input id="sgkDevAmount" class="dev-input" type="number" min="1" max="9999" step="0.01" value="${cfg.planAmountInr}" style="margin:4px 0 0" />
        </label>
        <label style="font-size:.76rem;color:var(--muted)">Billing Cycle
          <select id="sgkDevCycle" class="dev-input" style="margin:4px 0 0">
            <option value="monthly" ${cfg.billingCycle === 'monthly' ? 'selected' : ''}>Monthly</option>
            <option value="yearly" ${cfg.billingCycle === 'yearly' ? 'selected' : ''}>Yearly</option>
            <option value="onetime" ${cfg.billingCycle === 'onetime' ? 'selected' : ''}>One-Time Lifetime</option>
          </select>
        </label>
        <label style="font-size:.76rem;color:var(--muted)">Plan Label
          <input id="sgkDevLabel" class="dev-input" type="text" maxlength="60" value="${esc(cfg.planLabel)}" style="margin:4px 0 0" />
        </label>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center">
        <button id="sgkDevSaveBtn" class="btn btn-primary btn-sm" type="button">💾 Save &amp; Sync Kids Config</button>
        <button id="sgkDevLoadFamsBtn" class="btn btn-sm" type="button">🔄 Refresh Families</button>
        <span id="sgkDevMsg" style="font-size:.78rem;color:#9ff0bf;font-weight:700"></span>
      </div>
      <div id="sgkDevFamiliesWrap" style="margin-top:12px"></div>
    `;
    panel.prepend(card);

    const getDevPin = () => {
      try {
        return sessionStorage.getItem('sg_dev_pin') || sessionStorage.getItem('scrapgenius_dev_pin') || prompt('Enter Developer PIN to sync live:') || '';
      } catch (_) { return ''; }
    };
    const msg = card.querySelector('#sgkDevMsg');

    card.querySelector('#sgkDevSaveBtn').addEventListener('click', async () => {
      const next = {
        enabled: card.querySelector('#sgkDevEnabled').value === 'true',
        trialDays: Math.max(1, Math.min(365, Math.round(Number(card.querySelector('#sgkDevTrialDays').value || 30)))),
        planAmountInr: Math.max(1, Math.min(9999, Math.round(Number(card.querySelector('#sgkDevAmount').value || 49) * 100) / 100)),
        billingCycle: card.querySelector('#sgkDevCycle').value || 'monthly',
        planLabel: (card.querySelector('#sgkDevLabel').value || 'Kids Eco Buddy Family Pass').trim().slice(0, 60)
      };
      saveJson(CONFIG_KEY, next);
      msg.textContent = 'Saved locally. Syncing live...';
      try {
        const res = await fetch(`${apiBase()}/api/dev/kids/config`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': getDevPin() },
          body: JSON.stringify(next)
        });
        const data = await res.json().catch(() => ({}));
        msg.textContent = res.ok && data.ok
          ? `✅ Live: ${next.enabled ? 'ON' : 'OFF'} • ${next.trialDays}d Free • ₹${next.planAmountInr}/${next.billingCycle}`
          : `⚠️ Local saved (server: ${data.error || res.status})`;
      } catch (_) {
        msg.textContent = '⚠️ Local saved (backend offline).';
      }
    });

    card.querySelector('#sgkDevLoadFamsBtn').addEventListener('click', async () => {
      const wrap = card.querySelector('#sgkDevFamiliesWrap');
      wrap.innerHTML = '<small style="color:var(--muted)">Loading families...</small>';
      try {
        const pin = getDevPin();
        const res = await fetch(`${apiBase()}/api/dev/kids/families`, { headers: { 'X-Dev-Pin': pin } });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) { wrap.innerHTML = `<small style="color:#fca5a5">${esc(data.error || 'Could not load families')}</small>`; return; }
        const rows = data.families || [];
        if (!rows.length) { wrap.innerHTML = '<small style="color:var(--muted)">No Kids Zone families started yet.</small>'; return; }
        wrap.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Family ID</th><th>Nickname</th><th>Status</th><th>Days Left</th><th>Override</th></tr></thead><tbody>${rows.map((f) => `
          <tr>
            <td><code>${esc(f.familyId)}</code></td>
            <td>${esc(f.nickname)}</td>
            <td>${esc(f.status)}</td>
            <td>${f.daysLeft > 900 ? '∞' : f.daysLeft}</td>
            <td style="display:flex;gap:4px;flex-wrap:wrap">
              <button class="btn btn-sm" data-ko="${esc(f.familyId)}" data-ka="EXTEND_7" type="button">+7d</button>
              <button class="btn btn-sm" data-ko="${esc(f.familyId)}" data-ka="EXTEND_30" type="button">+30d</button>
              <button class="btn btn-primary btn-sm" data-ko="${esc(f.familyId)}" data-ka="UNLOCK_PAID" type="button">Unlock</button>
              <button class="btn btn-danger btn-sm" data-ko="${esc(f.familyId)}" data-ka="EXPIRE_NOW" type="button">Expire</button>
            </td>
          </tr>`).join('')}</tbody></table></div>`;
        wrap.querySelectorAll('[data-ko]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            await fetch(`${apiBase()}/api/dev/kids/override`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
              body: JSON.stringify({ familyId: btn.dataset.ko, action: btn.dataset.ka })
            });
            card.querySelector('#sgkDevLoadFamsBtn').click();
          });
        });
      } catch (_) {
        wrap.innerHTML = '<small style="color:#fca5a5">Backend offline.</small>';
      }
    });
  }

  // ---------- Auto-Boot ----------
  function init() {
    if (typeof document === 'undefined') return;
    mountLoginPicker();
    mountDevPanel();
    // Refresh public Kids config quietly in background
    if (typeof fetch === 'function') {
      fetch(`${apiBase()}/api/kids/config`)
        .then((r) => r.json())
        .then((d) => { if (d && d.ok && d.config) saveJson(CONFIG_KEY, d.config); })
        .catch(() => {});
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  return {
    DEFAULT_CONFIG,
    CRAFTS,
    TREES,
    PET_BUDDIES,
    PET_MISSIONS,
    PET_QUIZ,
    hashPin,
    getConfig,
    getProfile,
    getProgress,
    getTrialState,
    isTrialBlocked,
    getFamilyId,
    enterKidsMode,
    exitKidsMode,
    openSetupModal,
    openParentCorner,
    askParentPin,
    mountLoginPicker,
    mountDevPanel
  };
})();
