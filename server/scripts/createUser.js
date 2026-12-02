/**
 * Create a single user without touching existing data.
 *
 * Usage (from the /server folder):
 *   npm run create-user -- --name "Your Name" --email you@example.com --password "Secret@123" --role ADMIN
 *   npm run create-user -- --name "IT Staff" --email it@example.com --password "Staff@123" --role STAFF --department "IT Department"
 *   npm run create-user -- --name "Student One" --email one@example.com --password "Student@123" --role STUDENT --studentId STU001
 *
 * Roles: ADMIN | STAFF | STUDENT (default: STUDENT)
 * Staff accounts require --department with one of the exact names in config/constants.js.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const User = require("../models/User");
const Department = require("../models/Department");
const { ROLES, DEPARTMENTS } = require("../config/constants");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) {
      args[argv[i].slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

function fail(message) {
  console.error(`\nError: ${message}\n`);
  console.error(
    'Usage: npm run create-user -- --name "Name" --email user@example.com --password "Secret@123" --role ADMIN|STAFF|STUDENT [--department "IT Department"] [--studentId STU001]\n'
  );
  process.exit(1);
}

async function main() {
  const { name, email, password, role = "STUDENT", department, studentId } = parseArgs(
    process.argv.slice(2)
  );

  if (!name || !email || !password) fail("--name, --email and --password are required.");
  if (password.length < 6) fail("Password must be at least 6 characters.");

  const normalizedRole = role.toUpperCase();
  if (!Object.values(ROLES).includes(normalizedRole)) {
    fail(`Invalid role "${role}". Use one of: ${Object.values(ROLES).join(", ")}.`);
  }

  const validDepartments = Object.values(DEPARTMENTS);
  if (normalizedRole === ROLES.STAFF) {
    if (!department) fail("Staff accounts require --department.");
    if (!validDepartments.includes(department)) {
      fail(`Invalid department "${department}". Use one of: ${validDepartments.join(" | ")}.`);
    }
  }

  await connectDB();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    await mongoose.connection.close();
    fail(`A user with the email ${email} already exists.`);
  }

  let departmentId = null;
  if (normalizedRole === ROLES.STAFF) {
    const dept = await Department.findOneAndUpdate(
      { name: department },
      { $setOnInsert: { description: "" } },
      { upsert: true, new: true }
    );
    departmentId = dept._id;
  }

  // User.create() runs the pre-save hook, so the password is hashed with bcrypt.
  const user = await User.create({
    name,
    email,
    password,
    role: normalizedRole,
    department: departmentId,
    studentId: studentId || null,
  });

  console.log(`\nUser created: ${user.name} <${user.email}> [${user.role}]${department ? ` - ${department}` : ""}\n`);

  await mongoose.connection.close();
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to create user:", err.message);
  process.exit(1);
});