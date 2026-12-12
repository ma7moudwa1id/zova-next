import ProductsByBrandScreen from "@/features/productByBrand/screens/ProductsByBrand";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products by Brand | Zova Store",
  description:
    "Explore products from your favorite brands at Zova Store. Browse a range of items and find the products that suit you.",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ProductsByBrandScreen id={id} />;
}
