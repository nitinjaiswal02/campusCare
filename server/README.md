# CampusCare — Backend (Phase 1)

Automated College Issue & Service Management System — ServiceNow-inspired backend built with Node.js, Express, and MongoDB.

This is **Phase 1** of the full build: complete, working backend (auth, models, automation engine, APIs, seed data, tests). Frontend (React) comes in Phase 2.

## Features implemented

- JWT auth via HTTP-only cookies (register/login/logout/me)
- Role-based access control: `STUDENT`, `STAFF`, `ADMIN`
- Issue lifecycle: `NEW → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED`
- Automatic keyword-based categorization (with manual override / "Auto Detect")
- Automatic priority calculation (urgency × students affected)
- Automatic department assignment based on category
- Sequential unique ticket numbers (`CC-1001`, `CC-1002`, ...) via an atomic counter
- Activity timeline logging for every state change
- In-app notifications (created, assigned, status updated, resolved)
- Feedback → auto-close on submission
- Image upload for issues (Multer, local `/uploads`)
- Admin reports/analytics aggregations (by category, status, priority, department performance)
- Centralized error handling, input validation, seed script
- Unit tests (categorization/priority logic) + integration test scaffold (Supertest)

## Setup

```bash
cd server
npm install
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET as needed
npm run seed               # creates departments, admin, staff, students, sample issues
npm run dev                # starts on http://localhost:4000
```

### Seeded logins

| Role    | Email                              | Password     |
|---------|-------------------------------------|--------------|
| Admin   | admin@campuscare.com                | Admin@123    |
| Staff   | it.staff@campuscare.com             | Staff@123    |
| Staff   | maintenance.staff@campuscare.com    | Staff@123    |
| Staff   | library.staff@campuscare.com        | Staff@123    |
| Staff   | hostel.staff@campuscare.com         | Staff@123    |
| Student | aman.student@campuscare.com         | Student@123  |

## API overview

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me

POST   /api/issues                    (student, multipart w/ optional image)
GET    /api/issues                    (role-scoped list, filters: status/priority/category/search, pagination)
GET    /api/issues/:id                (issue + activity timeline + feedback)
PUT    /api/issues/:id                (admin edit)
PUT    /api/issues/:id/start          (staff)
POST   /api/issues/:id/work-notes     (staff)
PUT    /api/issues/:id/resolve        (staff, requires resolutionNotes)
PUT    /api/issues/:id/reassign       (admin)
POST   /api/issues/:id/feedback       (student, requires RESOLVED status; auto-closes)

GET    /api/notifications
PUT    /api/notifications/:id/read
PUT    /api/notifications/read-all

GET    /api/reports/dashboard
GET    /api/reports/category          (admin)
GET    /api/reports/status            (admin)
GET    /api/reports/priority          (admin)
GET    /api/reports/department        (admin)

GET    /api/users            /api/users/:id            (admin)
PUT    /api/users/:id        DELETE /api/users/:id      (admin)

GET    /api/departments
POST   /api/departments      /api/departments/:id       (admin)
```

## Testing

```bash
npx jest tests/automation.test.js   # pure logic, no DB required — passes standalone
npm test                            # full suite, requires MONGO_URI reachable
```

## Project structure

```
server/
├── config/        # db connection, shared constants (roles, departments, statuses...)
├── controllers/   # request handlers
├── middleware/    # auth, error handling, file upload
├── models/        # Mongoose schemas
├── routes/        # Express routers
├── services/      # automation engine (createIssue/startWorking/resolveIssue/submitFeedback/reassignIssue), activity + notification helpers
├── utils/         # categorization, priority calc, ticket numbers, JWT, AppError
├── seed/          # seed.js
├── tests/         # jest + supertest
└── server.js / app.js
```

## Next (Phase 2+)

- React + Vite + Tailwind frontend (student/staff/admin dashboards, create-issue flow, reports with Recharts)
- Deliberately non-templated, non-"AI-generated-looking" UI (custom type system, no default SaaS-card/gradient look)
