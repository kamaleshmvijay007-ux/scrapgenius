const CACHE_NAME = 'scrapgenius-v121';
const ASSETS = [
  './',
  './welcome.html',
  './privacy.html',
  './terms.html',
  './index.html',
  './sg-bundle.js',
  './company-hub.js',
  './trust-ai-monitor.js',
  './vendor-hub.js',
  './feature-gate.js',
  './user-live-studio.js',
  './dev-price-hub.js',
  './events-donations.js',
  './kids-live-studio.js',
  './kids-mode.js',
  './dev-rates-config.js',
  './referral-rewards.js',
  './share-card.js',
  './eco-cup.js',
  './developer.html',
  './developer-manifest.json',
  './developer.css',
  './developer.js',
  './ai-monitor.js',
  './pricing-engine.js',
  './payment-guardian.js',
  './tree-verify.js',
  './dev-controls.js',
  './eco-map.js',
  './cart-checkout.js',
  './api-client.js',
  './delivery-automation.js',
  './user-profile.js',
  './styles.css',
  './data.js',
  './data-scales.js',
  './vision-engine.js',
  './ai-vision.js',
  './anti-fraud.js',
  './photo-auditor.js',
  './step-auditor.js',
  './reconnect-manager.js',
  './auth-audit.js',
  './billing.js',
  './voice-coach.js',
  './marketplace.js',
  './fun-zone.js',
  './tree-garden.js',
  './login-showcase.js',
  './privacy-shield.js',
  './gamification.js',
  './social.js',
  './genius-coach.js',
  './app.js',
  './manifest.json',
  './assets/hero-banner.jpg',
  './assets/genius-emblem.jpg',
  './assets/showcase-bottle-planter.jpg',
  './assets/showcase-cycle-shelf.jpg',
  './assets/showcase-pallet-garden.jpg',
  './assets/showcase-paper-caddy.jpg',
  './assets/showcase-denim-tote.jpg',
  './assets/showcase-bulb-terrarium.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Network-first so phones/PWAs always load latest UI & camera fixes immediately,
  // while falling back to cache when offline.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
