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

const getAdminProductsPlaceholder = (req, res) => {
  res.render("admin-products-placeholder");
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
  getAdminProductsPlaceholder,
  postAdminLogout,
};
