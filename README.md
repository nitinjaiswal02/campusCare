# CampusCare — Automated College Issue & Service Management System

ServiceNow-inspired MERN app. Full stack: backend (Node/Express/MongoDB) + frontend (React/Vite/Tailwind).

## Run locally

**1. Backend**
```bash
cd server
npm install
cp .env.example .env      # edit MONGO_URI / JWT_SECRET
npm run seed               # departments, admin, staff, students, sample tickets
npm run dev                # http://localhost:5000
```

**2. Frontend** (new terminal)
```bash
cd client
npm install
npm run dev                # http://localhost:5173
```

The Vite dev server proxies `/api` and `/uploads` to `http://localhost:5000`, so no `.env` is needed on the client for local dev.

## Logins (after seeding)

| Role    | Email                              | Password     |
|---------|-------------------------------------|--------------|
| Admin   | admin@campuscare.com                | Admin@123    |
| Staff   | it.staff@campuscare.com             | Staff@123    |
| Student | aman.student@campuscare.com         | Student@123  |

Full seed details in `server/README.md`.

## What's included

- Full auth, RBAC, automatic categorization/priority/department-assignment engine, notifications, activity timeline, feedback→auto-close, image upload, admin reports (`server/README.md` has the full API list)
- React frontend: landing page, auth, student/staff/admin dashboards, create-issue flow, ticket list with filters + pagination, issue details with role-aware actions (staff start/work-note/resolve, admin reassign, student feedback), notifications, department/user management, Recharts-based analytics
- Deliberately custom visual identity (parchment/ink/marigold palette, Fraunces + IBM Plex Sans, ledger-style ticket rows) rather than a generic dashboard template

## Structure
```
CampusCare/
├── server/     # Express API (see server/README.md)
└── client/     # React app (Vite + Tailwind)
```
