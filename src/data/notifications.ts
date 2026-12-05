export type NotificationCategory =
  | "commission"
  | "application"
  | "payout"
  | "product"
  | "security"
  | "system";

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  body: string;
  time: string;
  category: NotificationCategory;
  unread: boolean;
  actionLabel?: string;
}

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-commission-8429",
    title: "₦2,400 Affiliate Commission Credited",
    detail: "Order #KOVE-8429 via your referral link",
    body: "Your commission for order #KOVE-8429 has been cleared and added to your available balance. The buyer completed checkout through your affiliate tracking link.",
    time: "10 mins ago",
    category: "commission",
    unread: true,
    actionLabel: "View payout history",
  },
  {
    id: "notif-application-approved",
    title: "Application Approved 🎉",
    detail:
      "Tayo Studios approved your campaign link for The Content Creator Toolkit",
    body: "Your promotion application was approved. Your unique tracking link is now active and ready to share with your audience.",
    time: "2 hours ago",
    category: "application",
    unread: true,
    actionLabel: "Open tracking links",
  },
  {
    id: "notif-payout-settled",
    title: "Withdrawal Settled",
    detail: "₦18,000 was paid to GTBank •••• 1234",
    body: "Your withdrawal has been settled through instant NIP transfer. The ₦10 tariff fee was deducted at transfer time.",
    time: "Yesterday",
    category: "payout",
    unread: false,
    actionLabel: "Review payout",
  },
  {
    id: "notif-new-product",
    title: "New Product Published",
    detail: "KROW Cinema Lab published a new film masterclass",
    body: "A new product is now available in the marketplace and is open for affiliate applications. Review the commission rate and marketing assets.",
    time: "Yesterday",
    category: "product",
    unread: false,
    actionLabel: "View product",
  },
  {
    id: "notif-security",
    title: "New Device Signed In",
    detail: "A verified OTP session was started in Lagos, Nigeria",
    body: "A new browser session accessed your KOVE account. If this was you, no action is needed. Otherwise, sign out and update your security settings.",
    time: "2 days ago",
    category: "security",
    unread: true,
    actionLabel: "Review security",
  },
  {
    id: "notif-digest",
    title: "Weekly Performance Digest",
    detail: "Your links generated 42 clicks and 6 conversions this week",
    body: "Your weekly performance summary is ready. Clicks increased by 18% and conversion value is up compared with last week.",
    time: "3 days ago",
    category: "system",
    unread: false,
    actionLabel: "View analytics",
  },
];

export const NOTIFICATION_PREVIEW = INITIAL_NOTIFICATIONS.slice(0, 2);
