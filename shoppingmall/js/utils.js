// =============================================
//  공통 유틸리티 (장바구니 + 토스트 + 헤더)
// =============================================

/* ─ 장바구니 로컬스토리지 헬퍼 ─ */
export const Cart = {
  _key: 'fruit_cart',

  getAll() {
    try { return JSON.parse(localStorage.getItem(this._key)) || []; }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem(this._key, JSON.stringify(items));
    this._updateBadge();
  },

  add(product) {
    const items = this.getAll();
    const idx   = items.findIndex(i => i.id === product.id);
    if (idx > -1) {
      items[idx].qty += 1;
    } else {
      items.push({ ...product, qty: 1 });
    }
    this.save(items);
  },

  remove(productId) {
    const items = this.getAll().filter(i => i.id !== productId);
    this.save(items);
  },

  updateQty(productId, qty) {
    const items = this.getAll();
    const idx   = items.findIndex(i => i.id === productId);
    if (idx > -1) {
      if (qty <= 0) { items.splice(idx, 1); }
      else          { items[idx].qty = qty; }
    }
    this.save(items);
  },

  clear() { localStorage.removeItem(this._key); this._updateBadge(); },

  count() { return this.getAll().reduce((s, i) => s + i.qty, 0); },

  total() { return this.getAll().reduce((s, i) => s + i.price * i.qty, 0); },

  _updateBadge() {
    const el = document.getElementById('cart-count');
    if (el) el.textContent = this.count();
  }
};

/* ─ 토스트 알림 ─ */
export function showToast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast${type === 'error' ? ' error' : ''}`;
  t.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${msg}`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

/* ─ 가격 포맷 ─ */
export function formatPrice(n) {
  return Number(n).toLocaleString('ko-KR') + '원';
}

/* ─ 헤더 장바구니 카운트 초기화 ─ */
export function initCartBadge() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = Cart.count();
}
