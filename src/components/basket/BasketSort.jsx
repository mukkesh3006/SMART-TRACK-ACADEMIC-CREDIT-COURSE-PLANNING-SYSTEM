import { ArrowDownUp } from "lucide-react";
import { BASKET_SORT_OPTIONS } from "@/utils/calculations";

/**
 * Controlled sort dropdown for basket cards (Highest/Lowest completion,
 * Alphabetical). Purely presentational — sorting logic lives in utils.
 */
export function BasketSort({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <ArrowDownUp className="h-4 w-4 text-slate-light" aria-hidden="true" />
      <label htmlFor="basket-sort" className="sr-only">
        Sort baskets
      </label>
      <select
        id="basket-sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-md border border-hairline bg-paper-raised px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1"
      >
        {BASKET_SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
