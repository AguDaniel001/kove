export type ViewMode =
  | 'landing'
  | 'signup'
  | 'login'
  | 'marketplace'
  | 'product-detail'
  | 'creator-studio'
  | 'affiliate-dashboard'
  | 'checkout'
  | 'library'
  | 'notifications'
  | 'settings'
  | 'profile-settings'
  | 'ui-demo';

export type UserRole = 'creator' | 'affiliate' | 'buyer';
export type CreatorPlanType = 'free' | 'pro';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  avatar?: string;
  token: string;
  /** Public profile fields shown to other KOVE users. */
  username?: string;
  bio?: string;
  location?: string;
  website?: string;
}

export type ProductCategory =
  | 'All'
  | 'Online Courses / Video & Film'
  | 'Music & Audio'
  | 'eBooks'
  | 'Templates'
  | 'Software'
  | 'Design'
  | 'Marketing';

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  subCategory: string;
  format: 'eBook' | 'Course' | 'Music' | 'Templates' | 'Software' | 'Event Ticket';
  price: number; // in NGN (₦)
  commissionRate: number; // percentage e.g. 20
  rating: number;
  reviewCount: number;
  creatorName: string;
  creatorHandle: string;
  creatorAvatar: string;
  coverImage: string;
  galleryImages: string[];
  description: string;
  features: string[];
  requirements: string[];
  videoUrl?: string;
  audioUrl?: string;
  marketingAssets: {
    title: string;
    type: 'Trailer' | 'Banner' | 'Poster' | 'Audio' | 'Swipe File';
    size: string;
    downloadUrl: string;
  }[];
  salesCount: number;
  totalAffiliates: number;
  instantDownload: boolean;
  publishedDate: string;
  status?: 'published' | 'in_review';
  termsAndConditions?: string;
  allowedChannels?: string[];
}

export interface AffiliateApplication {
  id: string;
  productId: string;
  productTitle: string;
  applicantName: string;
  applicantHandle: string;
  applicantAvatar: string;
  applicantBio: string;
  socialLinks: {
    platform: 'Twitter' | 'Instagram' | 'TikTok' | 'YouTube';
    url: string;
  }[];
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  commissionRate: number;
  clicks: number;
  conversions: number;
  earnings: number;
  uniqueRefCode: string;
  rejectionReason?: string;
  specialPromotionLink?: string;
}

export interface CreatorMetric {
  totalSales: number;
  totalEarnings: number;
  activeProducts: number;
  pendingApplications: number;
  salesHistory: { date: string; amount: number; sales: number }[];
}

export interface AffiliateMetric {
  availableBalance: number;
  pendingBalance: number;
  totalClicks: number;
  conversions: number;
  conversionRate: number;
  earningsHistory: { date: string; earnings: number; clicks: number }[];
}

export interface LibraryItem {
  id: string;
  productId: string;
  title: string;
  format: 'eBook' | 'Course' | 'Music' | 'Templates' | 'Software' | 'Event Ticket';
  coverImage: string;
  purchasedDate: string;
  downloadUrl: string;
  fileSize: string;
  videoUrl?: string;
  audioUrl?: string;
  totalPages?: number;
  contentSnippet?: string;
  lessons?: { title: string; duration: string; videoUrl?: string; completed?: boolean }[];
  tracks?: { title: string; duration: string; audioUrl?: string }[];
}

export interface RecentActivityItem {
  id: string;
  type: 'application' | 'sale' | 'publish' | 'payout';
  title: string;
  timestamp: string;
  amount?: string;
  detail: string;
}

export interface AffiliateProfile {
  id: string;
  name: string;
  username: string; // e.g. @chidi_growth
  avatar: string;
  bio: string;
  niche: string;
  verified: boolean;
  totalSalesVolume: number; // in NGN
  totalConversions: number;
  conversionRate: number; // percentage
  audienceReach: string;
  storefrontTitle: string;
  storefrontTagline: string;
  curatedProductIds: string[];
  bannerUrl?: string;
  rating: number;
  reviewCount: number;
}

export interface AffiliateInvitation {
  id: string;
  creatorId: string;
  creatorName: string;
  affiliateId: string;
  affiliateUsername: string;
  productId: string;
  productTitle: string;
  offeredCommissionRate: number;
  message?: string;
  status: 'pending' | 'accepted' | 'declined';
  sentDate: string;
}

export type NotificationCategory =
  | 'commission'
  | 'application'
  | 'payout'
  | 'product'
  | 'security'
  | 'system';

/** UI-facing notification shape (display time, not raw ISO). */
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

