const MIN_QTY = 1;
let quantity = MIN_QTY;

const qtyEl   = document.getElementById("qty");
const minusEl = document.getElementById("minus");
const plusEl  = document.getElementById("plus");
const hintEl  = document.getElementById("hint");

function render() {
  qtyEl.textContent = quantity;
  minusEl.disabled = quantity <= MIN_QTY;          // never below 1
  hintEl.textContent = quantity === MIN_QTY ? "Minimum quantity is 1" : "";
}

plusEl.addEventListener("click", () => {
  quantity++;
  render();
});

minusEl.addEventListener("click", () => {
  if (quantity > MIN_QTY) quantity--;              // guard in logic, not only in the UI
  render();
});

render();
