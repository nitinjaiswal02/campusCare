import React, { useEffect, useState } from "react";
import { reportService } from "../../services";
import StatBlock from "../../components/ui/StatBlock";
import TicketRow from "../../components/issues/TicketRow";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    reportService.dashboard().then((res) => setStats(res.data.data));
  }, []);

  return (
    <div className="space-y-8">
      <p className="text-ink-faint">Campus-wide issue overview.</p>

      <div className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-5">
        <StatBlock label="Total issues" value={stats?.total ?? "—"} accent="#16213E" />
        <StatBlock label="Open" value={stats?.open ?? "—"} accent="#D98E04" />
        <StatBlock label="In progress" value={stats?.inProgress ?? "—"} accent="#3E5C76" />
        <StatBlock label="Resolved" value={stats?.resolved ?? "—"} accent="#5B7F5E" />
        <StatBlock label="Critical" value={stats?.critical ?? "—"} accent="#A63D40" />
      </div>

      <div>
        <p className="mb-3 font-display text-xl text-ink">Recent tickets</p>
        <div className="border border-ink/10">
          {stats?.recentIssues?.length ? (
            stats.recentIssues.map((issue) => (
              <TicketRow key={issue._id} issue={issue} basePath="/admin/issues" />
            ))
          ) : (
            <p className="p-6 text-sm text-ink-faint">No tickets yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
