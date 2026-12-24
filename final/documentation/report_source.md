# Lab Final Project Inspection

**Student:** Fateh Ali  
**Registration number:** FA24-BCS-032  
**Personal values:** N = 32, P = 10, S = 4, L = 4  
**Inspection status:** Initial inspection only. No application code changed. No task is marked complete.

## Scope and limitation

The inspected project is `final/server`. The exam brief containing the exact requirements and required order for Tasks 1–6 was not present in `final/` or among the text-readable project files. Therefore, the feature inventory below is evidence from source code, while exact Task 1 satisfied/partial/missing classifications remain unverified until the brief is supplied.

## 1. Current project structure

- `server/server.js`: Express app setup, middleware, page/API mounts, error handling and database-gated startup.
- `server/config/`: MongoDB connection.
- `server/routes/`: page, product, authentication and order routes.
- `server/controllers/`: product, authentication and order handlers.
- `server/models/`: Mongoose User, Product and Order schemas.
- `server/middleware/`: request logger and JWT protection.
- `server/views/`: EJS home, product, cart, checkout, login and register pages.
- `server/public/css/`: ENGINE styling.
- `server/public/js/`: storefront, product, cart, checkout and auth browser behavior.
- `server/public/images/`: local product/banner images and a `ss/` folder containing numbered PNG files (not treated as newly captured evidence).
- `server/data/products.json` and `server/seed.js`: product seed source and importer.
- `server/.env` (ignored by Git): local MongoDB URI, port and JWT secret keys. Values were not included in this report.
- `server/package.json` and `package-lock.json`: dependency declarations and lockfile.
- `server/node_modules/`: installed dependencies are present in the working copy.
- `documentation/report_source.md`: this editable report; `documentation/screenshots/` is prepared for genuine screenshots.

## 2. Existing functionality relevant to Tasks 1–6

Source code currently implements a product catalog grouped into New In, Tops, Bottoms and Suits; MongoDB-backed product listing and detail APIs; product detail pages; a browser `localStorage` cart with quantity changes/removal; registration and login APIs using bcrypt password hashes and JWTs; login/register pages; token verification middleware; and an authenticated checkout endpoint that validates customer details and cart items, reloads prices from MongoDB, and saves orders. The interface uses EJS, the existing ENGINE CSS and local image assets. These are code-level observations, not runtime verification.

## 3–5. Task 1 requirement status

| Classification | Inspection result |
| --- | --- |
| Already satisfied | Cannot classify against the exam: exact Task 1 requirement text is unavailable. Existing relevant implementation includes registration, login, password hashing, JWT issuance/verification, and authenticated order creation. |
| Partially satisfied | Cannot classify without knowing the required behavior, fields, constraints, UI, storage rules, or evidence specified by Task 1. |
| Missing | Cannot classify without the Task 1 checklist. No missing requirement is inferred from absent code alone. |

Please provide the lab final brief (or paste Task 1–6) before using these categories as a compliance checklist. The feature inventory above should help compare it quickly.

## 6. Compatibility issues and risks

- The email regular expression in `controllers/authController.js` is `/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/`; its escaped character-class content appears inconsistent with the conventional whitespace exclusion and should be checked against the exam’s validation requirement.
- `views/cart.ejs` and other views reference Bootstrap CSS 5.3.8 while some scripts reference 5.3.3. CDN availability and version alignment affect runtime behavior.
- `server.js` waits for MongoDB before listening. A missing, invalid, or unreachable `MONGO_URI` prevents the web app from starting.
- JWT signing and verification depend on `JWT_SECRET`; `.env` is ignored, so each environment must provide its own values.
- Product, cart, and order behavior is not verified against a live database or browser in this inspection.
- The catalog is seeded from `data/products.json`; the browser cart stores IDs and quantities in local storage while the backend recalculates prices from MongoDB.
- Dependencies are declared with version ranges and a lockfile; actual Node.js version compatibility should be checked before deployment, especially for the declared Mongoose major version.

## 7. Recommended minimal changes for Task 1

Wait for the exact Task 1 wording, map each criterion to the existing files above, then change only unmet criteria. Reuse the existing route/controller/model/middleware/UI where it already satisfies the brief. Verify the requested behavior and capture genuine screenshots before marking anything done. Preserve existing ENGINE presentation.

## 8. Dependencies and scripts currently present

Runtime dependencies in `server/package.json`: `bcryptjs`, `dotenv`, `ejs`, `express`, `jsonwebtoken`, and `mongoose`. Development dependency: `nodemon`.

Scripts:

- `npm start` — `node server.js`
- `npm run dev` — `nodemon server.js`
- `npm run seed` — `node seed.js`

No test, lint, or build script is declared. The package manifest does not declare a Node.js engine requirement.

## Documentation evidence

No screenshots were captured during this inspection. The existing numbered images under `server/public/images/ss/` were not copied or represented as task evidence. No task is complete based on this report.

## Task 1 — Express Server and EJS Views

**Status:** Implementation and command-line/runtime checks completed. Genuine browser screenshots are blocked because this environment has no browser executable or browser-control tool. The task documentation is therefore not complete.

### Implementation

- Moved the application files from `server/` to the `final/` root and added `app.js` as the entry point. `server/` is now empty, but Windows refused to remove it while a Node process was running; PID 9508 owns port 5000, and process details were inaccessible.
- Kept Express, EJS, URL-encoded and JSON parsing, static serving, request logging, API routers, error handling, and the existing MongoDB connection. The listener starts independently, so page routes remain accessible if MongoDB is unavailable; database-backed APIs still require MongoDB.
- Added `GET /products/:id`, changed the existing product card URLs to that route, and updated the existing product page script to read the ID from the path. No new database lookup or catalog behavior was added.
- Added shared `views/partials/header.ejs` and `footer.ejs`; both required pages include them. The original ENGINE header/footer structure and styles remain in use.
- Declared Bootstrap 5.3.8 and Bootstrap Icons 1.11.3 and served their CSS, JavaScript, and icon fonts locally under `public/vendor/`.
- Updated package scripts to start `app.js`; `npm run seed` remains the existing seed command. The root `.gitignore` excludes `node_modules/` and `.env`.
- The prompt gives conflicting unset-port defaults (5000 in the server requirement, 3000 in the test paragraph). The implementation follows the explicit server requirement and defaults to 5000.

### Verification results

- `npm install` — PASS after allowing registry access; package lock updated. npm reported 6 audit findings (3 moderate, 3 high); no automatic dependency upgrades were applied.
- `npm ls --depth=0` — PASS; declared packages are installed.
- `npm start` with `PORT=5107` — PASS; app listened and connected to MongoDB database `engine_store`.
- `npm start` with the `.env` port (5000) — BLOCKED for this launch because port 5000 was already bound by PID 9508. That existing process was left running.
- HTTP checks on port 5107 — PASS: `/` and `/products/13` returned 200; `/api/products/13` returned product ID 13; `/cart`, `/checkout`, `/login`, and `/register` returned 200.
- Shared header and footer — PASS by checking both rendered page responses. Source includes are present in both `index.ejs` and `product.ejs`.
- Static checks — PASS: local ENGINE CSS, banner/product images, Bootstrap CSS/JS, Bootstrap Icons CSS, and the icon font returned 200.
- `node --check app.js`, `node --check routes/pageRoutes.js`, `node --check public/js/script.js`, and `node --check public/js/product.js` — PASS.
- `npm run seed` — PASS with MongoDB available; 16 source products were upserted and 16 total products were present.
- Browser visual check/screenshots — BLOCKED: no browser executable or browser-control tool is available. No screenshots were created or represented as evidence.

### Task 1 checklist

| Requirement | Status | Evidence |
| --- | --- | --- |
| Express app at `app.js`, EJS, dotenv, body parsing, static assets and route modules | PASS | `app.js`; HTTP requests on port 5107 |
| Root package dependencies and `npm start`/`npm run seed` scripts | PASS | `package.json`, `package-lock.json`; install/start/seed results above |
| Existing local CSS, images and framework assets served from `public/` | PASS | HTTP 200 checks for CSS, images and vendor assets |
| Shared EJS header/footer included by homepage and product view | PASS | `views/partials/`; rendered output checks |
| `GET /` and `GET /products/:id` render the existing pages | PASS | Both returned HTTP 200 |
| Preserve existing APIs/pages and MongoDB-backed functions | PASS | API and legacy-page HTTP checks; MongoDB connected; seed succeeded |
| Start on configured/default port 5000 | BLOCKED for the default-port launch | Port 5000 was occupied by PID 9508; same app passed on 5107 |
| Genuine homepage and product browser screenshots | BLOCKED | Browser unavailable; screenshots folder remains empty |
| Cumulative PDF with code and screenshot evidence | BLOCKED pending genuine screenshots | PDF/source can include selectable text, but browser evidence is unavailable |

### Changed and moved files

The previous `server/` project contents were moved into the application root: configuration, controllers, data, middleware, models, public assets, routes, seed script, package files, and views. The old `server.js` was replaced by `app.js`. Additional changes are limited to the following:

- `app.js` (new root entry point)
- `config/db.js` (propagate connection errors to the caller)
- `routes/pageRoutes.js` (required product URL)
- `public/js/script.js` and `public/js/product.js` (product URL format)
- `views/index.ejs` and `views/product.ejs` (shared partial includes and local framework links)
- `views/partials/header.ejs` and `views/partials/footer.ejs` (new shared markup)
- `package.json` and `package-lock.json` (entry point, scripts, framework assets)
- `public/vendor/bootstrap/` and `public/vendor/bootstrap-icons/` (local framework assets)

### Selectable source code

The following code is embedded below as text so it remains selectable in the PDF.


#### `app.js`

```javascript
require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const loggerMiddleware = require("./middleware/loggerMiddleware");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const pageRoutes = require("./routes/pageRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", pageRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found." });
});

app.use((error, req, res, next) => {
  console.error(error);
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }
  res.status(500).json({ success: false, message: "Internal server error." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

  connectDB().catch((error) => {
    console.error("MongoDB connection is unavailable; page routes remain available.", error.message);
  });
}

module.exports = app;
```

#### `config/db.js`

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");
    console.log("Database:", mongoose.connection.name);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;
```

#### `routes/pageRoutes.js`

```javascript
const express = require("express");
const router = express.Router();

// Homepage
router.get("/", (req, res) => {
  res.render("index");
});

// Product detail page
router.get("/products/:id", (req, res) => {
  res.render("product", { productId: req.params.id });
});

// Cart page
router.get("/cart", (req, res) => {
  res.render("cart");
});

// Checkout page
router.get("/checkout", (req, res) => {
  res.render("checkout");
});

// Registration page
router.get("/register", (req, res) => {
  res.render("register");
});

// Login page
router.get("/login", (req, res) => {
  res.render("login");
});

module.exports = router;
```

#### `package.json`

```json
{
  "name": "engine-assignment-4",
  "version": "1.0.0",
  "description": "ENGINE menswear e-commerce website with Express, MongoDB and REST APIs",
  "main": "app.js",
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js",
    "seed": "node seed.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "bcryptjs": "^3.0.3",
    "bootstrap": "5.3.8",
    "bootstrap-icons": "1.11.3",
    "dotenv": "^18.0.10",
    "ejs": "^7.0.2",
    "express": "^4.21.2",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.13.4"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```

#### `views/partials/header.ejs`

```html
<nav class="<%= page === 'product' ? 'navbar sticky-top custom-navbar scrolled border-bottom' : 'navbar sticky-top custom-navbar' %>">
      <div class="container-fluid flex-wrap px-4 align-items-start">
        <div class="d-flex w-100 justify-content-between align-items-center">
          <div class="nav-section">
            <button
              class="navbar-toggler border-0 p-0 d-flex align-items-center gap-2 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainMenu"
            >
              <span class="navbar-toggler-icon"></span>
              <span class="menu-label d-none d-md-inline">Menu</span>
            </button>
          </div>

          <div class="nav-section center-section text-section">
            <a
              class="navbar-brand custom-brand <%= page === 'product' ? 'fw-medium ' : '' %>m-0 text-uppercase"
              href="/"
              >Engine</a
            >
          </div>

          <div
            class="nav-section d-flex align-items-center gap-3 justify-content-end"
          >
            <a
              href="#"
              class="text-decoration-none fs-5 <%= page === 'product' ? 'text-dark' : '' %>"
              >🔍</a
            >
            <div class="cart-wrap">
              <a
                href="/cart"
                class="text-decoration-none fs-5 position-relative"
              >
                🛒
                <span
                  id="cart-count"
                  class="position-absolute top-0 start-100 translate-middle badge rounded-pill cart-badge"
                >
                  0
                </span>
              </a>
            </div>
            <div id="auth-links" class="d-flex align-items-center gap-2">
              <a href="/login" class="text-decoration-none text-dark small">
                Login
              </a>

              <a href="/register" class="text-decoration-none text-dark small">
                Register
              </a>
            </div>
          </div>
        </div>

        <div class="collapse w-100" id="mainMenu">
          <ul class="navbar-nav fw-semibold gap-2 pb-3 pt-3">
            <li class="nav-item">
              <a class="nav-link" href="<%= page === 'product' ? '/#new-in' : '#new-in' %>">New In</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="<%= page === 'product' ? '/#tops' : '#tops' %>">Tops</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="<%= page === 'product' ? '/#bottoms' : '#bottoms' %>">Bottoms</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="<%= page === 'product' ? '/#suits' : '#suits' %>">Suits</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
```

#### `views/partials/footer.ejs`

```html
<footer class="engine-footer py-5 mt-5">
      <div class="container px-4">
        <div class="row g-4">
          <div class="col-12 col-md-6 col-lg-3">
            <h5 class="footer-heading mb-4">Connect With Engine</h5>

            <div class="footer-contact-item mb-3">
              <i class="bi bi-telephone fs-5 me-3"></i>
              <div>
                <span class="d-block small text-muted">Call</span>
                <strong>042111364463</strong>
              </div>
            </div>

            <div class="footer-contact-item mb-3">
              <i class="bi bi-clock fs-5 me-3"></i>
              <div>
                <span class="d-block small text-muted">Timings</span>
                <strong>Mon - Fri: 09:15AM To 5:30PM</strong>
              </div>
            </div>

            <div class="footer-contact-item mb-3">
              <i class="bi bi-envelope fs-5 me-3"></i>
              <div>
                <span class="d-block small text-muted">Email</span>
                <strong>online@engine.com.pk</strong>
              </div>
            </div>
          </div>

          <div class="col-12 col-md-6 col-lg-3">
            <h5 class="footer-heading mb-4">Support</h5>
            <ul class="list-unstyled footer-links mb-0">
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Cart</a></li>
              <li><a href="#">Shipment & Delivery</a></li>
              <li><a href="#">Exchange Policy</a></li>
              <li><a href="#">How to Order</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">BaadMay FAQs</a></li>
            </ul>
          </div>

          <div class="col-12 col-md-6 col-lg-3">
            <h5 class="footer-heading mb-4">Company</h5>
            <ul class="list-unstyled footer-links mb-0">
              <li><a href="#">About us</a></li>
              <li><a href="#">Store Locator</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Work with us</a></li>
              <li><a href="#">Payment Method</a></li>
              <li><a href="#">Customer Services</a></li>
              <li><a href="#">Blog News</a></li>
            </ul>
          </div>

          <div class="col-12 col-md-6 col-lg-3">
            <h5 class="footer-heading mb-3">Subscribe to our newsletter</h5>

            <form class="newsletter-form mb-3">
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                required
              />
              <button type="submit"><i class="bi bi-arrow-right"></i></button>
            </form>

            <p class="small text-muted mb-4">
              Be the first to know about new collections and exclusive offers.
            </p>

            <div class="social-icons">
              <a href="#" aria-label="Facebook"
                ><i class="bi bi-facebook"></i
              ></a>
              <a href="#" aria-label="Pinterest"
                ><i class="bi bi-pinterest"></i
              ></a>
              <a href="#" aria-label="Instagram"
                ><i class="bi bi-instagram"></i
              ></a>
              <a href="#" aria-label="Snapchat"
                ><i class="bi bi-snapchat"></i
              ></a>
              <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              <a href="#" aria-label="LinkedIn"
                ><i class="bi bi-linkedin"></i
              ></a>
            </div>
          </div>
        </div>
        <div class="border-top mt-4 pt-3 small text-center text-muted">
          © 2026, Engine. All rights reserved.
        </div>
      </div>
    </footer>
```

#### `views/index.ejs`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Engine - Men's Wear Clone</title>

    <link rel="stylesheet" href="/vendor/bootstrap/css/bootstrap.min.css" />
    <link rel="stylesheet" href="/vendor/bootstrap-icons/bootstrap-icons.min.css" />
    <link rel="stylesheet" href="/css/style.css" />
  </head>
  <body>
    <%- include("partials/header", { page: "home" }) %>

    <div class="container-fluid p-0">
      <div
        class="banner d-flex flex-column justify-content-center align-items-center text-center text-white"
      ></div>
    </div>

    <div class="container py-5">
      <div class="product-section mb-5" id="new-in">
        <h4 class="section-heading text-center mb-4 fw-medium">New In</h4>
        <div class="row g-4" id="new-in-products"></div>
      </div>

      <div class="product-section mb-5" id="tops">
        <h4 class="section-heading text-center mb-4 fw-medium">Tops</h4>
        <div class="row g-4" id="tops-products"></div>
      </div>

      <div class="product-section mb-5" id="bottoms">
        <h4 class="section-heading text-center mb-4 fw-medium">Bottoms</h4>
        <div class="row g-4" id="bottoms-products"></div>
      </div>

      <div class="product-section mb-5" id="suits">
        <h4 class="section-heading text-center mb-4 fw-medium">Suits</h4>
        <div class="row g-4" id="suits-products"></div>
      </div>
    </div>
    <%- include("partials/footer") %>

    <script src="/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
    <script src="/js/script.js"></script>
    <script src="/js/auth-ui.js"></script>
  </body>
</html>
```

#### `views/product.ejs`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Engine - Men Boxy Fit Casual Shirt (Product Details)</title>

    <link rel="stylesheet" href="/vendor/bootstrap/css/bootstrap.min.css" />
    <link rel="stylesheet" href="/vendor/bootstrap-icons/bootstrap-icons.min.css" />
    <link rel="stylesheet" href="/css/style.css" />
  </head>
  <body>
    <%- include("partials/header", { page: "product" }) %>

    <div class="container py-5 my-4">
      <div class="row g-4 pt-3">
        <div class="col-12 col-md-6">
          <img
            id="product-image"
            src=""
            class="img-fluid product-gallery-img"
            alt="Product image"
          />
        </div>

        <div class="col-12 col-md-6 ps-md-4">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb small">
              <li class="breadcrumb-item">
                <a href="/" class="text-secondary text-decoration-none">Home</a>
              </li>
              <li class="breadcrumb-item">
                <a href="/" class="text-secondary text-decoration-none">Men</a>
              </li>
              <li class="breadcrumb-item active text-dark" aria-current="page">
                <span id="breadcrumb-name">Product</span>
              </li>
            </ol>
          </nav>

          <h2 class="product-title mb-2" id="product-name">Loading...</h2>
          <h4 class="product-price mb-3" id="product-price"></h4>

          <p class="small text-secondary mb-3">
            <span class="baadmay-badge">baadmay</span> Pay in 3 Installments of
            <strong>Rs.1,916</strong>
          </p>

          <p class="small text-secondary mb-3">
            Category: <span id="product-category"></span>
          </p>

          <div class="mb-3">
            <label class="d-block small text-secondary mb-1">Color</label>
            <button class="btn btn-dark btn-sm rounded-0">White</button>
          </div>

          <div class="mb-3">
            <label class="d-block small text-secondary mb-1">Size</label>
            <div class="d-flex gap-2 mb-2">
              <button class="btn size-box active">S</button>
              <button class="btn size-box">M</button>
              <button class="btn size-box">L</button>
              <button class="btn size-box">XL</button>
              <button class="btn size-box">XXL</button>
            </div>
            <a href="#" class="small text-dark text-decoration-underline"
              >Size Chart</a
            >
          </div>

          <div class="d-flex gap-2 mb-3">
            <div class="qty-box">
              <button type="button" id="decrease-quantity">-</button>
              <input type="text" id="product-quantity" value="1" readonly />
              <button type="button" id="increase-quantity">+</button>
            </div>
            <button
              type="button"
              id="product-add-to-cart"
              class="btn btn-outline-dark rounded-0 w-100"
            >
              Add to cart
            </button>
          </div>

          <button class="btn btn-dark rounded-0 w-100 py-2 mb-3">
            Buy it now
          </button>

          <p class="small text-secondary fst-italic mb-4">
            Product color may vary slightly due to lighting or screen settings.
          </p>

          <div class="border-top">
            <details class="py-2 border-bottom">
              <summary class="fw-medium text-dark">Description</summary>
              <p
                class="small text-secondary mt-2 mb-1"
                id="product-description"
              >
                Product details.
              </p>
            </details>

            <details class="py-2 border-bottom">
              <summary class="fw-medium text-dark">Shipping & Delivery</summary>
              <p class="small text-secondary mt-2 mb-1">
                Standard nationwide delivery within 3 to 5 business days.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
    <%- include("partials/footer") %>

    <script src="/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
    <script src="/js/product.js"></script>
    <script src="/js/auth-ui.js"></script>
  </body>
</html>
```

#### `public/js/script.js`

```javascript
// Load products from MongoDB through the REST API
async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    displayProducts(data.products);
  } catch (error) {
    console.error("Error loading products:", error);

    document.getElementById("new-in-products").innerHTML =
      "<p class='text-danger'>Unable to load products. Please try again.</p>";
  }
}

// Convert the database image path into a public URL
function getImagePath(imagePath) {
  if (!imagePath) return "";

  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
}

// Display products in their respective categories
function displayProducts(products) {
  const categoryContainers = {
    "New In": document.getElementById("new-in-products"),
    Tops: document.getElementById("tops-products"),
    Bottoms: document.getElementById("bottoms-products"),
    Suits: document.getElementById("suits-products"),
  };

  // Clear existing cards
  Object.values(categoryContainers).forEach((container) => {
    if (container) container.innerHTML = "";
  });

  products.forEach((product) => {
    const container = categoryContainers[product.category];

    if (!container) return;

    const imagePath = getImagePath(product.image);

    const productCard = `
            <div class="col-12 col-md-6 col-lg-3">
                <div class="card h-100 border-0">

                    <a href="/products/${product.id}">
                        <img
                            src="${imagePath}"
                            class="card-img-top"
                            alt="${product.name}"
                        />
                    </a>

                    <div class="card-body d-flex flex-column text-center">

                        <p class="card-title">
                            <a href="/products/${product.id}">
                                ${product.name}
                            </a>
                        </p>

                        <p class="card-text mb-3">
                            PKR ${Number(product.price).toLocaleString()}
                        </p>

                        <button
                            type="button"
                            class="btn btn-outline-dark rounded-0 w-100 mt-auto"
                            data-add-to-cart="${product.id}"
                        >
                            Add to cart
                        </button>

                    </div>
                </div>
            </div>
        `;

    container.insertAdjacentHTML("beforeend", productCard);
  });
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    cartCount.textContent = totalItems;
  }
}

function addToCart(productId) {
  cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === Number(productId));

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: Number(productId),
      quantity: 1,
    });
  }

  saveCart();
  updateCartCount();

  alert("Product added to cart!");
}

document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-add-to-cart]");

  if (button) {
    addToCart(button.dataset.addToCart);
  }
});

// Navbar scroll effect
const navbar = document.querySelector(".custom-navbar");

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 0);
  }
}

if (navbar) {
  window.addEventListener("scroll", updateNavbar);
  updateNavbar();
}

// Update cart count
updateCartCount();

window.addEventListener("pageshow", function () {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
});

// Load products
loadProducts();
```

#### `public/js/product.js`

```javascript
const productId = Number(window.location.pathname.split("/").pop());

let selectedProduct = null;
let quantity = 1;

// Load one product from MongoDB API
async function loadProduct() {
  try {
    if (!Number.isInteger(productId) || productId <= 0) {
      throw new Error("Invalid product ID");
    }

    const response = await fetch(`/api/products/${productId}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load product");
    }

    selectedProduct = data.product;

    displayProduct();
  } catch (error) {
    console.error("Product loading error:", error);

    document.getElementById("product-name").textContent = "Product not found";

    document.getElementById("product-description").textContent = error.message;
  }
}

// Display product information
function displayProduct() {
  const imagePath = selectedProduct.image.startsWith("/")
    ? selectedProduct.image
    : `/${selectedProduct.image}`;

  document.getElementById("product-image").src = imagePath;

  document.getElementById("product-image").alt = selectedProduct.name;

  document.getElementById("product-name").textContent = selectedProduct.name;

  document.getElementById("breadcrumb-name").textContent = selectedProduct.name;

  document.getElementById("product-price").textContent =
    `PKR ${Number(selectedProduct.price).toLocaleString()}`;

  document.getElementById("product-category").textContent =
    selectedProduct.category;

  document.getElementById("product-description").textContent =
    `${selectedProduct.name} from the ${selectedProduct.category} collection.`;

  document.title = `${selectedProduct.name} - Engine`;
}

// Quantity controls
document.getElementById("increase-quantity").addEventListener("click", () => {
  quantity++;
  updateQuantity();
});

document.getElementById("decrease-quantity").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    updateQuantity();
  }
});

function updateQuantity() {
  document.getElementById("product-quantity").value = quantity;
}

// Add product to cart
document.getElementById("product-add-to-cart").addEventListener("click", () => {
  if (!selectedProduct) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === selectedProduct.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: selectedProduct.id,
      quantity: quantity,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateProductCartCount();

  alert("Product added to cart!");
});

// Update cart badge
function updateProductCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (!cartCount) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartCount.textContent = totalItems;
}

// Initialize
loadProduct();
updateProductCartCount();
```

## Task 2 — Mongoose Model and Seed Script

**Status:** Implemented and verified. No PDF or screenshot files were changed.

### Product schema

`models/Product.js` now defines required trimmed `name`, required non-negative `price`, required `category` restricted to `New In`, `Tops`, `Bottoms`, and `Suits`, optional string `image` and `description`, and `stock` with minimum 0 and default 10. Mongoose timestamps are enabled. The existing required unique numeric `id` is retained because the existing product API, cart, and order code use it.

### MongoDB connection and seed

`config/db.js` connects through `MONGO_URI` and prints exactly `Connected to MongoDB` after a successful connection. Connection failures print a clear message and propagate to the caller. `app.js` now waits for the connection before listening and exits on startup failure. `seed.js` loads the root `.env`, connects through the shared configuration, deletes existing products, inserts the 10 records from `data/products.json` using `insertMany`, reports the collection count, and closes the connection. Its error path sets a non-zero process status. The seed data uses the existing ENGINE image paths, categories, and product IDs.

### Actual verification

- `npm run seed` — first run passed; inserted 10; collection count 10.
- `node -e "require('dotenv').config({path:'.env'});const mongoose=require('mongoose');const Product=require('./models/Product');(async()=>{await mongoose.connect(process.env.MONGO_URI);const count=await Product.countDocuments();console.log('Product count:',count);await mongoose.disconnect();if(count!==10)process.exitCode=1})().catch(error=>{console.error(error.message);process.exitCode=1})"` — passed; count 10.
- `npm run seed` — second run passed; inserted 10; collection count 10.
- The same count command after the second run — passed; count 10, confirming repeatability.
- `$env:PORT=''; npm start` — passed; printed `Connected to MongoDB` and listened on port 3000.
- `Invoke-WebRequest` checks for `/` and `/products/1` — both returned 200. `Invoke-RestMethod` for `/api/products` returned 10 products, including the expected image and stock fields.

## Task 3 — Display Products from MongoDB

**Status:** Implemented and tested against the configured MongoDB database. The cumulative PDF and screenshots were not modified.

### Implementation

- `GET /` now loads products with `Product.find()` in `controllers/pageController.js` and passes them to `views/index.ejs`. EJS loops render the existing ENGINE cards grouped by the existing categories, show prices with two decimal places, and link each card to its MongoDB `_id`. The Add to Cart button keeps the legacy numeric product ID for the existing cart and order API.
- An empty collection renders the exact message `No products available` without a product grid.
- `GET /products/:id` validates the ObjectId and retrieves details with `Product.findById()`. The existing detail layout now renders escaped name, price, category, description, image and stock status. Product.js still adds the legacy numeric ID to the cart.
- Invalid or missing products render the shared-layout 404 page with `Product not found`. Unknown non-API URLs render a styled 404. The final four-argument error middleware logs actual errors, avoids responding after headers are sent, and renders a generic styled 500 without exposing technical details. Existing API 404 responses remain JSON.

### Actual verification

- `node --check app.js; node --check controllers/pageController.js; node --check routes/pageRoutes.js; node --check public/js/script.js; node --check public/js/product.js` — passed.
- `$env:PORT=''; npm start` — passed; connected to MongoDB and listened on port 3000.
- `GET /` — HTTP 200; 10 database products rendered with 10 unique MongoDB ObjectId links. Card price `3499.00` verified.
- `GET /products/<existing MongoDB ObjectId>` — HTTP 200; decoded name, category, description, two-decimal price and `In stock` verified. Legacy `data-product-id` and numeric `/api/products/1` compatibility verified.
- Set product 1 stock to 0, request its ObjectId page, then restore stock to 18 — HTTP 200 with `Out of stock`; restore confirmed.
- `GET /products/abc` and a valid but nonexistent ObjectId — HTTP 404, `Product not found`, shared header/footer, no raw Mongoose message.
- `GET /task3-missing` — styled HTTP 404.
- Temporarily ran `Product.deleteMany({})`, then `GET /` — HTTP 200, exact `No products available` text, no card grid. Ran `npm run seed`; collection restored to exactly 10 products.
- Unexpected-error check — mocked `Product.find()` to reject with a private test error through the Express app; response was HTTP 500 with the generic message and shared layout, and the injected technical text was absent from the response. The actual error was logged server-side.
- `/api/products` returned 10 records. Existing CSS, banner image and Bootstrap CSS requests returned HTTP 200.

## Task 4 — Search, Filter, Sort and Pagination

**Status:** Implemented and verified with the MongoDB-backed application. No PDF or screenshots were modified.

### Implementation

- Homepage search uses a case-insensitive name regex with all special regex characters escaped. Category filtering is combined in the MongoDB filter; category choices come from `Product.distinct("category")`, with the currently requested category retained in the select.
- Sorting is whitelisted: `price_asc`, `price_desc`, and `newest`; missing or invalid values fall back to newest. Sorting, filtered counts and result pagination use Mongoose/MongoDB `sort()`, `countDocuments()`, `skip()`, and `limit()` with four products per page. The controller does not load the full product set for JavaScript filtering, sorting or pagination.
- Page numbers are validated; invalid or out-of-range pages fall back to page 1. Empty collection and no-match states remain distinct. Pagination links preserve the normalized search, category and sort query.
- Cards display `Out of stock` at zero and `Low stock` for stock 1–3, using L = 4. Existing ENGINE card styling and numeric cart IDs remain intact.

### Actual verification

- `node --check controllers/pageController.js; node --check app.js; node --check public/js/script.js; node --check public/js/product.js` — passed.
- `$env:PORT=''; npm start` — MongoDB connected; app listened on port 3000.
- `GET /`, `GET /?page=2`, `GET /?page=3` — 4, 4 and 2 product cards respectively.
- `GET /?sort=price_asc` — first-page prices 1499, 2499, 3499, 4499. `price_desc` — 10499, 8499, 7499, 6999. Default/newest matched a direct MongoDB query sorted by `createdAt` descending; invalid sort matched the newest order.
- `GET /?q=SHIRT` — case-insensitive; `Showing 4 of 7 products`. Queries with `q=(` and `q=[` returned HTTP 200 without crashing.
- `GET /?category=Tops` — `Showing 4 of 4 products`, selected category preserved. Combined shirt/Tops/descending-price filter returned 4 products in descending order with the controls preserved. A no-match category returned `Showing 0 of 0 products` and the no-match message.
- `page=0`, `page=-2`, `page=abc`, and `page=99` each rendered page 1. A two-page filtered result’s Next link preserved `q`, `category`, and `sort`.
- Temporarily set one product to stock 0 and another to 3 — verified `Out of stock` and `Low stock`; restored both original stock values.
- Temporarily emptied the collection — homepage returned HTTP 200 with `No products available` and no cards. Ran `npm run seed`; final `Product.countDocuments()` returned exactly 10.
- A valid product detail page returned HTTP 200; `/api/products` remained functional with 10 records. Existing CSS, banner image and Bootstrap CSS returned HTTP 200.

## Task 5 — Admin Authentication, Sessions and Access Control

**Status:** Implemented and tested. No PDF or screenshot files were modified.

### Implementation

- Added `express-session` and `connect-flash`. Session middleware is registered before flash middleware and all routes; cookies are HTTP-only, SameSite=Lax, and expire after one hour. The session secret uses `SESSION_SECRET`, falling back to the existing `JWT_SECRET`.
- Added admin GET/POST login routes. Password validation uses only `ADMIN_PASSWORD`; missing configuration returns 503, incorrect credentials return 401, and a failed attempt clears any existing admin flag. Successful login regenerates and saves the session before redirecting.
- Added reusable `requireAdmin` middleware. Login routes are declared first in the admin router; the middleware then protects the placeholder `/admin/products` route and POST `/admin/logout`.
- Logout destroys the server-side session and clears its cookie. Shared ENGINE header shows a POST logout button only for an authenticated admin; `auth-ui.js` leaves that control intact. The products route is a minimal Task 6 placeholder with no CRUD.
- Added `.env.example` placeholders for MongoDB, port, JWT secret, session secret and admin password. The ignored local `.env` contains `ADMIN_PASSWORD` and was used for login testing; its value is not included here.

### Actual verification

- `npm install express-session connect-flash` — passed; package manifest and lockfile updated. `npm ls express-session connect-flash --depth=0` — both installed.
- `node --check app.js; node --check routes/adminRoutes.js; node --check controllers/adminController.js; node --check middleware/requireAdmin.js` — passed.
- Ran `npm start` with a temporary process-only admin password/session secret — MongoDB connected and HTTP session tests passed: login GET 200; unauthenticated products redirected to login; exact flash `Please log in first`; bad password returned 401 with a message; correct password redirected to `/admin/products`; protected page returned 200 with authenticated session state and a POST logout form; session cookie had HttpOnly; a failed login after authentication cleared admin access; POST logout redirected to login and subsequent protected access redirected to login.
- Tested missing `ADMIN_PASSWORD` in an isolated app process — POST login returned 503 with a configuration message and did not render the submitted value.
- Tasks 1–4 smoke checks — homepage 200 with 4 of 10 products, API count 10, product detail 200, search showing 4 of 7, and pagination pages 2/3 showing 4/2 products.
- Temporary test credentials were not written to `.env`, source, logs, or this report.

## Task 6 — Admin Product CRUD

**Status:** Implemented and verified against the local application and MongoDB. No PDF or screenshot files were modified.

### Implementation

- Replaced the protected Task 5 placeholder with a MongoDB-backed product table and Add, Edit, and POST Delete actions. Admin URLs use MongoDB `_id`; creation assigns the next legacy numeric `id` so existing storefront, cart, and order code remains compatible.
- Added shared ENGINE-styled add/edit forms. Create and update use Product schema validation, return HTTP 422 with escaped validation messages and preserved input, and successful actions redirect with flash messages. Updates use `findByIdAndUpdate(..., { returnDocument: "after", runValidators: true })`.
- Invalid and nonexistent ObjectIds render the shared styled 404 page. Dynamic product values use escaped EJS output, including names submitted with `<script>alert(1)</script>`.
- All CRUD routes remain behind `requireAdmin`; login routes remain public, and the existing POST logout continues to destroy the server-side session. Added `.env.example` placeholders without secret values.

### Actual verification

- `node --check app.js`; `node --check routes/adminRoutes.js`; `node --check controllers/adminController.js` — passed.
- `npm start` on port 3015 — MongoDB connected; HTTP checks ran against the live app.
- Temporary `node .task6-http-test.js` suite — 41 checks passed: login/access control, product listing, valid and invalid create/update, input preservation, XSS escaping in listing and edit form, invalid/nonexistent ID 404 pages, delete/logout, and homepage, search, pagination, product detail, API, and cart smoke checks.
- Temporary `node .task6-flash-test.js` suite — 3 checks passed for create, update, and delete success flash messages. Both temporary test files were removed.
- After switching to Mongoose 9 `returnDocument: "after"`, a valid HTTP update returned 302 and persisted the changed product fields; no `new` option deprecation warning was emitted.
- `npm run seed` after CRUD tests — passed; inserted 10 products and reported 10 in the collection. A direct `Product.countDocuments()` check returned exactly 10.
- HTTP tests also showed a non-blocking Node `DEP0044` deprecation warning for `util.isArray`; requests and CRUD results passed.




