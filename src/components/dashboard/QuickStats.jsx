import { Card, CardContent } from "@/components/ui/card";
import { formatCredits } from "@/utils/calculations";

/**
 * Secondary at-a-glance stats, distinct from the primary summary cards.
 * Receives fully computed values — no calculation happens here.
 */
export function QuickStats({
  student,
  pendingMandatoryCount,
  upcomingPlannedCount,
  averageCreditsPerSemester,
}) {
  const stats = [
    {
      label: "Current semester",
      value: student?.currentSemester ? `Sem ${student.currentSemester}` : "—",
    },
    { label: "Avg credits / semester", value: formatCredits(averageCreditsPerSemester) },
    { label: "Pending mandatory", value: formatCredits(pendingMandatoryCount) },
    { label: "Planned next semester", value: formatCredits(upcomingPlannedCount) },
  ];

  return (
    <Card>
      <CardContent className="grid grid-cols-2 divide-y divide-hairline sm:grid-cols-4 sm:divide-y-0 sm:divide-x p-0">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-1 p-5">
            <p className="text-xs text-slate-light">{stat.label}</p>
            <p className="font-mono-num text-lg font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
