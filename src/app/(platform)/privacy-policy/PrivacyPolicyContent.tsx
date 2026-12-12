"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Cookie,
  Database,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import Link from "next/link";
const policySections = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    icon: Database,
    description:
      "The information we receive depends on how you use Zova Store. It may include:",
    points: [
      "Account details you provide, such as your name, email address, and sign-in information.",
      "Shopping details, including cart and wishlist contents, orders, delivery information, and related support requests.",
      "Messages and information you choose to share when you contact our team.",
      "Basic device and usage information, such as browser type, pages visited, and diagnostic logs, which may be recorded by the services that keep the store running.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use your information",
    icon: ShoppingBag,
    description: "We use information to operate and improve your shopping experience, including to:",
    points: [
      "Create and maintain your account and keep your cart and wishlist available.",
      "Process and manage orders, delivery requests, returns, and customer support.",
      "Protect the store, prevent misuse, troubleshoot issues, and improve our products and services.",
      "Send important account, order, or service messages. We will provide a way to opt out of promotional messages where applicable.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    icon: Cookie,
    description:
      "Zova Store may use essential cookies or similar browser storage to keep you signed in, remember your session, and support core shopping features. You can manage cookies through your browser settings; disabling them may affect parts of the store. If optional analytics or marketing technologies are introduced, we will provide choices where required by law.",
    points: [],
  },
  {
    id: "sharing-information",
    title: "When information is shared",
    icon: UserRound,
    description:
      "We do not sell your personal information. We may share only what is needed with service providers that help us host and operate the store, support customers, process orders or payments, and deliver products. They may use information only to provide their services to us.",
    points: [
      "We may also disclose information when required by law, to protect people or the store, or in connection with a business transfer.",
    ],
  },
  {
    id: "retention-and-security",
    title: "Retention and security",
    icon: LockKeyhole,
    description:
      "We keep personal information only for as long as it is needed for the purposes described here, including order support, legal obligations, and resolving disputes. We use reasonable safeguards to protect it, but no online service can guarantee absolute security.",
    points: [],
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    icon: ShieldCheck,
    description:
      "Depending on where you live, you may have rights to access, correct, delete, or receive a copy of your personal information, or to object to or limit certain uses. You can also update account details where account tools are available and unsubscribe from promotional emails using the link in the message.",
    points: [
      "To make a privacy request, contact us using the details below. We may need to verify your identity before responding.",
    ],
  },
];

export default function PrivacyPolicyContent() {
  return (
    <main className="overflow-hidden">
      <section className="relative isolate bg-violet-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-violet-700/50 via-violet-950 to-violet-950"
        />
        <div className="container px-4 py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-800/60 px-4 py-2 text-sm font-medium text-violet-100">
              <ShieldCheck aria-hidden="true" size={17} />
              Your privacy matters
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-violet-100/80 sm:text-lg">
              A clear overview of the information Zova Store uses to make
              shopping, managing your account, and getting support work smoothly.
            </p>
            <p className="mt-6 text-sm text-violet-200/70">
              Last updated December 11, 2026
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <motion.nav
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            aria-label="Privacy policy sections"
            className="h-fit rounded-2xl border border-violet-100 bg-white p-5 shadow-sm lg:sticky lg:top-8"
          >
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-950">
              On this page
            </h2>
            <ul className="space-y-3">
              {policySections.map((section) => (
                <li key={section.id}>
                  <a
                    className="text-sm text-gray-600 transition-colors hover:text-violet-700"
                    href={`#${section.id}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="text-sm text-gray-600 transition-colors hover:text-violet-700"
                  href="#children-and-updates"
                >
                  Children and updates
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-gray-600 transition-colors hover:text-violet-700"
                  href="#contact"
                >
                  Contact us
                </a>
              </li>
            </ul>
          </motion.nav>

          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="rounded-2xl border border-violet-100 bg-violet-100/60 p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-violet-950">
                The short version
              </h2>
              <p className="mt-3 leading-7 text-gray-700">
                We use information you share, along with limited technical
                information, to provide Zova Store&apos;s shopping and account
                features, look after orders, and help when you contact us. We
                share it with service providers only when needed to run those
                services, and we do not sell your personal information.
              </p>
            </motion.div>

            {policySections.map((section, index) => {
              const Icon = section.icon;

              return (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.16) }}
                  className="scroll-mt-30 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-xl font-semibold text-violet-950">
                        {section.title}
                      </h2>
                      <p className="mt-3 leading-7 text-gray-600">
                        {section.description}
                      </p>
                      {section.points.length > 0 && (
                        <ul className="mt-4 space-y-3">
                          {section.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-6 text-gray-600 sm:text-base"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-500"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.section>
              );
            })}

            <motion.section
              id="children-and-updates"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="scroll-mt-30 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-xl font-semibold text-violet-950">
                Children and policy updates
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                Zova Store is intended for a general shopping audience and is
                not designed for children to use independently. We do not
                knowingly collect personal information from children in
                circumstances where parental consent is required. If you
                believe a child has provided us information, please contact us.
              </p>
              <p className="mt-3 leading-7 text-gray-600">
                We may update this policy as the store or applicable
                requirements change. The latest version and its update date
                will appear on this page.
              </p>
            </motion.section>

            <motion.section
              id="contact"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="scroll-mt-30 rounded-2xl bg-violet-950 p-6 text-white shadow-lg shadow-violet-950/10 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-violet-800 text-violet-100">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <h2 className="text-xl font-semibold">Questions about privacy?</h2>
                  <p className="mt-2 text-sm leading-6 text-violet-100/75">
                    Reach out to our support team and we&apos;ll point you in
                    the right direction.
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-violet-950 transition-colors hover:bg-violet-100"
                >
                  Contact Zova Store
                  <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </main>
  );
}
