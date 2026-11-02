require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const User = require("../models/User");
const Department = require("../models/Department");
const Issue = require("../models/Issue");
const Counter = require("../models/Counter");
const { ROLES, DEPARTMENTS, STATUS, PRIORITY, URGENCY } = require("../config/constants");
const { logActivity } = require("../services/activityService");

async function seed() {
  await connectDB();

  console.log("Clearing existing data...");
  await Promise.all([
    User.deleteMany({}),
    Department.deleteMany({}),
    Issue.deleteMany({}),
    Counter.deleteMany({}),
  ]);

  console.log("Creating departments...");
  const departments = await Department.insertMany([
    { name: DEPARTMENTS.IT, description: "Handles WiFi, computers, software and projectors." },
    { name: DEPARTMENTS.MAINTENANCE, description: "Handles electrical, plumbing and furniture issues." },
    { name: DEPARTMENTS.LIBRARY, description: "Handles book and library account issues." },
    { name: DEPARTMENTS.HOSTEL, description: "Handles hostel room and facility issues." },
  ]);
  const [it, maintenance, library, hostel] = departments;

  console.log("Creating admin account...");
  await User.create({
    name: "System Admin",
    email: "admin@campuscare.com",
    password: "Admin@123",
    role: ROLES.ADMIN,
  });

  console.log("Creating staff accounts...");
  const staff = await User.create([
    { name: "Rahul IT Staff", email: "it.staff@campuscare.com", password: "Staff@123", role: ROLES.STAFF, department: it._id },
    { name: "Sunil Maintenance Staff", email: "maintenance.staff@campuscare.com", password: "Staff@123", role: ROLES.STAFF, department: maintenance._id },
    { name: "Priya Library Staff", email: "library.staff@campuscare.com", password: "Staff@123", role: ROLES.STAFF, department: library._id },
    { name: "Anita Hostel Staff", email: "hostel.staff@campuscare.com", password: "Staff@123", role: ROLES.STAFF, department: hostel._id },
  ]);

  console.log("Creating student accounts...");
  const students = await User.create([
    { name: "Aman Kumar", email: "aman.student@campuscare.com", password: "Student@123", role: ROLES.STUDENT, studentId: "KIET2028001" },
    { name: "Neha Sharma", email: "neha.student@campuscare.com", password: "Student@123", role: ROLES.STUDENT, studentId: "KIET2028002" },
    { name: "Rohit Verma", email: "rohit.student@campuscare.com", password: "Student@123", role: ROLES.STUDENT, studentId: "KIET2028003" },
  ]);

  console.log("Creating sample issues...");
  const counter = await Counter.create({ _id: "issueTicket", seq: 1000 });

  const sampleIssues = [
    {
      title: "WiFi not working in hostel Block A",
      description: "The WiFi is not working in my hostel since morning.",
      category: "IT", subcategory: "WiFi", priority: PRIORITY.HIGH, status: STATUS.IN_PROGRESS,
      urgency: URGENCY.HIGH, studentsAffected: "51-100",
      student: students[0]._id, assignedDepartment: it._id, assignedStaff: staff[0]._id,
      location: { block: "A", building: "Hostel A", room: "" },
    },
    {
      title: "Fan not working in classroom 203",
      description: "The fan in my classroom is not working.",
      category: "Maintenance", subcategory: "Fan", priority: PRIORITY.MEDIUM, status: STATUS.RESOLVED,
      urgency: URGENCY.MEDIUM, studentsAffected: "11-50",
      student: students[1]._id, assignedDepartment: maintenance._id, assignedStaff: staff[1]._id,
      resolutionNotes: "Fan replaced with a new unit.", resolvedAt: new Date(),
      location: { block: "B", building: "Academic Block", room: "203" },
    },
    {
      title: "Unable to access library account",
      description: "I am unable to access my library account since yesterday.",
      category: "Library", subcategory: "Library Account", priority: PRIORITY.LOW, status: STATUS.ASSIGNED,
      urgency: URGENCY.LOW, studentsAffected: "1-10",
      student: students[2]._id, assignedDepartment: library._id,
      location: { block: "", building: "Central Library", room: "" },
    },
    {
      title: "Campus WiFi completely down",
      description: "WiFi is completely down across the entire campus.",
      category: "IT", subcategory: "Internet", priority: PRIORITY.CRITICAL, status: STATUS.NEW,
      urgency: URGENCY.HIGH, studentsAffected: "More than 100",
      student: students[0]._id,
      location: { block: "", building: "Whole Campus", room: "" },
    },
  ];

  for (const data of sampleIssues) {
    counter.seq += 1;
    const issue = await Issue.create({ ...data, ticketNumber: `CC-${counter.seq}` });
    await logActivity({
      issueId: issue._id,
      userId: issue.student,
      action: "TICKET_CREATED",
      message: `Ticket ${issue.ticketNumber} created by student.`,
    });
  }
  await counter.save();

  console.log("\nSeed complete.");
  console.log("Admin login:    admin@campuscare.com / Admin@123");
  console.log("Staff login:    it.staff@campuscare.com / Staff@123 (also maintenance./library./hostel.staff@campuscare.com)");
  console.log("Student login:  aman.student@campuscare.com / Student@123\n");

  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
