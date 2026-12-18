/* Form validation with regular expressions (checkout, login, register) */
const Patterns = {
  name: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
  phone: /^(\+92|0)3\d{2}-?\d{7}$/,          // 0300-1234567, 03001234567, +923001234567
  address: /^[A-Za-z0-9][A-Za-z0-9 ,.#\/'-]{9,119}$/,
  password: /^.{8,64}$/,
};

const Messages = {
  name: "Enter your full name (letters only, 2-50 characters).",
  email: "Enter a valid email, e.g. name@example.com.",
  phone: "Enter a valid mobile number, e.g. 0300-1234567 or +923001234567.",
  address: "Enter your full address (10-120 characters).",
  password: "Password must be 8-64 characters.",
  confirm: "Passwords do not match.",
};

function validateField(input) {
  const secret = input.name === "password" || input.name === "confirm";
  const value = secret ? input.value : input.value.trim();   // never trim passwords

  let ok;
  if (input.name === "confirm") {
    ok = value !== "" && value === input.form.elements["password"].value;
  } else {
    ok = Patterns[input.name].test(value);
    if (input.name === "email") ok = ok && !value.includes("..");
  }

  const box = input.closest(".field");
  box.classList.toggle("valid", ok);
  box.classList.toggle("invalid", !ok);
  box.querySelector(".field-error").textContent = ok ? "" : Messages[input.name];
  return ok;
}

/* Live feedback while typing; returns validateForm() for the submit handler */
function attachValidation(form) {
  const fields = [...form.querySelectorAll("[data-validate]")];
  const confirm = form.elements["confirm"];
  fields.forEach(f => {
    f.addEventListener("input", () => {
      validateField(f);
      if (f.name === "password" && confirm && confirm.value) validateField(confirm);
    });
    f.addEventListener("blur", () => validateField(f));
  });
  return function validateForm() {
    const results = fields.map(validateField);          // validate ALL so every error shows
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) firstBad.focus();
    return results.every(Boolean);
  };
}
