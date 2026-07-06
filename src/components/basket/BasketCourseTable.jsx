import { FileSearch } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmptyState from "@/components/common/EmptyState";
import { cn } from "@/utils/cn";

const STATUS_STYLES = {
  Completed: "bg-verified-soft text-verified",
  Pending: "bg-flag-soft text-flag",
};

/**
 * Renders the flattened, filtered course rows as a responsive table.
 * Purely presentational — filtering/searching happens in BasketContext.
 */
export function BasketCourseTable({ rows = [] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Courses</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {rows.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={FileSearch}
              title="No courses match"
              description="Try a different basket filter or search term."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs uppercase tracking-wide text-slate-light">
                  <th className="px-5 py-3 font-medium">Code</th>
                  <th className="px-5 py-3 font-medium">Course</th>
                  <th className="px-5 py-3 font-medium">Basket</th>
                  <th className="px-5 py-3 font-medium">Credits</th>
                  <th className="px-5 py-3 font-medium">Grade</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className="whitespace-nowrap px-5 py-3 font-mono-num text-xs text-slate">
                      {row.code}
                    </td>
                    <td className="px-5 py-3 font-medium text-ink">{row.name}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-slate">{row.basket}</td>
                    <td className="whitespace-nowrap px-5 py-3 font-mono-num text-ink">
                      {row.credits}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 font-mono-num text-ink">
                      {row.grade || "—"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-medium",
                          STATUS_STYLES[row.status]
                        )}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
