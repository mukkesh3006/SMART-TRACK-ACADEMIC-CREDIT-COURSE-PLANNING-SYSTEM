import { Search, X } from "lucide-react";
import { cn } from "@/utils/cn";

/**
 * Generic controlled search input with a clear button. Reusable across any
 * page that needs text-based filtering (Basket, History, Planner, ...).
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = "Search…",
  className,
  "aria-label": ariaLabel = "Search",
}) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-light"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-10 w-full rounded-md border border-hairline bg-paper-raised pl-9 pr-9 text-sm text-ink placeholder:text-slate-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm text-slate-light hover:text-slate focus-visible:outline-none"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
