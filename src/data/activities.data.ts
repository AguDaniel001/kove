import type { RecentActivityItem } from "../types";

export const RECENT_CREATOR_ACTIVITIES: RecentActivityItem[] = [
  {
    id: 'act-1',
    type: 'publish',
    title: 'Product submitted for review',
    timestamp: '2 hours ago',
    detail: 'Minimal SaaS UI Design System is awaiting KOVE approval'
  },
  {
    id: 'act-2',
    type: 'publish',
    title: 'Product published',
    timestamp: '5 hours ago',
    detail: 'The Content Creator Toolkit went live on marketplace'
  },
  {
    id: 'act-3',
    type: 'sale',
    title: 'Sale recorded',
    timestamp: '1 day ago',
    amount: '₦12,000',
    detail: 'Order #KOVE-8429 attributed to @TayoPromotes'
  },
  {
    id: 'act-4',
    type: 'payout',
    title: 'Payout requested',
    timestamp: '2 days ago',
    amount: '₦145,000',
    detail: 'Direct transfer queued for GTBank •••• 1234'
  }
];
