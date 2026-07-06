import { useId } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/utils/cn";

/**
 * Combines Label + Input + validation message with correct ARIA wiring
 * (aria-invalid, aria-describedby) so every form field in the app is
 * accessible by default — used by Login, Signup, and future forms.
 */
export function FormField({
  label,
  error,
  type = "text",
  className,
  register,
  ...inputProps
}) {
  const generatedId = useId();
  const id = inputProps.id || generatedId;
  const errorId = `${id}-error`;

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...register}
        {...inputProps}
      />
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-flag">
          {error}
        </p>
      )}
    </div>
  );
}
