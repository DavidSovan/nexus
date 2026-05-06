import { getProductById } from "./products.js";
import { showToast } from "./utils.js";

let cart = {};
let listeners = [];

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function subscribeToCart(fn) {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter((l) => l !== fn);
  };
}

export function getCart() {
  return cart;
}

export function getCartItems() {
  return Object.values(cart);
}

export function getCartCount() {
  return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
}

export function getCartSubtotal() {
  return Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function getCartShipping() {
  const subtotal = getCartSubtotal();
  if (subtotal > 99) return 0;
  return subtotal > 0 ? 9.99 : 0;
}

export function getCartTotal() {
  return getCartSubtotal() + getCartShipping();
}

export function isInCart(productId) {
  return !!cart[productId];
}

export function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  if (cart[productId]) {
    cart[productId].qty++;
  } else {
    cart[productId] = { ...product, qty: 1 };
  }

  notifyListeners();
  showToast(`${product.name} added to cart!`);
}

export function removeFromCart(productId) {
  delete cart[productId];
  notifyListeners();
}

export function changeQuantity(productId, delta) {
  if (!cart[productId]) return;

  cart[productId].qty += delta;
  if (cart[productId].qty <= 0) {
    delete cart[productId];
  }

  notifyListeners();
}

export function clearCart() {
  cart = {};
  notifyListeners();
}

export function checkout() {
  if (!Object.keys(cart).length) return;

  showToast("🎉 Order placed! Thank you for your purchase.");
  clearCart();
}