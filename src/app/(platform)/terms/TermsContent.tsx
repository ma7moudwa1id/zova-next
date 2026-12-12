"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  CreditCard,
  FileText,
  Mail,
  PackageCheck,
  Scale,
  ShieldAlert,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import Link from "next/link";

const termsSections = [
  {
    id: "using-zova",
    title: "Using Zova Store",
    icon: ShoppingBag,
    description:
      "These terms apply when you browse or use the Zova Store website and its shopping features. By using the site, you agree to follow these terms and any additional information shown during checkout.",
    points: [
      "If you do not agree with these terms, please do not use the store.",
      "You must be able to enter into a binding agreement under the laws that apply to you. If you are using the store on behalf of someone else, you confirm that you are allowed to do so.",
    ],
  },
  {
    id: "accounts",
    title: "Your account",
    icon: UserRound,
    description:
      "Some features, such as saving account details or viewing order information, may require an account. You are responsible for providing accurate information and keeping your sign-in details secure.",
    points: [
      "Please tell us promptly if you believe someone has accessed your account without permission.",
      "We may restrict or suspend access when needed to protect the store, its customers, or our services, or when these terms are seriously or repeatedly breached.",
    ],
  },
  {
    id: "products-and-prices",
    title: "Products, prices, and availability",
    icon: PackageCheck,
    description:
      "We aim to present products, descriptions, images, prices, and availability as accurately as possible. Product images may look different depending on your screen, and availability can change.",
    points: [
      "Prices, offers, and product details may be updated without notice. If we find a material pricing or listing error affecting an order, we will contact you before proceeding or arrange an appropriate cancellation and refund.",
      "A product shown on the site is not a guarantee that it will remain available when you place an order.",
    ],
  },
  {
    id: "orders-and-payment",
    title: "Orders and payment",
    icon: CreditCard,
    description:
      "When you place an order, please check your items, delivery details, and total before submitting it. The checkout flow will show the available payment options and any order-specific information.",
    points: [
      "We may be unable to accept or complete an order because an item is unavailable, information is incorrect, or a payment is not authorized. If this happens after payment, we will arrange a refund for amounts collected for the affected order.",
      "Payment services may be provided by third parties and can be subject to their own terms.",
    ],
  },
  {
    id: "delivery-and-returns",
    title: "Delivery, returns, and support",
    icon: PackageCheck,
    description:
      "Delivery options and estimated timing, when available, are shown during checkout or in order information. Estimates are not guarantees, and delivery can be affected by circumstances outside our control.",
    points: [
      "Please use the return or support instructions provided with your order or contact our team for help. Nothing in these terms limits consumer rights that cannot legally be excluded.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    icon: ShieldAlert,
    description:
      "Use the store lawfully and in a way that does not interfere with other customers or the operation and security of the site.",
    points: [
      "Do not misuse the store, submit fraudulent information, disrupt its operation, or attempt to access accounts or systems without authorization.",
      "We may take reasonable steps to address activity that risks the store, our customers, or our services.",
    ],
  },
  {
    id: "content-and-rights",
    title: "Content and intellectual property",
    icon: FileText,
    description:
      "The Zova Store site, including its original text, design, and branding, is protected by intellectual property laws. Product names, logos, and other marks may belong to their respective owners.",
    points: [
      "You may use the site for personal, non-commercial shopping. Do not copy, republish, or commercially use site content without permission from the relevant rights holder.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    icon: Scale,
    description:
      "We work to keep the store available and information current, but the site may occasionally be interrupted or contain errors. To the extent allowed by applicable law, Zova Store is not responsible for indirect losses arising from use of the site.",
    points: [
      "These terms do not exclude or limit any liability or consumer protection that cannot be excluded or limited under applicable law.",
    ],
  },
];

export default function TermsContent() {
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
              <FileText aria-hidden="true" size={17} />
              Shopping with confidence
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-violet-100/80 sm:text-lg">
              The guidelines for using Zova Store, placing orders, and making
              the most of your shopping experience.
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
            aria-label="Terms and conditions sections"
            className="h-fit rounded-2xl border border-violet-100 bg-white p-5 shadow-sm lg:sticky lg:top-8"
          >
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-950">
              On this page
            </h2>
            <ul className="space-y-3">
              {termsSections.map((section) => (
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
                  href="#privacy-and-changes"
                >
                  Privacy and changes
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
                Shop responsibly, keep your account details safe, and review
                your order information before checkout. Order-specific details
                and consumer rights that apply to you remain important.
              </p>
            </motion.div>

            {termsSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.04, 0.16),
                  }}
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
                    </div>
                  </div>
                </motion.section>
              );
            })}

            <motion.section
              id="privacy-and-changes"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="scroll-mt-30 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-xl font-semibold text-violet-950">
                Privacy and updates
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                Our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-violet-700 underline decoration-violet-300 underline-offset-4 hover:text-violet-900"
                >
                  Privacy Policy
                </Link>{" "}
                explains how information is handled when you use the store. We
                may update these terms as our services or requirements change.
                The latest version and its effective date will be shown on this
                page.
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
                  <h2 className="text-xl font-semibold">
                    Need a hand with an order?
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-violet-100/75">
                    Our support team can help with questions about using Zova
                    Store.
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-violet-950 transition-colors hover:bg-violet-100"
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
