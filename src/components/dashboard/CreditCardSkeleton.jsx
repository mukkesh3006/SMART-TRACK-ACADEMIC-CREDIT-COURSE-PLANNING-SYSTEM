import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/common/Skeleton";

export function CreditCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="w-full space-y-2.5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="h-9 w-9 shrink-0 rounded-md" />
      </CardContent>
    </Card>
  );
}
