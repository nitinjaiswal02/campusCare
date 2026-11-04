export const STATUS_META = {
  NEW: { label: "New", color: "#3E5C76" },
  ASSIGNED: { label: "Assigned", color: "#D98E04" },
  IN_PROGRESS: { label: "In progress", color: "#B37503" },
  RESOLVED: { label: "Resolved", color: "#5B7F5E" },
  CLOSED: { label: "Closed", color: "#6B7592" },
};

export const PRIORITY_META = {
  CRITICAL: { label: "Critical", color: "#A63D40" },
  HIGH: { label: "High", color: "#D98E04" },
  MEDIUM: { label: "Medium", color: "#3E5C76" },
  LOW: { label: "Low", color: "#5B7F5E" },
};

export const CATEGORY_OPTIONS = ["Auto Detect", "IT", "Maintenance", "Library", "Hostel"];

export const SUBCATEGORY_OPTIONS = {
  IT: ["WiFi", "Internet", "Computer", "Software", "Projector", "Printer"],
  Maintenance: ["Fan", "Light", "Electrical", "Plumbing", "Water Leakage", "Furniture"],
  Library: ["Book", "Library Account", "Fine", "Access"],
  Hostel: ["Room", "Bathroom", "Electricity", "Water", "Furniture", "Other"],
};

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
