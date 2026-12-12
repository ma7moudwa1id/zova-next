"use client";
import { IconArrowRight } from "@tabler/icons-react";
import { cateory } from "../services/services";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
export default function CategoryCard({
  category,
  index,
}: {
  category: cateory;
  index: number;
}) {
  const { _id, image, name } = category;
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: index * 0.2 }}
      >
        <Link
          href={`/categories/${_id}`}
          className="card pb-2 md:p-4 flex flex-col items-center  gap-4 bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl hover:duration-500 hover:transition-all cursor-pointer"
        >
          <div className="image aspect-square w-full max-w-28 overflow-hidden rounded-xl sm:max-w-32 md:max-w-40">
            <Image
              width={100}
              height={100}
              src={`${image}`}
              alt={name}
              sizes="(min-width: 768px) 160px, (min-width: 640px) 128px, 35vw"
              className="size-full object-cover"
            />
          </div>
          <div className="info flex items-center">
            <h2 className="capitalize text-lg font-semibold text-center">
              {name}
            </h2>
          </div>
        </Link>
      </motion.div>
    </>
  );
}
