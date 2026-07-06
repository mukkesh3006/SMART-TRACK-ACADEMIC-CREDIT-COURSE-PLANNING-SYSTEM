import { Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";

/**
 * AuthLayout wraps unauthenticated pages (Login/Signup).
 * Left panel: brand + value proposition. Right panel: the auth form via <Outlet />.
 */
export default function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-ink p-10 text-white md:flex">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-7 w-7 text-gold" strokeWidth={2} />
          <span className="font-display text-xl font-semibold tracking-tight">
            SmartTrack
          </span>
        </div>

        <div className="max-w-sm space-y-4">
          <p className="font-display text-3xl leading-snug">
            Every completed credit, pending basket, and semester plan — in one ledger.
          </p>
          <p className="text-sm text-white/70">
            Track your graduation requirements with the same precision as your transcript.
          </p>
        </div>

        <p className="text-xs text-white/40">
          &copy; {new Date().getFullYear()} SmartTrack. Academic progress, visualized.
        </p>
      </div>

      <div className="flex items-center justify-center bg-paper p-6 md:p-10">
        <div className="w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
