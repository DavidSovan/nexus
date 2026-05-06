import { renderProducts, renderFilterTabs, onRender } from "./modules/productRenderer.js";
import { initControls, renderCart } from "./modules/controls.js";

function getSearchQuery() {
  return document.getElementById("searchInput")?.value || "";
}

function getSortOrder() {
  return document.getElementById("priceSort")?.value || "";
}

function doRender() {
  renderProducts(getSearchQuery(), getSortOrder());
}

function init() {
  initControls();
  renderFilterTabs();
  doRender();
  renderCart();

  document.getElementById("searchInput")?.addEventListener("input", doRender);
  document.getElementById("priceSort")?.addEventListener("change", doRender);

  onRender(doRender);
}

document.addEventListener("DOMContentLoaded", init);