# ENGINE — Web Technologies Lab Final

## Project information

- **Student:** Fateh Ali
- **Registration:** FA24-BCS-032
- **Course:** Web Technologies Lab Final
- **University:** COMSATS University Islamabad, Lahore Campus
- **Project:** ENGINE men's clothing e-commerce site

## Overview

This project extends the ENGINE storefront with an Express and EJS application, MongoDB-backed products, catalog search and pagination, admin session authentication, and protected product management. The existing ENGINE colors, typography, shared header/footer, product imagery, and card styling are retained.

## Technologies

Node.js, Express 4, EJS, MongoDB, Mongoose, express-session, connect-flash, Bootstrap 5, Bootstrap Icons, bcryptjs, JSON Web Tokens, and local CSS/JavaScript/image assets.

## Prerequisites

- Node.js and npm (verified with Node.js 24.12.0 and npm 11.6.2).
- A MongoDB instance reachable through `MONGO_URI`.

## Install and configure

Open a terminal in `final/`:

```powershell
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Keep an existing `.env`; copy the example only when `.env` is absent. Set local values without sharing or committing secrets:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/engine_store
PORT=3000
JWT_SECRET=replace_with_a_long_random_jwt_secret
SESSION_SECRET=replace_with_a_long_random_session_secret
ADMIN_PASSWORD=replace_with_a_strong_admin_password
```

Set both secrets to private, high-entropy values and choose an admin password. The session uses `SESSION_SECRET`, with `JWT_SECRET` as a fallback. `.env` is ignored by Git.

## Seed and run

Start MongoDB, then run these commands from `final/`:

```powershell
npm run seed
npm start
```

The seed command replaces the products collection with the ten records in `data/products.json`. The app connects before listening and uses port 3000 when `PORT` is unset. Open `http://localhost:3000` unless a different `PORT` is configured.

## Customer routes

- `GET /` — product catalog with search, category filter, sort, and pagination.
- `GET /products/:id` — product detail by MongoDB ObjectId.
- `GET /cart`, `GET /checkout`, `GET /login`, `GET /register` — customer pages.
- `GET /api/products` and `GET /api/products/:id` — product API; the single-product API retains the legacy numeric product ID.
- `POST /api/auth/register`, `POST /api/auth/login` — customer authentication API.
- `POST /api/orders` — authenticated order creation API.

Homepage query parameters include `q`, `category`, `sort` (`newest`, `price_asc`, `price_desc`), and `page`.

## Admin routes

`GET /admin/login` and `POST /admin/login` authenticate against `ADMIN_PASSWORD`. The product and logout routes require an admin session:

- `GET /admin/products` — product listing.
- `GET /admin/products/new`, `POST /admin/products` — create a product.
- `GET /admin/products/:id/edit`, `POST /admin/products/:id` — edit and update by MongoDB ObjectId.
- `POST /admin/products/:id/delete` — delete by MongoDB ObjectId.
- `POST /admin/logout` — destroy the admin session.

## Project structure

```text
final/
├── app.js                    # Express setup and application entry point
├── config/db.js              # Shared MongoDB connection
├── controllers/              # Page, product, auth, order, and admin handlers
├── data/products.json        # Ten ENGINE seed records
├── middleware/               # Request logging and access control
├── models/                   # Product, User, and Order Mongoose models
├── public/                   # CSS, JavaScript, Bootstrap, icons, and images
├── routes/                   # Page, product API, auth API, order, and admin routes
├── views/                    # EJS pages and shared partials
├── documentation/
│   ├── report_source.md      # Editable cumulative submission report
│   └── screenshots/          # Genuine browser evidence
├── seed.js
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Completed task summary

1. **Express and EJS:** application setup, middleware, EJS pages, shared layout, static assets, and default port 3000.
2. **Mongoose and seed:** validated Product schema, shared MongoDB connection, and repeatable ten-product seed.
3. **Database product pages:** MongoDB-backed catalog and product detail, with styled not-found pages.
4. **Search and pagination:** case-insensitive search, category filter, safe sort choices, four products per page, and preserved query parameters.
5. **Admin authentication:** environment-backed login, HTTP-only session cookie, flash messaging, route protection, and POST logout.
6. **Admin product CRUD:** protected listing and create/edit/delete forms with schema validation, styled 404 handling, escaped output, and legacy numeric ID compatibility.

## Verification commands

```powershell
npm run seed
npm start
```

Focused HTTP and browser checks were run during implementation. Final evidence and test notes, including capture limitations, are in `documentation/report_source.md`.

## AI tools used

OpenAI ChatGPT/Codex assisted with implementation, code review, troubleshooting, test planning, and documentation. Application results and included screenshots are based on the local project and its MongoDB data.
