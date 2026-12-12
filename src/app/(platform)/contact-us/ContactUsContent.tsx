"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";

const contactOptions = [
  {
    title: "Email our team",
    detail: "support@zovaStore.com",
    description: "For questions about products, orders, or your account.",
    href: "mailto:support@zovastore.com",
    action: "Send an email",
    icon: Mail,
  },
  {
    title: "Give us a call",
    detail: "+1 (800) 123-4567",
    description: "Talk to our support team by phone.",
    href: "tel:+18001234567",
    action: "Call Zova Store",
    icon: Phone,
  },
  {
    title: "Visit us",
    detail: "123 Commerce Street",
    description: "New York, NY 10001",
    href: "https://maps.google.com/?q=123+Commerce+Street+New+York+NY+10001",
    action: "View on map",
    icon: MapPin,
  },
];

export default function ContactUsContent() {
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
              <MessageCircle aria-hidden="true" size={17} />
              We&apos;re here to help
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Contact Zova Store
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-violet-100/80 sm:text-lg">
              Have a question about an order, a product, or your account? Reach
              out using whichever option works best for you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-3">
            {contactOptions.map((option, index) => {
              const Icon = option.icon;

              return (
                <motion.article
                  key={option.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex h-full flex-col rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-violet-200/50 sm:p-7"
                >
                  <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <h2 className="text-lg font-semibold text-violet-950">
                    {option.title}
                  </h2>
                  <p className="mt-2 font-medium text-gray-800">
                    {option.detail}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">
                    {option.description}
                  </p>
                  <a
                    href={option.href}
                    target={option.href.startsWith("https://") ? "_blank" : undefined}
                    rel={option.href.startsWith("https://") ? "noreferrer" : undefined}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-950"
                  >
                    {option.action}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mt-8 grid gap-6 rounded-2xl border border-violet-100 bg-violet-100/60 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm">
                <ShoppingBag aria-hidden="true" size={21} />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-violet-950">
                  Getting in touch about an order?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
                  Include your order number and the email address used at
                  checkout so our team can find the right details. Please don&apos;t
                  send passwords or full payment card details.
                </p>
              </div>
            </div>
            <Link
              href="/orders"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
            >
              View your orders
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
