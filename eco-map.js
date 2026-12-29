// ScrapGenius — Privacy-Safe Eco Halo Map (v37)
// Shows glowing halos for Verified Street Clean-Ups (Blue), Real-World Planted Trees (Green),
// and Hot Eco Zones (Gold). Rounds coordinates to ~150m fuzzy zones so exact home locations
// are NEVER exposed publicly. Uses free Leaflet + OpenStreetMap with clean offline fallback.
window.SG_ECO_MAP = (function () {
  const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

  let mapInstance = null;
  let layerGroup = null;
  let userLocLayer = null;
  let locWatchId = null;
  let activeFilter = 'all';

  function updateLiveUserMarker(lat, lng, accuracy = 50) {
    if (!mapInstance || !window.L) return;
    if (!userLocLayer) userLocLayer = window.L.layerGroup().addTo(mapInstance);
    userLocLayer.clearLayers();
    window.L.circle([lat, lng], {
      radius: Math.min(300, Math.max(20, Number(accuracy || 50))),
      color: '#2563eb',
      fillColor: '#3b82f6',
      fillOpacity: 0.16,
      weight: 1.5
    }).addTo(userLocLayer);
    const dot = window.L.circleMarker([lat, lng], {
      radius: 8,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2563eb',
      fillOpacity: 1
    }).addTo(userLocLayer);
    dot.bindPopup(`<strong>📍 You are here (Live)</strong><br><small>Accuracy: ±${Math.round(accuracy)}m</small>`);
  }

  function locateUserLive(recenter = true) {
    const statusEl = document.getElementById('ecoMapLiveStatus');
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = '⚠️ GPS not supported on this browser.';
      return;
    }
    if (statusEl) statusEl.textContent = '📡 Getting live GPS...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        updateLiveUserMarker(latitude, longitude, accuracy);
        if (recenter && mapInstance) mapInstance.setView([latitude, longitude], 14);
        if (statusEl) statusEl.textContent = `📍 Live GPS active (±${Math.round(accuracy)}m)`;
      },
      (err) => {
        if (statusEl) {
          statusEl.textContent = err && err.code === 1
            ? '⚠️ Allow Location permission to show your live dot.'
            : '⚠️ Could not get live GPS — try outdoors.';
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    );

    if (locWatchId === null && typeof navigator.geolocation.watchPosition === 'function') {
      locWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          updateLiveUserMarker(latitude, longitude, accuracy);
          if (statusEl) statusEl.textContent = `📍 Live GPS active (±${Math.round(accuracy)}m)`;
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 5000 }
      );
    }
  }

  function fuzzyCoord(val) {
    // Round to 3 decimal places (~110m grid) for user privacy
    return Math.round(Number(val) * 1000) / 1000;
  }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function collectSpots() {
    const spots = [];

    // 1. User's Real-World Planted Trees
    const treeStore = safeParse(localStorage.getItem('scrapgenius_tree_v1'), { realTrees: [] });
    (treeStore.realTrees || []).forEach((t) => {
      if (t.pin && typeof t.pin.lat === 'number' && typeof t.pin.lng === 'number') {
        spots.push({
          id: 'tree_' + t.id,
          type: 'tree',
          title: `${t.species || '🌳'} ${t.name || 'Planted Tree'}`,
          area: t.area || 'My Area',
          lat: fuzzyCoord(t.pin.lat),
          lng: fuzzyCoord(t.pin.lng),
          radiusM: Math.min(280, 120 + (Number(t.monthsTracked || 1) * 20)),
          detail: `Height: ${t.currentHeightCm || 35} cm • ${t.monthsTracked || 1} month(s) tracked`
        });
      }
    });

    // 2. User's Verified Clean-Ups with GPS
    const guardStore = safeParse(localStorage.getItem('scrapgenius_guard_v1'), { entries: [] });
    (guardStore.entries || []).forEach((e) => {
      if (e.mode === 'cleanup' && e.loc && typeof e.loc.lat === 'number' && typeof e.loc.lng === 'number') {
        spots.push({
          id: 'clean_' + e.id,
          type: 'cleanup',
          title: `🗑️ ${e.label || 'Street Clean-Up'}`,
          area: e.area || 'Verified Street Spot',
          lat: fuzzyCoord(e.loc.lat),
          lng: fuzzyCoord(e.loc.lng),
          radiusM: 140,
          detail: `Cleaned on ${e.day || 'recently'} • Location Verified`
        });
      }
    });

    // 3. Community showcase halos (Chennai / TN green spots) so map feels alive immediately
    const demo = [
      { id: 'demo_1', type: 'hot', title: '🏆 Anna Nagar Green Zone', area: 'Anna Nagar, Chennai', lat: 13.085, lng: 80.210, radiusM: 340, detail: '12 Clean-Ups • 8 Trees • Eco Champion Area' },
      { id: 'demo_2', type: 'tree', title: '🌳 Banyan Eco Spot', area: 'Adyar, Chennai', lat: 13.001, lng: 80.256, radiusM: 210, detail: 'Community Tree • 6 months tracked' },
      { id: 'demo_3', type: 'cleanup', title: '🗑️ Marina Beach Clean-Up', area: 'Marina, Chennai', lat: 13.049, lng: 80.282, radiusM: 220, detail: 'Verified Live Street Drop • Plastic Cleared' }
    ];
    return [...spots, ...demo];
  }

  function haloStyle(type) {
    if (type === 'tree') return { color: '#2ecc71', fillColor: '#2ecc71', fillOpacity: 0.28, weight: 2.5 };
    if (type === 'hot') return { color: '#f1c40f', fillColor: '#f1c40f', fillOpacity: 0.25, weight: 3 };
    return { color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.26, weight: 2.5 };
  }

  function renderOfflineGrid(container, spots) {
    const filtered = spots.filter((s) => activeFilter === 'all' || s.type === activeFilter);
    container.innerHTML = `
      <div class="eco-offline-grid">
        <p style="margin:0 0 8px;font-size:0.8rem;color:var(--text-muted)">🌍 Eco Halo Grid (${filtered.length} glowing spot(s) — ~110m privacy zones)</p>
        <div class="eco-halo-cards">
          ${filtered.map((s) => `
            <div class="eco-halo-mini eco-type-${s.type}">
              <span class="eco-halo-dot"></span>
              <div>
                <strong>${s.title}</strong>
                <small>${s.area} • ${s.detail}</small>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  function loadLeaflet() {
    return new Promise((resolve, reject) => {
      if (window.L) { resolve(true); return; }
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = LEAFLET_CSS;
      document.head.appendChild(css);

      const s = document.createElement('script');
      s.src = LEAFLET_JS;
      s.async = true;
      const timer = setTimeout(() => reject(new Error('timeout')), 7000);
      s.onload = () => { clearTimeout(timer); resolve(true); };
      s.onerror = () => { clearTimeout(timer); reject(new Error('offline')); };
      document.head.appendChild(s);
    });
  }

  function paintMarkers() {
    if (!mapInstance || !layerGroup || !window.L) return;
    layerGroup.clearLayers();
    const spots = collectSpots().filter((s) => activeFilter === 'all' || s.type === activeFilter);
    const bounds = [];
    spots.forEach((s) => {
      const style = haloStyle(s.type);
      const circle = window.L.circle([s.lat, s.lng], { radius: s.radiusM, ...style }).addTo(layerGroup);
      circle.bindPopup(`<strong>${s.title}</strong><br><small>📍 ${s.area} (fuzzy zone)</small><br><span>${s.detail}</span>`);
      bounds.push([s.lat, s.lng]);
    });
    if (bounds.length) {
      mapInstance.fitBounds(bounds, { padding: [24, 24], maxZoom: 13 });
    }
  }

  async function renderMap(containerId = 'ecoHaloMapCanvas') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const spots = collectSpots();
    try {
      await loadLeaflet();
      if (!window.L) throw new Error('no-leaflet');
      if (!mapInstance) {
        el.innerHTML = '';
        mapInstance = window.L.map(el, { zoomControl: true, attributionControl: true }).setView([13.06, 80.24], 12);
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '© OpenStreetMap'
        }).addTo(mapInstance);
        layerGroup = window.L.layerGroup().addTo(mapInstance);
      }
      paintMarkers();
      setTimeout(() => {
        if (mapInstance) mapInstance.invalidateSize();
        locateUserLive(false);
      }, 250);
    } catch (_) {
      renderOfflineGrid(el, spots);
    }
  }

  function setFilter(f) {
    activeFilter = f || 'all';
    if (mapInstance && layerGroup && window.L) paintMarkers();
    else renderMap();
  }

  return {
    collectSpots,
    renderMap,
    setFilter,
    locateUserLive
  };
})();
