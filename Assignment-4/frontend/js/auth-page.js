/* login.html and register.html */
function safeNext() {
  const next = new URLSearchParams(window.location.search).get("next") || "";
  return /^[a-z-]+\.html$/.test(next) ? next : "index.html";   // only same-site pages
}

function wireForm(form, action) {
  const errorEl = form.querySelector(".form-error");
  const btn = form.querySelector(".btn-place");
  const label = btn.textContent;
  const validateForm = attachValidation(form);

  form.addEventListener("submit", async e => {
    e.preventDefault();
    errorEl.hidden = true;
    if (!validateForm()) return;

    btn.disabled = true;
    btn.textContent = "Please wait...";
    try {
      await action(form.elements);
      window.location.href = safeNext();
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.hidden = false;
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  wireForm(loginForm, f => Auth.login(f["email"].value.trim(), f["password"].value));
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
  wireForm(registerForm, f => Auth.register(f["name"].value.trim(), f["email"].value.trim(), f["password"].value));
}
