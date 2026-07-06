import { cn } from "@/utils/cn";

export default function Loading({ label = "Loading…", className, fullPage = false }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-slate",
        fullPage ? "min-h-[60vh]" : "py-12",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-hairline border-t-gold" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
