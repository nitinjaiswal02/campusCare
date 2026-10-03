import React, { useEffect, useState } from "react";
import { reportService } from "../../services";
import StatBlock from "../../components/ui/StatBlock";
import TicketRow from "../../components/issues/TicketRow";

export default function StaffDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    reportService.dashboard().then((res) => setStats(res.data.data));
  }, []);

  return (
    <div className="space-y-8">
      <p className="text-ink-faint">Issues assigned to your department.</p>

      <div className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-4">
        <StatBlock label="Total assigned" value={stats?.total ?? "—"} accent="#16213E" />
        <StatBlock label="New / assigned" value={stats?.open ?? "—"} accent="#D98E04" />
        <StatBlock label="In progress" value={stats?.inProgress ?? "—"} accent="#3E5C76" />
        <StatBlock label="Resolved" value={stats?.resolved ?? "—"} accent="#5B7F5E" />
      </div>

      <div>
        <p className="mb-3 font-display text-xl text-ink">Recent tickets</p>
        <div className="border border-ink/10">
          {stats?.recentIssues?.length ? (
            stats.recentIssues.map((issue) => (
              <TicketRow key={issue._id} issue={issue} basePath="/staff/issues" />
            ))
          ) : (
            <p className="p-6 text-sm text-ink-faint">Nothing assigned to you right now.</p>
          )}
        </div>
      </div>
    </div>
  );
}
