import { cn } from "@/utils/cn";

/**
 * Controlled pill filter for basket category. "All" plus one pill per basket.
 * Purely presentational — receives the active value and a change handler.
 */
export function BasketFilter({ basketNames = [], value, onChange }) {
  const options = ["All", ...basketNames];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by basket">
      {options.map((option) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              isActive
                ? "border-ink bg-ink text-white"
                : "border-hairline bg-paper-raised text-slate hover:bg-paper"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
