import React from "react";
import IssueListView from "../../components/issues/IssueListView";

export default function MyReportedIssues() {
  return (
    <div>
      <p className="mb-4 font-display text-2xl text-ink">My reported issues</p>
      <IssueListView basePath="/staff/issues" extraFilter={{ mine: true }} />
    </div>
  );
}
