import CartScreen from "@/features/cart/screens/CartScreen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart | Zova Store",
  description:
    "Review your shopping cart at Zova Store. Manage your selected products, update quantities, and get ready to complete your purchase with ease.",
};
export default function CartPage() {
  return (
    <>
      <CartScreen />
    </>
  );
}
