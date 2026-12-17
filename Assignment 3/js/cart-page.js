/* cart.html: render cart, change quantity, remove, running total, checkout */
const listEl = document.getElementById("cart-list");
const emptyEl = document.getElementById("cart-empty");
const contentEl = document.getElementById("cart-content");
const totalEl = document.getElementById("cart-total");
const countEl = document.getElementById("cart-items");
const form = document.getElementById("checkout-form");
const successEl = document.getElementById("order-success");
const validateForm = attachValidation(form);

function rowHTML(item) {
  return `
    <div class="cart-row" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h6>${item.name}</h6>
        <p>${formatPrice(item.price)}</p>
      </div>
      <div class="qty-control">
        <button type="button" data-act="dec" aria-label="Decrease quantity" ${item.qty <= 1 ? "disabled" : ""}>&minus;</button>
        <span>${item.qty}</span>
        <button type="button" data-act="inc" aria-label="Increase quantity">+</button>
      </div>
      <p class="line-total">${formatPrice(item.price * item.qty)}</p>
      <button type="button" class="btn-remove" data-act="remove">Remove</button>
    </div>`;
}

function render() {
  const items = Cart.getItems();
  const isEmpty = items.length === 0;
  emptyEl.hidden = !isEmpty;
  contentEl.hidden = isEmpty;
  if (isEmpty) return;

  listEl.innerHTML = items.map(rowHTML).join("");
  countEl.textContent = Cart.count();
  totalEl.textContent = formatPrice(Cart.total());
}

listEl.addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.closest(".cart-row").dataset.id;
  const item = Cart.getItems().find(i => i.id === id);
  if (btn.dataset.act === "inc") Cart.setQty(id, item.qty + 1);
  if (btn.dataset.act === "dec") Cart.setQty(id, item.qty - 1);
  if (btn.dataset.act === "remove") Cart.remove(id);
});

form.addEventListener("submit", e => {
  e.preventDefault();                      // no backend yet (Assignment 4)
  if (Cart.count() === 0) return;
  if (!validateForm()) return;             // invalid -> blocked, errors shown
  document.getElementById("success-name").textContent = form.elements.name.value.trim();
  document.getElementById("success-total").textContent = formatPrice(Cart.total());
  Cart.clear();
  form.reset();
  form.querySelectorAll(".field").forEach(f => f.classList.remove("valid", "invalid"));
  successEl.hidden = false;
  successEl.scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("cart:change", render);
render();
