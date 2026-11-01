const { CATEGORIES } = require("../config/constants");

// Ordered keyword map. First matching category wins.
const KEYWORD_MAP = [
  {
    category: CATEGORIES.IT,
    subcategory: "WiFi",
    keywords: ["wifi", "wi-fi", "wireless"],
  },
  {
    category: CATEGORIES.IT,
    subcategory: "Internet",
    keywords: ["internet", "network", "connectivity", "lan", "ethernet"],
  },
  {
    category: CATEGORIES.IT,
    subcategory: "Projector",
    keywords: ["projector"],
  },
  {
    category: CATEGORIES.IT,
    subcategory: "Printer",
    keywords: ["printer", "printing", "scanner"],
  },
  {
    category: CATEGORIES.IT,
    subcategory: "Software",
    keywords: ["software", "application", "app crash", "login issue", "portal"],
  },
  {
    category: CATEGORIES.IT,
    subcategory: "Computer",
    keywords: ["computer", "laptop", "desktop", "pc", "cpu", "monitor"],
  },
  {
    category: CATEGORIES.MAINTENANCE,
    subcategory: "Water Leakage",
    keywords: ["leak", "leakage", "pipe", "plumbing", "seepage"],
  },
  {
    category: CATEGORIES.MAINTENANCE,
    subcategory: "Fan",
    keywords: ["fan"],
  },
  {
    category: CATEGORIES.MAINTENANCE,
    subcategory: "Light",
    keywords: ["light", "bulb", "tube light", "electrical", "wiring", "switch", "socket"],
  },
  {
    category: CATEGORIES.MAINTENANCE,
    subcategory: "Furniture",
    keywords: ["chair", "desk", "table", "bench", "furniture", "broken door", "window"],
  },
  {
    category: CATEGORIES.LIBRARY,
    subcategory: "Fine",
    keywords: ["fine", "late fee"],
  },
  {
    category: CATEGORIES.LIBRARY,
    subcategory: "Library Account",
    keywords: ["library account", "library card", "library login"],
  },
  {
    category: CATEGORIES.LIBRARY,
    subcategory: "Book",
    keywords: ["book", "library"],
  },
  {
    category: CATEGORIES.HOSTEL,
    subcategory: "Room",
    keywords: ["hostel room", "roommate", "room allotment"],
  },
  {
    category: CATEGORIES.HOSTEL,
    subcategory: "Other",
    keywords: ["hostel", "warden", "mess"],
  },
];

/**
 * Detect category + subcategory from free text using keyword matching.
 * Falls back to { category: "Other", subcategory: "General" } if nothing matches.
 */
function detectCategory(title = "", description = "") {
  const text = `${title} ${description}`.toLowerCase();

  for (const entry of KEYWORD_MAP) {
    if (entry.keywords.some((kw) => text.includes(kw))) {
      return { category: entry.category, subcategory: entry.subcategory };
    }
  }

  return { category: "Other", subcategory: "General" };
}

module.exports = { detectCategory };
