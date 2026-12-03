import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "../api/notifications.api";

export const NOTIFICATIONS_QUERY_KEY = "notifications";

export function useNotifications({ page = 1, limit = 10, enabled = true } = {}) {
  return useQuery({
    queryKey: [NOTIFICATIONS_QUERY_KEY, { page, limit }],
    queryFn: async () => {
      const response = await getNotifications({ page, limit });
      const notifications = Array.isArray(response.data) ? response.data : [];
      const meta = response.meta || {
        page,
        limit,
        total: notifications.length,
        totalPages: 1,
        unreadCount: notifications.filter((item) => !item.isRead).length,
      };
      return { notifications, meta };
    },
    enabled,
    staleTime: 15000,
    refetchInterval: enabled ? 30000 : false,
    refetchOnWindowFocus: enabled,
  });
}
