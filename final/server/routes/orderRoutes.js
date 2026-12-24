const express = require("express");
const router = express.Router();

const { createOrder } = require("../controllers/orderController");
const protect = require("../middleware/authMiddleware");

// Only authenticated users can place orders
router.post("/", protect, createOrder);

module.exports = router;
