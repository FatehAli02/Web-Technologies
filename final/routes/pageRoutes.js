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
