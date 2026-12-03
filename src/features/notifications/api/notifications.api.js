import { httpClient } from "../../../services/httpClient";

/**
 * Fetch paginated notifications for the authenticated user
 * @param {Object} [params]
 * @param {number} [params.page=1]
 * @param {number} [params.limit=10]
 * @returns {Promise<{ success: boolean, message: string, data: Array, meta: Object }>}
 */
export async function getNotifications({ page = 1, limit = 10 } = {}) {
  const response = await httpClient.get("/notifications", {
    params: { page, limit },
  });
  return response.data;
}

/**
 * Mark a single notification as read
 * @param {number|string} notificationId
 * @returns {Promise<{ success: boolean, message: string, data: Object }>}
 */
export async function markNotificationAsRead(notificationId) {
  const response = await httpClient.patch(
    `/notifications/${notificationId}/read`,
  );
  return response.data;
}

/**
 * Mark all notifications for the authenticated user as read
 * @returns {Promise<{ success: boolean, message: string, data: { updatedCount: number } }>}
 */
export async function markAllNotificationsAsRead() {
  const response = await httpClient.patch("/notifications/read-all");
  return response.data;
}
