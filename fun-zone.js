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
