// ScrapGenius — Standalone Developer Console Controller (v120 Server-Verified PIN)
(function () {
  const SESSION_KEY = 'sg_dev_unlocked_v1';
  const PIN_SESSION_KEY = 'sg_dev_pin';
  const API_BASE = (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  const MON = window.SG_MONITOR;
  const $ = (id) => document.getElementById(id);

  let currentCat = 'ALL';
  let userQuery = '';

  function showToast(msg) {
    const el = $('devToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function unlock() {
    sessionStorage.setItem(SESSION_KEY, '1');
    $('devGate').hidden = true;
    $('devShell').hidden = false;
    MON.runFullScan();
    renderAll();
  }

  function lock() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(PIN_SESSION_KEY);
    $('devShell').hidden = true;
    $('devGate').hidden = false;
    if ($('devPinInput')) $('devPinInput').value = '';
  }

  function renderKpis(snap, mon) {
    $('devKpiGrid').innerHTML = `
      <div class="kpi-card"><span>Registered Users</span><strong>${Math.max(1, snap.users.length)}</strong></div>
      <div class="kpi-card amber"><span>Pending AI Approvals</span><strong>${mon.pendingCount}</strong></div>
      <div class="kpi-card blue"><span>Eco Accountability</span><strong>${snap.acctScore}/100</strong></div>
      <div class="kpi-card"><span>Est. Monthly Rev</span><strong>₹${snap.estMrrInr}</strong></div>
      <div class="kpi-card red"><span>Security / Dup Flags</span><strong>${snap.securityEvents.length + snap.dupBlocked}</strong></div>
      <div class="kpi-card"><span>Current Score / Lv</span><strong>${snap.score} (Lv.${snap.level})</strong></div>
    `;
    const badge = $('pendingTabBadge');
    if (mon.pendingCount > 0) {
      badge.textContent = String(mon.pendingCount);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  function renderMonitor(mon) {
    $('lastScanLabel').textContent = mon.lastScanAt
      ? `Last scan: ${new Date(mon.lastScanAt).toLocaleString()} • Total scans: ${mon.totalScans}`
      : 'Not scanned yet';
    if (!mon.proposals.length) {
      $('proposalList').innerHTML = '<div class="empty-msg">All clear! Tap "Run AI Monitor Scan" to check the whole app.</div>';
      return;
    }
    $('proposalList').innerHTML = mon.proposals.map((p) => `
      <article class="proposal-card ${esc(p.status === 'PENDING' ? p.severity : p.status)}">
        <div class="prop-top">
          <div>
            <span class="prop-tag">${esc(p.category)}</span>
            <span class="prop-tag">${esc(p.severity)}</span>
            <span class="prop-tag">${esc(p.status)}</span>
          </div>
          <span style="font-size:0.74rem;color:var(--muted)">Target: ${esc(p.targetUser)}</span>
        </div>
        <div class="prop-title">${esc(p.title)}</div>
        <p class="prop-detail">${esc(p.detail)}</p>
        <p class="prop-rec"><strong>AI Proposal (Permission Required):</strong> ${esc(p.recommendedAction)}</p>
        <div class="prop-actions">
          ${p.status === 'PENDING'
            ? `<button class="btn btn-primary btn-sm" data-decide="APPROVE" data-id="${esc(p.id)}" type="button">✅ Approve Action</button>
               <button class="btn btn-danger btn-sm" data-decide="REJECT" data-id="${esc(p.id)}" type="button">❌ Reject</button>`
            : `<span style="font-size:0.78rem;color:var(--muted)">${p.status === 'APPROVED' ? '✅ Approved' : '❌ Rejected'} • ${p.decidedAt ? new Date(p.decidedAt).toLocaleString() : ''}</span>`
          }
        </div>
      </article>
    `).join('');

    $('proposalList').querySelectorAll('[data-decide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = MON.decideProposal(btn.dataset.id, btn.dataset.decide);
        if (res.ok) {
          showToast(btn.dataset.decide === 'APPROVE'
            ? '✅ Approved by Developer — action logged!'
            : '❌ Rejected by Developer — no action taken.');
          renderAll();
        }
      });
    });
  }

  function renderUsers(snap) {
    const rows = snap.users.length ? snap.users : [{
      name: 'Active Local User',
      email: snap.currentEmail || 'local-device',
      userId: 'SG-LOCAL',
      plan: snap.activePlan || 'free'
    }];
    const filtered = rows.filter((u) => {
      const hay = `${u.name || ''} ${u.email || ''} ${u.userId || ''}`.toLowerCase();
      return !userQuery || hay.includes(userQuery);
    });
    if (!filtered.length) {
      $('usersTableBody').innerHTML = '<tr><td colspan="7" class="empty-msg">No matching users.</td></tr>';
      return;
    }
    $('usersTableBody').innerHTML = filtered.map((u) => {
      const key = (u.email || u.userId || 'local').toLowerCase();
      const frozen = MON.isUserFrozen(key);
      return `<tr>
        <td><strong>${esc(u.name || 'User')}</strong><br><small style="color:var(--muted)">${esc(u.email || '-')}</small></td>
        <td>${esc(u.userId || 'SG-AUTO')}</td>
        <td><span class="prop-tag">${esc((u.plan || snap.activePlan || 'free').toUpperCase())}</span></td>
        <td>Lv.${snap.level} • ${snap.score} pts</td>
        <td><strong>${snap.acctScore}/100</strong></td>
        <td><span class="prop-tag">${frozen ? 'FROZEN' : 'ACTIVE'}</span></td>
        <td>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
            <button class="btn ${frozen ? 'btn-primary' : 'btn-danger'} btn-sm" data-toggle-freeze="${esc(key)}" type="button">${frozen ? 'Unfreeze' : 'Freeze'}</button>
            <button class="btn btn-sm" data-user-dec="${esc(key)}" type="button" title="Decrease 1 level">-1 Lv</button>
            <button class="btn btn-danger btn-sm" data-user-reset="${esc(key)}" type="button" title="Reset this user to Lv.1">Reset</button>
            <select class="dev-input" data-user-plan="${esc(key)}" style="width:auto;margin:0;padding:4px 6px;font-size:0.74rem">
              <option value="free" ${(u.plan || snap.activePlan) === 'free' ? 'selected' : ''}>Free</option>
              <option value="pro" ${(u.plan || snap.activePlan) === 'pro' ? 'selected' : ''}>Pro</option>
              <option value="master" ${(u.plan || snap.activePlan) === 'master' ? 'selected' : ''}>Master</option>
            </select>
          </div>
        </td>
      </tr>`;
    }).join('');

    $('usersTableBody').querySelectorAll('[data-toggle-freeze]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggleFreeze;
        const next = !MON.isUserFrozen(key);
        MON.setUserFrozen(key, next, next ? 'Frozen by Developer' : '');
        if (window.SG_DEV_CTRL) window.SG_DEV_CTRL.logAction(next ? 'USER_FREEZE' : 'USER_UNFREEZE', `${key}`);
        showToast(next ? `🧊 ${key} placed on Developer hold.` : `✅ ${key} restored.`);
        renderAll();
        if (typeof renderControlCenter === 'function') renderControlCenter();
      });
    });
    $('usersTableBody').querySelectorAll('[data-user-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.userDec;
        if (!window.SG_DEV_CTRL) return;
        window.SG_DEV_CTRL.issueUserCommand(key, 'LEVEL_DELTA', -1, 'Individual -1 Level decrease');
        window.SG_DEV_CTRL.applyGlobalCommandIfPending();
        showToast(`⬇️ -1 Level applied for ${key}!`);
        renderAll();
        if (typeof renderControlCenter === 'function') renderControlCenter();
      });
    });
    $('usersTableBody').querySelectorAll('[data-user-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.userReset;
        if (!confirm(`Reset ${key} back to Lv.1 / 0 XP?`)) return;
        if (!window.SG_DEV_CTRL) return;
        window.SG_DEV_CTRL.issueUserCommand(key, 'RESET_USER', 0, 'Individual reset to Lv.1');
        window.SG_DEV_CTRL.applyGlobalCommandIfPending();
        showToast(`♻️ ${key} reset to Lv.1!`);
        renderAll();
        if (typeof renderControlCenter === 'function') renderControlCenter();
      });
    });
    $('usersTableBody').querySelectorAll('[data-user-plan]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const key = sel.dataset.userPlan;
        if (!window.SG_DEV_CTRL) return;
        window.SG_DEV_CTRL.issueUserCommand(key, 'SET_PLAN', sel.value, `Plan switched to ${sel.value.toUpperCase()}`);
        window.SG_DEV_CTRL.applyGlobalCommandIfPending();
        showToast(`💎 ${key} switched to ${sel.value.toUpperCase()}!`);
        renderAll();
        if (typeof renderControlCenter === 'function') renderControlCenter();
      });
    });
  }

  function renderPayments(snap) {
    const ledger = window.SG_PRICING ? window.SG_PRICING.loadLedger() : [];
    const totalVol = ledger.reduce((s, o) => s + Number((o.settlement && o.settlement.buyerTotalInr) || 0), 0);
    const hubPlans = (window.SG_PRICE_HUB && window.SG_PRICE_HUB.getHub) ? window.SG_PRICE_HUB.getHub().plans : { pro: { monthlyInr: 99 }, master: { monthlyInr: 199 } };
    $('paymentsSummaryGrid').innerHTML = `
      <div class="kpi-card"><span>Free Tier (Lv.1–5)</span><strong>${snap.planCounts.free}</strong></div>
      <div class="kpi-card blue"><span>Pro Plan (₹${hubPlans.pro.monthlyInr}/mo)</span><strong>${snap.planCounts.pro}</strong></div>
      <div class="kpi-card amber"><span>Master Plan (₹${hubPlans.master.monthlyInr}/mo)</span><strong>${snap.planCounts.master}</strong></div>
      <div class="kpi-card"><span>Escrow Orders (${ledger.length})</span><strong>₹${totalVol.toFixed(2)}</strong></div>
    `;
    if (!ledger.length) {
      $('ordersTableBody').innerHTML = '<tr><td colspan="4" class="empty-msg">No paid Escrow orders yet.</td></tr>';
      return;
    }
    const opts = ['ESCROW_HOLD', 'DISPATCH_VERIFYING', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'RELEASED', 'CANCELLED'];
    $('ordersTableBody').innerHTML = ledger.slice(0, 25).map((o) => {
      const dispInfo = o.dispatch
        ? `<small style="display:block;color:var(--primary)">${esc(o.dispatch.partner)} • #${esc(o.dispatch.trackingNo)}${o.status === 'DISPATCH_VERIFYING' && window.SG_DELIVERY ? ' (' + esc(window.SG_DELIVERY.formatRemaining(o.dispatch.verifyUntil)) + ')' : ''}</small>`
        : `<small style="display:block;color:var(--amber)">Dispatch proof pending</small>`;
      return `
      <tr>
        <td><strong>${esc(o.title || 'Craft Item')}</strong><br><small style="color:var(--muted)">${esc(o.id)}</small>${dispInfo}</td>
        <td>${esc(o.buyer || 'User')}</td>
        <td><strong>₹${Number((o.settlement && o.settlement.buyerTotalInr) || 0).toFixed(2)}</strong></td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
            <select class="dev-input" data-ord-status="${esc(o.id)}" style="margin:0;padding:4px 6px;font-size:0.74rem;width:auto">
              ${opts.map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" data-ord-approve="${esc(o.id)}" type="button" title="Force Approve & Ship">✓ Ship</button>
            <button class="btn btn-danger btn-sm" data-ord-reject="${esc(o.id)}" type="button" title="Reject & Re-Lock Seller">✕ Re-Lock</button>
          </div>
        </td>
      </tr>`;
    }).join('');

    $('ordersTableBody').querySelectorAll('[data-ord-approve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!window.SG_DELIVERY) return;
        window.SG_DELIVERY.devForceApprove(btn.dataset.ordApprove);
        showToast(`✅ ${btn.dataset.ordApprove} force-approved → SHIPPED!`);
        renderPayments(snap);
      });
    });
    $('ordersTableBody').querySelectorAll('[data-ord-reject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!window.SG_DELIVERY) return;
        window.SG_DELIVERY.devRejectAndRelock(btn.dataset.ordReject, 'Developer rejected dispatch proof');
        showToast(`❌ ${btn.dataset.ordReject} rejected — seller re-locked!`);
        renderPayments(snap);
      });
    });

    $('ordersTableBody').querySelectorAll('[data-ord-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const list = window.SG_PRICING ? window.SG_PRICING.loadLedger() : [];
        const ord = list.find((x) => x.id === sel.dataset.ordStatus);
        if (!ord) return;
        ord.status = sel.value;
        ord.updatedAt = new Date().toISOString();
        try { localStorage.setItem('scrapgenius_payment_ledger_v1', JSON.stringify(list)); } catch (_) {}
        if (window.SG_DEV_CTRL) window.SG_DEV_CTRL.logAction('ORDER_STATUS', `${ord.id} → ${sel.value}`);
        showToast(`📦 ${ord.id} updated to ${sel.value}!`);
        renderPayments(snap);
      });
    });
  }

  function renderCharts(snap) {
    // 1. Score Progress SVG Line Chart (synthesized trajectory ending at real live score)
    const pts = [0.12, 0.28, 0.41, 0.56, 0.72, 0.85, 1].map((f) => Math.round(snap.score * f));
    const maxP = Math.max(100, ...pts);
    const poly = pts.map((v, i) => `${24 + i * 44},${130 - Math.round((v / maxP) * 100)}`).join(' ');
    $('scoreTrendChart').innerHTML = `
      <svg viewBox="0 0 310 155" aria-label="Score trend">
        <line x1="24" y1="130" x2="294" y2="130" stroke="rgba(255,255,255,0.18)" />
        <polyline fill="none" stroke="#2ecc71" stroke-width="3" stroke-linecap="round" points="${poly}" />
        ${pts.map((v, i) => `<circle cx="${24 + i * 44}" cy="${130 - Math.round((v / maxP) * 100)}" r="4" fill="#2ecc71" />`).join('')}
        <text x="24" y="148" fill="#93b3a2" font-size="10">Start</text>
        <text x="255" y="148" fill="#2ecc71" font-size="10" font-weight="700">${snap.score} pts</text>
      </svg>`;

    // 2. Skill Tracks SVG Bar Chart
    const trackNames = ['craft', 'build', 'comedy', 'cleanup', 'genius'];
    const labels = ['Craft', 'Build', 'Fun', 'Clean', 'Genius'];
    const vals = trackNames.map((k) => Math.max(1, Number((snap.skills && snap.skills[k]) || 1)));
    const maxV = Math.max(25, ...vals);
    $('skillsChart').innerHTML = `
      <svg viewBox="0 0 310 155" aria-label="Skill tracks">
        ${vals.map((v, i) => {
          const h = Math.round((v / maxV) * 95);
          const x = 22 + i * 56;
          return `<rect x="${x}" y="${125 - h}" width="34" height="${h}" rx="6" fill="#5dade2" />
                  <text x="${x + 17}" y="${119 - h}" text-anchor="middle" fill="#ecf7f1" font-size="10">${v}</text>
                  <text x="${x + 17}" y="143" text-anchor="middle" fill="#93b3a2" font-size="10">${labels[i]}</text>`;
        }).join('')}
      </svg>`;

    // 3. Eco Activity Breakdown
    const items = [
      { label: 'Scans', val: snap.scansCount, color: '#2ecc71' },
      { label: 'Clean-Ups', val: snap.cleanupCount, color: '#f5b041' },
      { label: 'Market', val: snap.postsCount, color: '#5dade2' },
      { label: 'Trees', val: snap.realTreesCount, color: '#58d68d' },
      { label: 'Dup Block', val: snap.dupBlocked, color: '#e74c3c' }
    ];
    const maxA = Math.max(5, ...items.map((x) => x.val));
    $('activityChart').innerHTML = `
      <svg viewBox="0 0 310 155" aria-label="Activity chart">
        ${items.map((it, i) => {
          const h = Math.max(4, Math.round((it.val / maxA) * 95));
          const x = 18 + i * 56;
          return `<rect x="${x}" y="${125 - h}" width="34" height="${h}" rx="6" fill="${it.color}" />
                  <text x="${x + 17}" y="${119 - h}" text-anchor="middle" fill="#ecf7f1" font-size="10">${it.val}</text>
                  <text x="${x + 17}" y="143" text-anchor="middle" fill="#93b3a2" font-size="9">${it.label}</text>`;
        }).join('')}
      </svg>`;
  }

  function renderAudit(snap) {
    const filtered = snap.auditLog.filter((e) => currentCat === 'ALL' || e.category === currentCat);
    if (!filtered.length) {
      $('devAuditList').innerHTML = '<div class="empty-msg">No audit events in this category yet.</div>';
      return;
    }
    $('devAuditList').innerHTML = filtered.slice(0, 80).map((e) => `
      <div class="audit-row">
        <div class="audit-row-top">
          <div>
            <span class="audit-cat ${esc(e.category)}">${esc(e.category || 'LOG')}</span>
            <strong>${esc(e.action || 'EVENT')}</strong>
          </div>
          <span style="color:var(--muted);font-size:0.74rem">${esc(e.ts ? new Date(e.ts).toLocaleString() : '')}</span>
        </div>
        <div style="color:var(--muted);margin-top:4px">${esc(e.detail || '')} ${e.actor ? `• ${esc(e.actor)}` : ''}</div>
      </div>
    `).join('');
  }

  function renderPaceAndLogs() {
    if (!$('devPaceBox') || !MON.getPaceInfo) return;
    const pace = MON.getPaceInfo();
    const tree = MON.checkTreeSync ? MON.checkTreeSync() : { realCount: 0, monthsTracked: 0, currentDigitalStage: 1, maxDigitalStage: 1, synced: true };
    $('devPaceBox').innerHTML = `
      <div class="kpi-card"><span>Journey Day</span><strong>${pace.elapsedDays} / ${pace.fullJourneyDays}d</strong></div>
      <div class="kpi-card blue"><span>Allowed Max Level</span><strong>Lv.${pace.allowedMaxLevel} / 100</strong></div>
      <div class="kpi-card amber"><span>Daily XP / Held</span><strong>${pace.dailyXp}/${pace.maxDailyXp} (${pace.heldXp} held)</strong></div>
      <div class="kpi-card ${tree.synced ? '' : 'red'}"><span>Tree Sync (Digital/Real)</span><strong>Stage ${tree.currentDigitalStage}/${tree.maxDigitalStage} (${tree.realCount}🌳)</strong></div>
    `;
    const logs = MON.getAiLogs ? MON.getAiLogs() : [];
    $('devAiLogList').innerHTML = logs.length
      ? logs.slice(0, 60).map((l) => `
          <div class="audit-row">
            <div class="audit-row-top">
              <div><span class="audit-cat ${l.type === 'XP_VERIFIED' ? 'ECO' : 'SECURITY'}">${esc(l.type)}</span></div>
              <span style="color:var(--muted);font-size:0.74rem">${esc(l.ts ? new Date(l.ts).toLocaleString() : '')}</span>
            </div>
            <div style="color:var(--text);margin-top:4px">${esc(l.message)}</div>
          </div>
        `).join('')
      : '<div class="empty-msg">No AI pacing logs recorded yet.</div>';
  }

  function renderAll() {
    const snap = MON.collectSnapshot();
    const mon = MON.getStatus();
    renderKpis(snap, mon);
    renderMonitor(mon);
    renderPaceAndLogs();
    renderUsers(snap);
    renderPayments(snap);
    renderCharts(snap);
    renderAudit(snap);
  }

  // Events — Server-Verified Developer PIN (constant-time compare + 5-strike 429 lockout on backend)
  $('devLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pin = ($('devPinInput').value || '').trim();
    const errEl = $('devGateErr');
    if (!pin) { errEl.textContent = 'Enter Developer PIN.'; errEl.hidden = false; return; }
    errEl.hidden = true;
    try {
      const res = await fetch(`${API_BASE}/api/dev/summary`, {
        method: 'GET',
        headers: { 'X-Dev-Pin': pin }
      });
      if (res.ok) {
        sessionStorage.setItem(PIN_SESSION_KEY, pin);
        errEl.hidden = true;
        unlock();
      } else {
        const d = await res.json().catch(() => ({}));
        errEl.textContent = d.error || (res.status === 429 ? 'Too many wrong attempts. Locked for 15 minutes.' : 'Incorrect Developer PIN.');
        errEl.hidden = false;
      }
    } catch (_) {
      errEl.textContent = 'Cannot reach backend right now. Please check internet and retry.';
      errEl.hidden = false;
    }
  });
  $('devLockBtn').addEventListener('click', lock);
  $('devScanBtn').addEventListener('click', () => {
    const res = MON.runFullScan();
    renderAll();
    showToast(`🤖 AI Monitor scan complete! ${res.addedCount} new approval item(s) added.`);
  });
  document.querySelectorAll('.dev-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dev-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.dev-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $('panel-' + btn.dataset.tab).classList.add('active');
    });
  });
  $('userSearchInput').addEventListener('input', (e) => {
    userQuery = (e.target.value || '').trim().toLowerCase();
    renderUsers(MON.collectSnapshot());
  });
  $('devAuditFilters').querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCat = btn.dataset.cat;
      $('devAuditFilters').querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderAudit(MON.collectSnapshot());
    });
  });
  $('devExportCsvBtn').addEventListener('click', () => {
    const snap = MON.collectSnapshot();
    const header = 'timestamp,category,action,actor,detail\n';
    const body = snap.auditLog.map((e) =>
      [e.ts || '', e.category || '', e.action || '', e.actor || '', `"${String(e.detail || '').replace(/"/g, '""')}"`].join(',')
    ).join('\n');
    downloadFile(header + body, 'scrapgenius-audit-report.csv', 'text/csv');
    showToast('⬇️ Audit CSV exported!');
  });
  $('devExportJsonBtn').addEventListener('click', () => {
    const payload = { exportedAt: new Date().toISOString(), snapshot: MON.collectSnapshot(), aiMonitor: MON.getStatus() };
    downloadFile(JSON.stringify(payload, null, 2), 'scrapgenius-developer-report.json', 'application/json');
    showToast('⬇️ Full Developer JSON exported!');
  });

  const PR = window.SG_PRICING;
  function renderPricingRulesEditor() {
    if (!PR || !$('ruleMinPrice')) return;
    const r = PR.getRules();
    $('ruleMinPrice').value = r.minPriceInr.toFixed(2);
    $('ruleBuyerFee').value = r.buyerFeePct;
    $('ruleSellerFee').value = r.sellerFeePct;
    $('ruleBuyerPlat').value = r.buyerPlatformFeeInr.toFixed(2);
    $('ruleSellerPlat').value = r.sellerPlatformFeeInr.toFixed(2);
    $('ruleMaxDisc').value = r.maxAiDiscountPct;
    $('ruleCourierBuf').value = r.courierBufferInr.toFixed(2);
    $('ruleTaxPct').value = r.nonGreenDefaultTaxPct;
    const ex = PR.calculateSettlement({ itemPriceInr: 1000, isGreen: true, courierSize: 'small', paymentMethod: 'upi' });
    $('pricingPreviewText').textContent = `Ex ₹1,000 Green: Buyer ${PR.formatInr(ex.buyerTotalInr)} • Seller ${PR.formatInr(ex.sellerPayoutInr)} • Dev Profit ${PR.formatInr(ex.devProfitInr)} ✅`;
  }
  if ($('savePricingRulesBtn') && PR) {
    $('savePricingRulesBtn').addEventListener('click', () => {
      PR.saveRules({
        minPriceInr: Number($('ruleMinPrice').value || 150),
        buyerFeePct: Number($('ruleBuyerFee').value || 5),
        sellerFeePct: Number($('ruleSellerFee').value || 5),
        buyerPlatformFeeInr: Number($('ruleBuyerPlat').value || 0),
        sellerPlatformFeeInr: Number($('ruleSellerPlat').value || 0),
        maxAiDiscountPct: Number($('ruleMaxDisc').value || 10),
        courierBufferInr: Number($('ruleCourierBuf').value || 0),
        nonGreenDefaultTaxPct: Number($('ruleTaxPct').value || 12)
      });
      renderPricingRulesEditor();
      showToast('💰 Pricing & Profit rules saved (exact paisa)!');
    });
  }
  if ($('resetPricingRulesBtn') && PR) {
    $('resetPricingRulesBtn').addEventListener('click', () => {
      PR.resetRules();
      renderPricingRulesEditor();
      showToast('↺ Pricing rules reset to safe defaults.');
    });
  }

  const PG = window.SG_PAY_GUARD;
  function renderPayGuardian() {
    if (!PG || !$('pgKpiGrid')) return;
    const st = PG.getStats();
    $('pgKpiGrid').innerHTML = `
      <div class="kpi-card"><span>Guarded OK</span><strong>${st.guardedOk}</strong></div>
      <div class="kpi-card red"><span>Tamper / Dup Blocked</span><strong>${st.blockedTamper}</strong></div>
      <div class="kpi-card amber"><span>Auto-Retried</span><strong>${st.autoRetried}</strong></div>
      <div class="kpi-card blue"><span>SAFE_HOLD Queue</span><strong>${st.safeHold}</strong></div>
      <div class="kpi-card ${st.integrity.ok ? '' : 'red'}"><span>Log Integrity</span><strong>${st.integrity.ok ? 'VERIFIED ✅' : 'BROKEN ❌'}</strong></div>
    `;
    const logs = PG.loadAudit();
    $('pgAuditList').innerHTML = logs.length
      ? logs.slice(0, 40).map((e) => `
          <div class="audit-row">
            <div class="audit-row-top">
              <div><span class="audit-cat ${e.type.includes('BLOCK') || e.type === 'SAFE_HOLD' ? 'SECURITY' : 'ECO'}">${esc(e.type)}</span> <strong>${esc(e.orderId || '')}</strong></div>
              <span style="color:var(--muted);font-size:0.72rem">#${esc(e.hash.slice(0, 8))} • ${esc(e.ts ? new Date(e.ts).toLocaleString() : '')}</span>
            </div>
            <div style="color:var(--muted);margin-top:4px">${esc(e.message)}</div>
          </div>
        `).join('')
      : '<div class="empty-msg">No guarded payment events yet. Tap "Test Error Recovery" to see AI auto-retry → SAFE_HOLD live!</div>';
  }
  if ($('pgVerifyBtn') && PG) {
    $('pgVerifyBtn').addEventListener('click', () => {
      const v = PG.verifyIntegrity();
      showToast(v.ok ? `✅ Payment log chain verified (${v.count} events intact)!` : `❌ Integrity break at ${v.brokenAt}!`);
      renderPayGuardian();
    });
  }
  if ($('pgSimErrorBtn') && PG) {
    $('pgSimErrorBtn').addEventListener('click', () => {
      const k = 'PAY-DEMO-' + new Date().toISOString().slice(11, 19).replace(/:/g, '');
      PG.handlePaymentError(k, 'Simulated bank timeout');
      PG.handlePaymentError(k, 'Simulated bank timeout');
      const final = PG.handlePaymentError(k, 'Simulated bank timeout');
      showToast(`🧪 AI Recovery ran: 2 safe retries → ${final.action}!`);
      renderPayGuardian();
      renderPaceAndLogs();
    });
  }

  const DC = window.SG_DEV_CTRL;
  function renderControlCenter() {
    if (!DC || !$('dcTogglesGrid')) return;
    const ctrl = DC.getControls();
    const defs = [
      { key: 'maintenanceMode', label: '🚧 Maintenance Mode', isMaint: true, on: Boolean(ctrl.maintenanceMode) },
      { key: 'marketplace', label: '🛒 Marketplace', on: Boolean(ctrl.features.marketplace) },
      { key: 'auction', label: '🔨 Weekly Auction', on: Boolean(ctrl.features.auction) },
      { key: 'signups', label: '👤 New Sign-Ups', on: Boolean(ctrl.features.signups) },
      { key: 'funTree', label: '🌳 Fun & Tree Zone', on: Boolean(ctrl.features.funTree) },
      { key: 'aiCamera', label: '📷 AI Camera Scan', on: Boolean(ctrl.features.aiCamera) }
    ];
    $('dcTogglesGrid').innerHTML = defs.map((d) => `
      <button type="button" class="btn ${d.on ? (d.isMaint ? 'btn-danger' : 'btn-primary') : ''}" data-dc-toggle="${d.key}" data-dc-maint="${d.isMaint ? '1' : '0'}" style="justify-content:space-between">
        <span>${d.label}</span>
        <strong>${d.on ? 'ON' : 'OFF'}</strong>
      </button>
    `).join('');
    $('dcTogglesGrid').querySelectorAll('[data-dc-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.dcToggle;
        if (btn.dataset.dcMaint === '1') {
          const next = !DC.getControls().maintenanceMode;
          DC.saveControls({ maintenanceMode: next }, `Maintenance Mode → ${next ? 'ON' : 'OFF'}`);
        } else {
          const next = !DC.getControls().features[k];
          DC.setFeature(k, next);
        }
        renderControlCenter();
        showToast(`🎛️ ${k} updated & logged!`);
      });
    });
    if ($('dcBroadcastInput')) $('dcBroadcastInput').value = (ctrl.broadcast && ctrl.broadcast.text) || '';
    const logs = DC.getActionLog();
    $('dcActionLog').innerHTML = logs.length
      ? logs.slice(0, 40).map((l) => `
          <div class="audit-row">
            <div class="audit-row-top">
              <div><span class="audit-cat AUTH">${esc(l.action)}</span></div>
              <span style="color:var(--muted);font-size:0.72rem">${esc(l.ts ? new Date(l.ts).toLocaleString() : '')}</span>
            </div>
            <div style="color:var(--muted);margin-top:4px">${esc(l.detail)}</div>
          </div>
        `).join('')
      : '<div class="empty-msg">No control actions logged yet.</div>';
  }
  if ($('dcBroadcastOnBtn') && DC) {
    $('dcBroadcastOnBtn').addEventListener('click', () => {
      const txt = ($('dcBroadcastInput').value || '').trim();
      if (!txt) { showToast('Enter a banner message first.'); return; }
      DC.saveControls({ broadcast: { enabled: true, text: txt } }, `Broadcast ON: "${txt}"`);
      renderControlCenter();
      showToast('📢 Broadcast banner is LIVE on User App!');
    });
  }
  if ($('dcBroadcastOffBtn') && DC) {
    $('dcBroadcastOffBtn').addEventListener('click', () => {
      DC.saveControls({ broadcast: { enabled: false, text: '' } }, 'Broadcast hidden');
      renderControlCenter();
      showToast('✕ Broadcast banner hidden.');
    });
  }
  if ($('dcBackupBtn') && DC) {
    $('dcBackupBtn').addEventListener('click', () => {
      downloadFile(DC.exportBackupSnapshot(), 'scrapgenius-full-backup.json', 'application/json');
      DC.logAction('BACKUP_EXPORT', 'Exported full app backup snapshot JSON');
      renderControlCenter();
      showToast('💾 Full backup exported!');
    });
  }
  if ($('dcResetUserBtn') && DC) {
    $('dcResetUserBtn').addEventListener('click', () => {
      if (!confirm('Reset all local ScrapGenius user data (account, XP, score, trees, saves) back to Day 1 / Lv.1?')) return;
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('scrapgenius_')) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
      DC.logAction('USER_ACCOUNT_RESET', `Cleared ${toRemove.length} local user data keys to Day 1 / Lv.1`);
      renderAll();
      renderPricingRulesEditor();
      renderPayGuardian();
      renderControlCenter();
      showToast('♻️ User account reset! Refresh User App to start fresh.');
    });
  }

  if ($('dcGlobalDec1Btn') && DC) {
    $('dcGlobalDec1Btn').addEventListener('click', () => {
      if (!confirm('Decrease ALL customers by 1 Level?')) return;
      DC.issueGlobalCommand('LEVEL_DELTA', -1, 'Global -1 Level decrease');
      DC.applyGlobalCommandIfPending();
      renderAll();
      renderControlCenter();
      showToast('⬇️ Global -1 Level queued for all customers!');
    });
  }
  if ($('dcGlobalDec5Btn') && DC) {
    $('dcGlobalDec5Btn').addEventListener('click', () => {
      if (!confirm('Decrease ALL customers by 5 Levels?')) return;
      DC.issueGlobalCommand('LEVEL_DELTA', -5, 'Global -5 Levels decrease');
      DC.applyGlobalCommandIfPending();
      renderAll();
      renderControlCenter();
      showToast('⏬ Global -5 Levels queued for all customers!');
    });
  }
  if ($('dcGlobalResetAllBtn') && DC) {
    $('dcGlobalResetAllBtn').addEventListener('click', () => {
      if (!confirm('Reset ALL customers back to Day 1 / Lv.1?')) return;
      DC.issueGlobalCommand('RESET_ALL', 0, 'Global Reset to Day 1 / Lv.1');
      DC.applyGlobalCommandIfPending();
      renderAll();
      renderControlCenter();
      showToast('♻️ Global Reset issued for ALL customers!');
    });
  }

  if (sessionStorage.getItem(SESSION_KEY) === '1') unlock();
  renderPricingRulesEditor();
  renderPayGuardian();
  renderControlCenter();
})();
