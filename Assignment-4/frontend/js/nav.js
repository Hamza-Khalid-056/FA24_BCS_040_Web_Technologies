/* Shared header behaviour: hamburger menu, cart badge, sign in / logout link, toast */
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

  const authLink = document.getElementById("authLink");
  if (authLink && typeof Auth !== "undefined") {
    if (Auth.isLoggedIn()) {
      const user = Auth.getUser();
      authLink.textContent = "Logout" + (user && user.name ? " (" + user.name.split(" ")[0] + ")" : "");
      authLink.href = "#";
      authLink.addEventListener("click", e => {
        e.preventDefault();
        Auth.logout();
        window.location.href = "index.html";
      });
    } else {
      authLink.textContent = "Sign in";
      authLink.href = "login.html";
    }
  }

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
