import { IconBox } from "@tabler/icons-react";
import { Order } from "../types/OrderTypes";
import OrderCard from "./OrderCard";
import { LoaderCircle } from "lucide-react";

export default function AllOrders({
  allOrders,
  isloading,
}: {
  allOrders: Order[] | null;
  isloading: boolean;
}) {
  return (
    <div className="space-y-4">
      {allOrders &&
        allOrders.map((order) => <OrderCard key={order._id} order={order} />)}
      {isloading && (
        <div className="flex min-h-50 items-center justify-center gap-3 text-violet-600">
          <LoaderCircle size={28} className="animate-spin" />
          <span className="text-sm font-medium">Loading wishlist...</span>
        </div>
      )}
      {(!allOrders || allOrders.length === 0) && !isloading && (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50/50 px-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-violet-100 text-violet-600">
            <IconBox size={32} stroke={1.7} />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-gray-800">
              No Orders Yet
            </h3>
            <p className="max-w-sm text-sm text-gray-500">
              You haven't placed any orders yet. Start shopping and your orders
              will appear here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
