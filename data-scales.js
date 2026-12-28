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
