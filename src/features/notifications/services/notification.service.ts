import { apiRequest } from "@/lib/axios";
import type { AppNotification, NotificationListParams } from "../types";

const BASE = "/notifications";

export const notificationService = {
  list(params: NotificationListParams = {}): Promise<AppNotification[]> {
    return apiRequest<AppNotification[]>({
      url: BASE,
      method: "GET",
      params,
    });
  },

  markRead(notificationId: string): Promise<AppNotification> {
    return apiRequest<AppNotification>({
      url: `${BASE}/${encodeURIComponent(notificationId)}/read`,
      method: "PATCH",
    });
  },

  markAllRead(): Promise<void> {
    return apiRequest<void>({
      url: `${BASE}/read-all`,
      method: "PATCH",
    });
  },
};
