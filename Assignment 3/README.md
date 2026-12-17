# Assignment 3 - Making It Interactive

**Same reference site as Assignment 2:** Bloody Gaming Store.

## Features
- Add to Cart on every product card and on the product page; header badge shows the live item count
- `cart.html`: list, quantity +/-, remove, running total (rendered with `map` / `filter` / `reduce`)
- Checkout form (name, email, phone, address) validated with regular expressions; invalid input blocks submission
- Products loaded from `products.json` with the Fetch API; home grid and product page are built from that data

## Files
| File | Purpose |
|---|---|
| `index.html`, `products.html`, `cart.html` | Pages |
| `products.json` | Product data |
| `js/cart.js` | Cart state, add/update/remove, totals |
| `js/nav.js` | Hamburger menu, cart badge, toast |
| `js/shop.js` | Fetch + render product grid and product page |
| `js/validate.js` | Regex validators for the checkout form |
| `js/cart-page.js` | Cart page rendering and checkout submit |
| `style.css` | Styles (header/footer responsive code from Assignment 2) |

## How to run
`fetch()` does not work from `file://`. Serve the folder with a local server, for example the
**Live Server** extension in VS Code, or run `npx serve .` / `python -m http.server` in this folder.
Images are loaded from `../Material_For_Website/`, so keep that folder next to `assignment-3/`.
