"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { emailSchema, emailValue } from "../schemas/EmailSchema";
import { IconArrowRight } from "@tabler/icons-react";
import { forgetPassword } from "../services/ForgetPassword.Actions";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
export default function Email() {
  const router = useRouter();
  const {
    register,
    reset,
    handleSubmit,
    setError,
    formState: { errors, isDirty, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(emailSchema),
    mode: "onTouched",
  });
  const onValid = async (values: emailValue) => {
    const payload = await forgetPassword(values);
    if (payload.success) {
      toast.success(payload.data.message);
      window.sessionStorage.setItem("resetEmail", values.email);
      reset();
      setTimeout(() => {
        router.push("/verify-code");
      }, 2000);
    }
    if (!payload.success) {
      if (payload.fieldErrors) {
        for (const [key, message] of Object.entries(payload.fieldErrors)) {
          setError(key as keyof emailValue, { message: message[0] });
        }
      }
      toast.error(payload.message);
    }
  };
  return (
    <>
      <div className="mt-6">
        <form onSubmit={handleSubmit(onValid)}>
          <label
            htmlFor="verification-code"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Email Address
          </label>
          <input
            id="Email-Address"
            type="text"
            {...register("email")}
            placeholder="Yourname@example.com"
            className="w-full rounded-2xl border border-violet-200 bg-violet-50/40 px-4 py-4 text-center text-xl font-semibold  text-gray-800 placeholder:text-violet-300 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
          />
          {errors.email && (
            <p className="px-2 py-1 mt-2 text-red-500 bg-red-50 rounded-md text-xs font-medium">
              {errors.email.message}
            </p>
          )}

          <button
            type="submit"
            disabled={!isDirty || !isValid}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 cursor-pointer disabled:cursor-not-allowed! disabled:bg-violet-900! disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="flex justify-center items-center">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              <>
                Send OTP
                <IconArrowRight />
              </>
            )}
          </button>
        </form>
      </div>
    </>
  );
}
