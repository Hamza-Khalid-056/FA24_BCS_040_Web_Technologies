/* Cart state (in memory) + optional persistence in localStorage */
const Cart = (() => {
  const KEY = "bloody_cart";
  let items = load();

  function load() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (err) { /* storage blocked */ }
  }
  function changed() {
    save();
    document.dispatchEvent(new CustomEvent("cart:change"));
  }

  return {
    getItems: () => items.map(item => ({ ...item })),

    add(product, qty = 1) {
      const exists = items.some(item => item.id === product.id);
      items = exists
        ? items.map(item => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
        : [...items, { id: product.id, name: product.name, price: product.price, image: product.image, qty }];
      changed();
    },

    setQty(id, qty) {
      items = items.map(item => item.id === id ? { ...item, qty: Math.max(1, qty) } : item);
      changed();
    },

    remove(id) {
      items = items.filter(item => item.id !== id);
      changed();
    },

    clear() {
      items = [];
      changed();
    },

    count: () => items.reduce((sum, item) => sum + item.qty, 0),
    total: () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
  };
})();

function formatPrice(n) {
  return "Rs." + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
