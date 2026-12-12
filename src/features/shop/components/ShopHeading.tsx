import {
  IconShoppingBag,
} from "@tabler/icons-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import ShopProducts from "./ShopProducts";
import { getAllProducts } from "@/features/fetured-products/services/services";
import Link from "next/link";

export default async function ShopHeading({
  searchParams,
}: {
  searchParams: {
    page?: string | undefined;
  };
}) {
  const params = await searchParams;
  const currentPage = Number(params.page||1);
  const response = await getAllProducts(20, currentPage);
  const pages = await response.pages;
  
  const { data } = response;
  if (!pages) return;
  const startPage = Math.floor((currentPage - 1) / 3) * 3 + 1;
  const visiblePages = [startPage, startPage + 1, startPage + 2].filter(
    (p) => p <= pages,
  );

  return (
    <section className="">
      <div className="">
        {/* Hero banner - matches Banners.tsx / SwiperSlider palette */}
        <div className="relative overflow-hidden bg-violet-800 p-6 sm:p-8 lg:p-10">
          {/* Decorative circles - same as Banners */}
          <div className="overlay absolute inset-0 z-0 pointer-events-none">
            <div className="circle absolute -top-1/2 right-0 translate-x-1/2 translate-y-1/2 size-52 rounded-full bg-violet-300/20"></div>
            <div className="circle absolute -bottom-1/2 left-0 -translate-x-1/2 -translate-y-1/2 size-52 rounded-full bg-violet-300/20"></div>
            <div className="circle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-80 rounded-full bg-violet-500/10"></div>
          </div>

          <div className="container relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Left */}
            <div className="space-y-4 max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Shop All <span className="text-violet-200">Products</span>
              </h1>

              <p className="text-violet-100 font-medium max-w-xl text-sm sm:text-base leading-relaxed">
                Discover {data.length}+ premium products across fashion,
                electronics and lifestyle — handpicked for quality and style.
              </p>

              {/* Stats pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-violet-700 text-xs font-semibold">
                  <IconShoppingBag size={14} /> 500+ Products
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-violet-200/20 border border-violet-300/20 text-white text-xs font-semibold">
                  Free Shipping over 500 EGP
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-violet-200/20 border border-violet-300/20 text-white text-xs font-semibold">
                  14-Day Returns
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar - matches Prons / FeaturedProducts card style */}
        <div className="mt-4 container p-3 sm:p-4">
          {/* Left - results + breadcrumb */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <Link
                href="/"
                className="hover:text-violet-600 transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-violet-600 font-semibold">Shop</span>
            </div>
            <p className="text-sm font-semibold text-gray-800">
              Showing {data?.length} products
            </p>
          </div>
          <div className="all-products py-6">
            <ShopProducts data={data} />
          </div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={currentPage > 1 ? `/shop?page=${currentPage - 1}` : "#"}
                  aria-disabled={currentPage <= 1}
                  className={
                    currentPage <= 1 ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>
              <div className="flex gap-2">
                {visiblePages.map((pgNum) => (
                  <PaginationItem key={pgNum}>
                    <Link
                      className={`border ${currentPage === pgNum ? "border-violet-500 bg-violet-100 text-violet-900" : "border-gray-400"} rounded-md w-10 h-10 font-bold flex items-center justify-center`}
                      href={`/shop?page=${pgNum}`}
                    >
                      {pgNum}
                    </Link>
                  </PaginationItem>
                ))}
              </div>
              <PaginationItem>
                <PaginationNext
                  href={`${currentPage < pages ? `/shop?page=${currentPage + 1}` : "#"}`}
                  aria-disabled={currentPage >= pages}
                  className={
                    currentPage >= pages ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </section>
  );
}
