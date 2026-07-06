import { cn } from "@/utils/cn";

export function Skeleton({ className }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-hairline/70", className)}
      aria-hidden="true"
    />
  );
}
