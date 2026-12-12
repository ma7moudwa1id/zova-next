import CheckoutScreen from "@/features/checkout/screens/CheckoutScreen";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Checkout | Zova Store",
  description:
    "Complete your purchase at Zova Store. Review your order, enter your shipping details, and securely place your order for a smooth shopping experience.",
};
export default function page() {
  return (
    <CheckoutScreen/>
  )
}
