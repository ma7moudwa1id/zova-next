'use client'
import Link from "next/link";
import { brand } from "../services/Brands";
import Image from "next/image";
import { motion } from "motion/react";
export default function BrandCard({ brand }: { brand: brand }) {
  const { _id, image, name } = brand;
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href={`/brands/${_id}`}
          className="card p-4 flex flex-col items-center justify-center gap-4 bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl hover:duration-500 hover:transition-all cursor-pointer"
        >
          <div className="image w-full h-40 rounded-xl overflow-hidden">
            <Image
              height={100}
              width={100}
              src={`${image}`}
              alt={name}
              sizes="(min-width: 1280px) 220px, (min-width: 768px) 30vw, 45vw"
              className="size-full object-contain"
            />
          </div>
          <div className="info flex items-center">
            <h2 className="capitalize text-violet-800 text-lg font-semibold text-center">
              {name}
            </h2>
          </div>
        </Link>
      </motion.div>
    </>
  );
}
