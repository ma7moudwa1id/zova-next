import Image from "next/image";
import logo from "../assets/images/logo.png";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="fixed inset-0 z-50 grid min-h-dvh place-items-center overflow-hidden bg-violet-50 px-6"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-32 size-80 rounded-full bg-violet-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-24 size-96 rounded-full bg-fuchsia-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-violet-100"
      >
        
      </div>

      <section className="relative flex w-full max-w-sm flex-col items-center text-center">
        <div className="mb-10 rounded-2xl bg-white px-5 py-3 shadow-lg shadow-violet-200/40 ring-1 ring-violet-100">
          <Image
            src={logo}
            alt="Zova Store"
            sizes="112px"
            preload
            className="h-auto w-28 object-contain"
          />
        </div>

        <div className="relative mb-8 grid size-24 place-items-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-violet-200/70 border-t-violet-600 animate-spin motion-reduce:animate-none"
          />
          <div className="grid size-16 place-items-center rounded-full bg-white text-violet-600 shadow-md shadow-violet-200/50">
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 8h14l1 12H4L5 8Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9 9V6a3 3 0 0 1 6 0v3"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-600">
          Just a moment
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Finding the good stuff
        </h1>
        <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
          We&apos;re getting your Zova experience ready.
        </p>
        <span className="sr-only">Loading, please wait.</span>
      </section>

      
    </main>
  );
}