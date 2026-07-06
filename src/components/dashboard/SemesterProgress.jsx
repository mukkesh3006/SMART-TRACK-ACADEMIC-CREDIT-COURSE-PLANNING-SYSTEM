import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LedgerProgress } from "@/components/ui/ledger-progress";

const SEMESTER_CREDIT_LIMIT = 24; // typical max load used to contextualize current load

/**
 * Shows current semester's in-progress credit load against the typical
 * semester limit, using the ledger-rule signature progress element.
 */
export function SemesterProgress({ currentCredits, semesterLabel }) {
  const percent = Math.min(Math.round((currentCredits / SEMESTER_CREDIT_LIMIT) * 100), 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Semester Load</CardTitle>
        <CardDescription>{semesterLabel} — credits currently in progress</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <p className="font-mono-num text-2xl font-semibold text-ink">
            {currentCredits}
            <span className="ml-1 text-sm font-medium text-slate-light">
              / {SEMESTER_CREDIT_LIMIT} credits
            </span>
          </p>
          <span className="font-mono-num text-sm text-slate">{percent}%</span>
        </div>
        <LedgerProgress
          value={percent}
          ticks={12}
          color="var(--color-gold)"
          aria-label="Current semester credit load"
        />
      </CardContent>
    </Card>
  );
}
