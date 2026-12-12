"use client";

import { IconArrowRight } from "@tabler/icons-react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { resetPassword } from "../services/RestPassword.Actions";
import { useEffect, useState } from "react";

// Validation Schema
const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character (e.g., @, #, !).",
    ),
});

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPassword() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    try {
      const payload = await resetPassword(values.password, email);

      if (payload.success) {
        toast.success(payload.message);
        window.sessionStorage.removeItem("resetEmail");
        setTimeout(() => {
          router.push("/signin");
        }, 2000);
      } else {
        toast.error(payload.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const [email, setEmail] = useState("");

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("resetEmail");

    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  return (
    <div className="mt-8">
      <form onSubmit={handleSubmit(onSubmit)}>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          New Password
        </label>

        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          {...register("password")}
          className="w-full rounded-2xl border border-violet-200 bg-violet-50/40 px-4 py-4 text-gray-800 placeholder:text-violet-300 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
        />

        {errors.password && (
          <p className="mt-2 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-500">
            {errors.password.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" />
          ) : (
            <>
              Reset Password
              <IconArrowRight />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
