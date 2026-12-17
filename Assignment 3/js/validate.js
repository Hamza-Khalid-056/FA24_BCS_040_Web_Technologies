/* Checkout validation with regular expressions */
const Patterns = {
  name:  /^[A-Za-z][A-Za-z .'-]{1,49}$/,
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
  phone: /^(\+92|0)3\d{2}-?\d{7}$/,          // 0300-1234567, 03001234567, +923001234567
  address: /^[A-Za-z0-9][A-Za-z0-9 ,.#\/'-]{9,119}$/,
};

const Messages = {
  name:  "Enter your full name (letters only, 2-50 characters).",
  email: "Enter a valid email, e.g. name@example.com.",
  phone: "Enter a valid mobile number, e.g. 0300-1234567 or +923001234567.",
  address: "Enter your full address (10-120 characters).",
};

function validateField(input) {
  const value = input.value.trim();
  const ok = Patterns[input.name].test(value) && !value.includes("..");
  const box = input.closest(".field");
  box.classList.toggle("valid", ok);
  box.classList.toggle("invalid", !ok);
  box.querySelector(".field-error").textContent = ok ? "" : Messages[input.name];
  return ok;
}

/* Live feedback while typing; returns validateForm() for the submit handler */
function attachValidation(form) {
  const fields = [...form.querySelectorAll("[data-validate]")];
  fields.forEach(f => {
    f.addEventListener("input", () => validateField(f));
    f.addEventListener("blur", () => validateField(f));
  });
  return function validateForm() {
    const results = fields.map(validateField);          // validate ALL so every error shows
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) firstBad.focus();
    return results.every(Boolean);
  };
}
