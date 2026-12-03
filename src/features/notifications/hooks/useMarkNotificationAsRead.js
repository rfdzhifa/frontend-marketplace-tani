import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { markNotificationAsRead } from "../api/notifications.api";
import { NOTIFICATIONS_QUERY_KEY } from "./useNotifications";

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (notificationId) => {
      const response = await markNotificationAsRead(notificationId);
      return response.data;
    },
    onSuccess: (updatedNotification, notificationId) => {
      queryClient.setQueriesData(
        { queryKey: [NOTIFICATIONS_QUERY_KEY] },
        (oldData) => {
          if (!oldData) return oldData;
          let wasUnread = false;
          const notifications = oldData.notifications.map((item) => {
            if (item.id === notificationId) {
              wasUnread = !item.isRead;
              return updatedNotification || { ...item, isRead: true };
            }
            return item;
          });
          const currentUnread = oldData.meta?.unreadCount ?? 0;
          return {
            ...oldData,
            notifications,
            meta: {
              ...oldData.meta,
              unreadCount: wasUnread
                ? Math.max(0, currentUnread - 1)
                : currentUnread,
            },
          };
        },
      );
      queryClient.invalidateQueries({ queryKey: [NOTIFICATIONS_QUERY_KEY] });
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ||
        "Gagal menandai notifikasi sebagai dibaca.";
      toast.error(message);
    },
  });
}
