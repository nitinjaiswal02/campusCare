const User = require("../models/User");
const AppError = require("../utils/AppError");
const { catchAsync } = require("../middleware/errorHandler");
const { ROLES } = require("../config/constants");

// Admin-only: create a STAFF or ADMIN account directly (students self-register
// via /api/auth/register instead).
const createUser = catchAsync(async (req, res, next) => {
  const { name, email, password, role, department, studentId } = req.body;

  if (!name || !email || !password || !role) {
    return next(new AppError("Name, email, password and role are required.", 400));
  }
  if (!Object.values(ROLES).includes(role)) {
    return next(new AppError("Invalid role.", 400));
  }
  if (role === ROLES.STAFF && !department) {
    return next(new AppError("A department is required for staff accounts.", 400));
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return next(new AppError("An account with this email already exists.", 400));

  const user = await User.create({
    name,
    email,
    password,
    role,
    department: role === ROLES.STAFF ? department : null,
    studentId: studentId || null,
  });

  res.status(201).json({ success: true, data: user.toSafeObject() });
});

const getUsers = catchAsync(async (req, res) => {
  const { role, department, search } = req.query;
  const filter = {};
  if (role) filter.role = role;
  if (department) filter.department = department;
  if (search) filter.name = { $regex: search, $options: "i" };

  const users = await User.find(filter).populate("department", "name").sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: users });
});

const getUserById = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id).populate("department", "name");
  if (!user) return next(new AppError("User not found.", 404));
  res.status(200).json({ success: true, data: user });
});

const updateUser = catchAsync(async (req, res, next) => {
  const allowedFields = ["name", "role", "department", "isActive", "studentId"];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  }).populate("department", "name");
  if (!user) return next(new AppError("User not found.", 404));

  res.status(200).json({ success: true, data: user });
});

const deleteUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!user) return next(new AppError("User not found.", 404));
  res.status(200).json({ success: true, message: "User deactivated." });
});

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };
