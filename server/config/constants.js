const ROLES = Object.freeze({
  STUDENT: "STUDENT",
  STAFF: "STAFF",
  ADMIN: "ADMIN",
});

const DEPARTMENTS = Object.freeze({
  IT: "IT Department",
  MAINTENANCE: "Maintenance Department",
  LIBRARY: "Library Department",
  HOSTEL: "Hostel Administration",
});

const CATEGORIES = Object.freeze({
  IT: "IT",
  MAINTENANCE: "Maintenance",
  LIBRARY: "Library",
  HOSTEL: "Hostel",
});

const SUBCATEGORIES = Object.freeze({
  IT: ["WiFi", "Internet", "Computer", "Software", "Projector", "Printer"],
  Maintenance: ["Fan", "Light", "Electrical", "Plumbing", "Water Leakage", "Furniture"],
  Library: ["Book", "Library Account", "Fine", "Access"],
  Hostel: ["Room", "Bathroom", "Electricity", "Water", "Furniture", "Other"],
});

const CATEGORY_TO_DEPARTMENT = Object.freeze({
  [CATEGORIES.IT]: DEPARTMENTS.IT,
  [CATEGORIES.MAINTENANCE]: DEPARTMENTS.MAINTENANCE,
  [CATEGORIES.LIBRARY]: DEPARTMENTS.LIBRARY,
  [CATEGORIES.HOSTEL]: DEPARTMENTS.HOSTEL,
});

const STATUS = Object.freeze({
  NEW: "NEW",
  ASSIGNED: "ASSIGNED",
  IN_PROGRESS: "IN_PROGRESS",
  RESOLVED: "RESOLVED",
  CLOSED: "CLOSED",
});

const PRIORITY = Object.freeze({
  CRITICAL: "CRITICAL",
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
});

const URGENCY = Object.freeze({
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
});

const STUDENTS_AFFECTED_BANDS = Object.freeze([
  "1-10",
  "11-50",
  "51-100",
  "More than 100",
]);

const NOTIFICATION_TYPES = Object.freeze({
  ISSUE_CREATED: "ISSUE_CREATED",
  ISSUE_ASSIGNED: "ISSUE_ASSIGNED",
  STATUS_UPDATED: "STATUS_UPDATED",
  ISSUE_RESOLVED: "ISSUE_RESOLVED",
});

module.exports = {
  ROLES,
  DEPARTMENTS,
  CATEGORIES,
  SUBCATEGORIES,
  CATEGORY_TO_DEPARTMENT,
  STATUS,
  PRIORITY,
  URGENCY,
  STUDENTS_AFFECTED_BANDS,
  NOTIFICATION_TYPES,
};
