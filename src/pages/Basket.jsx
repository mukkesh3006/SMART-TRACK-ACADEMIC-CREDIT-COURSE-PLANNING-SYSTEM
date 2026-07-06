import { RefreshCw, BookOpenCheck, Layers, GraduationCap, ListChecks } from "lucide-react";
import { BasketProvider } from "@/context/BasketContext";
import { useBasket } from "@/hooks/useBasket";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";
import SearchBar from "@/components/common/SearchBar";

import { CreditCard } from "@/components/dashboard/CreditCard";
import { CreditCardSkeleton } from "@/components/dashboard/CreditCardSkeleton";
import { BasketList } from "@/components/basket/BasketList";
import { BasketProgressSkeleton } from "@/components/basket/BasketProgressSkeleton";
import { BasketFilter } from "@/components/basket/BasketFilter";
import { BasketSort } from "@/components/basket/BasketSort";
import { BasketCourseTable } from "@/components/basket/BasketCourseTable";

import { formatCredits, sortBaskets } from "@/utils/calculations";

function BasketContent() {
  const {
    baskets,
    totals,
    basketNames,
    isLoading,
    error,
    refresh,
    searchTerm,
    setSearchTerm,
    basketFilter,
    setBasketFilter,
    sortBy,
    setSortBy,
    courseRows,
  } = useBasket();

  if (error) {
    return (
      <EmptyState
        icon={RefreshCw}
        title="Couldn't load basket progress"
        description={error}
        action={
          <Button variant="outline" onClick={refresh}>
            Try again
          </Button>
        }
      />
    );
  }

  if (isLoading || !baskets) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CreditCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <BasketProgressSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  // Cards respect the same basket filter as the table, so "All" shows every
  // basket and selecting one narrows both views together. Sorting is applied
  // on top, independent of filtering.
  const visibleBaskets = sortBaskets(
    basketFilter === "All" ? baskets : baskets.filter((b) => b.name === basketFilter),
    sortBy
  );

  return (
    <div className="space-y-6">
      {/* Overall totals across all baskets */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CreditCard
          label="Total Completed"
          value={formatCredits(totals.completed)}
          icon={BookOpenCheck}
          accent="verified"
          helperText={`of ${formatCredits(totals.required)} required`}
        />
        <CreditCard
          label="Total Remaining"
          value={formatCredits(totals.remaining)}
          icon={Layers}
          accent="flag"
          helperText="across all baskets"
        />
        <CreditCard
          label="Overall Progress"
          value={totals.percentage}
          suffix="%"
          icon={GraduationCap}
          accent="gold"
          helperText="of basket requirements"
        />
        <CreditCard
          label="Baskets Completed"
          value={`${totals.basketsComplete}/${totals.totalBaskets}`}
          icon={ListChecks}
          accent="ink"
          helperText="fully satisfied"
        />
      </div>

      {/* Filter + sort + search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <BasketFilter basketNames={basketNames} value={basketFilter} onChange={setBasketFilter} />
          <BasketSort value={sortBy} onChange={setSortBy} />
        </div>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by course code or name…"
          aria-label="Search courses"
          className="sm:w-72"
        />
      </div>

      {/* Basket-wise breakdown */}
      <BasketList baskets={visibleBaskets} />

      {/* Full course table, filtered by basket + search */}
      <BasketCourseTable rows={courseRows} />
    </div>
  );
}

export default function Basket() {
  return (
    <BasketProvider>
      <BasketContent />
    </BasketProvider>
  );
}
