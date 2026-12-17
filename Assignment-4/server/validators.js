// Server-side validation (never trust the browser, even though the frontend validates too)
const PATTERNS = {
  name: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
  phone: /^(\+92|0)3\d{2}-?\d{7}$/,
  address: /^[A-Za-z0-9][A-Za-z0-9 ,.#\/'-]{9,119}$/,
};

const isString = v => typeof v === "string";
const okName = v => isString(v) && PATTERNS.name.test(v.trim());
const okEmail = v => isString(v) && PATTERNS.email.test(v.trim()) && !v.includes("..");
const okPhone = v => isString(v) && PATTERNS.phone.test(v.trim());
const okAddress = v => isString(v) && PATTERNS.address.test(v.trim());
const okPassword = v => isString(v) && v.length >= 8 && v.length <= 64;

function validateRegister(body) {
  const b = body || {};
  const errors = [];
  if (!okName(b.name)) errors.push("Enter a valid name (letters only, 2-50 characters)");
  if (!okEmail(b.email)) errors.push("Enter a valid email address");
  if (!okPassword(b.password)) errors.push("Password must be 8-64 characters");
  return errors;
}

function validateShipping(shipping) {
  const s = shipping || {};
  const errors = [];
  if (!okName(s.name)) errors.push("Enter a valid name");
  if (!okEmail(s.email)) errors.push("Enter a valid email address");
  if (!okPhone(s.phone)) errors.push("Enter a valid phone number");
  if (!okAddress(s.address)) errors.push("Enter a valid address (10-120 characters)");
  return errors;
}

module.exports = { validateRegister, validateShipping };
