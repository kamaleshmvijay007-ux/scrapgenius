#!/usr/bin/env node
// ScrapGenius — Zero-dependency Core JS Bundler (v102)
// Concatenates all 45 app scripts into a single sg-bundle.js to cut 45 HTTP requests -> 1!
// Keeps all individual source files untouched for clean audits and maintenance.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const MODULES = [
  'data.js',
  'data-scales.js',
  'vision-engine.js',
  'ai-vision.js',
  'anti-fraud.js',
  'photo-auditor.js',
  'ai-monitor.js',
  'pricing-engine.js',
  'payment-guardian.js',
  'tree-verify.js',
  'pet-companion.js',
  'mystery-spin.js',
  'dev-controls.js',
  'eco-map.js',
  'cart-checkout.js',
  'api-client.js',
  'delivery-automation.js',
  'user-profile.js',
  'step-auditor.js',
  'reconnect-manager.js',
  'auth-audit.js',
  'dev-price-hub.js',
  'billing.js',
  'voice-coach.js',
  'marketplace.js',
  'fun-zone.js',
  'fun-online.js',
  'tree-garden.js',
  'login-showcase.js',
  'privacy-shield.js',
  'gamification.js',
  'social.js',
  'genius-coach.js',
  'onboarding.js',
  'dev-rates-config.js',
  'recycler-finder.js',
  'edge-guide.js',
  'support-center.js',
  'notifications.js',
  'genius-guide-bot.js',
  'community-hub.js',
  'chat-gate-ai.js',
  'sentinel-engine.js',
  'referral-rewards.js',
  'share-card.js',
  'eco-cup.js',
  'events-donations.js',
  'kids-live-studio.js',
  'kids-mode.js',
  'feature-gate.js',
  'user-live-studio.js',
  'company-hub.js',
  'trust-ai-monitor.js',
  'vendor-hub.js',
  'app.js'
];

const parts = [`/* ScrapGenius Core Bundle (v124) — ${MODULES.length} modules */\n`];
let rawTotal = 0;

for (const file of MODULES) {
  const full = path.join(ROOT, file);
  const src = fs.readFileSync(full, 'utf8');
  rawTotal += Buffer.byteLength(src, 'utf8');
  parts.push(`\n;\n/* === ${file} === */\n${src}\n`);
}

const outPath = path.join(ROOT, 'sg-bundle.js');
const bundle = parts.join('');
fs.writeFileSync(outPath, bundle, 'utf8');
const kb = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1);
console.log(`Built sg-bundle.js: ${MODULES.length} modules, ${kb} KB (raw ${(rawTotal / 1024).toFixed(1)} KB)`);
