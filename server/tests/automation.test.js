const { detectCategory } = require("../utils/categorize");
const { calculatePriority } = require("../utils/priority");

describe("Automatic issue categorization", () => {
  test("detects WiFi issue as IT category", () => {
    const result = detectCategory("WiFi not working", "The WiFi is down in my hostel.");
    expect(result.category).toBe("IT");
    expect(result.subcategory).toBe("WiFi");
  });

  test("detects fan issue as Maintenance category", () => {
    const result = detectCategory("Fan broken", "The fan in my classroom is not working.");
    expect(result.category).toBe("Maintenance");
  });

  test("detects library account issue as Library category", () => {
    const result = detectCategory("Library account", "I cannot access my library account.");
    expect(result.category).toBe("Library");
  });

  test("falls back to Other when nothing matches", () => {
    const result = detectCategory("Random issue", "Something unrelated entirely.");
    expect(result.category).toBe("Other");
  });
});

describe("Priority calculation", () => {
  test("high urgency + more than 100 students -> CRITICAL", () => {
    expect(calculatePriority("High", "More than 100")).toBe("CRITICAL");
  });

  test("high urgency + 51-100 students -> HIGH", () => {
    expect(calculatePriority("High", "51-100")).toBe("HIGH");
  });

  test("medium urgency + more than 100 students -> HIGH", () => {
    expect(calculatePriority("Medium", "More than 100")).toBe("HIGH");
  });

  test("medium urgency + 1-100 students -> MEDIUM", () => {
    expect(calculatePriority("Medium", "11-50")).toBe("MEDIUM");
  });

  test("low urgency -> LOW regardless of students affected", () => {
    expect(calculatePriority("Low", "More than 100")).toBe("LOW");
  });
});
