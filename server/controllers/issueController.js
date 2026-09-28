const Issue = require("../models/Issue");
const Activity = require("../models/Activity");
const Feedback = require("../models/Feedback");
const AppError = require("../utils/AppError");
const { catchAsync } = require("../middleware/errorHandler");
const { ROLES, STATUS } = require("../config/constants");
const automation = require("../services/issueAutomationService");
const { logActivity } = require("../services/activityService");

const createIssue = catchAsync(async (req, res, next) => {
  const image = req.file ? `/uploads/${req.file.filename}` : "";

  const issue = await automation.createIssue({
    studentId: req.user._id,
    payload: { ...req.body, image },
  });

  res.status(201).json({ success: true, data: issue });
});

// Role-aware listing: students see only their own, staff see their department's,
// admin sees everything (with optional filters).
const getIssues = catchAsync(async (req, res) => {
  const { status, priority, category, search, mine, page = 1, limit = 10 } = req.query;
  const filter = {};

  if (req.user.role === ROLES.STUDENT) filter.student = req.user._id;
  if (req.user.role === ROLES.STAFF) {
    // By default staff see issues assigned to their department. Pass
    // ?mine=true to instead see issues they personally reported.
    if (mine === "true") filter.student = req.user._id;
    else filter.assignedDepartment = req.user.department?._id;
  }

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { ticketNumber: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [issues, total] = await Promise.all([
    Issue.find(filter)
      .populate("student", "name email")
      .populate("assignedDepartment", "name")
      .populate("assignedStaff", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Issue.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: issues,
    pagination: { total, page: Number(page), pages: Math.ceil(total / limit) },
  });
});

const getIssueById = catchAsync(async (req, res, next) => {
  const issue = await Issue.findById(req.params.id)
    .populate("student", "name email studentId")
    .populate("assignedDepartment", "name")
    .populate("assignedStaff", "name");

  if (!issue) return next(new AppError("Issue not found.", 404));

  const isOwner = String(issue.student._id) === String(req.user._id);
  const isDeptStaff =
    req.user.role === ROLES.STAFF &&
    String(issue.assignedDepartment?._id) === String(req.user.department?._id);
  const isAdmin = req.user.role === ROLES.ADMIN;

  if (!isOwner && !isDeptStaff && !isAdmin) {
    return next(new AppError("You do not have access to this issue.", 403));
  }

  const [activities, feedback] = await Promise.all([
    Activity.find({ issue: issue._id }).populate("user", "name role").sort({ createdAt: 1 }),
    Feedback.findOne({ issue: issue._id }),
  ]);

  res.status(200).json({ success: true, data: { issue, activities, feedback } });
});

const startWorking = catchAsync(async (req, res) => {
  const issue = await automation.startWorking({ issueId: req.params.id, staffUser: req.user });
  res.status(200).json({ success: true, data: issue });
});

const addWorkNote = catchAsync(async (req, res, next) => {
  const { note } = req.body;
  if (!note || !note.trim()) return next(new AppError("A note is required.", 400));

  const issue = await Issue.findById(req.params.id);
  if (!issue) return next(new AppError("Issue not found.", 404));

  issue.workNotes.push({ note, addedBy: req.user._id });
  await issue.save();

  await logActivity({
    issueId: issue._id,
    userId: req.user._id,
    action: "WORK_NOTE_ADDED",
    message: note,
  });

  res.status(200).json({ success: true, data: issue });
});

const resolveIssue = catchAsync(async (req, res) => {
  const issue = await automation.resolveIssue({
    issueId: req.params.id,
    staffUser: req.user,
    resolutionNotes: req.body.resolutionNotes,
  });
  res.status(200).json({ success: true, data: issue });
});

const reassignIssue = catchAsync(async (req, res) => {
  const issue = await automation.reassignIssue({
    issueId: req.params.id,
    adminUser: req.user,
    departmentId: req.body.departmentId,
    staffId: req.body.staffId,
  });
  res.status(200).json({ success: true, data: issue });
});

const updateIssue = catchAsync(async (req, res, next) => {
  // Admin-only general edit (title/description/priority correction, etc.)
  const allowedFields = ["title", "description", "priority", "status"];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const issue = await Issue.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!issue) return next(new AppError("Issue not found.", 404));

  await logActivity({
    issueId: issue._id,
    userId: req.user._id,
    action: "ISSUE_UPDATED",
    message: "Issue details updated by admin.",
  });

  res.status(200).json({ success: true, data: issue });
});

const submitFeedback = catchAsync(async (req, res, next) => {
  const { rating, comment } = req.body;
  if (!rating) return next(new AppError("A rating between 1 and 5 is required.", 400));

  const result = await automation.submitFeedback({
    issueId: req.params.id,
    studentId: req.user._id,
    rating,
    comment,
  });

  res.status(200).json({ success: true, data: result });
});

module.exports = {
  createIssue,
  getIssues,
  getIssueById,
  startWorking,
  addWorkNote,
  resolveIssue,
  reassignIssue,
  updateIssue,
  submitFeedback,
};
