const Issue = require("../models/Issue");
const { catchAsync } = require("../middleware/errorHandler");
const { ROLES, STATUS } = require("../config/constants");

// Builds the base filter so students/staff only see their own scope.
function scopeFilter(user) {
  if (user.role === ROLES.STUDENT) return { student: user._id };
  if (user.role === ROLES.STAFF) return { assignedDepartment: user.department?._id };
  return {};
}

const dashboardStats = catchAsync(async (req, res) => {
  const filter = scopeFilter(req.user);

  const [total, open, inProgress, resolved, critical] = await Promise.all([
    Issue.countDocuments(filter),
    Issue.countDocuments({ ...filter, status: { $in: [STATUS.NEW, STATUS.ASSIGNED] } }),
    Issue.countDocuments({ ...filter, status: STATUS.IN_PROGRESS }),
    Issue.countDocuments({ ...filter, status: { $in: [STATUS.RESOLVED, STATUS.CLOSED] } }),
    Issue.countDocuments({ ...filter, priority: "CRITICAL" }),
  ]);

  const recentIssues = await Issue.find(filter)
    .sort({ createdAt: -1 })
    .limit(5)
    .select("ticketNumber title status priority createdAt");

  res.status(200).json({
    success: true,
    data: { total, open, inProgress, resolved, critical, recentIssues },
  });
});

const byCategory = catchAsync(async (req, res) => {
  const data = await Issue.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $project: { category: "$_id", count: 1, _id: 0 } },
    { $sort: { count: -1 } },
  ]);
  res.status(200).json({ success: true, data });
});

const byStatus = catchAsync(async (req, res) => {
  const data = await Issue.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
    { $project: { status: "$_id", count: 1, _id: 0 } },
  ]);
  res.status(200).json({ success: true, data });
});

const byPriority = catchAsync(async (req, res) => {
  const data = await Issue.aggregate([
    { $group: { _id: "$priority", count: { $sum: 1 } } },
    { $project: { priority: "$_id", count: 1, _id: 0 } },
  ]);
  res.status(200).json({ success: true, data });
});

const byDepartment = catchAsync(async (req, res) => {
  const data = await Issue.aggregate([
    { $match: { assignedDepartment: { $ne: null } } },
    {
      $group: {
        _id: "$assignedDepartment",
        totalIssues: { $sum: 1 },
        resolvedIssues: {
          $sum: {
            $cond: [{ $in: ["$status", [STATUS.RESOLVED, STATUS.CLOSED]] }, 1, 0],
          },
        },
        avgResolutionMs: {
          $avg: {
            $cond: [
              { $ne: ["$resolvedAt", null] },
              { $subtract: ["$resolvedAt", "$createdAt"] },
              null,
            ],
          },
        },
      },
    },
    {
      $lookup: {
        from: "departments",
        localField: "_id",
        foreignField: "_id",
        as: "department",
      },
    },
    { $unwind: "$department" },
    {
      $project: {
        _id: 0,
        department: "$department.name",
        totalIssues: 1,
        resolvedIssues: 1,
        avgResolutionHours: {
          $round: [{ $divide: [{ $ifNull: ["$avgResolutionMs", 0] }, 1000 * 60 * 60] }, 1],
        },
      },
    },
  ]);

  res.status(200).json({ success: true, data });
});

module.exports = { dashboardStats, byCategory, byStatus, byPriority, byDepartment };
