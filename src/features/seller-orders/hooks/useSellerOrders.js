import { useQuery } from "@tanstack/react-query";
import { getSellerOrders } from "../api/sellerOrders.api";

export const SELLER_ORDERS_QUERY_KEY = "seller-orders";

export function useSellerOrders({ page = 1, limit = 10, status } = {}) {
  return useQuery({
    queryKey: [
      SELLER_ORDERS_QUERY_KEY,
      { page, limit, status: status || "ALL" },
    ],
    queryFn: async () => {
      const response = await getSellerOrders({ page, limit, status });
      return {
        orders: Array.isArray(response.data) ? response.data : [],
        meta: response.meta || { page, limit, total: 0, totalPages: 1 },
      };
    },
    staleTime: 20000,
  });
}
