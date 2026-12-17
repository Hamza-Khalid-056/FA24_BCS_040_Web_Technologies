# Assignment 4 - Backend (Node.js + Express + MongoDB)

Mongo DB Attached

## Run
1. `cd server`
2. `npm install`
3. Copy `.env.example` to `.env` (PowerShell: `copy .env.example .env`) and set `JWT_SECRET` to a long random string.
   For Atlas, also set `MONGO_URI`.
4. `npm run seed`   (loads the 6 products into MongoDB)
5. `npm start`      -> open http://localhost:3000

## API
| Method | Route                 | Auth         | Success               | Errors    |
| GET    | `/api/products`       | -            | 200 list              | -         |
| GET    | `/api/products/:id`   | -            | 200 product           | 404       |
| POST   | `/api/auth/register`  | -            | 201 `{ user, token }` | 400, 409  |
| POST   | `/api/auth/login`     | -            | 200 `{ user, token }` | 400, 401  |
| POST   | `/api/orders`         | Bearer token | 201 `{ order }`       | 400, 401  |

Passwords are hashed with bcrypt. Tokens are JWTs that expire after 2 hours.
Middleware: `middleware/logger.js` (request logger) and `middleware/auth.js` (token check).

Screenshots