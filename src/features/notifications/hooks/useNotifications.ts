import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { notificationService } from "../services/notification.service";
import type { NotificationListParams } from "../types";
import type { QueryToggle } from "../../../types/api.types";

export function useNotifications(
  params: NotificationListParams = {},
  options: QueryToggle = {},
) {
  return useQuery({
    queryKey: [...queryKeys.notifications.list(), params] as const,
    queryFn: () => notificationService.list(params),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (notificationId: string) =>
      notificationService.markRead(notificationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.all,
      });
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationService.markAllRead(),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.all,
      });
    },
    onError: (error) => toast.showApiError(error),
  });
}
