/* Shared header behaviour: hamburger menu, cart badge, toast */
(function () {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("show");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  const badge = document.getElementById("cartCount");
  function updateBadge() {
    if (!badge) return;
    const n = Cart.count();
    badge.textContent = n;
    badge.classList.toggle("has-items", n > 0);
  }
  document.addEventListener("cart:change", updateBadge);
  updateBadge();

  let timer;
  window.showToast = function (message) {
    let toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1800);
  };
})();
