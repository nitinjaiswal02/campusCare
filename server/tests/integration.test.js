/**
 * Integration tests using Supertest. These require MONGO_URI in .env to point
 * to a real (ideally disposable/test) MongoDB instance, since this project
 * does not bundle mongodb-memory-server.
 *
 * Run with: npm test
 */
require("dotenv").config();
const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
const Department = require("../models/Department");
const Issue = require("../models/Issue");

const testEmail = `test.student.${Date.now()}@campuscare.com`;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Department.create({ name: "IT Department", description: "IT" });
});

afterAll(async () => {
  await User.deleteMany({ email: testEmail });
  await Issue.deleteMany({ title: "Integration test WiFi issue" });
  await mongoose.connection.close();
});

describe("Auth flow", () => {
  let cookie;

  test("registers a new student", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test Student",
      email: testEmail,
      password: "Test@1234",
      role: "STUDENT",
    });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    cookie = res.headers["set-cookie"];
  });

  test("creates an issue with automatic assignment", async () => {
    const res = await request(app)
      .post("/api/issues")
      .set("Cookie", cookie)
      .send({
        title: "Integration test WiFi issue",
        description: "The WiFi is not working in my hostel.",
        category: "Auto Detect",
        urgency: "High",
        studentsAffected: "51-100",
        location: { block: "A" },
      });

    expect(res.status).toBe(201);
    expect(res.body.data.category).toBe("IT");
    expect(res.body.data.priority).toBe("HIGH");
    expect(res.body.data.status).toBe("ASSIGNED");
  });
});
