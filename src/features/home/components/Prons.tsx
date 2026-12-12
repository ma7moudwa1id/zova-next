"use client";
import {
  IconHeadset,
  IconRotate,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { motion } from "motion/react";

export default function Prons() {
  const prons = [
    {
      title: "Free Shipping",
      desc: "On orders over 500 EGP",
      icon: <IconTruckFilled />,
      bgIcon: "bg-red-800",
      colorIcon: "text-white",
    },
    {
      title: "Secure Payment",
      desc: "100% secure transactions",
      icon: <IconShieldHalfFilled />,
      bgIcon: "bg-green-700",
      colorIcon: "text-white",
    },
    {
      title: "Easy Returns",
      desc: "14-day return policy",
      icon: <IconRotate />,
      bgIcon: "bg-gray-200",
      colorIcon: "text-orange-500",
    },
    {
      title: "24/7 Support",
      desc: "Dedicated support team",
      icon: <IconHeadset />,
      bgIcon: "bg-violet-200",
      colorIcon: "text-violet-800",
    },
  ];
  return (
    <>
      <section className="py-8 bg-violet-100">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {prons.map((p, i) => (
              <motion.div
                key={i + 1}
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="meza bg-white p-4 rounded-xl shadow hover:shadow-md hover:transition-shadow hover:duration-300">
                  <div className="flex items-center gap-4">
                    <div
                      className={`icon size-12 rounded-full flex justify-center items-center ${p.bgIcon} ${p.colorIcon}`}
                    >
                      {p.icon}
                    </div>
                    <div>
                      <h6 className="text-sm font-semibold">{p.title}</h6>
                      <span className="text-xs font-medium">{p.desc}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
