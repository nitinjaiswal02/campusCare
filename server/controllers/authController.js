const User = require("../models/User");
const AppError = require("../utils/AppError");
const { catchAsync } = require("../middleware/errorHandler");
const { signToken, sendTokenCookie } = require("../utils/token");

const { ROLES } = require("../config/constants");

const register = catchAsync(async (req, res, next) => {
  // Public self-registration is for students only. Staff and admin accounts
  // must be created by an admin via POST /api/users — role/department from
  // the request body are intentionally ignored here so nobody can grant
  // themselves elevated access through this endpoint.
  const { name, email, password, studentId } = req.body;

  if (!name || !email || !password) {
    return next(new AppError("Name, email and password are required.", 400));
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return next(new AppError("An account with this email already exists.", 400));

  const user = await User.create({
    name,
    email,
    password,
    role: ROLES.STUDENT,
    studentId: studentId || null,
  });

  const token = signToken(user._id);
  sendTokenCookie(res, token);

  res.status(201).json({ success: true, data: user.toSafeObject() });
});

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new AppError("Email and password are required.", 400));
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError("Incorrect email or password.", 401));
  }
  if (!user.isActive) {
    return next(new AppError("This account has been deactivated.", 403));
  }

  const token = signToken(user._id);
  sendTokenCookie(res, token);

  res.status(200).json({ success: true, data: user.toSafeObject() });
});

const logout = catchAsync(async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ success: true, message: "Logged out." });
});

const getMe = catchAsync(async (req, res) => {
  res.status(200).json({ success: true, data: req.user.toSafeObject() });
});

module.exports = { register, login, logout, getMe };
