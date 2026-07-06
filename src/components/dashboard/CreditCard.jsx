import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/utils/cn";

const ACCENT_STYLES = {
  gold: "text-gold bg-gold-soft",
  verified: "text-verified bg-verified-soft",
  flag: "text-flag bg-flag-soft",
  ink: "text-ink bg-paper",
};

/**
 * Single metric card (Completed Credits, CGPA, Graduation Progress, etc).
 * Purely presentational — receives already-computed values as props.
 * `trend` is optional: { direction: "up" | "down", label: string }.
 */
export function CreditCard({
  label,
  value,
  suffix,
  icon: Icon,
  accent = "ink",
  helperText,
  trend,
  className,
}) {
  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-light">
            {label}
          </p>
          <p className="font-mono-num text-3xl font-semibold leading-none text-ink">
            {value}
            {suffix && <span className="ml-1 text-base font-medium text-slate">{suffix}</span>}
          </p>
          {trend ? (
            <p
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                trend.direction === "up" ? "text-verified" : "text-flag"
              )}
            >
              {trend.direction === "up" ? (
                <TrendingUp className="h-3 w-3" strokeWidth={2.5} />
              ) : (
                <TrendingDown className="h-3 w-3" strokeWidth={2.5} />
              )}
              {trend.label}
            </p>
          ) : (
            helperText && <p className="text-xs text-slate">{helperText}</p>
          )}
        </div>
        {Icon && (
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-md",
              ACCENT_STYLES[accent]
            )}
          >
            <Icon className="h-4.5 w-4.5" strokeWidth={2} />
          </span>
        )}
      </CardContent>
    </Card>
  );
}
