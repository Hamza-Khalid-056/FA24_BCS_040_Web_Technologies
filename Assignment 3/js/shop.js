/* Home page grid + product detail page, both rendered from products.json (Fetch API) */
let allProducts = [];

async function loadProducts() {
  const res = await fetch("products.json");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

function cardHTML(p) {
  return `
    <article class="col">
      <a href="products.html?id=${encodeURIComponent(p.id)}" class="text-decoration-none">
        <div class="card product-card">
          <img src="${p.image}" class="card-img-top img-fluid" alt="${p.name}">
          <div class="card-body px-0">
            <h6 class="card-title text-truncate">${p.name}</h6>
            <p class="card-text fw-bold">${formatPrice(p.price)}</p>
          </div>
        </div>
      </a>
      <button type="button" class="btn-add" data-add="${p.id}">Add to cart</button>
    </article>`;
}

function renderGrid(el, list) {
  el.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : '<p class="empty-note">No products in this category yet.</p>';
}

function showLoadError(el) {
  el.innerHTML =
    '<p class="empty-note">Could not load products. Open this site through a local server ' +
    "(e.g. VS Code Live Server), not by double-clicking the file.</p>";
}

/* ---------- home page ---------- */
async function initHome() {
  const gridMain = document.getElementById("grid-main");
  const gridAudio = document.getElementById("grid-audio");
  try {
    allProducts = await loadProducts();
  } catch (err) {
    showLoadError(gridMain);
    console.warn("products.json failed to load:", err.message);
    return;
  }
  renderGrid(gridMain, allProducts.filter(p => p.category === "mouse"));
  renderGrid(gridAudio, allProducts.filter(p => p.category === "headphone"));

  document.querySelectorAll("[data-category]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-category]").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderGrid(gridMain, allProducts.filter(p => p.category === tab.dataset.category));
    });
  });
}

/* ---------- product detail page ---------- */
async function initProduct() {
  const main = document.querySelector("main");
  let products;
  try {
    products = await loadProducts();
  } catch (err) {
    main.innerHTML = '<p class="empty-note">Could not load product data. Use a local server.</p>';
    console.warn("products.json failed to load:", err.message);
    return;
  }
  allProducts = products;

  const id = new URLSearchParams(window.location.search).get("id");
  const product = products.find(p => p.id === id);
  if (!product) {
    main.innerHTML = '<p class="empty-note">Product not found. <a href="index.html">Back to shop</a></p>';
    return;
  }

  document.title = product.name;
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-price").textContent = formatPrice(product.price);
  document.getElementById("color").textContent = product.color;
  const img = document.getElementById("product-image");
  img.src = product.image;
  img.alt = product.name;

  const desc = document.getElementById("product-description");
  if (product.description) {
    desc.textContent = product.description;
    desc.classList.remove("d-none");
  }
  document.getElementById("product-features").innerHTML =
    (product.features || []).map(f => `<li>${f}</li>`).join("");

  document.getElementById("add-to-cart").dataset.add = product.id;
}

/* ---------- Add to cart (works on every page via delegation) ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const product = allProducts.find(p => p.id === btn.dataset.add);
  if (!product) return;
  Cart.add(product);
  showToast(product.name + " added to cart");
});

if (document.getElementById("grid-main")) initHome();
if (document.getElementById("product-name")) initProduct();
