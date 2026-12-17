const products = [
  "SG5 Wireless Gaming Mouse",
  "R77 Ultra Dock Dual Mode Wireless Mouse",
  "R80 Plus 2.4G Wireless Gaming Mouse",
  "R73 Pro Dual Mode Wireless Mouse",
  "G260 Virtual 7.1 Surround USB Gaming Headset",
  "MR720 Naraka RGB Wireless Gaming Headset",
  "B930 Mechanical Gaming Keyboard",
  "B820R Light Strike Keyboard",
  "Bloody Punk Mouse Pad",
  "Naraka Edition Gaming Mouse Bungee",
];

const searchEl  = document.getElementById("search");
const resultsEl = document.getElementById("results");
const countEl   = document.getElementById("count");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function render(query) {
  const q = query.trim().toLowerCase();
  const matches = products.filter(name => name.toLowerCase().includes(q));

  resultsEl.innerHTML = "";
  if (matches.length === 0) {
    resultsEl.innerHTML = '<li class="empty">No products found</li>';
  } else {
    const re = q ? new RegExp("(" + escapeRegExp(q) + ")", "ig") : null;
    resultsEl.innerHTML = matches
      .map(name => "<li>" + (re ? name.replace(re, "<mark>$1</mark>") : name) + "</li>")
      .join("");
  }
  countEl.textContent = "Showing " + matches.length + " of " + products.length + " products";
}

searchEl.addEventListener("input", e => render(e.target.value));
render("");   // show the full list on load
