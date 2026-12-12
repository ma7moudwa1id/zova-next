import ShopScreen from "@/features/shop/screens/ShopScreen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products | Zova Store",
  description:
    "Browse the full selection of products at Zova Store and discover items for every need.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
const params=await searchParams
  return (
    <>
      <ShopScreen searchParams={params}/>
    </>
  );
}
