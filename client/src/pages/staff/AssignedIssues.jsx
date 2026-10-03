import React from "react";
import IssueListView from "../../components/issues/IssueListView";

export default function AssignedIssues() {
  return (
    <div>
      <p className="mb-4 font-display text-2xl text-ink">Assigned issues</p>
      <IssueListView basePath="/staff/issues" />
    </div>
  );
}
