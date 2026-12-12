import ProductsByCategoryScreen from "@/features/productsByCategory/screens/ProductsByCategory";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products by Category | Zova Store",
  description:
    "Browse products by category at Zova Store. Discover a selection of items and find what you are looking for.",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  

  return <ProductsByCategoryScreen id={id} />;
}
