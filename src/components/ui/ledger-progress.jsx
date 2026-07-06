import { cn } from "@/utils/cn";

/**
 * SmartTrack's signature progress element: a horizontal ledger rule with tick
 * marks, echoing a ruler/transcript line rather than a generic rounded pill.
 * `ticks` controls how many marks divide the rule (default aligned to 10%).
 */
export function LedgerProgress({
  value = 0,
  ticks = 10,
  color = "var(--color-gold)",
  className,
  "aria-label": ariaLabel,
}) {
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      <div
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        className="relative h-2.5 w-full overflow-hidden rounded-sm bg-hairline"
      >
        <div
          className="absolute inset-y-0 left-0 rounded-sm transition-[width] duration-500 ease-out"
          style={{ width: `${clamped}%`, backgroundColor: color }}
        />
        {/* Tick marks — the ledger/ruler signature */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: ticks - 1 }).map((_, i) => (
            <span
              key={i}
              className="absolute inset-y-0 w-px bg-paper-raised/70"
              style={{ left: `${((i + 1) * 100) / ticks}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
