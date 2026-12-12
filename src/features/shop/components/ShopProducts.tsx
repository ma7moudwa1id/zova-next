import ProductCard from "@/features/fetured-products/components/ProductCard";
import { getAllProducts } from "@/features/fetured-products/services/services";
import { ProductResponse } from "@/features/fetured-products/types/types";

export default async function ShopProducts({
  data,
}: {
  data: ProductResponse[];
}) {
  return (
    <div className="all-products grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {data.map((product, index) => (
        <ProductCard
          key={product._id}
          product={product}
          eager={index === 0}
        />
      ))}
    </div>
  );
}
