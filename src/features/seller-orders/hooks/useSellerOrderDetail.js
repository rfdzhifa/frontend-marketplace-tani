import { useQuery } from "@tanstack/react-query";
import { getSellerOrderDetail } from "../api/sellerOrders.api";

export const SELLER_ORDER_DETAIL_QUERY_KEY = "seller-order-detail";

export function useSellerOrderDetail(orderId) {
  return useQuery({
    queryKey: [SELLER_ORDER_DETAIL_QUERY_KEY, String(orderId)],
    queryFn: async () => {
      const response = await getSellerOrderDetail(orderId);
      return response.data;
    },
    enabled: Boolean(orderId),
    retry: (failureCount, error) => {
      if (error?.response?.status === 404) {
        return false;
      }
      return failureCount < 2;
    },
  });
}
