import type { AuthSession, AuthUser } from "../features/auth/types";
import type { KycDraft, KycStatusResponse } from "../features/kyc/types";
import type {
  PayoutAccount,
  PayoutBalance,
  PayoutRecord,
} from "../features/payouts/types";
import type { Product, TicketType } from "../features/products/types";
import type {
  AffiliateApplication,
  AffiliateInvitation,
  AffiliateProfile,
  Campaign,
  Commission,
} from "../features/affiliate/types";
import type { ReferralLink } from "../features/tracking/types";
import type { LibraryItem, Purchase } from "../features/checkout/types";
import type { AppNotification } from "../features/notifications/types";
import type { CreatorPlan } from "../features/creator/types";
import type { UserPreferences } from "../features/users/types";

/**
 * In-memory mock database. State lives for the lifetime of the browser
 * session; mutations from the app update these collections so created records
 * survive navigation and refetches.
 */

export interface MockUser extends AuthUser {
  password: string;
}

export interface MockDb {
  users: MockUser[];
  tokens: Map<string, string>;
  otpCodes: Map<string, string>;
  preferences: Map<string, UserPreferences>;
  kycStatus: Map<string, KycStatusResponse>;
  kycDrafts: Map<string, KycDraft>;
  products: Product[];
  tickets: TicketType[];
  campaigns: Campaign[];
  applications: AffiliateApplication[];
  invitations: AffiliateInvitation[];
  commissions: Commission[];
  links: ReferralLink[];
  library: LibraryItem[];
  purchases: Purchase[];
  notifications: AppNotification[];
  payoutAccounts: PayoutAccount[];
  payoutHistory: PayoutRecord[];
  balance: PayoutBalance;
  affiliateProfile: AffiliateProfile;
  creatorPlan: CreatorPlan;
}

const creators: MockUser[] = [
  {
    id: "u-creator",
    name: "Tayo Adeyemi",
    email: "creator@kove.test",
    phone: "+2348031234567",
    role: "creator",
    isVerified: true,
    avatar: "/images/photo-1472099645785-5658abf4ff4e-w150.jpg",
    username: "tayostudios",
    bio: "Filmmaker and educator helping creators ship better content.",
    location: "Lagos, Nigeria",
    website: "https://tayostudios.example",
    createdAt: "2025-01-12T09:00:00.000Z",
    password: "password",
  },
  {
    id: "u-tayo",
    name: "Tayo Marvel",
    email: "tayo@kove.network",
    phone: "+2348030000000",
    role: "creator",
    isVerified: true,
    avatar: "/images/photo-1534528741775-53994a69daeb-w150.jpg",
    username: "tayomarvel",
    bio: "Creator building in public on KOVE.",
    location: "Lagos, Nigeria",
    createdAt: "2025-04-02T10:00:00.000Z",
    password: "password123",
  },
];

const affiliates: MockUser[] = [
  {
    id: "u-affiliate",
    name: "Chidi Okeke",
    email: "affiliate@kove.test",
    phone: "+2348039876543",
    role: "affiliate",
    isVerified: true,
    avatar: "/images/photo-1500648767791-00dcc994a43e-w150.jpg",
    username: "chidi_growth",
    bio: "Growth marketer sharing tools that help creators earn more.",
    location: "Abuja, Nigeria",
    createdAt: "2025-02-03T11:30:00.000Z",
    password: "password",
  },
];

const buyers: MockUser[] = [
  {
    id: "u-buyer",
    name: "John Doe",
    email: "buyer@kove.test",
    phone: "+2348035550000",
    role: "buyer",
    isVerified: true,
    avatar: "/images/photo-1507003211169-0a1dd7228f2d-w150.jpg",
    username: "johndoe",
    createdAt: "2025-03-21T08:15:00.000Z",
    password: "password",
  },
];

const MOCK_USERS_KEY = "kove:mock-users";

function readStoredUsers(): MockUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MOCK_USERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as MockUser[]).filter(
      (user) =>
        typeof user?.id === "string" &&
        typeof user?.email === "string" &&
        typeof user?.password === "string",
    );
  } catch {
    return [];
  }
}

/** Keep accounts created in mock mode available after a page reload. */
export function rememberRegisteredUser(user: MockUser): void {
  try {
    const stored = readStoredUsers().filter(
      (entry) => entry.id !== user.id && entry.email !== user.email,
    );
    stored.push(user);
    window.localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(stored));
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

const products: Product[] = [
  {
    id: "p-1",
    title: "The Content Creator Toolkit",
    slug: "content-creator-toolkit",
    description:
      "A complete template pack for planning, shooting and publishing consistent content across platforms.",
    category: "Templates",
    subCategory: "Marketing",
    format: "Templates",
    price: 45000,
    currency: "NGN",
    commissionRate: 25,
    status: "published",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    creatorAvatar: "/images/photo-1472099645785-5658abf4ff4e-w150.jpg",
    coverImage: "/images/photo-1499750310107-5fef28a66643-w800.jpg",
    galleryImages: [],
    features: ["40+ Notion templates", "Content calendar", "Hook swipe file"],
    requirements: ["A free Notion account"],
    instantDownload: true,
    totalAffiliates: 128,
    salesCount: 842,
    rating: 4.8,
    reviewCount: 96,
    publishedAt: "2025-10-01T10:00:00.000Z",
    createdAt: "2025-09-20T10:00:00.000Z",
    updatedAt: "2025-10-01T10:00:00.000Z",
  },
  {
    id: "p-2",
    title: "Steady Income: Creator Finance Playbook",
    slug: "creator-finance-playbook",
    description:
      "An eBook covering pricing, cash flow, taxes and building predictable income as a creator.",
    category: "eBooks",
    subCategory: "Personal Finance",
    format: "eBook",
    price: 18000,
    currency: "NGN",
    commissionRate: 20,
    status: "published",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    creatorAvatar: "/images/photo-1472099645785-5658abf4ff4e-w150.jpg",
    coverImage: "/images/photo-1460925895917-afdab827c52f-w1200.jpg",
    galleryImages: [],
    features: ["180-page PDF", "Budget templates", "Pricing calculator"],
    requirements: [],
    instantDownload: true,
    totalAffiliates: 64,
    salesCount: 310,
    rating: 4.6,
    reviewCount: 41,
    publishedAt: "2025-09-12T09:00:00.000Z",
    createdAt: "2025-08-30T09:00:00.000Z",
    updatedAt: "2025-09-12T09:00:00.000Z",
  },
  {
    id: "p-3",
    title: "Sound Design Masterclass",
    slug: "sound-design-masterclass",
    description:
      "Learn to design cinematic soundscapes for film and video from first principles.",
    category: "Online Courses / Video & Film",
    subCategory: "Audio",
    format: "Course",
    price: 62000,
    currency: "NGN",
    commissionRate: 30,
    status: "published",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    creatorAvatar: "/images/photo-1472099645785-5658abf4ff4e-w150.jpg",
    coverImage: "/images/photo-1511671782779-c97d3d27a1d4-w800.jpg",
    galleryImages: [],
    features: ["12 hours of video", "Project files", "Certificate"],
    requirements: ["A DAW such as Ableton or Logic"],
    instantDownload: false,
    totalAffiliates: 47,
    salesCount: 189,
    rating: 4.9,
    reviewCount: 33,
    publishedAt: "2025-11-02T12:00:00.000Z",
    createdAt: "2025-10-18T12:00:00.000Z",
    updatedAt: "2025-11-02T12:00:00.000Z",
  },
];

const tickets: TicketType[] = [
  {
    id: "t-1",
    productId: "p-3",
    name: "Live Cohort Seat",
    description: "Includes the live Q&A cohort and feedback sessions.",
    price: 90000,
    currency: "NGN",
    quantityTotal: 60,
    quantitySold: 38,
    salesStart: "2025-11-01T00:00:00.000Z",
    salesEnd: "2026-02-01T00:00:00.000Z",
    status: "active",
  },
];

const campaigns: Campaign[] = [
  {
    id: "c-1",
    productId: "p-1",
    productTitle: "The Content Creator Toolkit",
    productCover: "/images/photo-1499750310107-5fef28a66643-w800.jpg",
    description: "Earn 25% promoting the toolkit to your creator audience.",
    category: "Templates",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    commissionRate: 25,
    status: "open",
    productPrice: 45000,
    currency: "NGN",
    affiliateCount: 128,
    createdAt: "2025-10-02T10:00:00.000Z",
  },
  {
    id: "c-2",
    productId: "p-3",
    productTitle: "Sound Design Masterclass",
    productCover: "/images/photo-1511671782779-c97d3d27a1d4-w800.jpg",
    description: "High-ticket course with a 30% commission per sale.",
    category: "Online Courses / Video & Film",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    commissionRate: 30,
    status: "open",
    productPrice: 62000,
    currency: "NGN",
    affiliateCount: 47,
    createdAt: "2025-11-03T12:30:00.000Z",
  },
  {
    id: "c-3",
    productId: "p-2",
    productTitle: "Steady Income: Creator Finance Playbook",
    productCover: "/images/photo-1460925895917-afdab827c52f-w1200.jpg",
    description: "Earn 20% promoting the finance playbook to your audience.",
    category: "eBooks",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    commissionRate: 20,
    status: "open",
    productPrice: 18000,
    currency: "NGN",
    affiliateCount: 64,
    createdAt: "2025-09-13T09:00:00.000Z",
  },
];

const applications: AffiliateApplication[] = [
  {
    id: "a-1",
    campaignId: "c-1",
    productId: "p-1",
    productTitle: "The Content Creator Toolkit",
    productCover: "/images/photo-1499750310107-5fef28a66643-w800.jpg",
    affiliateId: "u-affiliate",
    applicantName: "Chidi Okeke",
    applicantHandle: "@chidi_growth",
    applicantAvatar: "/images/photo-1500648767791-00dcc994a43e-w150.jpg",
    applicantBio: "Growth marketer sharing tools that help creators earn more.",
    socialLinks: [
      { platform: "Twitter", url: "https://x.com/chidi_growth" },
    ],
    status: "approved",
    submittedAt: "2025-10-08T09:20:00.000Z",
    commissionRate: 25,
    clicks: 1420,
    conversions: 38,
    earnings: 42750,
    uniqueRefCode: "CHIDI-KOVE-25",
    specialPromotionLink: "https://kove.example/p/toolkit?ref=CHIDI-KOVE-25",
  },
  {
    id: "a-2",
    campaignId: "c-2",
    productId: "p-3",
    productTitle: "Sound Design Masterclass",
    productCover: "/images/photo-1511671782779-c97d3d27a1d4-w800.jpg",
    affiliateId: "u-affiliate",
    applicantName: "Chidi Okeke",
    applicantHandle: "@chidi_growth",
    applicantAvatar: "/images/photo-1500648767791-00dcc994a43e-w150.jpg",
    applicantBio: "Growth marketer sharing tools that help creators earn more.",
    socialLinks: [
      { platform: "YouTube", url: "https://youtube.com/@chidi_growth" },
    ],
    status: "pending",
    submittedAt: "2025-11-10T14:05:00.000Z",
    commissionRate: 30,
    clicks: 0,
    conversions: 0,
    earnings: 0,
  },
];

const invitations: AffiliateInvitation[] = [
  {
    id: "i-1",
    creatorId: "u-creator",
    creatorName: "Tayo Studios",
    creatorHandle: "@tayostudios",
    creatorAvatar: "/images/photo-1472099645785-5658abf4ff4e-w150.jpg",
    affiliateId: "u-affiliate",
    affiliateUsername: "@chidi_growth",
    productId: "p-2",
    productTitle: "Steady Income: Creator Finance Playbook",
    offeredCommissionRate: 22,
    message: "Your audience would love this one — 22% on every sale.",
    status: "pending",
    sentAt: "2025-11-18T08:45:00.000Z",
  },
];

const commissions: Commission[] = [
  {
    id: "cm-1",
    applicationId: "a-1",
    productId: "p-1",
    productTitle: "The Content Creator Toolkit",
    amount: 11250,
    currency: "NGN",
    status: "paid",
    earnedAt: "2025-11-02T10:15:00.000Z",
  },
  {
    id: "cm-2",
    applicationId: "a-1",
    productId: "p-1",
    productTitle: "The Content Creator Toolkit",
    amount: 11250,
    currency: "NGN",
    status: "pending",
    earnedAt: "2025-11-20T16:40:00.000Z",
  },
];

const links: ReferralLink[] = [
  {
    id: "l-1",
    applicationId: "a-1",
    productId: "p-1",
    productTitle: "The Content Creator Toolkit",
    productCover: "/images/photo-1499750310107-5fef28a66643-w800.jpg",
    code: "CHIDI-KOVE-25",
    url: "https://kove.example/p/toolkit?ref=CHIDI-KOVE-25",
    clicks: 1420,
    conversions: 38,
    earnings: 42750,
    isActive: true,
    createdAt: "2025-10-08T09:25:00.000Z",
  },
];

const library: LibraryItem[] = [
  {
    id: "lib-1",
    productId: "p-2",
    title: "Steady Income: Creator Finance Playbook",
    format: "eBook",
    coverImage: "/images/photo-1460925895917-afdab827c52f-w1200.jpg",
    purchasedAt: "2025-10-14T18:30:00.000Z",
    downloadUrl: "/downloads/creator-finance-playbook.pdf",
    fileSize: "8.4 MB",
    totalPages: 180,
    contentSnippet:
      "Chapter 1 — Pricing your work. The fastest way to make more is to charge for the value you already deliver.",
    progress: 42,
  },
  {
    id: "lib-2",
    productId: "p-3",
    title: "Sound Design Masterclass",
    format: "Course",
    coverImage: "/images/photo-1511671782779-c97d3d27a1d4-w800.jpg",
    purchasedAt: "2025-11-05T09:00:00.000Z",
    downloadUrl: "/downloads/sound-design-masterclass.zip",
    fileSize: "2.1 GB",
    lessons: [
      { title: "Welcome and setup", duration: "08:12", completed: true },
      { title: "Designing ambience", duration: "22:40", videoUrl: "/videos/ambience.mp4", completed: true },
      { title: "Layering textures", duration: "19:05", videoUrl: "/videos/textures.mp4", completed: false },
    ],
    progress: 66,
  },
];

const notifications: AppNotification[] = [
  {
    id: "notif-1",
    title: "₦11,250 Affiliate Commission Credited",
    detail: "Order #KOVE-8429 via your referral link",
    body: "Your commission for order #KOVE-8429 has been cleared and added to your available balance.",
    category: "commission",
    unread: true,
    actionLabel: "View payout history",
    actionUrl: "/affiliate/payouts",
    createdAt: "2025-11-24T08:10:00.000Z",
  },
  {
    id: "notif-2",
    title: "Application Approved",
    detail: "Tayo Studios approved your campaign link for The Content Creator Toolkit",
    body: "Your promotion application was approved. Your unique tracking link is now active.",
    category: "application",
    unread: true,
    actionLabel: "Open tracking links",
    actionUrl: "/affiliate/links",
    createdAt: "2025-11-23T13:20:00.000Z",
  },
  {
    id: "notif-3",
    title: "Withdrawal Settled",
    detail: "₦18,000 was paid to GTBank •••• 1234",
    body: "Your withdrawal has been settled through instant NIP transfer.",
    category: "payout",
    unread: false,
    actionLabel: "Review payout",
    actionUrl: "/affiliate/payouts",
    createdAt: "2025-11-22T09:05:00.000Z",
  },
];

const payoutAccounts: PayoutAccount[] = [
  {
    id: "pa-1",
    bankName: "GTBank",
    bankCode: "058",
    accountNumber: "0123456789",
    accountName: "Chidi Okeke",
    status: "verified",
    isDefault: true,
    createdAt: "2025-09-30T10:00:00.000Z",
  },
];

const payoutHistory: PayoutRecord[] = [
  {
    id: "pr-1",
    amount: 18000,
    fee: 10,
    netAmount: 17990,
    status: "paid",
    requestedAt: "2025-11-22T09:00:00.000Z",
    payoutAccountId: "pa-1",
  },
  {
    id: "pr-2",
    amount: 12000,
    fee: 10,
    netAmount: 11990,
    status: "processing",
    requestedAt: "2025-11-23T17:30:00.000Z",
    payoutAccountId: "pa-1",
  },
];

const affiliateProfile: AffiliateProfile = {
  id: "af-1",
  userId: "u-affiliate",
  name: "Chidi Okeke",
  username: "chidi_growth",
  avatar: "/images/photo-1500648767791-00dcc994a43e-w150.jpg",
  bio: "Growth marketer sharing tools that help creators earn more.",
  niche: "Creator economy",
  verified: true,
  totalSalesVolume: 1845000,
  totalConversions: 212,
  conversionRate: 4.8,
  audienceReach: "48k",
  storefrontTitle: "Chidi's Creator Picks",
  storefrontTagline: "Tools I actually use to grow and monetise.",
  curatedProductIds: ["p-1", "p-2"],
  bannerUrl: "/images/photo-1484480974693-6ca0a78fb36b-w800.jpg",
  rating: 4.9,
  reviewCount: 57,
  socialLinks: [
    { platform: "Twitter", url: "https://x.com/chidi_growth" },
    { platform: "YouTube", url: "https://youtube.com/@chidi_growth" },
  ],
};

const creatorPlan: CreatorPlan = {
  type: "pro",
  name: "Pro",
  price: 15000,
  currency: "NGN",
  interval: "month",
  features: ["Unlimited products", "Priority payouts", "Advanced analytics"],
  active: true,
  renewsAt: "2026-01-01T00:00:00.000Z",
};

export const db: MockDb = {
  users: [
    ...creators,
    ...affiliates,
    ...buyers,
    ...readStoredUsers().filter(
      (stored) =>
        ![...creators, ...affiliates, ...buyers].some(
          (seed) => seed.email.toLowerCase() === stored.email.toLowerCase(),
        ),
    ),
  ],
  tokens: new Map<string, string>(),
  otpCodes: new Map<string, string>(),
  preferences: new Map<string, UserPreferences>([
    ["u-creator", { theme: "light" }],
    ["u-affiliate", { theme: "light" }],
    ["u-buyer", { theme: "light" }],
  ]),
  kycStatus: new Map<string, KycStatusResponse>(),
  kycDrafts: new Map<string, KycDraft>(),
  products: [...products],
  tickets: [...tickets],
  campaigns: [...campaigns],
  applications: [...applications],
  invitations: [...invitations],
  commissions: [...commissions],
  links: [...links],
  library: [...library],
  purchases: [],
  notifications: [...notifications],
  payoutAccounts: [...payoutAccounts],
  payoutHistory: [...payoutHistory],
  balance: { available: 125000, pending: 8000, currency: "NGN" },
  affiliateProfile,
  creatorPlan,
};

/** Strip the mock-only password before returning a user to the app. */
export function toAuthUser(user: MockUser): AuthUser {
  const { password: _password, ...rest } = user;
  return rest;
}

/** Resolve the authenticated user from the bearer token. */
export function currentUser(request: Request): MockUser | null {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  const token = header.slice("Bearer ".length).trim();
  const userId = db.tokens.get(token);
  if (!userId) return null;
  return db.users.find((user) => user.id === userId) ?? null;
}

export function issueToken(userId: string): string {
  const token = `mock_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
  db.tokens.set(token, userId);
  return token;
}

const MOCK_REFRESH_KEY = "kove:mock-refresh-user";

function refreshStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Stand-in for the httpOnly refresh cookie the real backend would set. */
export function rememberRefreshSession(userId: string): void {
  try {
    refreshStorage()?.setItem(MOCK_REFRESH_KEY, userId);
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

export function clearRefreshSession(): void {
  try {
    refreshStorage()?.removeItem(MOCK_REFRESH_KEY);
  } catch {
    // Ignore storage failures.
  }
}

export function getRefreshSessionUser(): MockUser | null {
  try {
    const userId = refreshStorage()?.getItem(MOCK_REFRESH_KEY);
    if (!userId) return null;
    return db.users.find((user) => user.id === userId) ?? null;
  } catch {
    return null;
  }
}

export function sessionFor(user: MockUser): AuthSession {
  rememberRefreshSession(user.id);
  return {
    user: toAuthUser(user),
    accessToken: issueToken(user.id),
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  };
}

export function defaultKycStatus(user: MockUser): KycStatusResponse {
  return { status: "not_started", role: user.role };
}

/** A predictable OTP so devs can also type it manually. */
export const MOCK_OTP_CODE = "123456";
