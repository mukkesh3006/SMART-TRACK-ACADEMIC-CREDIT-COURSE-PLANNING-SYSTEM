import { CheckCircle2, CalendarPlus, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmptyState from "@/components/common/EmptyState";
import { cn } from "@/utils/cn";

const TYPE_STYLES = {
  completed: { icon: CheckCircle2, className: "text-verified bg-verified-soft" },
  planned: { icon: CalendarPlus, className: "text-gold bg-gold-soft" },
};

/** Unified activity feed — merges recent completions and planned courses. */
export function RecentActivity({ activity = [] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {activity.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={Activity}
              title="No activity yet"
              description="Completed and planned courses will show up here."
            />
          </div>
        ) : (
          <ul className="divide-y divide-hairline">
            {activity.map((event) => {
              const { icon: Icon, className } = TYPE_STYLES[event.type];
              return (
                <li key={event.id} className="flex items-start gap-3 px-5 py-3">
                  <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full", className)}>
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{event.title}</p>
                    <p className="text-xs text-slate-light">{event.subtitle}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
