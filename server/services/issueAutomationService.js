const Issue = require("../models/Issue");
const Department = require("../models/Department");
const Feedback = require("../models/Feedback");
const AppError = require("../utils/AppError");

const { detectCategory } = require("../utils/categorize");
const { calculatePriority } = require("../utils/priority");
const { generateTicketNumber } = require("../utils/ticketNumber");
const { logActivity } = require("./activityService");
const { notifyUser, notifyDepartmentStaff } = require("./notificationService");
const { STATUS, CATEGORY_TO_DEPARTMENT, NOTIFICATION_TYPES } = require("../config/constants");

/**
 * FLOW 1: Issue creation + automatic categorization, priority calculation,
 * department assignment, and notifications.
 */
async function createIssue({ studentId, payload }) {
  const {
    title,
    description,
    category: manualCategory,
    subcategory: manualSubcategory,
    urgency,
    studentsAffected,
    location,
    image,
  } = payload;

  let category = manualCategory;
  let subcategory = manualSubcategory || "";

  if (!category || category === "Auto Detect") {
    const detected = detectCategory(title, description);
    category = detected.category;
    subcategory = subcategory || detected.subcategory;
  }

  const priority = calculatePriority(urgency, studentsAffected);
  const ticketNumber = await generateTicketNumber();

  const departmentName = CATEGORY_TO_DEPARTMENT[category] || null;
  const department = departmentName
    ? await Department.findOne({ name: departmentName })
    : null;

  const issue = await Issue.create({
    ticketNumber,
    title,
    description,
    category,
    subcategory,
    priority,
    urgency,
    studentsAffected,
    location,
    image,
    student: studentId,
    status: department ? STATUS.ASSIGNED : STATUS.NEW,
    assignedDepartment: department ? department._id : null,
  });

  await logActivity({
    issueId: issue._id,
    userId: studentId,
    action: "TICKET_CREATED",
    message: `Ticket ${ticketNumber} created by student.`,
  });

  if (department) {
    await logActivity({
      issueId: issue._id,
      action: "AUTO_ASSIGNED",
      message: `Automatically assigned to ${department.name}.`,
    });
  }

  await notifyUser({
    userId: studentId,
    message: `Your issue ${ticketNumber} has been successfully created.`,
    type: NOTIFICATION_TYPES.ISSUE_CREATED,
    issueId: issue._id,
  });

  if (department) {
    await notifyUser({
      userId: studentId,
      message: `Your issue ${ticketNumber} has been assigned to the ${department.name}.`,
      type: NOTIFICATION_TYPES.ISSUE_ASSIGNED,
      issueId: issue._id,
    });

    await notifyDepartmentStaff({
      departmentId: department._id,
      message: `New ${priority} priority ticket ${ticketNumber}: ${title}`,
      type: NOTIFICATION_TYPES.ISSUE_ASSIGNED,
      issueId: issue._id,
    });
  }

  return issue;
}

/**
 * FLOW 2: Staff starts working on an assigned issue.
 */
async function startWorking({ issueId, staffUser }) {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new AppError("Issue not found.", 404);

  if (String(issue.assignedDepartment) !== String(staffUser.department?._id)) {
    throw new AppError("You can only work on issues assigned to your department.", 403);
  }
  if (issue.status !== STATUS.ASSIGNED) {
    throw new AppError(`Cannot start working on an issue with status ${issue.status}.`, 400);
  }

  issue.status = STATUS.IN_PROGRESS;
  issue.assignedStaff = staffUser._id;
  await issue.save();

  await logActivity({
    issueId: issue._id,
    userId: staffUser._id,
    action: "STATUS_UPDATED",
    message: "Staff started working on the issue.",
  });

  await notifyUser({
    userId: issue.student,
    message: `Your issue ${issue.ticketNumber} is now In Progress.`,
    type: NOTIFICATION_TYPES.STATUS_UPDATED,
    issueId: issue._id,
  });

  return issue;
}

/**
 * FLOW 3: Staff resolves the issue (resolution notes required).
 */
async function resolveIssue({ issueId, staffUser, resolutionNotes }) {
  if (!resolutionNotes || !resolutionNotes.trim()) {
    throw new AppError("Resolution notes are required to resolve an issue.", 400);
  }

  const issue = await Issue.findById(issueId);
  if (!issue) throw new AppError("Issue not found.", 404);

  if (issue.status !== STATUS.IN_PROGRESS) {
    throw new AppError(`Cannot resolve an issue with status ${issue.status}.`, 400);
  }

  issue.status = STATUS.RESOLVED;
  issue.resolutionNotes = resolutionNotes;
  issue.resolvedAt = new Date();
  await issue.save();

  await logActivity({
    issueId: issue._id,
    userId: staffUser._id,
    action: "ISSUE_RESOLVED",
    message: "Issue marked as resolved.",
  });

  await notifyUser({
    userId: issue.student,
    message: `Your issue ${issue.ticketNumber} has been resolved. Please provide your feedback.`,
    type: NOTIFICATION_TYPES.ISSUE_RESOLVED,
    issueId: issue._id,
  });

  return issue;
}

/**
 * FLOW 4: Student submits feedback -> issue automatically closes.
 */
async function submitFeedback({ issueId, studentId, rating, comment }) {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new AppError("Issue not found.", 404);

  if (String(issue.student) !== String(studentId)) {
    throw new AppError("You can only give feedback on your own issues.", 403);
  }
  if (issue.status !== STATUS.RESOLVED) {
    throw new AppError("Feedback can only be submitted after the issue is resolved.", 400);
  }

  const feedback = await Feedback.create({
    issue: issueId,
    student: studentId,
    rating,
    comment,
  });

  issue.status = STATUS.CLOSED;
  await issue.save();

  await logActivity({
    issueId: issue._id,
    userId: studentId,
    action: "FEEDBACK_SUBMITTED",
    message: `Student submitted feedback (${rating}/5).`,
  });

  await logActivity({
    issueId: issue._id,
    action: "TICKET_CLOSED",
    message: "Issue closed after student feedback.",
  });

  return { issue, feedback };
}

/**
 * Admin: reassign an issue to a different department and/or staff member.
 */
async function reassignIssue({ issueId, adminUser, departmentId, staffId }) {
  const issue = await Issue.findById(issueId);
  if (!issue) throw new AppError("Issue not found.", 404);

  if (departmentId) issue.assignedDepartment = departmentId;
  if (staffId) issue.assignedStaff = staffId;
  if (issue.status === STATUS.NEW) issue.status = STATUS.ASSIGNED;
  await issue.save();

  await logActivity({
    issueId: issue._id,
    userId: adminUser._id,
    action: "REASSIGNED",
    message: "Issue reassigned by admin.",
  });

  await notifyUser({
    userId: issue.student,
    message: `Your issue ${issue.ticketNumber} has been reassigned.`,
    type: NOTIFICATION_TYPES.ISSUE_ASSIGNED,
    issueId: issue._id,
  });

  return issue;
}

module.exports = {
  createIssue,
  startWorking,
  resolveIssue,
  submitFeedback,
  reassignIssue,
};
