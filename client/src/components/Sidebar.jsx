import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  PlusCircle,
  Ticket,
  Bell,
  Users,
  Building2,
  BarChart3,
  ClipboardList,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const linksByRole = {
  STUDENT: [
    { to: "/student", label: "Dashboard", icon: LayoutGrid, end: true },
    { to: "/student/new", label: "Report an issue", icon: PlusCircle },
    { to: "/student/issues", label: "My issues", icon: Ticket },
    { to: "/student/notifications", label: "Notifications", icon: Bell },
  ],
  STAFF: [
    { to: "/staff", label: "Dashboard", icon: LayoutGrid, end: true },
    { to: "/staff/issues", label: "Assigned issues", icon: ClipboardList },
    { to: "/staff/new", label: "Report an issue", icon: PlusCircle },
    { to: "/staff/my-issues", label: "My reported issues", icon: Ticket },
    { to: "/staff/notifications", label: "Notifications", icon: Bell },
  ],
  ADMIN: [
    { to: "/admin", label: "Dashboard", icon: LayoutGrid, end: true },
    { to: "/admin/issues", label: "All issues", icon: Ticket },
    { to: "/admin/users", label: "Users", icon: Users },
    { to: "/admin/departments", label: "Departments", icon: Building2 },
    { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const links = linksByRole[user?.role] || [];

  return (
    <aside className="hidden w-60 shrink-0 border-r border-ink/10 bg-ink text-paper md:flex md:flex-col">
      <div className="border-b border-paper/10 px-5 py-6">
        <p className="font-display text-xl leading-none">CampusCare</p>
        <p className="mt-1 text-xs text-paper/50">Issue &amp; service desk</p>
      </div>

      <nav className="flex-1 px-3 py-4">
        <p className="px-2 pb-2 text-[11px] text-paper/40">Directory</p>
        <ul className="space-y-0.5">
          {links.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-marigold text-ink font-medium"
                      : "text-paper/75 hover:bg-paper/10 hover:text-paper"
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-paper/10 px-5 py-4 text-xs text-paper/40">
        {user?.role === "STUDENT" && "Student portal"}
        {user?.role === "STAFF" && `${user?.department?.name || "Department"} staff`}
        {user?.role === "ADMIN" && "Administrator"}
      </div>
    </aside>
  );
}
