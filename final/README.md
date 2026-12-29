# Web Technologies Lab Final - Bloody Gaming Store

- Name: Hamza Khalid
- Roll number: FA24-BCS-040
- N = 40, P = 8, Q = 3, T = 4000

## How to run

1. Copy `.env.example` to `.env` and set:
   - `PORT` (optional, default 3000)
   - `MONGO_URI` (MongoDB connection string)
   - `SESSION_SECRET` (any long random string)
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes

| Route | Purpose |
|---|---|
| `GET /` | Home page with all products |
| `GET /products/:id` | Product page, or a 404 if not found |
| `GET /cart` | Cart page with totals and shipping |
| `POST /cart/add/:id` | Add a product to the cart |
| `POST /cart/update/:id` | Change the quantity (0 or less removes) |
| `POST /cart/remove/:id` | Remove one product |
| `POST /cart/clear` | Empty the cart |
| any other URL | 404 page |

## Files changed from the baseline commit

Added or changed:

- `app.js`, `db.js`, `config.js`, `seed.js`
- `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, `README.md`
- `models/Product.js`
- `routes/shop.js`, `routes/cart.js`
- `middleware/locals.js`, `middleware/requestLogger.js`
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/partials/card.ejs`
- `public/style.css`, `public/js/menu.js`, `public/Material_For_Website/`
- `FA24-BCS-040-final.pdf`

Removed: `index.html`, `products.html`, `style.css`, `products.js`, the Assignment 2 PDF

## AI tools used

- Claude (Anthropic)
