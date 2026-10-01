import React from "react";

export default function StatBlock({ label, value, accent = "#16213E" }) {
  return (
    <div className="border-b-2 bg-white/50 p-4" style={{ borderColor: accent }}>
      <p className="font-display text-3xl text-ink">{value}</p>
      <p className="mt-1 text-xs text-ink-faint">{label}</p>
    </div>
  );
}
