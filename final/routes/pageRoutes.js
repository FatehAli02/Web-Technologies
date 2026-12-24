const express = require("express");
const router = express.Router();
const { getHomePage, getProductPage } = require("../controllers/pageController");

// Homepage
router.get("/", getHomePage);

// Product detail page
router.get("/products/:id", getProductPage);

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
