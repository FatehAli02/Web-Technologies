const Order = require("../models/Order");
const Product = require("../models/Product");

// POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { name, email, phone, address, items } = req.body || {};

    // Validate input types before using string methods
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof address !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Customer details must be provided as text.",
      });
    }

    // Validate customer details
    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide all customer and delivery details.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^03[0-9]{9}$/;

    if (name.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Name must contain at least 3 characters.",
      });
    }

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (!phonePattern.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid Pakistani mobile number (03XXXXXXXXX).",
      });
    }

    if (address.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Please provide a complete delivery address.",
      });
    }

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty.",
      });
    }

    // Validate product IDs and quantities
    const seenIds = new Set();

    for (const item of items) {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        return res.status(400).json({
          success: false,
          message: "Invalid cart item.",
        });
      }

      const id = Number(item.id);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        seenIds.has(id)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid or duplicate cart items.",
        });
      }

      seenIds.add(id);
    }

    // Fetch actual products and prices from MongoDB
    const productIds = items.map((item) => Number(item.id));

    const products = await Product.find({
      id: { $in: productIds },
    });

    if (products.length !== productIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more products in your cart are unavailable.",
      });
    }

    // Calculate order items using database prices
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === Number(item.id));

      const quantity = Number(item.quantity);
      const subtotal = product.price * quantity;

      return {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity,
        subtotal,
      };
    });

    const totalAmount = orderItems.reduce(
      (total, item) => total + item.subtotal,
      0,
    );

    // Save order against authenticated user
    const order = await Order.create({
      user: req.user.userId,
      customerName: name.trim(),
      customerEmail: email.trim().toLowerCase(),
      phone: phone.trim(),
      address: address.trim(),
      items: orderItems,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order: {
        id: order._id,
        totalAmount: order.totalAmount,
        status: order.status,
        items: order.items,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create order.",
    });
  }
};

module.exports = { createOrder };
