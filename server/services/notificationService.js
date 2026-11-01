const Notification = require("../models/Notification");
const User = require("../models/User");
const { ROLES } = require("../config/constants");

async function notifyUser({ userId, message, type, issueId = null }) {
  return Notification.create({ user: userId, message, type, issue: issueId });
}

async function notifyDepartmentStaff({ departmentId, message, type, issueId = null }) {
  const staff = await User.find({ role: ROLES.STAFF, department: departmentId, isActive: true });
  if (!staff.length) return [];
  return Notification.insertMany(
    staff.map((member) => ({
      user: member._id,
      message,
      type,
      issue: issueId,
    }))
  );
}

module.exports = { notifyUser, notifyDepartmentStaff };
