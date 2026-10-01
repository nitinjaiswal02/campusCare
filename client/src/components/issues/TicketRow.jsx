import React from "react";
import { useNavigate } from "react-router-dom";
import Tag from "../ui/Tag";
import { STATUS_META, PRIORITY_META, formatDate } from "../../utils/meta";

export default function TicketRow({ issue, basePath }) {
  const navigate = useNavigate();
  const priority = PRIORITY_META[issue.priority] || {};
  const status = STATUS_META[issue.status] || {};

  return (
    <button
      onClick={() => navigate(`${basePath}/${issue._id}`)}
      className="ticket-row flex w-full items-center gap-4 border-b border-ink/10 bg-white/40 px-4 py-3 text-left transition-colors hover:bg-white/70"
      style={{ borderLeftColor: priority.color }}
    >
      <div className="w-24 shrink-0 font-mono text-xs text-ink-faint">{issue.ticketNumber}</div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{issue.title}</p>
        <p className="text-xs text-ink-faint">
          {issue.category}
          {issue.subcategory ? ` · ${issue.subcategory}` : ""}
        </p>
      </div>
      <div className="hidden w-32 shrink-0 text-xs text-ink-faint sm:block">
        {formatDate(issue.createdAt)}
      </div>
      <Tag label={priority.label} color={priority.color} />
      <Tag label={status.label} color={status.color} />
    </button>
  );
}
