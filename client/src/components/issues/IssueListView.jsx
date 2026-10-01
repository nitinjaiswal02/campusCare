import React, { useEffect, useState } from "react";
import { issueService } from "../../services";
import TicketRow from "./TicketRow";
import { Input, Select } from "../ui/Field";

export default function IssueListView({ basePath, extraFilter = {} }) {
  const [issues, setIssues] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [loading, setLoading] = useState(true);

  const load = (page = 1) => {
    setLoading(true);
    issueService
      .list({ ...filters, ...extraFilter, page, limit: 10 })
      .then((res) => {
        setIssues(res.data.data);
        setPagination(res.data.pagination);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.priority]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    load(1);
  };

  return (
    <div>
      <form onSubmit={handleSearchSubmit} className="mb-4 flex flex-wrap gap-3">
        <Input
          placeholder="Search by title or ticket number"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="max-w-xs"
        />
        <Select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All statuses</option>
          {["NEW", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </Select>
        <Select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All priorities</option>
          {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </Select>
      </form>

      <div className="border border-ink/10">
        {loading ? (
          <p className="p-6 text-sm text-ink-faint">Loading…</p>
        ) : issues.length ? (
          issues.map((issue) => <TicketRow key={issue._id} issue={issue} basePath={basePath} />)
        ) : (
          <p className="p-6 text-sm text-ink-faint">No tickets match these filters.</p>
        )}
      </div>

      {pagination.pages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => load(p)}
              className={`h-7 w-7 text-xs ${
                p === pagination.page ? "bg-ink text-paper" : "text-ink-faint hover:bg-ink/5"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
