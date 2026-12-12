"use client";
import { IconArrowRight } from "@tabler/icons-react";
import { useState } from "react";
import { verifyResetCode } from "../services/VerifyResetCode.Actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
export default function OTP() {
  const [otp, setOtp] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const onSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>,
    otp: string,
  ) => {
    e.preventDefault();
    setIsSubmitting(true);
    const payload = await verifyResetCode(otp);
    if (payload.success) {
      setIsSubmitting(false);
      toast.success(payload.message);
      setTimeout(() => {
        router.push("/reset-password");
      }, 2000);
    } else {
      setIsSubmitting(false);
      toast.error(payload.message);
    }
  };
  return (
    <>
      <div className="mt-8">
        <form onSubmit={(e) => onSubmit(e, otp)}>
          <label
            htmlFor="verification-code"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Verification code
          </label>
          <input
            id="verification-code"
            name="verificationCode"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            maxLength={6}
            placeholder="••••••"
            aria-describedby="code-hint"
            className="w-full rounded-2xl border border-violet-200 bg-violet-50/40 px-4 py-4 text-center text-2xl font-semibold tracking-[0.65em] text-gray-800 placeholder:text-violet-300 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
          />
          <p id="code-hint" className="mt-2 text-center text-xs text-gray-500">
            Enter all 6 digits from your email.
          </p>

          <button
            type="submit"
            disabled={!otp || otp.length !== 6}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed! disabled:bg-violet-900! disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="flex justify-center items-center">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              <>
                Verify code
                <IconArrowRight />
              </>
            )}
          </button>
        </form>
      </div>
    </>
  );
}
