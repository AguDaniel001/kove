import type { ISODateString, ID } from "../../../types/common.types";

/**
 * In-app notifications.
 */

export type NotificationCategory =
  | "commission"
  | "application"
  | "payout"
  | "product"
  | "security"
  | "system";

export interface AppNotification {
  id: ID;
  title: string;
  detail: string;
  body: string;
  category: NotificationCategory;
  unread: boolean;
  actionLabel?: string;
  actionUrl?: string;
  createdAt: ISODateString;
}

export interface NotificationListParams {
  unreadOnly?: boolean;
  category?: NotificationCategory;
}
