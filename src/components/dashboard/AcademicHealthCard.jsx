import { HeartPulse, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LedgerProgress } from "@/components/ui/ledger-progress";
import { cn } from "@/utils/cn";

const STATUS_STYLES = {
  Excellent: { badge: "bg-verified-soft text-verified", bar: "var(--color-verified)" },
  "On Track": { badge: "bg-gold-soft text-gold", bar: "var(--color-gold)" },
  Monitor: { badge: "bg-gold-soft text-gold", bar: "var(--color-gold)" },
  "Needs Attention": { badge: "bg-flag-soft text-flag", bar: "var(--color-flag)" },
};

const TREND_ICON = { up: TrendingUp, down: TrendingDown, stable: Minus };

/**
 * Single-glance academic health verdict, combining CGPA trend and credit
 * pace into one score instead of requiring cross-referencing two charts.
 */
export function AcademicHealthCard({ health }) {
  const { status, score, trendDirection, reasons } = health;
  const styles = STATUS_STYLES[status] ?? STATUS_STYLES["On Track"];
  const TrendIcon = TREND_ICON[trendDirection] ?? Minus;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-4 w-4 text-gold" strokeWidth={2} />
          <CardTitle>Academic Health</CardTitle>
        </div>
        <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", styles.badge)}>
          {status}
        </span>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between">
          <p className="font-mono-num text-3xl font-semibold text-ink">{score}</p>
          <span className="flex items-center gap-1 text-xs text-slate">
            <TrendIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
            CGPA {trendDirection === "up" ? "improving" : trendDirection === "down" ? "declining" : "steady"}
          </span>
        </div>
        <LedgerProgress value={score} ticks={10} color={styles.bar} aria-label="Academic health score" />
        <ul className="space-y-1.5 border-t border-hairline pt-3">
          {reasons.map((reason) => (
            <li key={reason} className="text-xs text-slate">
              · {reason}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
