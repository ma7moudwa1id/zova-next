"use client";

import {
  IconShieldFilled,
  IconStarFilled,
  IconTruckDelivery,
} from "@tabler/icons-react";
import Image from "next/image";
import authbg from "../../../assets/images/auth.png";
export default function SignInImage() {
  return (
    <>
      <div className="relative hidden w-[40%] xl:block">
        <Image
          src={authbg}
          alt=""
          fill
          sizes="40vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/80 to-black/10"
        />
        <div className="absolute bottom-0 right-0 left-0 z-10 space-y-4 p-10 text-white">
          <h3 className="text-3xl font-bold capitalize">
            Every allthing you need, all in one place
          </h3>
          <p className="text-gray-300/80">
            Join over 250,000+ shoppers enjoying curated designer brands,
            seamless delivery, and exclusive community perks.
          </p>
          <div className="flex gap-2 flex-wrap">
            <div className="text-sm flex items-center gap-2 p-1.5 px-2 rounded-2xl bg-violet-400/50">
              <IconStarFilled size={16} />
              <span>Premium Quality</span>
            </div>
            <div className="text-sm flex items-center gap-2 p-1.5 px-2 rounded-2xl bg-violet-400/50">
              <IconTruckDelivery size={16} />
              <span>Fast Delivery</span>
            </div>
            <div className="text-sm flex items-center gap-2 p-1.5 px-2 rounded-2xl bg-violet-400/50">
              <IconShieldFilled size={16} />
              <span>Secure Shopping</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
