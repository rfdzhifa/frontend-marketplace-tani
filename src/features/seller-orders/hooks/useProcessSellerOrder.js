import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { processSellerOrder } from "../api/sellerOrders.api";
import { SELLER_ORDERS_QUERY_KEY } from "./useSellerOrders";
import { SELLER_ORDER_DETAIL_QUERY_KEY } from "./useSellerOrderDetail";

export function useProcessSellerOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderId) => {
      const response = await processSellerOrder(orderId);
      return response.data;
    },
    onSuccess: (updatedOrder, orderId) => {
      queryClient.setQueryData(
        [SELLER_ORDER_DETAIL_QUERY_KEY, String(orderId)],
        updatedOrder,
      );
      queryClient.invalidateQueries({ queryKey: [SELLER_ORDERS_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [SELLER_ORDER_DETAIL_QUERY_KEY, String(orderId)],
      });
      toast.success("Pesanan berhasil diproses.");
    },
    onError: (error) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Gagal memproses pesanan.";
      toast.error(msg);
    },
  });
}
