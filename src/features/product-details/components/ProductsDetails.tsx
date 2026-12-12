"use client";
import {
  IconBoltFilled,
  IconCheckFilled,
  IconChevronRight,
  IconHeadset,
  IconHeart,
  IconHome,
  IconLoader,
  IconRotate,
  IconShare,
  IconShieldHalfFilled,
  IconShoppingCart,
  IconStar,
  IconStarFilled,
  IconStarHalfFilled,
  IconTruckFilled,
  IconXFilled,
} from "@tabler/icons-react";
import ProductGallery from "./ProductGallery";
import { useEffect, useState } from "react";
import { getSpecificProduct } from "../services/services";
import { Product } from "../types/types";
import Link from "next/link";
import {
  calcSale,
  handleRating,
} from "@/features/fetured-products/components/ProductCard";
import ProductTabs from "./ProductTabs";
import ProductSuggestions from "./ProductsSuggestions";
import { useDispatch, useSelector } from "react-redux";
import { cartActions } from "@/features/cart/slices/CartSlice";
import { addToCart, updateCart } from "@/features/cart/services/Cart.Actions";
import { toast } from "sonner";
import { AppState } from "@/app/store/store";
import {
  addToWishList,
  removeFromWishList,
} from "@/features/wishlist/services/WishList.Actions";
import { wishListActions } from "@/features/wishlist/slice/WishListSlice";

export default function ProductDetails({ id }: { id: string }) {
  const [quantityCounter, setQuantityCounter] = useState(1);

  const [product, setProduct] = useState<Product | null>(null);

  const { data } = useSelector((state: AppState) => state.wishListReducer);
  const { withStatus } = wishListActions;

  const loading = (
    <section className="py-2">
      <div className="container">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="h-4 w-16 rounded bg-gray-200 animate-pulse" />
          <div className="h-4 w-4 rounded bg-gray-200 animate-pulse" />
          <div className="h-4 w-20 rounded bg-gray-200 animate-pulse" />
          <div className="h-4 w-4 rounded bg-gray-200 animate-pulse" />
          <div className="h-4 w-28 rounded bg-gray-200 animate-pulse" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Left */}
          <div className="lg:col-span-5">
            <div className="aspect-square rounded-xl bg-gray-200 animate-pulse" />

            <div className="mt-3 flex gap-2">
              <div className="h-16 flex-1 rounded-lg bg-gray-200 animate-pulse" />
              <div className="h-16 flex-1 rounded-lg bg-gray-200 animate-pulse" />
              <div className="h-16 flex-1 rounded-lg bg-gray-200 animate-pulse" />
              <div className="h-16 flex-1 rounded-lg bg-gray-200 animate-pulse" />
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border-2 border-gray-200 p-4 sm:p-6">
              <div className="space-y-5">
                <div className="h-7 w-1/4 rounded-full bg-gray-200 animate-pulse" />

                <div className="h-10 w-3/4 rounded bg-gray-200 animate-pulse" />

                <div className="h-5 w-1/4 rounded bg-gray-200 animate-pulse" />

                <div className="h-9 w-1/4 rounded bg-gray-200 animate-pulse" />

                <div className="h-8 w-28 rounded-full bg-gray-200 animate-pulse" />

                <div className="space-y-2 border-t border-gray-200 pt-6">
                  <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
                  <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
                  <div className="h-4 w-2/3 rounded bg-gray-200 animate-pulse" />
                </div>

                <div className="h-12 w-40 rounded-xl bg-gray-200 animate-pulse" />

                <div className="h-16 w-full rounded-xl bg-gray-200 animate-pulse" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="h-14 rounded-xl bg-gray-200 animate-pulse" />
                  <div className="h-14 rounded-xl bg-gray-200 animate-pulse" />
                  <div className="col-span-full h-14 rounded-xl bg-gray-200 animate-pulse" />
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-gray-200 pt-6 md:grid-cols-3">
                  <div className="h-12 rounded bg-gray-200 animate-pulse" />
                  <div className="h-12 rounded bg-gray-200 animate-pulse" />
                  <div className="h-12 rounded bg-gray-200 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  useEffect(() => {
    async function fetchProductInfo() {
      const response = await getSpecificProduct(id);

      if (response.success) {
        setProduct(response.data.data);
      }
      if (!response.success) {
        return;
      }
    }

    fetchProductInfo();
  }, [id]);

  const { cartStatus } = cartActions;
  const dispatch = useDispatch();
  const [isAdded, setIsAdded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isError, setIsError] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    if (product) {
      setWishlist(
        data.data.some((item) =>
          typeof item === "string" ? item === product._id : item._id === product._id
        ),
      );
    }
  }, [product?._id, data.data]);

  async function handleAddToCart(id: string) {
    setIsAdding(true);

    const response = await addToCart(id);

    if (response.status === "fail") {
      toast.error(`${response.message}`);

      setIsAdding(false);
      setIsError(true);

      setTimeout(() => {
        setIsError(false);
      }, 1500);
      return;
    }

    setIsAdding(false);
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 1500);

    if (quantityCounter > 1) {
      const response = await updateCart(id, quantityCounter);
      setQuantityCounter(1);
      if (response.status === "fail") {
        return;
      }
      dispatch(cartStatus(response));
      return;
    }

    dispatch(cartStatus(response));
  }

  if (!product) {
    return loading;
  }

  const {
    images,
    _id,
    brand,
    category,
    description,
    price,
    quantity,
    ratingsAverage,
    ratingsQuantity,
    priceAfterDiscount,
    imageCover,
    title,
  } = product;

  async function likeProduct() {
    const response = await addToWishList(_id);

    if (response.status === "success") {
      dispatch(withStatus(response));
    }
  }

  async function unLikeProduct() {
    const response = await removeFromWishList(_id);
    if (response.status === "success") {
      dispatch(withStatus(response));
    }
  }

  return (
    <>
      <section className="py-2">
        <div className="container">
          <div className="top-navigator min-w-0">
            <ul className="flex items-center gap-1 overflow-x-auto whitespace-nowrap pb-1 text-gray-500">
              <li className="shrink-0">
                <Link
                  className="flex gap-1 items-center font-medium text-sm capitalize"
                  href={"/"}
                >
                  <IconHome size={18} /> Home
                </Link>
              </li>
              <li className="shrink-0">
                <IconChevronRight size={18} />
              </li>
              <li className="shrink-0 text-sm font-medium capitalize">
                {category.name}
              </li>
              <li className="shrink-0">
                <IconChevronRight size={18} />
              </li>
              <li className="max-w-[50vw] truncate text-sm font-medium capitalize text-violet-950 sm:max-w-md">
                {title}
              </li>
            </ul>
          </div>
          <div className="product mt-6 grid grid-cols-1 gap-5 sm:mt-8 lg:mt-10 lg:grid-cols-12 lg:gap-8">
            <div className="product-images h-fit lg:col-span-4 md:sticky md:top-10">
              <ProductGallery
                imageCover={imageCover}
                productImages={images}
                alt={title}
              />
            </div>
            <div className="product-details lg:col-span-8">
              <div className="inner rounded-xl border-2 border-gray-200 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="category max-w-full truncate rounded-full bg-violet-100 px-3 py-1.5 text-xs font-medium capitalize text-violet-500">
                    {category.name}
                  </div>
                  <div className="category max-w-full truncate rounded-full bg-gray-200 px-3 py-1.5 text-xs font-medium capitalize text-gray-600">
                    {brand.name}
                  </div>
                </div>
                <h2 className="mt-4 wrap-break-word text-2xl font-bold sm:text-3xl">
                  {title}
                </h2>
                <div className="rating mt-3 flex flex-wrap items-center gap-2">
                  <div className="flex shrink-0 gap-0.5 text-amber-400">
                    {Array.from({
                      length: handleRating(ratingsAverage).full,
                    }).map((_, index) => (
                      <IconStarFilled key={index} size={16} />
                    ))}
                    {handleRating(ratingsAverage).half && (
                      <IconStarHalfFilled size={16} />
                    )}
                    {Array.from({
                      length: handleRating(ratingsAverage).empty,
                    }).map((_, index) => (
                      <IconStar key={index} size={16} />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-violet-500">
                    {ratingsAverage}({ratingsQuantity})
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <div className="price text-2xl font-bold sm:text-3xl">
                    {(priceAfterDiscount || price).toLocaleString()} EGP
                  </div>
                  {priceAfterDiscount && (
                    <span className="text-lg font-normal text-gray-500 line-through sm:text-xl">
                      {price.toLocaleString()} EGP
                    </span>
                  )}
                  {priceAfterDiscount && (
                    <div className="w-fit rounded-full bg-red-700 px-3 py-1.5 text-xs text-white">
                      Save {-calcSale(price, priceAfterDiscount)}%
                    </div>
                  )}
                </div>
                {quantity > 0 ? (
                  <div className="stock mt-5 flex w-fit items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium capitalize text-green-400 sm:mt-6">
                    <div className="size-2 bg-green-400 rounded-full"></div> in
                    stock
                  </div>
                ) : (
                  <div className="stock mt-5 flex w-fit items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium capitalize text-red-400 sm:mt-6">
                    <div className="size-2 bg-red-400 rounded-full"></div> out
                    of stock
                  </div>
                )}
                <div className="description pt-5 mt-6 border-t border-gray-200">
                  <p className="wrap-break-word font-medium text-gray-600">
                    {description}
                  </p>
                </div>
                <div className="quantity mt-5 space-y-2 sm:mt-6">
                  <h4 className="font-medium text-sm">Quantity</h4>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl overflow-hidden w-fit">
                      <button
                        onClick={() => {
                          setQuantityCounter((prev) =>
                            prev > 1 ? prev - 1 : 1,
                          );
                        }}
                        className="py-1.5 px-4 text-3xl text-gray-500 hover:bg-gray-200 hover:text-violet-500 cursor-pointer transition-colors duration-200"
                      >
                        -
                      </button>
                      <span className="px-4 w-10 font-medium">
                        {quantityCounter}
                      </span>
                      <button
                        onClick={() => {
                          setQuantityCounter((prev) =>
                            prev < quantity ? prev + 1 : quantity,
                          );
                        }}
                        className="py-1.5 px-4 text-3xl text-gray-500 hover:bg-gray-200 hover:text-violet-500 cursor-pointer transition-colors duration-200"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-medium text-gray-500">
                      {quantity} avilable
                    </span>
                  </div>
                </div>
                <div className="total-price mt-5 flex items-center justify-between gap-3 rounded-xl bg-gray-100 p-4 sm:mt-6">
                  <h4 className="font-medium">Total Price:</h4>
                  <h4 className="wrap-break-word text-right text-xl font-bold text-violet-500 sm:text-2xl">
                    {(priceAfterDiscount || price) * quantityCounter} EGP
                  </h4>
                </div>
                <div className="actions mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2">
                  <button
                    onClick={() => handleAddToCart(_id)}
                    disabled={isAdding || isAdded}
                    className={`flex min-w-0 items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-medium text-white shadow-md shadow-violet-200 ${isError ? "bg-red-500" : isAdded ? "bg-emerald-500" : "bg-violet-500"} cursor-pointer disabled:cursor-not-allowed sm:px-6`}
                  >
                    {isAdding ? (
                      <IconLoader className="animate-spin" />
                    ) : isAdded ? (
                      <IconCheckFilled />
                    ) : isError ? (
                      <IconXFilled />
                    ) : (
                      <IconShoppingCart />
                    )}
                    Add To Cart
                  </button>
                  <button className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-violet-950 px-4 py-3.5 font-medium text-white sm:px-6">
                    <IconBoltFilled />
                    Buy Now
                  </button>
                  <div className="col-span-full flex gap-2">
                    <button
                      onClick={() => {
                        if (!wishlist) {
                          likeProduct();
                        } else {
                          unLikeProduct();
                        }
                        setWishlist(!wishlist);
                      }}
                      className={`flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border-2 px-3 py-3.5 font-medium transition-colors duration-200 sm:px-6 ${wishlist ? "bg-red-100 border-red-200 text-red-700 hover:border-red-500" : "bg-transparent border-gray-200 hover:border-violet-500 hover:text-violet-500"} cursor-pointer`}
                    >
                      <IconHeart
                        className={`${wishlist ? "text-red-700 fill-current" : ""}`}
                      />
                      Add To Wishlist
                    </button>
                    <button
                      aria-label="Share product"
                      className="flex shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-gray-200 px-4 py-3.5 sm:px-6"
                    >
                      <IconShare />
                    </button>
                  </div>
                </div>
                <div className="prons mt-5 grid grid-cols-1 gap-3 border-t border-gray-200 pt-5 sm:mt-6 sm:grid-cols-2 sm:pt-6 xl:grid-cols-3">
                  <div className="meza">
                    <div className="flex items-center gap-4">
                      <div className="icon size-10 rounded-full flex justify-center items-center bg-violet-300 text-violet-700">
                        <IconTruckFilled size={18} />
                      </div>
                      <div>
                        <h6 className="text-sm font-semibold">Free Shipping</h6>
                        <span className="text-xs font-medium">
                          Orders over $50
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="meza">
                    <div className="flex items-center gap-4">
                      <div className="icon size-10 rounded-full flex justify-center items-center bg-violet-300 text-violet-700">
                        <IconShieldHalfFilled size={18} />
                      </div>
                      <div className="*:m-0">
                        <h6 className="text-sm font-semibold">
                          Secure Payment
                        </h6>
                        <span className="text-xs font-medium">
                          100% Protected
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="meza">
                    <div className="flex items-center gap-4">
                      <div className="icon size-10 rounded-full flex justify-center items-center bg-violet-300 text-violet-700">
                        <IconRotate size={18} />
                      </div>
                      <div className="*:m-0">
                        <h6 className="text-sm font-semibold">
                          30 Days Returns
                        </h6>
                        <span className="text-xs font-medium">Money back</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProductTabs product={product} />
      <ProductSuggestions product={product} />
    </>
  );
}
