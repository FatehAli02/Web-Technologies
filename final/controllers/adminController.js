const mongoose = require("mongoose");
const Product = require("../models/Product");

const categories = Product.schema.path("category").enumValues;

const normalizeProductForm = (body = {}) => ({
  name: typeof body.name === "string" ? body.name : "",
  category: typeof body.category === "string" ? body.category : "",
  price: typeof body.price === "string" || typeof body.price === "number" ? body.price : "",
  image: typeof body.image === "string" ? body.image : "",
  description: typeof body.description === "string" ? body.description : "",
  stock:
    body.stock === "" || body.stock === undefined || body.stock === null
      ? 10
      : body.stock,
});

const validationMessages = (error) => {
  if (error.errors) {
    return Object.values(error.errors).map((validationError) => validationError.message);
  }
  if (error.code === 11000) {
    return ["A product with this numeric ID already exists."];
  }
  return ["Please check the product details and try again."];
};

const renderProductForm = (res, statusCode, options) =>
  res.status(statusCode).render("admin-product-form", {
    categories,
    ...options,
  });

const renderProductNotFound = (res) =>
  res.status(404).render("error", {
    statusCode: 404,
    message: "Product not found",
  });

const getAdminLogin = (req, res) => {
  if (req.session && req.session.isAdmin === true) {
    return res.redirect("/admin/products");
  }

  res.render("admin-login", { flashMessages: req.flash("error") });
};

const postAdminLogin = (req, res, next) => {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const submittedPassword =
    req.body && typeof req.body.password === "string" ? req.body.password : "";

  if (req.session) {
    delete req.session.isAdmin;
  }
  res.locals.isAdmin = false;

  if (!configuredPassword) {
    return res.status(503).render("admin-login", {
      flashMessages: ["Admin login is not configured."],
    });
  }

  if (!submittedPassword || submittedPassword !== configuredPassword) {
    req.flash("error", "Invalid password. Please try again.");
    return res.status(401).render("admin-login", {
      flashMessages: req.flash("error"),
    });
  }

  req.session.regenerate((error) => {
    if (error) return next(error);

    req.session.isAdmin = true;
    req.session.save((saveError) => {
      if (saveError) {
        req.session.destroy(() => next(saveError));
        return;
      }
      res.redirect("/admin/products");
    });
  });
};

const getAdminProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.render("admin-products", {
      products,
      successMessages: req.flash("success"),
    });
  } catch (error) {
    next(error);
  }
};

const getNewProduct = (req, res) => {
  renderProductForm(res, 200, {
    pageTitle: "Add Product",
    formAction: "/admin/products",
    submitLabel: "Create product",
    formData: { name: "", category: "", price: "", image: "", description: "", stock: 10 },
    validationErrors: [],
  });
};

const createProduct = async (req, res, next) => {
  const formData = normalizeProductForm(req.body);

  try {
    const latestProduct = await Product.findOne().sort({ id: -1 }).select("id").lean();
    const nextId = latestProduct ? latestProduct.id + 1 : 1;
    await Product.create({ id: nextId, ...formData });

    req.flash("success", "Product created");
    res.redirect("/admin/products");
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError" || error.code === 11000) {
      return renderProductForm(res, 422, {
        pageTitle: "Add Product",
        formAction: "/admin/products",
        submitLabel: "Create product",
        formData,
        validationErrors: validationMessages(error),
      });
    }
    next(error);
  }
};

const getEditProduct = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return renderProductNotFound(res);
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) return renderProductNotFound(res);

    renderProductForm(res, 200, {
      pageTitle: "Edit Product",
      formAction: `/admin/products/${product._id}`,
      submitLabel: "Save changes",
      formData: {
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image || "",
        description: product.description || "",
        stock: product.stock,
      },
      validationErrors: [],
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return renderProductNotFound(res);
  }

  const formData = normalizeProductForm(req.body);

  try {
    const product = await Product.findByIdAndUpdate(req.params.id, formData, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product) return renderProductNotFound(res);

    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return renderProductForm(res, 422, {
        pageTitle: "Edit Product",
        formAction: `/admin/products/${req.params.id}`,
        submitLabel: "Save changes",
        formData,
        validationErrors: validationMessages(error),
      });
    }
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return renderProductNotFound(res);
  }

  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return renderProductNotFound(res);

    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  } catch (error) {
    next(error);
  }
};

const postAdminLogout = (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("engine.sid", {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    res.redirect("/admin/login");
  });
};

module.exports = {
  getAdminLogin,
  postAdminLogin,
  getAdminProducts,
  getNewProduct,
  createProduct,
  getEditProduct,
  updateProduct,
  deleteProduct,
  postAdminLogout,
};
