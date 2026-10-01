import React, { useState } from "react";
import { Star } from "lucide-react";
import Button from "../ui/Button";
import { Field, Textarea } from "../ui/Field";
import { issueService } from "../../services";

export default function FeedbackForm({ issueId, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await issueService.submitFeedback(issueId, { rating, comment });
      onSubmitted();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-ink/10 bg-white/50 p-4">
      <p className="font-display text-lg text-ink">Rate the resolution</p>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
            <Star
              size={22}
              className={n <= rating ? "fill-marigold text-marigold" : "text-ink/20"}
            />
          </button>
        ))}
      </div>
      <Field label="Comment" hint="Optional">
        <Textarea value={comment} onChange={(e) => setComment(e.target.value)} />
      </Field>
      {error && <p className="text-sm text-rust">{error}</p>}
      <Button type="submit" variant="accent" disabled={submitting}>
        {submitting ? "Submitting…" : "Submit feedback"}
      </Button>
    </form>
  );
}
