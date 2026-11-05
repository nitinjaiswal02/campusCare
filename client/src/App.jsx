import React from "react";
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

import StudentDashboard from "./pages/student/StudentDashboard";
import CreateIssue from "./pages/student/CreateIssue";
import MyIssues from "./pages/student/MyIssues";
import IssueDetails from "./pages/student/IssueDetails";
import Notifications from "./pages/student/Notifications";

import StaffDashboard from "./pages/staff/StaffDashboard";
import AssignedIssues from "./pages/staff/AssignedIssues";
import MyReportedIssues from "./pages/staff/MyReportedIssues";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AllIssues from "./pages/admin/AllIssues";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageDepartments from "./pages/admin/ManageDepartments";
import Reports from "./pages/admin/Reports";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute roles={["STUDENT"]} />}>
        <Route element={<DashboardLayout title="Student portal" />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/new" element={<CreateIssue />} />
          <Route path="/student/issues" element={<MyIssues />} />
          <Route path="/student/issues/:id" element={<IssueDetails />} />
          <Route path="/student/notifications" element={<Notifications />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["STAFF"]} />}>
        <Route element={<DashboardLayout title="Staff portal" />}>
          <Route path="/staff" element={<StaffDashboard />} />
          <Route path="/staff/issues" element={<AssignedIssues />} />
          <Route path="/staff/issues/:id" element={<IssueDetails />} />
          <Route path="/staff/new" element={<CreateIssue />} />
          <Route path="/staff/my-issues" element={<MyReportedIssues />} />
          <Route path="/staff/notifications" element={<Notifications />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
        <Route element={<DashboardLayout title="Admin portal" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/issues" element={<AllIssues />} />
          <Route path="/admin/issues/:id" element={<IssueDetails />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/departments" element={<ManageDepartments />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Route>
      </Route>
    </Routes>
  );
}
