# Restaurant API

A minimal Express-based REST API for managing a restaurant's menu, customers, authentication, and orders. This project uses an in-memory datastore and demonstrates routing, validation, middleware, and JWT-based authentication.

**Status:** Example / learning project — not production-ready.

**Tech:** Node.js, Express, bcrypt, jsonwebtoken, express-validator, dotenv

**Quick summary:**
- **Auth:** `/auth/signup`, `/auth/login` (returns a JWT)
- **Menu:** `/menu` (list/add/update/delete)
- **Customers:** `/customers` (list/add)
- **Orders:** `/orders` (list/create/update status/update order)

**Prerequisites**
- Node.js 16+ installed

**Install**
Open a terminal in the project root and run:

```powershell
npm install
```

**Environment**
Create a `.env` file in the project root with at least:

```text
PORT=3000
JWT_SECRET=your_jwt_secret_here
```

The server uses `dotenv` and falls back to `PORT=3000` when `PORT` is not set.

**Run**

Start directly with Node:

```powershell
node src/server.js
```

Or add a `start` script in `package.json` and run `npm start`:

```json
"scripts": {
  "start": "node src/server.js"
}
```

The server will print the listening URL, e.g. `http://localhost:3000`.

**API Endpoints (summary)**

Base URL: `http://localhost:<PORT>`

- **Auth** (`/auth`)
  - `POST /auth/signup` — Register a customer. Body: `{ name, email, password }` (password min length 10)
  - `POST /auth/login` — Login. Body: `{ email, password }`. Returns `{ token }` on success.

- **Menu** (`/menu`)
  - `GET /menu` — List menu items
  - `POST /menu/add` — Add item. Body: `{ name, price }` (price > 0)
  - `PUT /menu/:id` — Update item
  - `DELETE /menu/:id` — Remove item

- **Customers** (`/customers`)
  - `GET /customers` — List customers
  - `POST /customers/add` — Add customer. Body: `{ name, phone, email }`

- **Orders** (`/orders`)
  - `GET /orders` — List orders
  - `GET /orders/:id` — Get a single order
  - `POST /orders/add` — Create order. Body: `{ customerId, menuItemId, quantity? }`
  - `PUT /orders/update-status/:id` — Update order status. Body: `{ status }` where status is one of: `Order Placed`, `Order Preparing`, `Order Delivered`, `Order Cancelled`
  - `PUT /orders/update-order/:id` — Update order items. Body: `{ menuItemId, quantity? }`

Note: Authentication middleware may be used for protected routes depending on project configuration.

**Examples**

Register (signup):

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"securepassword"}'
```

Login (returns a JWT):

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"securepassword"}'
```

Create an order (example):

```bash
curl -X POST http://localhost:3000/orders/add \
  -H "Content-Type: application/json" \
  -d '{"customerId":1, "menuItemId":2, "quantity":1}'
```

If a route requires authentication, include the JWT in the `Authorization` header:

```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:3000/orders
```

**Project structure (important files)**

- `src/app.js` — Express app, mounting routes and middleware
- `src/server.js` — Loads `dotenv` and starts the server
- `src/routes/` — Route definitions (`authRoutes.js`, `menuRoutes.js`, `customerRoutes.js`, `orderRoutes.js`)
- `src/controllers/` — Route handlers
- `src/database/memory.js` — In-memory datastore used for demo
- `src/middlewares/` — Logging, error handling, 404 handlers

**Notes & Next steps**
- This project uses an in-memory data store; data is not persisted across restarts.
- For production use: add persistent storage (database), input sanitization, rate limiting, stricter auth, and tests.

**License**
This repository has no license specified. Add a license file if you intend to reuse or publish.

**Questions / help**
Open an issue or ask for help in the repo — I can help add a `start` script, add `.env` sample, or expand the API docs with full request/response examples.
