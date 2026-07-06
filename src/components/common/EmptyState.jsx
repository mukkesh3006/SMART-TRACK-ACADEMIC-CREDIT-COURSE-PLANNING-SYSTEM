import { cn } from "@/utils/cn";

export default function EmptyState({
  icon: Icon,
  title = "Nothing here yet",
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-hairline px-6 py-14 text-center",
        className
      )}
    >
      {Icon && <Icon className="h-8 w-8 text-slate-light" strokeWidth={1.5} />}
      <div className="space-y-1">
        <p className="font-display text-base font-medium text-ink">{title}</p>
        {description && (
          <p className="mx-auto max-w-sm text-sm text-slate">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
