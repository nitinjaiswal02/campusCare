import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { issueService, departmentService, userService } from "../../services";
import { useAuth } from "../../context/AuthContext";
import { Select } from "../../components/ui/Field";
import Tag from "../../components/ui/Tag";
import Button from "../../components/ui/Button";
import { Field, Textarea } from "../../components/ui/Field";
import ActivityTimeline from "../../components/issues/ActivityTimeline";
import FeedbackForm from "../../components/issues/FeedbackForm";
import { STATUS_META, PRIORITY_META, formatDate } from "../../utils/meta";

export default function IssueDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [workNote, setWorkNote] = useState("");
  const [resolutionNotes, setResolutionNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [departments, setDepartments] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [reassignDept, setReassignDept] = useState("");
  const [reassignStaff, setReassignStaff] = useState("");

  const load = () => {
    issueService.getById(id).then((res) => setData(res.data.data));
  };

  useEffect(() => {
    load();
  }, [id]);

  useEffect(() => {
    if (user.role === "ADMIN") {
      departmentService.list().then((res) => setDepartments(res.data.data));
    }
  }, [user.role]);

  useEffect(() => {
    if (user.role === "ADMIN" && reassignDept) {
      userService.list({ role: "STAFF", department: reassignDept }).then((res) => setStaffList(res.data.data));
    }
  }, [reassignDept, user.role]);

  if (!data) return <p className="text-sm text-ink-faint">Loading…</p>;

  const { issue, activities, feedback } = data;
  const priority = PRIORITY_META[issue.priority] || {};
  const status = STATUS_META[issue.status] || {};

  const run = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="border border-ink/10 bg-white/50 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-ink-faint">{issue.ticketNumber}</p>
              <h1 className="mt-1 font-display text-2xl text-ink">{issue.title}</h1>
            </div>
            <div className="flex shrink-0 gap-2">
              <Tag label={priority.label} color={priority.color} />
              <Tag label={status.label} color={status.color} />
            </div>
          </div>

          <p className="mt-4 text-sm text-ink-light">{issue.description}</p>

          {issue.image && (
            <img
              src={issue.image}
              alt="Attached to issue"
              className="mt-4 max-h-64 border border-ink/10 object-cover"
            />
          )}

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-ink-faint">Category</dt>
              <dd className="text-ink">
                {issue.category} {issue.subcategory ? `· ${issue.subcategory}` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Department</dt>
              <dd className="text-ink">{issue.assignedDepartment?.name || "Unassigned"}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Staff</dt>
              <dd className="text-ink">{issue.assignedStaff?.name || "Unassigned"}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Reported by</dt>
              <dd className="text-ink">{issue.student?.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Created</dt>
              <dd className="text-ink">{formatDate(issue.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Location</dt>
              <dd className="text-ink">
                {[issue.location?.block, issue.location?.building, issue.location?.room]
                  .filter(Boolean)
                  .join(", ") || "—"}
              </dd>
            </div>
          </dl>

          {issue.resolutionNotes && (
            <div className="mt-4 border-t border-ink/10 pt-4">
              <p className="text-xs text-ink-faint">Resolution notes</p>
              <p className="text-sm text-ink">{issue.resolutionNotes}</p>
            </div>
          )}
        </div>

        {/* Staff actions */}
        {user.role === "STAFF" && (
          <div className="mt-6 space-y-4">
            {issue.status === "ASSIGNED" && (
              <Button variant="accent" disabled={busy} onClick={() => run(() => issueService.start(issue._id))}>
                Start working
              </Button>
            )}

            {issue.status === "IN_PROGRESS" && (
              <>
                <div className="border border-ink/10 bg-white/50 p-4">
                  <Field label="Add a work note">
                    <div className="flex gap-2">
                      <Textarea value={workNote} onChange={(e) => setWorkNote(e.target.value)} />
                    </div>
                  </Field>
                  <Button
                    variant="outline"
                    className="mt-2"
                    disabled={busy || !workNote.trim()}
                    onClick={() =>
                      run(async () => {
                        await issueService.addWorkNote(issue._id, workNote);
                        setWorkNote("");
                      })
                    }
                  >
                    Add note
                  </Button>
                </div>

                <div className="border border-ink/10 bg-white/50 p-4">
                  <Field label="Resolution notes" hint="Required to resolve this ticket">
                    <Textarea
                      value={resolutionNotes}
                      onChange={(e) => setResolutionNotes(e.target.value)}
                    />
                  </Field>
                  <Button
                    variant="accent"
                    className="mt-2"
                    disabled={busy || !resolutionNotes.trim()}
                    onClick={() => run(() => issueService.resolve(issue._id, resolutionNotes))}
                  >
                    Mark resolved
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Admin actions */}
        {user.role === "ADMIN" && (
          <div className="mt-6 border border-ink/10 bg-white/50 p-4">
            <p className="font-display text-lg text-ink">Reassign ticket</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Field label="Department">
                <Select value={reassignDept} onChange={(e) => setReassignDept(e.target.value)}>
                  <option value="">Keep current</option>
                  {departments.map((d) => (
                    <option key={d._id} value={d._id}>
                      {d.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Staff member">
                <Select value={reassignStaff} onChange={(e) => setReassignStaff(e.target.value)}>
                  <option value="">Keep current</option>
                  {staffList.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            <Button
              variant="outline"
              className="mt-3"
              disabled={busy || (!reassignDept && !reassignStaff)}
              onClick={() =>
                run(() =>
                  issueService.reassign(issue._id, {
                    departmentId: reassignDept || undefined,
                    staffId: reassignStaff || undefined,
                  })
                )
              }
            >
              Reassign
            </Button>
          </div>
        )}

        {/* Feedback (available to whoever reported the ticket, once resolved) */}
        {(user.role === "STUDENT" || user.role === "STAFF") &&
          String(issue.student?._id) === String(user._id) &&
          issue.status === "RESOLVED" &&
          !feedback && (
            <div className="mt-6">
              <FeedbackForm issueId={issue._id} onSubmitted={load} />
            </div>
          )}

        {feedback && (
          <div className="mt-6 border border-ink/10 bg-white/50 p-4">
            <p className="text-xs text-ink-faint">Feedback</p>
            <p className="text-sm text-ink">Rating: {feedback.rating}/5</p>
            {feedback.comment && <p className="mt-1 text-sm text-ink-light">{feedback.comment}</p>}
          </div>
        )}

        {error && <p className="mt-4 text-sm text-rust">{error}</p>}
      </div>

      <div>
        <p className="mb-3 font-display text-lg text-ink">Activity</p>
        <ActivityTimeline activities={activities} />
      </div>
    </div>
  );
}