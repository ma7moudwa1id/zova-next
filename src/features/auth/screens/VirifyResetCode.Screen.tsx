import {IconMailCheck } from "@tabler/icons-react";
import OTP from "../components/OTP";

export default function VerifyResetCodeScreen() {
  return (
    <main className="relative isolate flex min-h-[65vh] items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 -z-10 size-64 rounded-full bg-violet-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-20 -z-10 size-72 rounded-full bg-fuchsia-200/40 blur-3xl"
      />

      <section className="w-full max-w-lg rounded-3xl border border-violet-100 bg-white p-7 shadow-xl shadow-violet-200/40 sm:p-10">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-violet-100 text-violet-600">
          <IconMailCheck />
        </div>

        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-600">
            Account recovery
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
            Check your inbox
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
            Enter the 6-digit verification code sent to the email address
            associated with your account.
          </p>
        </div>

        <OTP />
      </section>
    </main>
  );
}
