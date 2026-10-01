import React, { useEffect, useState } from "react";
import { Bell, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { notificationService } from "../services";

export default function Topbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    notificationService
      .list()
      .then((res) => setUnread(res.data.unreadCount))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const notifPath =
    user?.role === "STUDENT"
      ? "/student/notifications"
      : user?.role === "STAFF"
      ? "/staff/notifications"
      : "/admin";

  return (
    <header className="flex items-center justify-between border-b border-ink/10 bg-paper/80 px-6 py-4 backdrop-blur">
      <h1 className="font-display text-2xl text-ink">{title}</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(notifPath)}
          className="relative rounded-sm p-2 text-ink-light hover:bg-ink/5"
          aria-label="Notifications"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rust text-[10px] text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
        <div className="text-right">
          <p className="text-sm font-medium text-ink">{user?.name}</p>
          <p className="text-xs text-ink-faint">{user?.role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-sm p-2 text-ink-light hover:bg-ink/5"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
