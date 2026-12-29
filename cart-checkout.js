// ScrapGenius — Marketplace Add to Cart, Buying & Secure Checkout Flow (v41)
// Uses SG_PRICING (exact-paisa math, ₹150 min, courier slabs, GST, hidden platform fees)
// and SG_PAY_GUARD (idempotency double-charge shield, checksum verify, 48h Escrow hold).
window.SG_CART = (function () {
  const CART_KEY = 'scrapgenius_cart_v1';
  let modalEl = null;
  let courierSize = 'small';
  let payMethod = 'upi';
  let isGreenItem = true;
  let lastReceipt = null;

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getCart() {
    return safeParse(localStorage.getItem(CART_KEY), []);
  }

  function saveCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (_) {}
    updateCartBadge();
  }

  function addItem(item) {
    const PR = window.SG_PRICING;
    const minPrice = PR ? PR.getRules().minPriceInr : 150;
    const price = Math.max(minPrice, Number(item.priceInr || minPrice));
    const cart = getCart();
    if (cart.some((x) => x.id === item.id)) {
      toast('🛒 Already in your cart!');
      return false;
    }
    cart.push({
      id: item.id || ('item_' + Date.now().toString(36)),
      title: item.title || 'ScrapGenius Creation',
      seller: item.seller || 'Verified Maker',
      priceInr: price
    });
    saveCart(cart);
    toast(`🛒 Added "${item.title}" to cart!`);
    return true;
  }

  function removeItem(id) {
    saveCart(getCart().filter((x) => x.id !== id));
    renderModalBody();
  }

  function clearCart() {
    saveCart([]);
    renderModalBody();
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (el) {
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(toast._t);
      toast._t = setTimeout(() => { el.hidden = true; }, 2600);
    } else {
      alert(msg);
    }
  }

  function updateCartBadge() {
    const btn = document.getElementById('sgOpenCartBtn');
    if (btn) btn.innerHTML = `🛒 Cart (<strong>${getCart().length}</strong>)`;
  }

  function ensureHeaderCartButton() {
    const postBtn = document.getElementById('openMarketPostBtn');
    if (!postBtn || document.getElementById('sgOpenCartBtn')) return;
    const cartBtn = document.createElement('button');
    cartBtn.id = 'sgOpenCartBtn';
    cartBtn.type = 'button';
    cartBtn.className = 'btn btn-primary btn-lg';
    cartBtn.style.marginLeft = '8px';
    cartBtn.innerHTML = `🛒 Cart (<strong>${getCart().length}</strong>)`;
    cartBtn.addEventListener('click', openModal);
    postBtn.parentElement.appendChild(cartBtn);
  }

  function injectAddToCartButtons() {
    const buyBtns = document.querySelectorAll('[data-mkt-buy]');
    buyBtns.forEach((btn) => {
      if (btn.dataset.cartInjected === '1') return;
      btn.dataset.cartInjected = '1';
      const card = btn.closest('.market-card, article, .mkt-card') || btn.parentElement;
      const titleEl = card ? card.querySelector('h3, h4, .mkt-title, strong') : null;
      const text = card ? card.textContent || '' : '';
      const priceMatch = text.match(/₹\s?([\d,]+(?:\.\d{1,2})?)/);
      const rawPrice = priceMatch ? Number(priceMatch[1].replace(/,/g, '')) : 250;
      const title = titleEl ? titleEl.textContent.trim().slice(0, 48) : 'Eco Creation';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn btn-secondary btn-sm';
      addBtn.style.marginLeft = '6px';
      addBtn.textContent = '➕ Add to Cart';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
          toast('🔐 Please sign in to add items to your cart!');
          return;
        }
        addItem({ id: btn.dataset.mktBuy, title, priceInr: rawPrice });
      });

      const buyNowBtn = document.createElement('button');
      buyNowBtn.type = 'button';
      buyNowBtn.className = 'btn btn-primary btn-sm';
      buyNowBtn.style.marginLeft = '6px';
      buyNowBtn.textContent = '⚡ Buy Now';
      buyNowBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
          toast('🔐 Please sign in to buy now!');
          return;
        }
        addItem({ id: btn.dataset.mktBuy, title, priceInr: rawPrice });
        openModal();
      });

      btn.insertAdjacentElement('afterend', buyNowBtn);
      btn.insertAdjacentElement('afterend', addBtn);
    });
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'sgCartModal';
    modalEl.className = 'modal-backdrop';
    modalEl.hidden = true;
    modalEl.innerHTML = `
      <div class="dialog-card intake-dialog" style="max-width:520px">
        <div class="dialog-head">
          <div>
            <h3>🛒 Cart &amp; Secure Checkout</h3>
            <span class="guide-step-badge">UPI • QR • Card • NetBanking • 48h Escrow</span>
          </div>
          <button id="sgCloseCartBtn" class="icon-btn" type="button" aria-label="Close">✕</button>
        </div>
        <div id="sgCartBody" class="cleanup-body" style="gap:10px;max-height:70vh;overflow-y:auto"></div>
        <div class="dialog-foot" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
          <button id="sgClearCartBtn" class="btn btn-ghost btn-sm" type="button">Clear Cart</button>
          <button id="sgPayNowBtn" class="btn btn-primary btn-lg" type="button">🔒 Pay Securely</button>
        </div>
      </div>`;
    document.body.appendChild(modalEl);
    modalEl.querySelector('#sgCloseCartBtn').addEventListener('click', () => { modalEl.hidden = true; });
    modalEl.querySelector('#sgClearCartBtn').addEventListener('click', clearCart);
    modalEl.querySelector('#sgPayNowBtn').addEventListener('click', handleCheckout);
    return modalEl;
  }

  function computeCartTotal() {
    const PR = window.SG_PRICING;
    const cart = getCart();
    const subtotal = cart.reduce((s, it) => s + Number(it.priceInr || 0), 0);
    if (!PR || !cart.length) return { subtotal, settlement: null };
    const settlement = PR.calculateSettlement({
      itemPriceInr: subtotal,
      isGreen: isGreenItem,
      title: cart.map((x) => x.title).join(' '),
      courierSize,
      paymentMethod: payMethod
    });
    return { subtotal, settlement };
  }

  function renderModalBody() {
    const body = document.getElementById('sgCartBody');
    const payBtn = document.getElementById('sgPayNowBtn');
    if (!body) return;
    const PR = window.SG_PRICING;
    const cart = getCart();
    const orders = PR ? PR.loadLedger() : [];

    if (!cart.length) {
      if (payBtn) payBtn.disabled = true;
      body.innerHTML = `
        <div style="text-align:center;padding:18px 8px;color:var(--text-muted)">
          <div style="font-size:2.2rem">🛒</div>
          <p><strong>Your cart is empty!</strong><br>Tap <strong>➕ Add to Cart</strong> on any Marketplace item to buy &amp; pay securely.</p>
        </div>
        ${orders.length ? `
          <hr style="border:none;border-top:1px solid var(--border)" />
          <strong style="font-size:0.86rem">📦 My Paid Orders &amp; Delivery Tracker (${orders.length})</strong>
          ${orders.slice(0, 6).map((o) => {
            const stages = ['ESCROW_HOLD', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'RELEASED'];
            const labels = ['Paid', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Done'];
            const idx = Math.max(0, stages.indexOf(o.status || 'ESCROW_HOLD'));
            const bar = labels.map((lb, i) => `<span style="font-size:0.66rem;padding:2px 5px;border-radius:999px;font-weight:700;background:${i <= idx ? '#2ecc71' : 'rgba(0,0,0,0.08)'};color:${i <= idx ? '#062614' : 'var(--text-muted)'}">${i <= idx ? '✓' : '•'} ${lb}</span>`).join(' ');
            return `
            <div style="padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--border);font-size:0.8rem">
              <div style="display:flex;justify-content:space-between;gap:6px">
                <strong>${o.title}</strong>
                <strong>${PR ? PR.formatInr(o.settlement.buyerTotalInr) : '₹' + o.settlement.buyerTotalInr}</strong>
              </div>
              <small style="color:var(--text-muted);display:block;margin:2px 0 6px">ID: ${o.id} • Status: <strong>${o.status}</strong></small>
              <div style="display:flex;flex-wrap:wrap;gap:4px">${o.status === 'CANCELLED' ? '<span style="color:#c0392b;font-weight:800">❌ Cancelled & Refunded</span>' : bar}</div>
            </div>`;
          }).join('')}
        ` : ''}`;
      return;
    }

    if (payBtn) payBtn.disabled = false;
    const { settlement } = computeCartTotal();
    const fmt = (v) => PR ? PR.formatInr(v) : ('₹' + Number(v || 0).toFixed(2));

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px">
        ${cart.map((it) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
            <div>
              <strong>${it.title}</strong>
              <small style="display:block;color:var(--text-muted)">Seller: ${it.seller} • ${fmt(it.priceInr)}</small>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-cart-rm="${it.id}">✕</button>
          </div>
        `).join('')}
      </div>

      <label class="field-label" style="margin-top:4px">🚚 Courier Weight Slab</label>
      <select id="sgCourierSel" class="text-input">
        <option value="small" ${courierSize === 'small' ? 'selected' : ''}>Small (&lt;500g) — ₹60.00</option>
        <option value="medium" ${courierSize === 'medium' ? 'selected' : ''}>Medium (500g–2kg) — ₹100.00</option>
        <option value="large" ${courierSize === 'large' ? 'selected' : ''}>Large (&gt;2kg) — ₹170.00</option>
      </select>

      <label class="field-label">💳 Payment Method</label>
      <select id="sgPayMethodSel" class="text-input">
        <option value="upi" ${payMethod === 'upi' ? 'selected' : ''}>UPI (GPay / PhonePe / Paytm) — 0% fee</option>
        <option value="qr" ${payMethod === 'qr' ? 'selected' : ''}>QR Scan — 0% fee</option>
        <option value="card" ${payMethod === 'card' ? 'selected' : ''}>Credit / Debit Card</option>
        <option value="netbanking" ${payMethod === 'netbanking' ? 'selected' : ''}>Internet Banking</option>
      </select>

      <label style="display:flex;gap:8px;align-items:center;font-size:0.82rem">
        <input id="sgGreenCheck" type="checkbox" ${isGreenItem ? 'checked' : ''} />
        <span>♻️ Green / Eco Upcycled Item (0% Tax)</span>
      </label>

      ${settlement ? `
        <div style="padding:12px;border-radius:12px;background:rgba(46,204,113,0.1);border:1.5px solid rgba(46,204,113,0.45);font-size:0.84rem">
          <div style="display:flex;justify-content:space-between"><span>Items Subtotal</span><strong>${fmt(settlement.itemPriceInr)}</strong></div>
          <div style="display:flex;justify-content:space-between"><span>Courier Charge</span><strong>${fmt(settlement.courierTotalInr)}</strong></div>
          <div style="display:flex;justify-content:space-between"><span>Tax (${settlement.taxPct}%)</span><strong>${fmt(settlement.taxInr)}</strong></div>
          ${settlement.gatewayFeeInr > 0 ? `<div style="display:flex;justify-content:space-between"><span>Card/Bank Handling</span><strong>${fmt(settlement.gatewayFeeInr)}</strong></div>` : ''}
          <hr style="border:none;border-top:1px solid rgba(46,204,113,0.35);margin:6px 0" />
          <div style="display:flex;justify-content:space-between;font-size:1rem"><strong>Total to Pay</strong><strong>${fmt(settlement.buyerTotalInr)}</strong></div>
          <small style="display:block;color:var(--text-muted);margin-top:4px">🛡️ Protected by 48h Escrow Hold &amp; AI Payment Guardian</small>
        </div>` : ''}
    `;

    body.querySelectorAll('[data-cart-rm]').forEach((b) => {
      b.addEventListener('click', () => removeItem(b.dataset.cartRm));
    });
    const cSel = body.querySelector('#sgCourierSel');
    if (cSel) cSel.addEventListener('change', (e) => { courierSize = e.target.value; renderModalBody(); });
    const pSel = body.querySelector('#sgPayMethodSel');
    if (pSel) pSel.addEventListener('change', (e) => { payMethod = e.target.value; renderModalBody(); });
    const gChk = body.querySelector('#sgGreenCheck');
    if (gChk) gChk.addEventListener('change', (e) => { isGreenItem = e.target.checked; renderModalBody(); });
  }

  async function handleCheckout() {
    const PR = window.SG_PRICING;
    const PG = window.SG_PAY_GUARD;
    const API = window.SG_API;
    const payBtn = document.getElementById('sgPayNowBtn');
    const cart = getCart();
    if (!cart.length || !PR) return;
    const cur = window.SG_AUTH && window.SG_AUTH.getCurrentUser ? window.SG_AUTH.getCurrentUser() : null;
    if (window.SG_AUTH && window.SG_AUTH.isLoggedIn && !window.SG_AUTH.isLoggedIn()) {
      toast('🔐 Please sign in to complete payment!');
      return;
    }
    const buyer = (cur && (cur.email || cur.name)) || 'Buyer';
    const seller = cart[0].seller || 'Seller';
    const title = cart.length === 1 ? cart[0].title : `${cart[0].title} + ${cart.length - 1} more`;
    const { subtotal, settlement } = computeCartTotal();

    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = '⏳ Processing...';
    }

    let idempKey = 'PAY-LOCAL-' + Date.now().toString(36).toUpperCase();
    if (PG) {
      const g = PG.guardPayment({ buyer, seller, itemPriceInr: subtotal, settlement });
      if (!g.ok) {
        if (payBtn) { payBtn.disabled = false; payBtn.textContent = '🔒 Pay Securely'; }
        toast(`🚫 ${g.error}`);
        return;
      }
      idempKey = g.idempotencyKey;
    }

    // Attempt live Render backend sync (falls back cleanly to local Escrow if cold/offline)
    let serverSynced = false;
    let serverOrderId = '';
    if (API && typeof API.createOrder === 'function') {
      const srv = await API.createOrder({
        idempotencyKey: idempKey,
        title,
        buyer,
        seller,
        itemPriceInr: subtotal,
        isGreen: isGreenItem,
        courierSize,
        paymentMethod: payMethod
      });
      if (srv && srv.ok && srv.data && srv.data.order) {
        serverSynced = true;
        serverOrderId = srv.data.order.id || '';
      }
    }

    const rec = PR.recordOrder({
      title, buyer, seller,
      itemPriceInr: subtotal,
      isGreen: isGreenItem,
      courierSize,
      paymentMethod: payMethod
    });
    if (!rec.ok) {
      if (payBtn) { payBtn.disabled = false; payBtn.textContent = '🔒 Pay Securely'; }
      toast(`⚠️ ${rec.error}`);
      return;
    }
    const finalId = serverOrderId || rec.order.id;
    if (PG) PG.markEscrowHeld(idempKey, finalId, PR.formatInr(settlement.buyerTotalInr));
    lastReceipt = {
      id: finalId,
      amount: PR.formatInr(settlement.buyerTotalInr),
      method: payMethod.toUpperCase(),
      syncLabel: serverSynced ? 'Live Server Synced ✅' : 'Local Escrow Saved'
    };
    saveCart([]);
    renderModalBody();
    if (payBtn) payBtn.textContent = '🔒 Pay Securely';
    toast(`✅ Paid ${lastReceipt.amount} (${lastReceipt.method}) • ID: ${finalId}`);
  }

  function openModal() {
    ensureModal();
    renderModalBody();
    modalEl.hidden = false;
  }

  function init() {
    ensureHeaderCartButton();
    injectAddToCartButtons();
    const market = document.getElementById('viewMarket');
    if (market && typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(() => {
        ensureHeaderCartButton();
        injectAddToCartButtons();
      });
      mo.observe(market, { childList: true, subtree: true });
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }

  return {
    getCart,
    addItem,
    removeItem,
    clearCart,
    openModal
  };
})();
