const express = require("express");
const router = express.Router();
const requireAdmin = require("../middleware/requireAdmin");
const {
  getAdminLogin,
  postAdminLogin,
  getAdminProducts,
  getNewProduct,
  createProduct,
  getEditProduct,
  updateProduct,
  deleteProduct,
  postAdminLogout,
} = require("../controllers/adminController");

router.get("/login", getAdminLogin);
router.post("/login", postAdminLogin);

router.use(requireAdmin);

router.get("/products", getAdminProducts);
router.get("/products/new", getNewProduct);
router.post("/products", createProduct);
router.get("/products/:id/edit", getEditProduct);
router.post("/products/:id", updateProduct);
router.post("/products/:id/delete", deleteProduct);
router.post("/logout", postAdminLogout);

module.exports = router;
