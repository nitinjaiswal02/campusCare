import React from "react";

const variants = {
  primary: "bg-ink text-paper hover:bg-ink-light",
  accent: "bg-marigold text-ink hover:bg-marigold-dark hover:text-paper",
  outline: "border border-ink/20 text-ink hover:border-ink/50",
  ghost: "text-ink hover:bg-ink/5",
  danger: "bg-rust text-paper hover:bg-rust-dark",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
