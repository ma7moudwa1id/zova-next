import WishListScreen from "@/features/wishlist/screens/WishListScreen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Wishlist | Zova Store",
  description:
    "View your wishlist at Zova Store and keep track of products you would like to shop.",
};

export default function Page() {
  return <WishListScreen />;
}
