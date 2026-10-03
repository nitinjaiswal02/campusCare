import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { reportService } from "../../services";
import StatBlock from "../../components/ui/StatBlock";
import TicketRow from "../../components/issues/TicketRow";
import Button from "../../components/ui/Button";

export default function StudentDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    reportService.dashboard().then((res) => setStats(res.data.data));
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-ink-faint">A summary of what you've reported.</p>
        <Link to="/student/new">
          <Button variant="accent">Report an issue</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-4">
        <StatBlock label="Total tickets" value={stats?.total ?? "—"} accent="#16213E" />
        <StatBlock label="Open" value={stats?.open ?? "—"} accent="#D98E04" />
        <StatBlock label="In progress" value={stats?.inProgress ?? "—"} accent="#3E5C76" />
        <StatBlock label="Resolved" value={stats?.resolved ?? "—"} accent="#5B7F5E" />
      </div>

      <div>
        <p className="mb-3 font-display text-xl text-ink">Recent tickets</p>
        <div className="border border-ink/10">
          {stats?.recentIssues?.length ? (
            stats.recentIssues.map((issue) => (
              <TicketRow key={issue._id} issue={issue} basePath="/student/issues" />
            ))
          ) : (
            <p className="p-6 text-sm text-ink-faint">
              Nothing reported yet. Once you do, it'll show up here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
