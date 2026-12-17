// local part @ domain . tld (2+ letters); no spaces, no double dots
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

const field = document.getElementById("field");
const input = document.getElementById("email");
const msg   = document.getElementById("msg");

function validate() {
  const value = input.value.trim();
  field.classList.remove("valid", "invalid");

  if (value === "") {                 // neutral state when empty
    msg.textContent = "";
    return;
  }
  if (EMAIL_REGEX.test(value) && !value.includes("..")) {
    field.classList.add("valid");
    msg.textContent = "\u2714 Valid email address";
  } else {
    field.classList.add("invalid");
    msg.textContent = "\u2716 Enter a valid email, e.g. name@example.com";
  }
}

input.addEventListener("input", validate);
