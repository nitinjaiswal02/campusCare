const { PRIORITY, URGENCY } = require("../config/constants");

/**
 * Calculate priority from urgency + number of students affected band.
 * Rules (from spec):
 *  High urgency   + >100 students        -> CRITICAL
 *  High urgency   + 51-100 students      -> HIGH
 *  High urgency   + 1-50 students        -> HIGH
 *  Medium urgency + >100 students        -> HIGH
 *  Medium urgency + 1-100 students       -> MEDIUM
 *  Low urgency (any)                     -> LOW
 */
function calculatePriority(urgency, studentsAffected) {
  const isMoreThan100 = studentsAffected === "More than 100";

  if (urgency === URGENCY.HIGH) {
    if (isMoreThan100) return PRIORITY.CRITICAL;
    return PRIORITY.HIGH;
  }

  if (urgency === URGENCY.MEDIUM) {
    if (isMoreThan100) return PRIORITY.HIGH;
    return PRIORITY.MEDIUM;
  }

  return PRIORITY.LOW;
}

module.exports = { calculatePriority };
