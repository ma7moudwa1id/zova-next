import OrdersScreen from "@/features/orders/screens/OrdersScreen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders | Zova Store",
  description:
    "View your orders at Zova Store and keep track of your shopping history.",
};

export default function OrdersPage() {
  return <OrdersScreen />;
}
