import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { markAllNotificationsAsRead } from "../api/notifications.api";
import { NOTIFICATIONS_QUERY_KEY } from "./useNotifications";

export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await markAllNotificationsAsRead();
      return response.data;
    },
    onSuccess: () => {
      queryClient.setQueriesData(
        { queryKey: [NOTIFICATIONS_QUERY_KEY] },
        (oldData) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            notifications: oldData.notifications.map((item) => ({
              ...item,
              isRead: true,
            })),
            meta: {
              ...oldData.meta,
              unreadCount: 0,
            },
          };
        },
      );
      queryClient.invalidateQueries({ queryKey: [NOTIFICATIONS_QUERY_KEY] });
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ||
        "Gagal menandai semua notifikasi sebagai dibaca.";
      toast.error(message);
    },
  });
}
