import { Dispatch, SetStateAction } from "react";
import { wishListApiResponse } from "../types/Wishlist.Types";
import WishCard from "./WishCard";
import { IconHeart } from "@tabler/icons-react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";

export default function WishList({
  wishData,
  wishStatus,
  Changed,
  setChanged,
  isLoading,
}: {
  wishData: wishListApiResponse | null;
  wishStatus: string;
  Changed: boolean;
  setChanged: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex min-h-50 items-center justify-center gap-3 text-violet-600">
        <LoaderCircle size={28} className="animate-spin" />
        <span className="text-sm font-medium">Loading wishlist...</span>
      </div>
    );
  }

  const data = wishData?.data ?? [];

  if (data.length === 0) {
    return (
      <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-violet-100 bg-white p-10 text-center shadow-sm">
        <span className="flex size-14 items-center justify-center rounded-full bg-violet-50 text-violet-500">
          <IconHeart size={28} />
        </span>

        <h3 className="mt-3 text-base font-bold text-gray-900">
          Your wishlist is empty
        </h3>

        <p className="mt-1 text-sm font-medium text-gray-500">
          Save items you love — we&apos;ll keep them here.
        </p>

        <Link
          href="/shop"
          className="mt-4 inline-flex rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {data.map((item) => {
          if (typeof item === "string") return;

          return (
            <WishCard
              key={item._id}
              wishInfo={item}
              Changed={Changed}
              setChanged={setChanged}
            />
          );
        })}
      </div>
    </div>
  );
}
