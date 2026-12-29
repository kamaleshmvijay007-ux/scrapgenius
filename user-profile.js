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
