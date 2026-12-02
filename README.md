<div align="center">

# 🎓 CampusCare

### Automated College Issue & Service Management System

A full-stack MERN application that streamlines how students report campus issues and how staff resolve them, inspired by ServiceNow ITSM workflows.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Issue Lifecycle](#-issue-lifecycle)
- [How Automation Works](#-how-automation-works)
- [Role-Based Access](#-role-based-access)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Database Seeding & Demo Logins](#-database-seeding--demo-logins)
- [Setup Without Seeding (Manual)](#-setup-without-seeding-manual)
- [API Reference](#-api-reference)
- [Testing](#-testing)
- [Available Scripts](#-available-scripts)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 📌 Overview

Colleges handle hundreds of day-to-day issues: broken Wi-Fi, hostel maintenance, library requests, and more. These are usually reported over scattered channels such as WhatsApp groups, paper applications, and word of mouth, with no tracking and no accountability.

**CampusCare** replaces that with a single structured platform. Students raise an issue, the system **automatically categorizes it, calculates a priority, and routes it to the right department**, and staff resolve it through a clear, trackable lifecycle. Admins get full visibility through reports and analytics.

---

## ✨ Key Features

| Feature | Description |
| --- | --- |
| 🎫 **Issue Management** | Raise, track, and manage issues with optional image attachments |
| 🔢 **Unique Ticket Numbers** | Sequential IDs (`CC-1001`, `CC-1002`, ...) generated through an atomic counter |
| 🤖 **Smart Automation** | Keyword-based categorization, automatic priority, and department assignment |
| ✋ **Manual Override** | Users can pick a category manually or leave it on "Auto Detect" |
| 🔄 **Lifecycle Tracking** | Structured flow from `NEW` to `CLOSED` |
| 👥 **Role-Based Dashboards** | Separate experiences for Student, Staff, and Admin |
| 🔔 **In-App Notifications** | Triggered when an issue is created, assigned, updated, or resolved |
| 🕒 **Activity Timeline** | Every state change is logged for a complete audit trail |
| ⭐ **Feedback System** | Students rate the resolution, which auto-closes the issue |
| 📊 **Admin Analytics** | Reports by category, status, priority, and department performance |
| 🔐 **Secure Authentication** | JWT stored in HTTP-only cookies with bcrypt-hashed passwords |
| 🛡 **Robust Backend** | Centralized error handling, input validation, and tested automation logic |

---

## 🛠 Tech Stack

**Frontend**

- React.js 18 with Vite
- React Router DOM
- Tailwind CSS
- Axios
- Recharts
- Lucide React (icons)

**Backend**

- Node.js and Express.js
- MongoDB with Mongoose
- JWT authentication with HTTP-only cookies (`cookie-parser`)
- bcryptjs for password hashing
- Multer for image uploads
- Jest and Supertest for testing

---

## 🏗 System Architecture

```mermaid
flowchart LR
    A[React Client<br/>Vite + Tailwind] -- Axios / REST --> B[Express API]
    B --> C[Middleware<br/>JWT Auth + RBAC + Upload]
    C --> D[Controllers]
    D --> E[Service Layer<br/>Automation Engine]
    E --> F[(MongoDB)]
    E --> G[Activity Timeline &<br/>Notifications]
    G --> F
```

The backend follows a layered pattern: **routes → middleware → controllers → services → models**. Business logic such as the automation engine lives in the service layer, separate from request handling.

---

## 🔄 Issue Lifecycle

```mermaid
stateDiagram-v2
    [*] --> NEW
    NEW --> ASSIGNED: Auto-assigned to department
    ASSIGNED --> IN_PROGRESS: Staff starts work
    IN_PROGRESS --> RESOLVED: Staff resolves with notes
    RESOLVED --> CLOSED: Student submits feedback
    CLOSED --> [*]
```

Every transition is written to the activity timeline and triggers a notification. An admin can also **reassign** an issue to a different department or staff member.

---

## ⚙️ How Automation Works

When a student submits an issue, the automation engine runs these steps automatically:

1. **Categorization:** the title and description are scanned for keywords to detect the category (for example IT, Maintenance, Library, Hostel). If the student picked a category manually, that choice is respected.
2. **Priority calculation:** priority is derived from **urgency × number of students affected**.
3. **Department assignment:** the issue is routed to the department mapped to its category.
4. **Ticket number:** a unique sequential number (`CC-1001`, `CC-1002`, ...) is generated.
5. **Logging and notifications:** a timeline entry is created and the relevant users are notified.

---

## 👥 Role-Based Access

| Capability | Student | Staff | Admin |
| --- | :---: | :---: | :---: |
| Raise an issue (with optional image) | ✅ | ❌ | ❌ |
| View own issues and timeline | ✅ | ✅ | ✅ |
| Submit feedback on resolved issues | ✅ | ❌ | ❌ |
| Start work, add work notes | ❌ | ✅ | ❌ |
| Resolve issues (resolution notes required) | ❌ | ✅ | ❌ |
| Edit and reassign issues | ❌ | ❌ | ✅ |
| Manage users and departments | ❌ | ❌ | ✅ |
| View reports and analytics | ❌ | ❌ | ✅ |

Issue lists are **role-scoped**: students see their own issues, staff see issues for their department, and admins see everything.

**Departments:** IT · Maintenance · Library · Hostel Administration

---

## 📂 Project Structure

```
CampusCare-fullstack/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # Auth and global state
│   │   ├── layouts/            # Role-based page layouts
│   │   ├── pages/              # Student / Staff / Admin dashboards
│   │   ├── services/           # Axios API calls
│   │   ├── utils/              # Helper functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
├── server/                     # Express backend
│   ├── config/                 # DB connection and shared constants
│   ├── controllers/            # Request handlers
│   ├── middleware/             # Auth, error handling, file upload
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express routers
│   ├── services/               # Automation engine, activity and notification helpers
│   ├── utils/                  # Categorization, priority calc, ticket numbers, JWT, AppError
│   ├── seed/                   # Seed script (seed.js)
│   ├── scripts/                # Utility scripts (createUser.js)
│   ├── tests/                  # Jest and Supertest tests
│   ├── uploads/                # Uploaded issue images (git-ignored)
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/nitinjaiswal02/CampusCare-fullstack.git
cd CampusCare-fullstack
```

**2. Set up the backend**

```bash
cd server
npm install
cp .env.example .env
# Edit .env and set MONGO_URI and JWT_SECRET (see Environment Variables below)
```

**3. Seed the database** (creates demo accounts and sample data)

```bash
npm run seed
```

> ⚠️ Seeding **deletes existing users, departments, and issues** in the target database. Use a fresh or demo database. Prefer to start empty? See [Setup Without Seeding](#-setup-without-seeding-manual).

**4. Start the backend**

```bash
npm run dev
```

The API runs on `http://localhost:4000`.

**5. Set up and start the frontend**

Open a new terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

**6. Log in** with one of the [demo accounts](#demo-logins).

---

## 🔑 Environment Variables

Create `server/.env` by copying `server/.env.example`:

| Variable | Description | Default / Example |
| --- | --- | --- |
| `PORT` | Backend server port | `4000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/campuscare` |
| `JWT_SECRET` | Secret used to sign JWTs. Use a long random string | `replace_this_with_a_long_random_string` |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `CLIENT_URL` | Frontend origin allowed by CORS | `http://localhost:5173` |
| `NODE_ENV` | Environment mode | `development` |

> ⚠️ Never commit your `.env` file. Only `.env.example` is tracked in Git.

To generate a strong secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

---

## 🌱 Database Seeding & Demo Logins

### What is seeding?

A freshly cloned project starts with an **empty database**: no departments, no users, no issues. Nobody can log in, and staff or admin accounts cannot be created from the public sign-up page (see [Setup Without Seeding](#-setup-without-seeding-manual)). **Seeding** means running a script that fills the database with starter data in a single command, so you can explore the whole app right away.

> ⚠️ **The seed script is destructive.** Before creating anything, it **deletes all existing users, departments, issues, and the ticket counter** in the database that `MONGO_URI` points to. Only run it on a development or demo database, never on one that holds real data.

### What gets created

| Data | Details |
| --- | --- |
| **Departments (4)** | IT Department, Maintenance Department, Library Department, Hostel Administration |
| **Admin (1)** | System Admin |
| **Staff (4)** | One per department, each linked to their department |
| **Students (3)** | Aman Kumar, Neha Sharma, Rohit Verma (with student IDs) |
| **Sample issues (4)** | `CC-1001` to `CC-1004`, covering different statuses and priorities (see below) |
| **Ticket counter** | Initialized at 1000, so the next issue you raise becomes `CC-1005` |

The sample issues are inserted directly with fixed statuses and priorities (they do not go through the automation engine), so every dashboard has something to show from the first login:

| Ticket | Issue | Status | Priority | Raised by |
| --- | --- | --- | --- | --- |
| `CC-1001` | WiFi not working in hostel Block A | `IN_PROGRESS` | `HIGH` | Aman |
| `CC-1002` | Fan not working in classroom 203 | `RESOLVED` | `MEDIUM` | Neha |
| `CC-1003` | Unable to access library account | `ASSIGNED` | `LOW` | Rohit |
| `CC-1004` | Campus WiFi completely down | `NEW` | `CRITICAL` | Aman |

### How the script works

The script lives in [`server/seed/seed.js`](server/seed/seed.js) and runs these steps in order:

1. Loads `.env` and connects to MongoDB using `MONGO_URI`.
2. **Clears** the Users, Departments, Issues, and Counter collections.
3. Creates the 4 departments.
4. Creates the admin account.
5. Creates the 4 staff accounts, each linked to its department.
6. Creates the 3 student accounts.
7. Creates the ticket counter and inserts the 4 sample issues, each with an entry in the activity timeline.
8. Prints the demo logins, closes the connection, and exits.

Passwords are written as plain text inside the seed file, but they are **hashed with bcrypt automatically** by the `User` model before being saved. Nothing is stored in plain text in the database.

> Notifications, activity logs from earlier runs, and uploaded images are not cleared. For a completely clean slate, drop the whole database (see [Full reset](#full-reset)).

### Run the seed

**1. Start MongoDB**

- **Local:** make sure the service is running (macOS with Homebrew: `brew services start mongodb-community`).
- **Atlas:** create a cluster, add your IP under *Network Access*, and copy the connection string.

**2. Configure the connection**

```bash
cd server
cp .env.example .env
```

Set `MONGO_URI` in `.env`:

```env
# Local
MONGO_URI=mongodb://127.0.0.1:27017/campuscare

# Atlas
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/campuscare
```

**3. Install dependencies and seed**

```bash
npm install
npm run seed
```

**4. Start the app**

```bash
# Terminal 1: inside /server
npm run dev

# Terminal 2: inside /client
npm install
npm run dev
```

**5. Open** `http://localhost:5173` and log in.

### Demo logins

| Role | Name | Email | Password |
| --- | --- | --- | --- |
| **Admin** | System Admin | `admin@campuscare.com` | `Admin@123` |
| **Staff** (IT) | Rahul IT Staff | `it.staff@campuscare.com` | `Staff@123` |
| **Staff** (Maintenance) | Sunil Maintenance Staff | `maintenance.staff@campuscare.com` | `Staff@123` |
| **Staff** (Library) | Priya Library Staff | `library.staff@campuscare.com` | `Staff@123` |
| **Staff** (Hostel) | Anita Hostel Staff | `hostel.staff@campuscare.com` | `Staff@123` |
| **Student** | Aman Kumar | `aman.student@campuscare.com` | `Student@123` |
| **Student** | Neha Sharma | `neha.student@campuscare.com` | `Student@123` |
| **Student** | Rohit Verma | `rohit.student@campuscare.com` | `Student@123` |

> 🔒 These credentials are for **local development and demos only**. Never seed demo accounts into a production database.

### Try this flow

1. Log in as **Student** (Aman) and raise a new issue, for example "Projector not working in lab".
2. Log in as the **IT staff** account, start work, add work notes, and resolve it with resolution notes.
3. Log back in as **Student**, view the activity timeline, and submit feedback. The issue closes automatically.
4. Log in as **Admin** to explore reports, users, and departments.

### Use your own credentials in the seed

To seed with your own names, emails, and passwords, edit [`server/seed/seed.js`](server/seed/seed.js) before running `npm run seed`.

**Admin**

```js
await User.create({
  name: "Your Name",
  email: "you@yourcollege.edu",
  password: "YourStrongPassword1!",
  role: ROLES.ADMIN,
});
```

**Staff** (each staff member is linked to a department variable: `it`, `maintenance`, `library`, or `hostel`)

```js
const staff = await User.create([
  { name: "Your IT Staff", email: "it@yourcollege.edu", password: "Staff@456", role: ROLES.STAFF, department: it._id },
  { name: "Your Maintenance Staff", email: "maint@yourcollege.edu", password: "Staff@456", role: ROLES.STAFF, department: maintenance._id },
  // ...library and hostel
]);
```

**Students**

```js
const students = await User.create([
  { name: "Student One", email: "one@yourcollege.edu", password: "Student@456", role: ROLES.STUDENT, studentId: "STU001" },
]);
```

Rules to keep in mind:

| Field | Rule |
| --- | --- |
| `email` | Must be unique. It is stored in lowercase. |
| `password` | Minimum 6 characters. Write it as plain text; it is hashed on save. |
| `role` | Use `ROLES.ADMIN`, `ROLES.STAFF`, or `ROLES.STUDENT`. |
| `department` | Staff accounts need a department. Use `it._id`, `maintenance._id`, `library._id`, or `hostel._id`. |
| `studentId` | Optional free text for students. |
| Adding users | Copy one object in the array and change its values. Keep using `User.create(...)`; `insertMany` would skip password hashing. |

Also update the three `console.log` lines at the bottom of the file so the printed logins match your new credentials. The sample issues reference `students[0]`, `students[1]`, `students[2]` and `staff[0]`, `staff[1]`, so if you remove users, adjust or delete those sample issues too.

> ⚠️ `seed.js` is tracked in Git. If you edit it with **real** credentials and push, they become public. For real accounts, use the `create-user` command below instead, which takes credentials from the command line.

### Add users later without wiping data

Because the seed script clears the database every time, use the `create-user` script to add accounts to an existing database:

```bash
cd server

# Admin
npm run create-user -- --name "Your Name" --email you@yourcollege.edu --password "YourStrongPassword1!" --role ADMIN

# Staff (department is required; use the exact names below)
npm run create-user -- --name "IT Staff" --email it@yourcollege.edu --password "Staff@456" --role STAFF --department "IT Department"

# Student
npm run create-user -- --name "Student One" --email one@yourcollege.edu --password "Student@456" --role STUDENT --studentId STU001
```

Valid department names (the automation engine maps issue categories to these exact names):

| Category | Department name |
| --- | --- |
| IT | `IT Department` |
| Maintenance | `Maintenance Department` |
| Library | `Library Department` |
| Hostel | `Hostel Administration` |

If the department does not exist yet, the script creates it.

### Full reset

To wipe everything (including notifications and activity logs) and start over:

```bash
mongosh
> use campuscare
> db.dropDatabase()
> exit
```

Then run `npm run seed` again, or follow the manual setup below.

---

## 🛠 Setup Without Seeding (Manual)

Use this if you want a clean database with only your own accounts, or you do not want demo data.

### Why manual setup needs a special step

- Public sign-up (`POST /api/auth/register`) **only creates students**. Any `role` or `department` sent in the request is ignored on purpose, so nobody can make themselves an admin.
- Staff and admin accounts must be created by an admin, but the **first admin** cannot exist yet. So the first admin has to be created outside the web app, using the `create-user` script or MongoDB directly.

### Step-by-step

**1. Start MongoDB and configure the backend**

```bash
cd server
npm install
cp .env.example .env
# Set MONGO_URI and JWT_SECRET in .env
```

Do **not** run `npm run seed`.

**2. Start the backend**

```bash
npm run dev
```

The API runs on `http://localhost:4000`. The database and collections are created automatically on first use.

**3. (Optional) Start ticket numbers at `CC-1001`**

The ticket counter is created automatically when the first issue is raised, but it starts from 1, so the first ticket would be `CC-1`. If you want the `CC-1001` style, run this once before any issue is created:

```bash
mongosh campuscare --eval 'db.counters.insertOne({ _id: "issueTicket", seq: 1000 })'
```

**4. Create your admin account**

```bash
npm run create-user -- --name "Your Name" --email you@yourcollege.edu --password "YourStrongPassword1!" --role ADMIN
```

*Alternative without the script:* sign up as a student through the app (or `POST /api/auth/register`), then promote that user in MongoDB:

```bash
mongosh campuscare --eval 'db.users.updateOne({ email: "you@yourcollege.edu" }, { $set: { role: "ADMIN" } })'
```

**5. Create departments and staff**

Run `create-user` once per staff member. The department is created automatically if it does not exist:

```bash
npm run create-user -- --name "IT Staff" --email it@yourcollege.edu --password "Staff@456" --role STAFF --department "IT Department"
npm run create-user -- --name "Maintenance Staff" --email maint@yourcollege.edu --password "Staff@456" --role STAFF --department "Maintenance Department"
npm run create-user -- --name "Library Staff" --email library@yourcollege.edu --password "Staff@456" --role STAFF --department "Library Department"
npm run create-user -- --name "Hostel Staff" --email hostel@yourcollege.edu --password "Staff@456" --role STAFF --department "Hostel Administration"
```

*Alternative through the API (as admin):* log in and save the cookie, then create departments and users.

```bash
# Log in as admin and store the cookie
curl -c cookies.txt -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@yourcollege.edu","password":"YourStrongPassword1!"}'

# Create a department
curl -b cookies.txt -X POST http://localhost:4000/api/departments \
  -H "Content-Type: application/json" \
  -d '{"name":"IT Department","description":"Handles WiFi, computers, software and projectors."}'

# List departments to get their IDs
curl -b cookies.txt http://localhost:4000/api/departments

# Create a staff user (replace DEPARTMENT_ID with an _id from the list above)
curl -b cookies.txt -X POST http://localhost:4000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"IT Staff","email":"it@yourcollege.edu","password":"Staff@456","role":"STAFF","department":"DEPARTMENT_ID"}'
```

**6. Create students**

Students can simply sign up themselves at `http://localhost:5173`, or you can add them yourself:

```bash
npm run create-user -- --name "Student One" --email one@yourcollege.edu --password "Student@456" --role STUDENT --studentId STU001
```

**7. Start the frontend**

```bash
cd ../client
npm install
npm run dev
```

**8. Test the full flow**

1. Log in as a **student** and raise an issue. It is auto-categorized, prioritized, and routed to a department.
2. Log in as the **staff** member of that department, start work, and resolve it.
3. Log back in as the **student** and submit feedback. The issue closes.
4. Log in as **admin** and open the reports.

**9. (Optional) Verify what was created**

```bash
mongosh campuscare --eval 'db.users.find({}, { name: 1, email: 1, role: 1, _id: 0 }).toArray()'
mongosh campuscare --eval 'db.departments.find({}, { name: 1, _id: 0 }).toArray()'
```

### Seed vs manual setup

| | Seed script | Manual setup |
| --- | --- | --- |
| Speed | One command | Several commands |
| Demo data | 4 sample issues, 8 users | None, starts empty |
| Credentials | Fixed demo logins (or edit `seed.js`) | Your own, from the start |
| Existing data | **Deleted** | Untouched |
| Best for | Trying the project, demos, development | Clean setups and your own data |

### Troubleshooting

| Problem | Likely cause and fix |
| --- | --- |
| `ECONNREFUSED` or connection timeout | MongoDB is not running or `MONGO_URI` is wrong. Start MongoDB, or for Atlas confirm your IP is whitelisted. |
| `Missing script: "seed"` or `"create-user"` | You are in the wrong folder. Run it from inside `server/`. |
| My old data disappeared after seeding | Expected: the seed script clears users, departments, issues, and the counter first. Use manual setup or `create-user` for databases you want to keep. |
| Login says incorrect email or password | Seeding or user creation was not done, or the app points to a different database than the one you set up. Check `MONGO_URI`. |
| `create-user`: "email already exists" | That email is already registered. Use a different email. |
| `create-user`: "department is required" or "invalid department" | Staff accounts need `--department` with one of the exact names listed above. |
| First ticket is `CC-1` instead of `CC-1001` | Without seeding, the counter is created automatically starting from 1. To start at `CC-1001`, set it **before** the first issue is raised (see step 4 of manual setup). |
| CORS or network error in the browser | The backend is not running, or `CLIENT_URL` in `.env` does not match the frontend URL. |
| Cookies not being set | Open the app via `http://localhost:5173` (not `127.0.0.1`) so it matches `CLIENT_URL`. |

---

## 🔌 API Reference

Base URL: `http://localhost:4000/api`

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in (sets HTTP-only cookie) |
| POST | `/auth/logout` | Log out |
| GET | `/auth/me` | Get the current user |

### Issues

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/issues` | Student | Create an issue (multipart, optional image) |
| GET | `/issues` | Role-scoped | List issues with filters (`status`, `priority`, `category`, `search`) and pagination |
| GET | `/issues/:id` | Role-scoped | Issue details with activity timeline and feedback |
| PUT | `/issues/:id` | Admin | Edit an issue |
| PUT | `/issues/:id/start` | Staff | Start working on an issue |
| POST | `/issues/:id/work-notes` | Staff | Add a work note |
| PUT | `/issues/:id/resolve` | Staff | Resolve an issue (`resolutionNotes` required) |
| PUT | `/issues/:id/reassign` | Admin | Reassign an issue |
| POST | `/issues/:id/feedback` | Student | Submit feedback (issue must be `RESOLVED`; auto-closes) |

### Notifications

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/notifications` | List notifications |
| PUT | `/notifications/:id/read` | Mark one as read |
| PUT | `/notifications/read-all` | Mark all as read |

### Reports

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/reports/dashboard` | Authenticated | Dashboard summary |
| GET | `/reports/category` | Admin | Issues by category |
| GET | `/reports/status` | Admin | Issues by status |
| GET | `/reports/priority` | Admin | Issues by priority |
| GET | `/reports/department` | Admin | Department performance |

### Users and Departments

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/users`, `/users/:id` | Admin | List or fetch users |
| PUT / DELETE | `/users/:id` | Admin | Update or delete a user |
| GET | `/departments` | Authenticated | List departments |
| POST | `/departments` | Admin | Create a department |
| PUT / DELETE | `/departments/:id` | Admin | Update or delete a department |

---

## 🧪 Testing

```bash
cd server

# Automation logic (categorization and priority): pure unit tests, no database needed
npx jest tests/automation.test.js

# Full suite (includes integration tests): requires MongoDB to be reachable via MONGO_URI
npm test
```

---

## 📜 Available Scripts

**Server** (`/server`)

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `nodemon server.js` | Start the API with auto-reload |
| `npm start` | `node server.js` | Start the API in production mode |
| `npm run seed` | `node seed/seed.js` | Populate the database with demo data (clears existing data first) |
| `npm run create-user` | `node scripts/createUser.js` | Add one admin, staff, or student without wiping data |
| `npm test` | `jest --runInBand` | Run the test suite |

**Client** (`/client`)

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the dev server |
| `npm run build` | `vite build` | Create a production build |
| `npm run preview` | `vite preview` | Preview the production build locally |

---

## 📸 Screenshots

> Add screenshots to a `docs/screenshots/` folder and update the paths below.

| Student Dashboard | Staff Dashboard | Admin Analytics |
| :---: | :---: | :---: |
| ![Student](docs/screenshots/student.png) | ![Staff](docs/screenshots/staff.png) | ![Admin](docs/screenshots/admin.png) |

---

## 🗺 Roadmap

- [ ] Email notifications
- [ ] SLA timers and escalation for overdue issues
- [ ] Real-time updates using WebSockets
- [ ] Cloud storage for uploads (S3 or Cloudinary)
- [ ] Docker setup and CI/CD pipeline

---

## 👨‍💻 Author

**Nitin Jaiswal**
B.Tech Information Technology, KIET Group of Institutions

[![GitHub](https://img.shields.io/badge/GitHub-nitinjaiswal02-181717?logo=github)](https://github.com/nitinjaiswal02)

---

<div align="center">

If you found this project useful, consider giving it a ⭐

</div>
