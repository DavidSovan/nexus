import {
  subscribeToCart,
  getCartItems,
  getCartSubtotal,
  getCartShipping,
  getCartTotal,
  changeQuantity,
  removeFromCart,
  checkout as doCheckout,
} from "./cartManager.js";

function renderCartItems() {
  const items = getCartItems();
  const cartEl = document.getElementById("cartItems");

  if (!cartEl) return;

  if (!items.length) {
    cartEl.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🛒</div>
      <p>Your cart is empty.<br/>Add some products to get started.</p>
    </div>`;
    return;
  }

  cartEl.innerHTML = items
    .map(
      (item) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          <button class="remove-btn" data-id="${item.id}">✕</button>
        </div>
      </div>
    `,
    )
    .join("");

  cartEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      const delta = parseInt(btn.dataset.delta, 10);
      changeQuantity(id, delta);
    });
  });

  cartEl.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      removeFromCart(id);
    });
  });
}

function renderCartSummary() {
  const subtotal = getCartSubtotal();
  const shipping = getCartShipping();
  const total = getCartTotal();

  const summaryEl = document.getElementById("cartSummary");
  if (!summaryEl) return;

  summaryEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 && subtotal > 0 ? '<span style="color:var(--green)">Free</span>' : shipping > 0 ? "$" + shipping.toFixed(2) : "—"}</span></div>
    <div class="summary-row total"><span>Total</span><span class="val">$${total.toFixed(2)}</span></div>
  `;

  const btn = document.getElementById("checkoutBtn");
  if (btn) btn.disabled = subtotal === 0;
}

function updateCartBadge() {
  const count = getCartItems().reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = count;
}

export function renderCart() {
  renderCartItems();
  renderCartSummary();
  updateCartBadge();
}

export function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
}

export function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
}

export function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  if (drawer?.classList.contains("open")) {
    closeCart();
  } else {
    openCart();
  }
}

export function checkout() {
  doCheckout();
}

export function initControls() {
  subscribeToCart(renderCart);

  document.getElementById("cartBtn")?.addEventListener("click", toggleCart);
  document.getElementById("cartClose")?.addEventListener("click", toggleCart);
  document.getElementById("cartOverlay")?.addEventListener("click", toggleCart);
  document.getElementById("checkoutBtn")?.addEventListener("click", checkout);
}