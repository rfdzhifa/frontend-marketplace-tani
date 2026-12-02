import { httpClient } from "../../../services/httpClient";

/**
 * Fetch seller dashboard overview metrics
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function getSellerDashboardOverview() {
  const response = await httpClient.get("/seller/dashboard/overview");
  return response.data;
}
