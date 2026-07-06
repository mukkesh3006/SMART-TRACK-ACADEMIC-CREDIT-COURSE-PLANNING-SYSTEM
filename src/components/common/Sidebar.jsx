import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarRange,
  History,
  ListChecks,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/utils/cn";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/planner", label: "Planner", icon: CalendarRange },
  { to: "/history", label: "Course History", icon: History },
  { to: "/basket", label: "Basket Tracker", icon: ListChecks },
];

export default function Sidebar({ className }) {
  return (
    <aside
      className={cn(
        "hidden w-60 shrink-0 flex-col border-r border-hairline bg-paper-raised md:flex",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-hairline px-5 py-5">
        <GraduationCap className="h-6 w-6 text-gold" strokeWidth={2} />
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          SmartTrack
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-paper hover:text-ink",
                isActive && "bg-gold-soft text-ink"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn("h-4 w-4", isActive ? "text-gold" : "text-slate-light")}
                  strokeWidth={2}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-hairline p-4">
        <p className="text-xs leading-relaxed text-slate-light">
          Graduation requirement tracking, updated each semester.
        </p>
      </div>
    </aside>
  );
}
