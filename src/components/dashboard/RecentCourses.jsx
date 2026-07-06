import { BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmptyState from "@/components/common/EmptyState";

const GRADE_STYLES = {
  A: "text-verified",
  "A-": "text-verified",
  "B+": "text-gold",
  B: "text-gold",
};

/** Recently completed courses (architecture: Dashboard → Recent Courses). */
export function RecentCourses({ courses = [] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Courses</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {courses.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={BookOpen}
              title="No completed courses yet"
              description="Courses you complete will show up here."
            />
          </div>
        ) : (
          <ul className="divide-y divide-hairline">
            {courses.map((course) => (
              <li key={course.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">{course.name}</p>
                  <p className="text-xs text-slate-light">
                    {course.code} · {course.semester} · {course.credits} credits
                  </p>
                </div>
                <span
                  className={`font-mono-num text-sm font-semibold ${
                    GRADE_STYLES[course.grade] || "text-ink"
                  }`}
                >
                  {course.grade}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
