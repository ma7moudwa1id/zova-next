import ProductDetailsScreen from "@/features/product-details/screens/ProductDetails.Screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Details | Zova Store",
  description:
    "Explore product details at Zova Store and find the right item for your needs.",
};

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <ProductDetailsScreen id={id} />
    </>
  );
}
