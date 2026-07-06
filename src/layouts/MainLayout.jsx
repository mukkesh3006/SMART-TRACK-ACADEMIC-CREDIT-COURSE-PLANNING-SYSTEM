import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/common/Sidebar";
import Navbar from "@/components/common/Navbar";
import { cn } from "@/utils/cn";

/**
 * MainLayout wraps every authenticated page (Dashboard, Planner, History, Basket, Profile).
 * It renders the persistent Sidebar + Navbar shell and an <Outlet /> for the active page.
 */
export default function MainLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar />

      {/* Mobile sidebar drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-ink/40"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <Sidebar className="relative z-50 flex w-64 animate-in slide-in-from-left" />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setMobileNavOpen((open) => !open)} />
        <main className={cn("flex-1 overflow-y-auto p-4 md:p-6")}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
