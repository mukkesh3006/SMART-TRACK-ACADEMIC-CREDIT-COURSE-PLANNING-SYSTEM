import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCredits } from "@/utils/calculations";

/**
 * Circular graduation-progress indicator (architecture spec: "Credit Progress —
 * Displayed as circular progress"). Receives fully computed values as props.
 */
export function CreditProgressCard({ completed, required, remaining, progressPercent }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressPercent / 100) * circumference;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Credit Progress</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-6">
        <svg width="132" height="132" viewBox="0 0 132 132" className="shrink-0 -rotate-90">
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="var(--color-hairline)"
            strokeWidth="12"
          />
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>

        <div className="space-y-3">
          <div>
            <p className="font-mono-num text-3xl font-semibold text-ink">
              {progressPercent}%
            </p>
            <p className="text-xs text-slate-light">of graduation requirement</p>
          </div>
          <dl className="space-y-1 text-sm">
            <div className="flex items-center justify-between gap-6">
              <dt className="text-slate">Completed</dt>
              <dd className="font-mono-num font-medium text-ink">{formatCredits(completed)}</dd>
            </div>
            <div className="flex items-center justify-between gap-6">
              <dt className="text-slate">Remaining</dt>
              <dd className="font-mono-num font-medium text-ink">{formatCredits(remaining)}</dd>
            </div>
            <div className="flex items-center justify-between gap-6 border-t border-hairline pt-1">
              <dt className="text-slate">Required</dt>
              <dd className="font-mono-num font-medium text-ink">{formatCredits(required)}</dd>
            </div>
          </dl>
        </div>
      </CardContent>
    </Card>
  );
}
