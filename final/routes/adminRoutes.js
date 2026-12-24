const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/requireAdmin");
const {
  getAdminLogin,
  postAdminLogin,
  getAdminProductsPlaceholder,
  postAdminLogout,
} = require("../controllers/adminController");

router.get("/login", getAdminLogin);
router.post("/login", postAdminLogin);

router.use(requireAdmin);

// Temporary protected placeholder. Task 6 can replace this route with its listing.
router.get("/products", getAdminProductsPlaceholder);
router.post("/logout", postAdminLogout);

module.exports = router;
