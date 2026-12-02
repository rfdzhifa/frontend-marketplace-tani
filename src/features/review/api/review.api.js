import { httpClient } from "../../../services/httpClient";

/**
 * Submit a product review for a completed order item
 * @param {Object} payload
 * @param {number} payload.orderItemId
 * @param {number} payload.rating
 * @param {string} payload.komentar
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function submitReview({ orderItemId, rating, komentar }) {
  const response = await httpClient.post("/reviews", {
    orderItemId,
    rating,
    komentar,
  });
  return response.data;
}

/**
 * Fetch public reviews for a product
 * @param {number|string} productId
 * @param {Object} [params]
 * @param {number} [params.page=1]
 * @param {number} [params.limit=10]
 * @returns {Promise<{ success: boolean, message: string, data: Array, meta: Object }>}
 */
export async function getProductReviews(productId, { page = 1, limit = 10 } = {}) {
  const response = await httpClient.get(`/products/${productId}/reviews`, {
    params: { page, limit },
  });
  return response.data;
}

/**
 * Fetch reviews for the authenticated seller's products
 * @param {Object} [params]
 * @param {number} [params.page=1]
 * @param {number} [params.limit=10]
 * @returns {Promise<{ success: boolean, message: string, data: Object, meta: Object }>}
 */
export async function getSellerReviews({ page = 1, limit = 10 } = {}) {
  const response = await httpClient.get("/seller/reviews", {
    params: { page, limit },
  });
  return response.data;
}
