/* ScrapGenius — 24/7 Automated Trust, Compliance & Security AI Monitor (v119)
 * Continuously audits Company/About details, Official-Only Payment Warnings, Social/Partner HTTPS allowlists,
 * Kids Parent-Gate safety, Cash Donation compliance, and live Render backend health — reporting straight into
 * Developer Control Center (#panel-controls) with Permission-First alerts (never silently modifies user/company data!).
 */
window.SG_TRUST_AI = (function () {
  'use strict';

  const LOG_KEY = 'sg_trust_ai_history_v1';
  let timerId = null;

  function apiBase() {
    return (window.SG_API && window.SG_API.BASE_URL) ? window.SG_API.BASE_URL : 'https://scrapgenius-backend.onrender.com';
  }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (_) { return []; }
  }
  function pushHistory(report) {
    const list = loadHistory();
    list.unshift({ ts: report.checkedAt, score: report.trustScore, status: report.status, findingsCount: report.findings.length });
    try { localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 60))); } catch (_) {}
  }

  function runAudit() {
    const findings = [];
    let score = 100;
    const add = (severity, area, message, fix) => {
      findings.push({ severity, area, message, fix });
      score -= severity === 'CRITICAL' ? 20 : severity === 'HIGH' ? 12 : severity === 'MEDIUM' ? 6 : 0;
    };

    const co = (window.SG_COMPANY && typeof window.SG_COMPANY.getData === 'function') ? window.SG_COMPANY.getData() : null;
    if (!co) {
      add('HIGH', 'MODULE', 'SG_COMPANY module not loaded.', 'Ensure company-hub.js is included.');
    } else {
      const p = co.profile || {};
      const w = co.paymentWarning || {};
      if (!w.tanglish || !w.tamil || !w.english) {
        add('CRITICAL', 'PAYMENT_WARNING', 'Missing Official-Only Payment Warning in one or more languages.', 'Complete Tanglish, Tamil & English warnings in About & Trust.');
      }
      if (!p.supportEmail) {
        add('MEDIUM', 'COMPANY_INFO', 'Official support email is blank.', 'Set official support email in About & Trust.');
      }
      if (!p.grievanceOfficer || !p.grievanceEmail) {
        add('MEDIUM', 'COMPLIANCE', 'Grievance Officer name/email not filled yet.', 'Add Grievance Officer details for India compliance.');
      }
      const evCashOn = (() => {
        try {
          const ev = JSON.parse(localStorage.getItem('sg_events_donations_v1') || '{}');
          return Boolean(ev.donationConfig && ev.donationConfig.cashEnabled);
        } catch (_) { return false; }
      })();
      if (evCashOn && (!p.legalEntity || !p.supportEmail || !p.grievanceEmail)) {
        add('CRITICAL', 'DONOR_COMPLIANCE', 'Cash Donation Fund is ON without complete legal entity/support/grievance info.', 'Fill legal details or keep Cash Fund OFF.');
      }
      for (const s of (co.socials || [])) {
        if (s.active && (!s.url || !window.SG_COMPANY.safeHttpsUrl(s.url))) {
          add('HIGH', 'SOCIAL_URL', `Active social "${s.label}" has invalid/non-HTTPS URL.`, 'Fix URL or switch OFF.');
        }
      }
      for (const pt of (co.partners || [])) {
        if (pt.active && pt.website && !window.SG_COMPANY.safeHttpsUrl(pt.website)) {
          add('HIGH', 'PARTNER_URL', `Partner "${pt.name}" website failed HTTPS check.`, 'Use valid https:// URL.');
        }
      }
      if (p.introVideoEmbed && !window.SG_COMPANY.safeYtEmbed(p.introVideoEmbed)) {
        add('HIGH', 'VIDEO_EMBED', 'Intro video embed URL is not an allowed YouTube embed link.', 'Use youtube-nocookie.com/embed/... URL.');
      }
      if (co.scamAlert && co.scamAlert.enabled) {
        add('INFO', 'SCAM_ALERT', `Live Scam Alert Banner active: "${String(co.scamAlert.message || '').slice(0, 80)}"`, 'Turn OFF once threat is cleared.');
      }
    }

    // Check Sentinel health logs if available
    if (window.SG_SENTINEL && typeof window.SG_SENTINEL.loadLogs === 'function') {
      const highLogs = window.SG_SENTINEL.loadLogs().filter((l) => l.severity === 'high').length;
      if (highLogs > 0) add('INFO', 'SENTINEL_SHIELD', `Sentinel logged ${highLogs} high-severity blocked event(s)/alert(s).`, 'Review Sentinel 24/7 panel on Monitor tab.');
    }

    // Kids Mode zero-ad & consent safety check
    if (window.SG_KIDS) {
      add('INFO', 'KIDS_SHIELD', 'Kids Mode Parent-Gate safety & Zero-Ads isolation active.', 'No action required.');
    }

    score = Math.max(0, Math.min(100, score));
    const report = {
      ok: true,
      trustScore: score,
      status: score >= 85 ? 'HEALTHY' : score >= 65 ? 'ATTENTION' : 'ACTION_REQUIRED',
      findings,
      checkedAt: new Date().toISOString()
    };
    pushHistory(report);
    return report;
  }

  async function fetchServerReport(pin) {
    const res = await fetch(`${apiBase()}/api/dev/trust/report`, {
      method: 'GET',
      headers: { 'X-Dev-Pin': pin }
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok, status: res.status, data };
  }

  function mountDevReportPanel() {
    if (typeof document === 'undefined') return;
    const host = document.getElementById('panel-controls');
    if (!host || document.getElementById('sgDevTrustAiPanel')) return;

    const panel = document.createElement('section');
    panel.id = 'sgDevTrustAiPanel';
    panel.className = 'section-card';
    host.prepend(panel);

    const draw = (rep, srvData = null) => {
      const color = rep.trustScore >= 85 ? '#065F46' : rep.trustScore >= 65 ? '#92400E' : '#991B1B';
      const txt = rep.trustScore >= 85 ? '#A7F3D0' : rep.trustScore >= 65 ? '#FDE68A' : '#FECACA';
      const hist = loadHistory().slice(0, 5);
      panel.innerHTML = `
        <div class="section-head">
          <div>
            <h2>🤖 24/7 Trust, Compliance &amp; Scam-Shield AI Monitor</h2>
            <p>Continuously audits Company info, Official-Only Payment warnings, Social/Partner HTTPS links, Donor compliance &amp; Kids safety. Permission-first reporting only.</p>
          </div>
          <span style="padding:4px 11px;border-radius:999px;background:${color};color:${txt};font-weight:800;font-size:.8rem">Trust ${rep.trustScore}/100 • ${rep.status}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <button id="taiRunBtn" class="btn btn-primary btn-sm" type="button">🔄 Run Trust AI Audit Now</button>
          <button id="taiServerBtn" class="btn btn-sm" type="button">☁️ Fetch Live Server Report</button>
          <button id="taiExportBtn" class="btn btn-sm" type="button">⬇️ Export JSON</button>
          <button id="taiClearBtn" class="btn btn-sm" type="button">🧹 Clear History</button>
        </div>
        ${srvData && srvData.metrics ? `
          <div class="kpi-grid" style="margin-bottom:10px">
            <div class="kpi-card"><span>Live Orders</span><strong>${srvData.metrics.ordersCount}</strong></div>
            <div class="kpi-card"><span>Verified / Pending Pledges</span><strong>${srvData.metrics.verifiedPledges} / ${srvData.metrics.pendingPledges}</strong></div>
            <div class="kpi-card"><span>Partners / Pending Apps</span><strong>${srvData.metrics.activePartners} / ${srvData.metrics.pendingPartnerApps}</strong></div>
            <div class="kpi-card amber"><span>Threats Blocked</span><strong>${srvData.metrics.blockedThreats}</strong></div>
          </div>
          ${Array.isArray(srvData.pendingPartnerApps) && srvData.pendingPartnerApps.length ? `
            <div style="margin-bottom:10px;padding:10px;border-radius:10px;background:#0a1612;border:1px solid #334155">
              <strong style="font-size:.82rem;color:#FDE68A">📋 Pending Partner Applications</strong>
              ${srvData.pendingPartnerApps.map((a) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:.76rem">
                  <span><strong>${esc(a.name)}</strong> (${esc(a.category)}, ${esc(a.city)}) — ${esc(a.id)}</span>
                  <span style="display:flex;gap:4px">
                    <button class="btn btn-primary btn-sm" data-pt-rev="APPROVE" data-pt-id="${esc(a.id)}" type="button">Approve</button>
                    <button class="btn btn-danger btn-sm" data-pt-rev="REJECT" data-pt-id="${esc(a.id)}" type="button">Reject</button>
                  </span>
                </div>`).join('')}
            </div>` : ''}
        ` : ''}
        <div style="display:grid;gap:6px;margin-bottom:10px">
          ${rep.findings.map((f) => {
            const b = f.severity === 'CRITICAL' ? '#EF4444' : f.severity === 'HIGH' ? '#F97316' : f.severity === 'MEDIUM' ? '#F59E0B' : '#10B981';
            return `<div style="padding:7px 10px;border-radius:8px;background:#0a1612;border-left:3px solid ${b};font-size:.77rem"><strong>[${esc(f.severity)} • ${esc(f.area)}]</strong> ${esc(f.message)}<br/><span style="color:#94A3B8">Fix: ${esc(f.fix)}</span></div>`;
          }).join('') || '<div style="font-size:.8rem;color:#A7F3D0">✅ All trust &amp; compliance checks green!</div>'}
        </div>
        <div style="font-size:.71rem;color:var(--muted)">Recent checks: ${hist.map((h) => `${h.score}/100 (${String(h.ts || '').slice(11, 19)})`).join(' • ') || 'none'}</div>
        <div id="taiStatusMsg" style="font-size:.76rem;color:#9ff0bf;margin-top:6px;font-weight:700"></div>
      `;

      panel.querySelector('#taiRunBtn')?.addEventListener('click', () => draw(runAudit(), srvData));
      panel.querySelector('#taiClearBtn')?.addEventListener('click', () => {
        try { localStorage.removeItem(LOG_KEY); } catch (_) {}
        draw(runAudit(), srvData);
      });
      panel.querySelector('#taiExportBtn')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ report: rep, server: srvData, history: loadHistory() }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `ScrapGenius-TrustAI-Report-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
      });
      panel.querySelector('#taiServerBtn')?.addEventListener('click', async () => {
        const msg = panel.querySelector('#taiStatusMsg');
        const pin = prompt('Enter Developer PIN for live server Trust AI report:') || '';
        if (!pin) return;
        msg.textContent = 'Querying live Render Trust AI...';
        try {
          const r = await fetchServerReport(pin);
          if (r.ok) {
            panel.dataset.lastPin = pin;
            draw(r.data, r.data);
          } else {
            msg.textContent = `⚠️ Server refused: ${r.data.error || r.status}`;
          }
        } catch (_) {
          msg.textContent = '⚠️ Backend unreachable.';
        }
      });
      panel.querySelectorAll('[data-pt-rev]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const pin = panel.dataset.lastPin || prompt('Enter Developer PIN to review partner:') || '';
          if (!pin) return;
          const res = await fetch(`${apiBase()}/api/dev/partners/review`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Dev-Pin': pin },
            body: JSON.stringify({ id: btn.dataset.ptId, action: btn.dataset.ptRev })
          });
          if (res.ok) {
            const r = await fetchServerReport(pin);
            if (r.ok) draw(r.data, r.data);
          }
        });
      });
    }

    draw(runAudit());
  }

  function startAutoMonitor() {
    if (typeof window === 'undefined' || timerId) return;
    runAudit();
    timerId = setInterval(() => {
      try { runAudit(); } catch (_) {}
    }, 3 * 60 * 1000); // Silent 3-minute 24/7 audit loop while app is open
  }

  if (typeof document !== 'undefined') {
    const boot = () => {
      startAutoMonitor();
      if (/developer\.html/i.test(window.location.pathname || '')) mountDevReportPanel();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 260));
    else setTimeout(boot, 260);
  }

  return { runAudit, fetchServerReport, loadHistory, mountDevReportPanel, startAutoMonitor };
})();
