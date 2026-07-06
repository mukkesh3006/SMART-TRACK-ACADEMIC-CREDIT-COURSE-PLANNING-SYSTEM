import { Link } from "react-router-dom";
import { CalendarRange, ListChecks, History, Download } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ACTIONS = [
  { to: "/planner", label: "Plan next semester", icon: CalendarRange },
  { to: "/basket", label: "Review basket progress", icon: ListChecks },
  { to: "/history", label: "View course history", icon: History },
];

/** Shortcut row so the dashboard is a launchpad, not a dead end. */
export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {ACTIONS.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-2.5 rounded-md border border-hairline px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-gold hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Icon className="h-4 w-4 text-gold" strokeWidth={2} />
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => toast("Transcript export is coming soon.")}
          className="flex items-center gap-2.5 rounded-md border border-hairline px-3 py-2.5 text-left text-sm font-medium text-ink transition-colors hover:border-gold hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Download className="h-4 w-4 text-gold" strokeWidth={2} />
          Export transcript
        </button>
      </CardContent>
    </Card>
  );
}
