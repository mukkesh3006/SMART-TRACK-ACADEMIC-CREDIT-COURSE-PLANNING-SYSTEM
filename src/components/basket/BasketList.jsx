import { ListChecks } from "lucide-react";
import { BasketProgress } from "@/components/basket/BasketProgress";
import EmptyState from "@/components/common/EmptyState";

/** Renders one BasketProgress card per basket. Purely presentational. */
export function BasketList({ baskets = [] }) {
  if (baskets.length === 0) {
    return (
      <EmptyState
        icon={ListChecks}
        title="No baskets found"
        description="Your program's basket requirements will appear here."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {baskets.map((basket) => (
        <BasketProgress key={basket.name} basket={basket} />
      ))}
    </div>
  );
}
