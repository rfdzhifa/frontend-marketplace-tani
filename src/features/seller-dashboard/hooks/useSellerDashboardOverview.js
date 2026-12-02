import { useQuery } from "@tanstack/react-query";
import { getSellerDashboardOverview } from "../api/sellerDashboard.api";

export const SELLER_DASHBOARD_OVERVIEW_QUERY_KEY = "seller-dashboard-overview";

export function useSellerDashboardOverview() {
  return useQuery({
    queryKey: [SELLER_DASHBOARD_OVERVIEW_QUERY_KEY],
    queryFn: async () => {
      const response = await getSellerDashboardOverview();
      return response.data;
    },
    staleTime: 30000,
  });
}
