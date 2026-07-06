import { CalendarClock, CalendarPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import EmptyState from "@/components/common/EmptyState";

/** Courses planned for the upcoming semester (sourced from the Planner). */
export function UpcomingPlannedCourses({ courses = [] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Planned Courses</CardTitle>
        <CardDescription>From your semester planner</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {courses.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={CalendarPlus}
              title="Nothing planned yet"
              description="Add courses in the Planner to see them here."
            />
          </div>
        ) : (
          <ul className="divide-y divide-hairline">
            {courses.map((course) => (
              <li key={course.id} className="flex items-center gap-3 px-5 py-3">
                <CalendarClock className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{course.name}</p>
                  <p className="text-xs text-slate-light">
                    {course.code} · {course.semester} · {course.credits} credits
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
