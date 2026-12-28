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
