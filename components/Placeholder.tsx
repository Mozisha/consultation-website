import { PencilLine } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Marks content the client still needs to supply. Easy to find and
 * remove: search the codebase for "<Placeholder".
 */
export function Placeholder({
  label,
  children,
  tone = "dark",
  className = "",
}: {
  label: string;
  children?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div
      className={`rounded-sm border border-dashed p-5 ${
        light ? "border-accent-light/40 bg-white/[0.03] text-white/70" : "border-accent/60 bg-accent/[0.06] text-muted"
      } ${className}`}
    >
      <p
        className={`flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${
          light ? "text-accent-light" : "text-accent-deep"
        }`}
      >
        <PencilLine className="h-3.5 w-3.5" aria-hidden />
        Client to provide · {label}
      </p>
      {children && <div className="mt-2 text-sm leading-relaxed">{children}</div>}
    </div>
  );
}

/** Inline variant for a single missing value, such as an email address. */
export function PendingValue({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed px-2 py-0.5 text-xs ${
        light ? "border-accent-light/40 text-white/55" : "border-accent/60 text-muted"
      }`}
    >
      {label}: to be confirmed
    </span>
  );
}
