import React from "react";
import IssueListView from "../../components/issues/IssueListView";

export default function AllIssues() {
  return (
    <div>
      <p className="mb-4 font-display text-2xl text-ink">All issues</p>
      <IssueListView basePath="/admin/issues" />
    </div>
  );
}
