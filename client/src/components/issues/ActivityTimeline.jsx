import React from "react";
import { formatDate } from "../../utils/meta";

export default function ActivityTimeline({ activities }) {
  if (!activities?.length) {
    return <p className="text-sm text-ink-faint">No activity recorded yet.</p>;
  }

  return (
    <ol className="space-y-0">
      {activities.map((a, i) => (
        <li key={a._id} className="relative border-l border-ink/15 py-2 pl-5">
          <span className="absolute -left-[5px] top-3 h-2 w-2 rounded-full bg-marigold" />
          <p className="text-sm text-ink">{a.message}</p>
          <p className="text-xs text-ink-faint">
            {formatDate(a.createdAt)}
            {a.user?.name ? ` · ${a.user.name}` : ""}
          </p>
        </li>
      ))}
    </ol>
  );
}
