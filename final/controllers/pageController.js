const mongoose = require("mongoose");
const Product = require("../models/Product");

const PRODUCTS_PER_PAGE = 4;
const SORT_OPTIONS = {
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 },
  newest: { createdAt: -1, _id: -1 },
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getHomePage = async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const categories = await Product.distinct("category");
    const requestedCategory =
      typeof req.query.category === "string" ? req.query.category.trim() : "";
    const category = requestedCategory;
    const requestedSort = typeof req.query.sort === "string" ? req.query.sort : "";
    const sort = Object.prototype.hasOwnProperty.call(SORT_OPTIONS, requestedSort)
      ? requestedSort
      : "newest";

    const filter = {};
    if (q) {
      filter.name = { $regex: escapeRegex(q), $options: "i" };
    }
    if (category) {
      filter.category = category;
    }

    const [collectionCount, totalMatching] = await Promise.all([
      Product.countDocuments({}),
      Product.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalMatching / PRODUCTS_PER_PAGE);
    const requestedPage =
      typeof req.query.page === "string" && /^\d+$/.test(req.query.page)
        ? Number(req.query.page)
        : 1;
    const validRequestedPage =
      Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const currentPage =
      totalPages > 0 && validRequestedPage <= totalPages ? validRequestedPage : 1;

    const products = await Product.find(filter)
      .sort(SORT_OPTIONS[sort])
      .skip((currentPage - 1) * PRODUCTS_PER_PAGE)
      .limit(PRODUCTS_PER_PAGE);

    const queryParams = new URLSearchParams();
    if (q) queryParams.set("q", q);
    if (category) queryParams.set("category", category);
    queryParams.set("sort", sort);

    res.render("index", {
      products,
      categories,
      q,
      category,
      sort,
      currentPage,
      totalPages,
      totalMatching,
      collectionCount,
      queryString: queryParams.toString(),
    });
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
