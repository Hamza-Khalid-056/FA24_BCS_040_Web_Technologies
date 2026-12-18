/* cart.html: render cart, change quantity, remove, running total, checkout -> POST /api/orders */
const listEl = document.getElementById("cart-list");
const emptyEl = document.getElementById("cart-empty");
const contentEl = document.getElementById("cart-content");
const totalEl = document.getElementById("cart-total");
const countEl = document.getElementById("cart-items");
const form = document.getElementById("checkout-form");
const successEl = document.getElementById("order-success");
const noticeEl = document.getElementById("login-notice");
const errorEl = document.getElementById("order-error");
const submitBtn = form.querySelector(".btn-place");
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

function showNotice(message) {
  noticeEl.querySelector("span").textContent = message;
  noticeEl.hidden = false;
  noticeEl.scrollIntoView({ behavior: "smooth" });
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

form.addEventListener("submit", async e => {
  e.preventDefault();
  errorEl.hidden = true;
  if (Cart.count() === 0) return;
  if (!validateForm()) return;                     // invalid -> blocked, errors shown
  if (!Auth.isLoggedIn()) {
    showNotice("Please log in to place your order.");
    return;
  }

  const shipping = {
    name: form.elements["name"].value.trim(),
    email: form.elements["email"].value.trim(),
    phone: form.elements["phone"].value.trim(),
    address: form.elements["address"].value.trim(),
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Placing order...";
  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...Auth.authHeader() },
      body: JSON.stringify({
        items: Cart.getItems().map(i => ({ productId: i.id, qty: i.qty })),
        shipping,
      }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 401) {                      // token missing / expired
      Auth.logout();
      showNotice("Your session expired. Please log in again.");
      return;
    }
    if (!res.ok) throw new Error(data.error || "Could not place order");

    document.getElementById("success-name").textContent = shipping.name;
    document.getElementById("success-order-id").textContent = "#" + data.order.id.slice(-6).toUpperCase();
    document.getElementById("success-total").textContent = formatPrice(data.order.total);
    Cart.clear();
    form.reset();
    form.querySelectorAll(".field").forEach(f => f.classList.remove("valid", "invalid"));
    noticeEl.hidden = true;
    successEl.hidden = false;
    successEl.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    errorEl.textContent = err instanceof TypeError ? "Could not reach the server. Is it running?" : err.message;
    errorEl.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Place order";
  }
});

/* Prefill from the logged-in account and show the login notice if needed */
const user = Auth.getUser();
if (Auth.isLoggedIn() && user) {
  form.elements["name"].value = user.name || "";
  form.elements["email"].value = user.email || "";
} else {
  noticeEl.hidden = false;
}

document.addEventListener("cart:change", render);
render();
