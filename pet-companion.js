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

  window.SG_PET = {
    STARTER_PETS,
    RARE_PETS,
    STAGES,
    getCatalog,
    getStage,
    selectPet,
    recordKindnessCheckIn,
    getSummary
  };
})();
