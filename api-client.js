// ScrapGenius — Live Backend API Client (v46)
// Connects User App & Developer Console to https://scrapgenius-backend.onrender.com
// Gracefully falls back to local on-device mode if backend is sleeping or offline.
window.SG_API = (function () {
  const BASE_URL = 'https://scrapgenius-backend.onrender.com';

  async function request(path, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(BASE_URL + path, {
        ...options,
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
      });
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      return { ok: false, offline: true, error: err && err.message ? err.message : 'offline' };
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    BASE_URL,
    health: () => request('/health'),
    calculatePricing: (payload) => request('/api/pricing/calculate', { method: 'POST', body: JSON.stringify(payload) }),
    createOrder: (payload) => request('/api/orders/create', { method: 'POST', body: JSON.stringify(payload) }),
    verifyPayment: (payload) => request('/api/payments/verify', { method: 'POST', body: JSON.stringify(payload) }),
    getDevSummary: (pin) => request('/api/dev/summary', { headers: { 'X-Dev-Pin': String(pin || '') } }),
    saveDevControls: (pin, payload) => request('/api/dev/controls', { method: 'POST', headers: { 'X-Dev-Pin': String(pin || '') }, body: JSON.stringify(payload) })
  };
})();
