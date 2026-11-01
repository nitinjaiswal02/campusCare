const Activity = require("../models/Activity");

async function logActivity({ issueId, userId = null, action, message }) {
  return Activity.create({ issue: issueId, user: userId, action, message });
}

module.exports = { logActivity };
