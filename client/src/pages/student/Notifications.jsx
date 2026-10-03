import React, { useEffect, useState } from "react";
import { notificationService } from "../../services";
import Button from "../../components/ui/Button";
import { formatDate } from "../../utils/meta";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    notificationService.list().then((res) => {
      setNotifications(res.data.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await notificationService.markAllRead();
    load();
  };

  const markRead = async (id) => {
    await notificationService.markRead(id);
    load();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-display text-2xl text-ink">Notifications</p>
        <Button variant="ghost" onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>

      <div className="border border-ink/10">
        {loading ? (
          <p className="p-6 text-sm text-ink-faint">Loading…</p>
        ) : notifications.length ? (
          notifications.map((n) => (
            <button
              key={n._id}
              onClick={() => !n.isRead && markRead(n._id)}
              className={`block w-full border-b border-ink/10 px-4 py-3 text-left last:border-b-0 ${
                n.isRead ? "bg-white/30" : "bg-marigold/10"
              }`}
            >
              <p className="text-sm text-ink">{n.message}</p>
              <p className="mt-1 text-xs text-ink-faint">{formatDate(n.createdAt)}</p>
            </button>
          ))
        ) : (
          <p className="p-6 text-sm text-ink-faint">You're all caught up.</p>
        )}
      </div>
    </div>
  );
}