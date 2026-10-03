import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import { reportService } from "../../services";
import { STATUS_META, PRIORITY_META } from "../../utils/meta";

const INK = "#16213E";

export default function Reports() {
  const [byCategory, setByCategory] = useState([]);
  const [byStatus, setByStatus] = useState([]);
  const [byPriority, setByPriority] = useState([]);
  const [byDepartment, setByDepartment] = useState([]);

  useEffect(() => {
    reportService.byCategory().then((res) => setByCategory(res.data.data));
    reportService.byStatus().then((res) => setByStatus(res.data.data));
    reportService.byPriority().then((res) => setByPriority(res.data.data));
    reportService.byDepartment().then((res) => setByDepartment(res.data.data));
  }, []);

  return (
    <div className="space-y-10">
      <p className="font-display text-2xl text-ink">Reports &amp; analytics</p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="border border-ink/10 bg-white/50 p-4">
          <p className="mb-3 text-sm font-medium text-ink-light">Issues by category</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#16213E10" />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} stroke="#6B7592" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="#6B7592" />
              <Tooltip />
              <Bar dataKey="count" fill={INK} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="border border-ink/10 bg-white/50 p-4">
          <p className="mb-3 text-sm font-medium text-ink-light">Issues by status</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={byStatus}
                dataKey="count"
                nameKey="status"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
              >
                {byStatus.map((entry) => (
                  <Cell key={entry.status} fill={STATUS_META[entry.status]?.color || INK} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="border border-ink/10 bg-white/50 p-4">
          <p className="mb-3 text-sm font-medium text-ink-light">Issues by priority</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byPriority}>
              <CartesianGrid strokeDasharray="3 3" stroke="#16213E10" />
              <XAxis dataKey="priority" tick={{ fontSize: 12 }} stroke="#6B7592" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="#6B7592" />
              <Tooltip />
              <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                {byPriority.map((entry) => (
                  <Cell key={entry.priority} fill={PRIORITY_META[entry.priority]?.color || INK} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="border border-ink/10 bg-white/50 p-4">
          <p className="mb-3 text-sm font-medium text-ink-light">Department performance</p>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-ink-faint">
              <tr>
                <th className="pb-2">Department</th>
                <th className="pb-2">Total</th>
                <th className="pb-2">Resolved</th>
                <th className="pb-2">Avg. resolution (hrs)</th>
              </tr>
            </thead>
            <tbody>
              {byDepartment.map((d) => (
                <tr key={d.department} className="border-t border-ink/10">
                  <td className="py-2 text-ink">{d.department}</td>
                  <td className="py-2 text-ink-faint">{d.totalIssues}</td>
                  <td className="py-2 text-ink-faint">{d.resolvedIssues}</td>
                  <td className="py-2 text-ink-faint">{d.avgResolutionHours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
