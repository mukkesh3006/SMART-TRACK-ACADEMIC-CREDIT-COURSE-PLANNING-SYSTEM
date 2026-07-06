import { CheckCircle2, CircleDot, CircleDashed } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LedgerProgress } from "@/components/ui/ledger-progress";
import { cn } from "@/utils/cn";
import { formatCredits } from "@/utils/calculations";

const STATUS_CONFIG = {
  Completed: { icon: CheckCircle2, badgeClass: "bg-verified-soft text-verified" },
  "In Progress": { icon: CircleDot, badgeClass: "bg-gold-soft text-gold" },
  "Not Started": { icon: CircleDashed, badgeClass: "bg-paper text-slate-light" },
};

/**
 * Single basket card: required/completed/remaining credits, completion
 * percentage via the signature LedgerProgress bar, basket status, and a
 * pending-courses preview. Purely presentational — values are pre-computed.
 */
export function BasketProgress({ basket }) {
  const { name, completed, required, remaining, percentage, status, pendingCourses } = basket;
  const { icon: StatusIcon, badgeClass } = STATUS_CONFIG[status] ?? STATUS_CONFIG["Not Started"];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-3 space-y-0">
        <div className="flex items-center gap-2">
          <StatusIcon className={cn("h-4 w-4", badgeClass.split(" ")[1])} strokeWidth={2} />
          <CardTitle>{name}</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", badgeClass)}>
            {status}
          </span>
          <span className="font-mono-num text-xs font-semibold text-slate">{percentage}%</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <p className="font-mono-num text-lg font-semibold text-ink">
              {formatCredits(completed)}
              <span className="ml-1 text-sm font-medium text-slate-light">
                / {formatCredits(required)} credits
              </span>
            </p>
            <p className="text-xs text-slate">
              {remaining > 0 ? `${formatCredits(remaining)} remaining` : "Requirement met"}
            </p>
          </div>
          <LedgerProgress
            value={percentage}
            ticks={10}
            color={status === "Completed" ? "var(--color-verified)" : "var(--color-gold)"}
            aria-label={`${name} basket progress`}
          />
        </div>

        <div className="border-t border-hairline pt-3">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-light">
            Pending Courses
          </p>
          {pendingCourses.length === 0 ? (
            <p className="text-sm text-slate-light">
              {status === "Completed"
                ? "Nothing pending — basket complete."
                : "No specific courses selected yet."}
            </p>
          ) : (
            <ul className="space-y-1">
              {pendingCourses.map((course) => (
                <li key={course.id} className="flex items-center justify-between text-sm">
                  <span className="text-ink">{course.name}</span>
                  <span className="font-mono-num text-xs text-slate-light">
                    {course.code} · {course.credits} cr
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
