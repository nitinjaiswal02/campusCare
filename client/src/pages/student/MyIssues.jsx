import React from "react";
import IssueListView from "../../components/issues/IssueListView";

export default function MyIssues() {
  return (
    <div>
      <p className="mb-4 font-display text-2xl text-ink">My issues</p>
      <IssueListView basePath="/student/issues" />
    </div>
  );
}
