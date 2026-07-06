import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmptyState from "@/components/common/EmptyState";

/**
 * Pending mandatory courses the student still needs to clear.
 * Named PendingCredits per the architecture's dashboard component list.
 */
export function PendingCredits({ courses = [] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Mandatory Courses</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {courses.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={CheckCircle2}
              title="All mandatory courses cleared"
              description="You're caught up on required coursework."
            />
          </div>
        ) : (
          <ul className="divide-y divide-hairline">
            {courses.map((course) => (
              <li key={course.id} className="flex items-center gap-3 px-5 py-3">
                <AlertTriangle className="h-4 w-4 shrink-0 text-flag" strokeWidth={2} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{course.name}</p>
                  <p className="text-xs text-slate-light">
                    {course.code} · {course.basket} · {course.credits} credits
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
