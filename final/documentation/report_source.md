# ENGINE — Web Technologies Lab Final Report

**Student:** Fateh Ali  
**Registration:** FA24-BCS-032  
**Course:** Web Technologies Lab Final  
**University:** COMSATS University Islamabad, Lahore Campus  
**Personal values:** N = 32, P = 10, S = 4, L = 4

## Project summary

The final project is an ENGINE men's clothing storefront built with Express, EJS, and MongoDB. It includes database-backed products, catalog search and pagination, customer API routes, admin session authentication, and protected product CRUD. Existing ENGINE styling, shared views, and legacy numeric product IDs remain in use where existing storefront code depends on them.

## Task 1 — Express server and EJS views

**Objective.** Run the project from `final/` as an Express application, render EJS pages, and serve the existing static assets.

**Implementation.** `app.js` loads environment configuration, configures request parsing, sessions, flash messages, EJS, static assets, route mounts, and error handling. MongoDB connection completes before the server listens. The default port is 3000. Storefront and admin views reuse the ENGINE header/footer partials and existing CSS.

**Important files.** `app.js`, `routes/pageRoutes.js`, `views/`, `views/partials/`, `public/`.

```js
const PORT = process.env.PORT || 3000;
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
```

**Verification.** `npm start` connected to MongoDB and listened on port 3000. Homepage and product detail returned successfully; CSS, JavaScript, Bootstrap CSS, and the local banner image returned HTTP 200.

![01 — Genuine homepage capture showing ENGINE branding and the storefront banner. The product grid is below this captured viewport.](screenshots/01-homepage.png)

![02 — Genuine product detail page rendered from MongoDB data.](screenshots/02-product-detail.png)

## Task 2 — Mongoose model and seed script

**Objective.** Store validated ENGINE products in MongoDB and seed the expected ten records repeatably.

**Implementation.** `models/Product.js` defines the legacy numeric `id`, required trimmed `name`, required non-negative `price`, required `category` restricted to New In/Tops/Bottoms/Suits, optional `image` and `description`, non-negative `stock` defaulting to 10, and Mongoose timestamps. `config/db.js` connects using `MONGO_URI` and prints `Connected to MongoDB` on success. `seed.js` uses the shared connection, clears products, inserts the ten records from `data/products.json`, checks the count, closes MongoDB, and sets a non-zero exit status on failure.

**Important files.** `models/Product.js`, `config/db.js`, `seed.js`, `data/products.json`.

```js
await connectDB();
await Product.deleteMany({});
const insertedProducts = await Product.insertMany(products);
```

**Verification.** `npm run seed` succeeded and reported 10 inserted products and 10 documents. A direct `Product.countDocuments()` check confirmed the collection count. After the final CRUD checks, the seed was run again and the final count was exactly 10.

**Screenshot note.** No MongoDB Compass/database GUI screenshot was captured. The ten-document count was verified directly against MongoDB and the app's database-backed listing; the available listing screenshot is included under Task 6.

## Task 3 — Display products from MongoDB

**Objective.** Render the product catalog and details from MongoDB and handle missing products with a styled 404.

**Implementation.** `controllers/pageController.js` retrieves product data for the homepage and uses `Product.findById()` for detail pages. EJS renders names, prices, images, categories, stock, and descriptions with escaped output. Invalid and nonexistent ObjectIds use the shared ENGINE error view. Unknown non-API routes use the same shared layout.

**Important files.** `controllers/pageController.js`, `routes/pageRoutes.js`, `views/index.ejs`, `views/product.ejs`, `views/error.ejs`.

```js
const product = await Product.findById(req.params.id);
if (!product) {
  return res.status(404).render("error", {
    statusCode: 404,
    message: "Product not found",
  });
}
```

**Verification.** Homepage and valid product detail checks passed. Invalid IDs, valid but nonexistent ObjectIds, and unknown routes returned styled HTTP 404 pages in the Task 3 verification. The final submission capture set does not include a valid 404 screenshot.

## Task 4 — Search, filter, sort, and pagination

**Objective.** Search and organize products without loading the whole collection for in-memory filtering.

**Implementation.** Search terms are escaped before case-insensitive MongoDB regex matching. Category filtering is combined with search. Sorting uses a whitelist (`newest`, `price_asc`, `price_desc`). MongoDB performs count, sort, skip, and limit operations with four products per page. Pagination links retain normalized query parameters. Stock labels use the project value L = 4.

**Important files.** `controllers/pageController.js`, `views/index.ejs`.

```js
const products = await Product.find(filter)
  .sort(SORT_OPTIONS[sort])
  .skip((currentPage - 1) * PRODUCTS_PER_PAGE)
  .limit(PRODUCTS_PER_PAGE);
```

**Verification.** Case-insensitive search, category filtering, ascending price ordering, page 2, and preservation of search/category/sort parameters across filtered pagination all passed. A temporary test product was used to create a two-page filtered result and was removed by the final seed. The two files named `03-search-category-filter.png` and `04-sorting-pagination.png` are genuine captures, but both show the landing banner instead of the requested result state; they are not embedded as search/pagination evidence.

## Task 5 — Admin authentication, sessions, and access control

**Objective.** Restrict admin pages to a password-authenticated session and provide safe logout.

**Implementation.** `express-session` uses `SESSION_SECRET` with the existing `JWT_SECRET` as fallback. The `engine.sid` cookie is HTTP-only and SameSite=Lax. Login compares the submitted password to `ADMIN_PASSWORD`, regenerates and saves the session on success, and displays flash errors on failure. `requireAdmin` protects every admin route except public login GET/POST. Logout is POST-only and destroys the server-side session.

**Important files.** `app.js`, `routes/adminRoutes.js`, `controllers/adminController.js`, `middleware/requireAdmin.js`, `views/admin-login.ejs`, `views/partials/header.ejs`.

```js
cookie: {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
}
```

**Verification.** Unauthenticated access redirected to login with the exact flash `Please log in first`. Valid login maintained an admin session and the session cookie was HTTP-only. POST logout redirected to login; protected access after logout was denied.

![05 — Genuine admin login page capture.](screenshots/05-admin-login.png)

## Task 6 — Admin product CRUD

**Objective.** Provide protected product listing, create, edit/update, and delete operations while preserving existing product compatibility.

**Implementation.** `GET /admin/products` lists MongoDB products and uses `_id` for admin action URLs. Create assigns the next legacy numeric `id`. Add/edit forms use the Product schema; invalid submissions return HTTP 422 with escaped validation messages and preserved values. Updates use `findByIdAndUpdate` with `runValidators: true` and `returnDocument: "after"`. Delete is POST-only. Invalid and missing IDs render the shared 404 page. EJS escaped output keeps user-controlled product text harmless.

**Important files.** `routes/adminRoutes.js`, `controllers/adminController.js`, `models/Product.js`, `views/admin-products.ejs`, `views/admin-product-form.ejs`.

```js
const product = await Product.findByIdAndUpdate(req.params.id, formData, {
  returnDocument: "after",
  runValidators: true,
});
```

**Verification.** The earlier focused Task 6 HTTP suite reported 41/41 passing checks for access control, listing, create, validation, update, delete, invalid IDs, XSS escaping, logout, and storefront smoke tests; a separate flash-message suite reported 3/3 passing. The final browser capture also confirmed the seeded listing, product creation, validation preservation, and literal escaped XSS text. That final capture did not finish the update/delete screenshot stage; those operations had already passed in the earlier HTTP tests. The final seed removed test products and restored the collection to exactly 10.

![06 — Genuine admin product listing capture, showing seeded product rows and CRUD controls.](screenshots/06-admin-products.png)

![07 — Genuine prefilled admin edit form.](screenshots/07-admin-edit-form.png)

![08 — Genuine validation page with multiple errors and preserved submitted fields.](screenshots/08-admin-validation-errors.png)

![11 — Genuine admin listing showing `<script>alert(1)</script>` as harmless text.](screenshots/11-xss-escaped-text.png)

## Final verification and evidence limits

- `npm run seed` — passed; inserted 10 products. Final `Product.countDocuments()` returned exactly 10.
- `npm start` — passed; MongoDB connected and the app listened on configured port 3000.
- Current browser checks passed for homepage/detail/static assets, search/filter/sort/pagination, admin login/session/logout, admin listing, create, form validation, and XSS escaping. Earlier task HTTP suites cover update/delete and styled 404 results.
- Nine genuine screenshot files are present in `documentation/screenshots/`. This report embeds seven useful images: `01-homepage.png`, `02-product-detail.png`, `05-admin-login.png`, `06-admin-products.png`, `07-admin-edit-form.png`, `08-admin-validation-errors.png`, and `11-xss-escaped-text.png`.
- `03-search-category-filter.png` and `04-sorting-pagination.png` show the landing banner rather than filtered/sorted results and are excluded from the PDF evidence. `09-admin-delete-result.png`, `10-styled-404.png`, and a MongoDB Compass screenshot were not captured. `01-homepage.png` shows the banner but not the product grid. No additional captures were made after the request to stop browser automation.
- The earlier HTTP verification emitted a non-blocking Node `DEP0044` warning about `util.isArray`; it did not affect application responses.

## Conclusion

The six task implementations are present in the `final/` application, and the product collection is restored to ten seeded records. The included evidence is genuine; the missing screenshot evidence is identified above rather than represented as captured.

