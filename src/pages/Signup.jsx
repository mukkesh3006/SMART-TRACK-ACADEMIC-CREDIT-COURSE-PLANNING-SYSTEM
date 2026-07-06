import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { signupSchema } from "@/utils/validators";
import { useAuth } from "@/hooks/useAuth";
import { FormField } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";

export default function Signup() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      rollNumber: "",
      department: "",
      batch: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setServerError(null);
    const { confirmPassword, ...payload } = values;
    const result = await registerUser(payload);

    if (result.success) {
      toast.success("Account created", {
        description: result.autoLoggedIn
          ? "You're all set — taking you to your dashboard."
          : "Please sign in to continue.",
      });
      navigate(result.autoLoggedIn ? "/dashboard" : "/login", { replace: true });
    } else {
      setServerError(result.message);
      toast.error("Sign up failed", { description: result.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-medium text-ink">Create your account</h2>
        <p className="text-sm text-slate">
          Start tracking your credits and graduation requirements.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
        aria-label="Signup form"
      >
        {serverError && (
          <div
            role="alert"
            className="rounded-md border border-flag/30 bg-flag-soft px-3 py-2 text-sm text-flag"
          >
            {serverError}
          </div>
        )}

        <FormField
          label="Full name"
          autoComplete="name"
          placeholder="Jordan Rivera"
          error={errors.name?.message}
          register={register("name")}
        />

        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          error={errors.email?.message}
          register={register("email")}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Roll number"
            autoComplete="off"
            placeholder="21CS045"
            error={errors.rollNumber?.message}
            register={register("rollNumber")}
          />
          <FormField
            label="Batch year"
            inputMode="numeric"
            placeholder="2024"
            error={errors.batch?.message}
            register={register("batch")}
          />
        </div>

        <FormField
          label="Department"
          autoComplete="organization"
          placeholder="Computer Science"
          error={errors.department?.message}
          register={register("department")}
        />

        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          error={errors.password?.message}
          register={register("password")}
        />

        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          register={register("confirmPassword")}
        />

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="text-center text-sm text-slate">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-ink underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
