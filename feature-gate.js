/* ScrapGenius — Centralized Level & Subscription Feature Gate (v115)
 * Rules (Developer-editable in 💰 Pricing Hub):
 *   - User Mode (13+): Advanced options FREE on Lv.1–Lv.3; Subscription required on Lv.4+
 *   - Kids Mode: Advanced options FREE on Lv.1–Lv.5 (and within 30-day trial by default: 'both');
 *     Family Pass (Parent PIN) required on Lv.6+ (or Day 31+)
 */
window.SG_GATE = (function () {
  'use strict';

  const KEY = 'sg_feature_gate_v1';
  const DEFAULTS = {
    userFreeAdvLv: 3,   // Lv.1..3 free preview for 13+ users
    kidsFreeAdvLv: 5,   // Lv.1..5 free preview for Kids Mode (out of 10 levels)
    kidsLockMode: 'both' // 'both' (30d OR Lv.5) | 'level' (Lv.5 only) | 'days' (30d only)
  };

  function safeParse(raw, fb) {
    try { return raw ? JSON.parse(raw) : fb; } catch (_) { return fb; }
  }

  function getRules() {
    const saved = safeParse(localStorage.getItem(KEY), {});
    const mode = ['both', 'level', 'days'].includes(saved.kidsLockMode) ? saved.kidsLockMode : DEFAULTS.kidsLockMode;
    return {
      userFreeAdvLv: Math.max(1, Math.min(25, Math.round(Number(saved.userFreeAdvLv || DEFAULTS.userFreeAdvLv)))),
      kidsFreeAdvLv: Math.max(1, Math.min(10, Math.round(Number(saved.kidsFreeAdvLv || DEFAULTS.kidsFreeAdvLv)))),
      kidsLockMode: mode
    };
  }

  function saveRules(patch) {
    const curr = getRules();
    const next = {
      userFreeAdvLv: Math.max(1, Math.min(25, Math.round(Number(patch && patch.userFreeAdvLv !== undefined ? patch.userFreeAdvLv : curr.userFreeAdvLv)))),
      kidsFreeAdvLv: Math.max(1, Math.min(10, Math.round(Number(patch && patch.kidsFreeAdvLv !== undefined ? patch.kidsFreeAdvLv : curr.kidsFreeAdvLv)))),
      kidsLockMode: ['both', 'level', 'days'].includes(patch && patch.kidsLockMode) ? patch.kidsLockMode : curr.kidsLockMode
    };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  function getUserLevel() {
    try {
      if (window.SG_GAME && typeof window.SG_GAME.getScoreLevelInfo === 'function') {
        const info = window.SG_GAME.getScoreLevelInfo();
        if (info && Number.isFinite(Number(info.level))) return Number(info.level);
      }
      const raw = safeParse(localStorage.getItem('scrapgenius_game_v2'), null);
      const xp = Number(raw && raw.xp || 0);
      if (xp <= 0) return 1;
      return Math.max(1, Math.floor(Math.sqrt(xp / 40)) + 1);
    } catch (_) {
      return 1;
    }
  }

  function isUserPaid(minTier = 1) {
    try {
      if (window.SG_BILLING && typeof window.SG_BILLING.getCurrentSub === 'function') {
        const sub = window.SG_BILLING.getCurrentSub();
        if (sub && sub.plan && Number(sub.plan.maxTier || 0) >= minTier && sub.planId !== 'beginner_free') {
          return true;
        }
      }
    } catch (_) {}
    return false;
  }

  function canUseUserAdvanced(featureName = 'advanced', minPlanTier = 1) {
    const rules = getRules();
    const lv = getUserLevel();
    if (isUserPaid(minPlanTier)) {
      return { allowed: true, paid: true, isPreview: false, level: lv, maxFreeLv: rules.userFreeAdvLv, feature: featureName };
    }
    if (lv <= rules.userFreeAdvLv) {
      return { allowed: true, paid: false, isPreview: true, level: lv, maxFreeLv: rules.userFreeAdvLv, feature: featureName };
    }
    return {
      allowed: false,
      paid: false,
      isPreview: false,
      level: lv,
      maxFreeLv: rules.userFreeAdvLv,
      needsPlan: minPlanTier >= 2 ? 'master' : 'pro',
      feature: featureName,
      reason: `Free advanced preview ended at Lv.${rules.userFreeAdvLv}. Upgrade to ${minPlanTier >= 2 ? 'Master & Seller' : 'Pro Maker'} to keep ${featureName} ON!`
    };
  }

  function canUseKidsAdvanced(targetLevel = 1) {
    const rules = getRules();
    const lv = Math.max(1, Math.min(10, Number(targetLevel || 1)));
    let trial = { status: 'TRIAL', daysLeft: 30 };
    try {
      if (window.SG_KIDS && typeof window.SG_KIDS.getTrialState === 'function') {
        trial = window.SG_KIDS.getTrialState();
      }
    } catch (_) {}
    if (trial.status === 'DISABLED') {
      return { allowed: false, paid: false, isPreview: false, maxFreeLv: rules.kidsFreeAdvLv, lockMode: rules.kidsLockMode, reason: 'Kids Mode is temporarily paused by Developer.' };
    }
    if (trial.status === 'ACTIVE_PAID') {
      return { allowed: true, paid: true, isPreview: false, maxFreeLv: rules.kidsFreeAdvLv, lockMode: rules.kidsLockMode };
    }
    const levelOk = lv <= rules.kidsFreeAdvLv;
    const daysOk = trial.status !== 'EXPIRED';
    const ok = rules.kidsLockMode === 'level'
      ? levelOk
      : (rules.kidsLockMode === 'days' ? daysOk : (levelOk && daysOk));
    if (ok) {
      return { allowed: true, paid: false, isPreview: true, maxFreeLv: rules.kidsFreeAdvLv, lockMode: rules.kidsLockMode, daysLeft: trial.daysLeft };
    }
    const reason = !daysOk
      ? 'Free trial days ended! Ask Mom or Dad to unlock the Family Pass.'
      : `Free Kids preview is Lv.1–Lv.${rules.kidsFreeAdvLv}! Ask Mom or Dad to unlock Lv.${lv}–Lv.10 with the Family Pass.`;
    return { allowed: false, paid: false, isPreview: false, maxFreeLv: rules.kidsFreeAdvLv, lockMode: rules.kidsLockMode, daysLeft: trial.daysLeft, reason };
  }

  return {
    DEFAULTS,
    getRules,
    saveRules,
    getUserLevel,
    isUserPaid,
    canUseUserAdvanced,
    canUseKidsAdvanced
  };
})();
