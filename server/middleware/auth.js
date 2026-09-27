const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const authenticateUser = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return next(new AppError("You are not logged in. Please log in to continue.", 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).populate("department", "name");

    if (!user || !user.isActive) {
      return next(new AppError("This account no longer exists or is inactive.", 401));
    }

    req.user = user;
    next();
  } catch (err) {
    next(new AppError("Invalid or expired session. Please log in again.", 401));
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError("You do not have permission to perform this action.", 403));
  }
  next();
};

module.exports = { authenticateUser, authorizeRoles };
