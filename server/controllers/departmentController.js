const Department = require("../models/Department");
const AppError = require("../utils/AppError");
const { catchAsync } = require("../middleware/errorHandler");

const createDepartment = catchAsync(async (req, res, next) => {
  const { name, description } = req.body;
  if (!name) return next(new AppError("Department name is required.", 400));

  const department = await Department.create({ name, description });
  res.status(201).json({ success: true, data: department });
});

const getDepartments = catchAsync(async (req, res) => {
  const departments = await Department.find().sort({ name: 1 });
  res.status(200).json({ success: true, data: departments });
});

const updateDepartment = catchAsync(async (req, res, next) => {
  const department = await Department.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!department) return next(new AppError("Department not found.", 404));
  res.status(200).json({ success: true, data: department });
});

const deleteDepartment = catchAsync(async (req, res, next) => {
  const department = await Department.findByIdAndDelete(req.params.id);
  if (!department) return next(new AppError("Department not found.", 404));
  res.status(200).json({ success: true, message: "Department deleted." });
});

module.exports = { createDepartment, getDepartments, updateDepartment, deleteDepartment };
