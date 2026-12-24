const requireAdmin = (req, res, next) => {
  if (req.session && req.session.isAdmin === true) {
    return next();
  }

  req.flash("error", "Please log in first");
  return res.redirect("/admin/login");
};

module.exports = requireAdmin;
