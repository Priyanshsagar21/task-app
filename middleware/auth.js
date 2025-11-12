// middleware/auth.js
const jwt = require("jsonwebtoken");

exports.attachUser = (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    res.locals.currentUser = null;
    return next();
  }
  try {
    const decoded = jwt.verify(token, global.config.JWT_SECRET);
    req.user = decoded;
    res.locals.currentUser = decoded;
  } catch {
    res.clearCookie("token");
    res.locals.currentUser = null;
  }
  next();
};

exports.requireAuth = (req, res, next) => {
  if (!req.user) return res.redirect("/login");
  next();
};

exports.redirectIfAuth = (req, res, next) => {
  if (req.user) return res.redirect("/tasks");
  next();
};

exports.isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") return res.status(403).send("Admins only");
  next();
};
