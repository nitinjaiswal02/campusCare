import React from "react";

export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-light">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-faint">{hint}</span>}
    </label>
  );
}

const baseClasses =
  "w-full rounded-sm border border-ink/15 bg-white/60 px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-marigold";

export function Input(props) {
  return <input className={baseClasses} {...props} />;
}

export function Textarea(props) {
  return <textarea className={`${baseClasses} min-h-[96px]`} {...props} />;
}

export function Select({ children, ...props }) {
  return (
    <select className={baseClasses} {...props}>
      {children}
    </select>
  );
}
