const mongoose = require("mongoose");
const Product = require("../models/Product");

const getHomePage = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.render("index", { products });
  } catch (error) {
    next(error);
  }
};

const getProductPage = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("error", {
        statusCode: 404,
        message: "Product not found",
      });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).render("error", {
        statusCode: 404,
        message: "Product not found",
      });
    }

    res.render("product", { product });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHomePage, getProductPage };
