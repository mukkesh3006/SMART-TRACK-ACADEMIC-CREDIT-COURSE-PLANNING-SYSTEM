import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve Tailwind conflicts.
 * Used across all UI primitives.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
