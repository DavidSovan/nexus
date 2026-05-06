import { PRODUCTS, CATEGORIES } from "./products.js";
import { getCart, isInCart } from "./cartManager.js";
import { formatStars } from "./utils.js";

let activeCategory = "All";
let onRenderCallback = null;

function getFilteredProducts(searchQuery, sortOrder) {
  const q = searchQuery.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sortOrder === "asc") list.sort((a, b) => a.price - b.price);
  if (sortOrder === "desc") list.sort((a, b) => b.price - a.price);

  return list;
}

function renderBadge(product) {
  if (!product.badge) return "";
  return `<div class="product-badge badge-${product.badge}">${product.badge.toUpperCase()}</div>`;
}

function renderOldPrice(product) {
  if (!product.oldPrice) return "";
  return `<span class="product-price-old">$${product.oldPrice}</span>`;
}

function renderProductCard(product) {
  const inCart = isInCart(product.id);
  const badgeHtml = renderBadge(product);
  const oldPriceHtml = renderOldPrice(product);

  return `
    <div class="product-card" data-id="${product.id}">
      ${badgeHtml}
      <div class="product-img-wrap">
        <img src="${product.img}" alt="${product.name}" loading="lazy"/>
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.desc}</div>
        <div class="rating">
          <span class="stars">${formatStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">$${product.price}</span>
          ${oldPriceHtml}
        </div>
        <button class="add-btn ${inCart ? "in-cart" : ""}" data-id="${product.id}">
          ${inCart ? "✓ In Cart" : "+ Add to Cart"}
        </button>
      </div>
    </div>`;
}

export function renderProducts(searchQuery, sortOrder) {
  const list = getFilteredProducts(searchQuery, sortOrder);
  const grid = document.getElementById("productGrid");
  const info = document.getElementById("resultsInfo");

  if (!grid || !info) return;

  info.innerHTML = `Showing <span>${list.length}</span> of <span>${PRODUCTS.length}</span> products`;

  if (!list.length) {
    grid.innerHTML = `<div class="no-results"><strong>No results</strong>Try a different search or category.</div>`;
    return;
  }

  grid.innerHTML = list.map(renderProductCard).join("");

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      import("./cartManager.js").then(({ addToCart }) => addToCart(id));
    });
  });
}

export function renderFilterTabs() {
  const wrap = document.getElementById("filterTabs");
  if (!wrap) return;

  wrap.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button class="filter-tab ${cat === activeCategory ? "active" : ""}" data-category="${cat}">${cat}</button>`,
  ).join("");

  wrap.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category;
      renderFilterTabs();
      if (onRenderCallback) onRenderCallback();
    });
  });
}

export function setActiveCategory(cat) {
  activeCategory = cat;
}

export function getActiveCategory() {
  return activeCategory;
}

export function onRender(fn) {
  onRenderCallback = fn;
}