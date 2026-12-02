import { httpClient } from "../../../services/httpClient";

/**
 * Fetch seller's incoming orders with optional status filter and pagination
 * @param {Object} [params]
 * @param {number} [params.page=1]
 * @param {number} [params.limit=10]
 * @param {string} [params.status]
 * @returns {Promise<{ success: boolean, message: string, data: Array, meta: Object }>}
 */
export async function getSellerOrders({ page = 1, limit = 10, status } = {}) {
  const params = {
    page,
    limit,
    ...(status ? { status } : {}),
  };
  const response = await httpClient.get("/seller/orders", { params });
  return response.data;
}

/**
 * Fetch seller order detail by ID
 * @param {number|string} orderId
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function getSellerOrderDetail(orderId) {
  const response = await httpClient.get(`/seller/orders/${orderId}`);
  return response.data;
}

/**
 * Transition seller order from DIBAYAR to DIPROSES
 * @param {number|string} orderId
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function processSellerOrder(orderId) {
  const response = await httpClient.patch(`/seller/orders/${orderId}/process`);
  return response.data;
}

/**
 * Transition seller order from DIPROSES to DIKIRIM
 * @param {number|string} orderId
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function shipSellerOrder(orderId) {
  const response = await httpClient.patch(`/seller/orders/${orderId}/ship`);
  return response.data;
}
