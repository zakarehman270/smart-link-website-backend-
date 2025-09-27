const jwt = require("jsonwebtoken");
const createError = require("http-errors");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return next(createError.Unauthorized("No token provided"));

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) return next(createError.Forbidden("Invalid token"));
    req.user = decoded;
    next();
  });
};

const isAdmin = (req, res, next) => {
  if (!req.user) return next(createError.Forbidden("Authentication required"));
  if (req.user.role && req.user.role !== "admin") return next(createError.Forbidden("Admin access required"));
  next();
};

module.exports = { verifyToken, isAdmin };
