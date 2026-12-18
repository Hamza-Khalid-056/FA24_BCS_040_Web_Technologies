/* Home page grid + product detail page, both rendered from the REST API (fetch) */
let allProducts = [];

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const err = new Error("HTTP " + res.status);
    err.status = res.status;
    throw err;
  }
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
    '<p class="empty-note">Could not load products. Is the server running? (run <code>npm start</code> in the server folder)</p>';
}

/* ---------- home page ---------- */
async function initHome() {
  const gridMain = document.getElementById("grid-main");
  const gridAudio = document.getElementById("grid-audio");
  try {
    allProducts = await fetchJSON("/api/products");
  } catch (err) {
    showLoadError(gridMain);
    showLoadError(gridAudio);
    console.warn("GET /api/products failed:", err.message);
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
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    main.innerHTML = '<p class="empty-note">Product not found. <a href="index.html">Back to shop</a></p>';
    return;
  }

  let product;
  try {
    product = await fetchJSON("/api/products/" + encodeURIComponent(id));   // 404 if unknown
  } catch (err) {
    main.innerHTML = err.status === 404
      ? '<p class="empty-note">Product not found. <a href="index.html">Back to shop</a></p>'
      : '<p class="empty-note">Could not load product data. Is the server running?</p>';
    return;
  }
  allProducts = [product];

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
