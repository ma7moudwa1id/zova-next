import { IconShieldCheck } from "@tabler/icons-react";

export default function ProfileHeader() {
  return (
    <header className="relative mb-6 overflow-hidden rounded-2xl bg-violet-800 p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-10 -top-20 size-56 rounded-full bg-violet-300/20" />
        <div className="absolute -bottom-28 left-1/3 size-56 rounded-full bg-violet-300/15" />
      </div>
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-semibold text-violet-200">
            YOUR ACCOUNT
          </p>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-1 text-sm font-medium text-violet-100">
            Manage your personal information and account preferences
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700">
          <IconShieldCheck size={18} />
          Account details
        </div>
      </div>
    </header>
  );
}
