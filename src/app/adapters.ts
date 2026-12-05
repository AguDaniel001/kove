import type { AuthUser as ApiAuthUser } from "../features/auth/types";
import type { Product as ApiProduct } from "../features/products/types";
import type {
  AffiliateApplication as ApiApplication,
  AffiliateProfile as ApiAffiliateProfile,
} from "../features/affiliate/types";
import type { LibraryItem as ApiLibraryItem } from "../features/checkout/types";
import type { AppNotification as ApiNotification } from "../features/notifications/types";
import type { CreatorPlan as ApiCreatorPlan } from "../features/creator/types";
import type {
  AffiliateApplication,
  AffiliateProfile,
  AppNotification,
  AuthUser,
  CreatorPlanType,
  LibraryItem,
  Product,
} from "../types";

/**
 * Adapters between backend feature types and the existing UI types.
 *
 * The UI was built around presentation-oriented shapes (display dates, extra
 * marketing fields). Keeping the mapping here lets pages stay unchanged while
 * data comes from the API layer.
 */

function formatRelative(iso: string | undefined): string {
  if (!iso) return "Recently";
  const timestamp = new Date(iso).getTime();
  if (!Number.isFinite(timestamp)) return "Recently";

  const diffMs = Date.now() - timestamp;
  const minutes = Math.round(diffMs / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) {
    return `${minutes} min${minutes === 1 ? "" : "s"} ago`;
  }

  const hours = Math.round(minutes / 60);
  if (hours < 24) {
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  const days = Math.round(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;

  return new Date(timestamp).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function toUiAuthUser(
  user: ApiAuthUser,
  accessToken: string,
): AuthUser {
  return { ...user, token: accessToken };
}

export function toUiProduct(product: ApiProduct): Product {
  return {
    id: product.id,
    title: product.title,
    category: product.category as Product["category"],
    subCategory: product.subCategory,
    format: product.format,
    price: product.price,
    commissionRate: product.commissionRate,
    rating: product.rating,
    reviewCount: product.reviewCount,
    creatorName: product.creatorName,
    creatorHandle: product.creatorHandle,
    creatorAvatar: product.creatorAvatar ?? "",
    coverImage: product.coverImage,
    galleryImages: product.galleryImages,
    description: product.description,
    features: product.features,
    requirements: product.requirements,
    videoUrl: product.videoUrl,
    audioUrl: product.audioUrl,
    marketingAssets: [],
    salesCount: product.salesCount,
    totalAffiliates: product.totalAffiliates,
    instantDownload: product.instantDownload,
    publishedDate: formatRelative(product.publishedAt ?? product.createdAt),
    status: product.status === "published" ? "published" : "in_review",
  };
}

export function toUiApplication(
  application: ApiApplication,
): AffiliateApplication {
  return {
    id: application.id,
    productId: application.productId,
    productTitle: application.productTitle,
    applicantName: application.applicantName,
    applicantHandle: application.applicantHandle,
    applicantAvatar: application.applicantAvatar ?? "",
    applicantBio: application.applicantBio ?? "",
    socialLinks: application.socialLinks.map((link) => ({
      platform: link.platform,
      url: link.url,
    })),
    status: application.status,
    submittedDate: formatRelative(application.submittedAt),
    commissionRate: application.commissionRate,
    clicks: application.clicks,
    conversions: application.conversions,
    earnings: application.earnings,
    uniqueRefCode: application.uniqueRefCode ?? "",
    rejectionReason: application.rejectionReason,
    specialPromotionLink: application.specialPromotionLink,
  };
}

export function toUiAffiliateProfile(
  profile: ApiAffiliateProfile,
): AffiliateProfile {
  return {
    id: profile.id,
    name: profile.name,
    username: profile.username,
    avatar: profile.avatar ?? "",
    bio: profile.bio,
    niche: profile.niche,
    verified: profile.verified,
    totalSalesVolume: profile.totalSalesVolume,
    totalConversions: profile.totalConversions,
    conversionRate: profile.conversionRate,
    audienceReach: profile.audienceReach,
    storefrontTitle: profile.storefrontTitle,
    storefrontTagline: profile.storefrontTagline,
    curatedProductIds: profile.curatedProductIds,
    bannerUrl: profile.bannerUrl,
    rating: profile.rating,
    reviewCount: profile.reviewCount,
  };
}

export function toUiLibraryItem(item: ApiLibraryItem): LibraryItem {
  return {
    id: item.id,
    productId: item.productId,
    title: item.title,
    format: item.format,
    coverImage: item.coverImage,
    purchasedDate: formatRelative(item.purchasedAt),
    downloadUrl: item.downloadUrl,
    fileSize: item.fileSize,
    videoUrl: item.videoUrl,
    audioUrl: item.audioUrl,
    totalPages: item.totalPages,
    contentSnippet: item.contentSnippet,
    lessons: item.lessons,
    tracks: item.tracks,
  };
}

export function toUiNotification(
  notification: ApiNotification,
): AppNotification {
  return {
    id: notification.id,
    title: notification.title,
    detail: notification.detail,
    body: notification.body,
    time: formatRelative(notification.createdAt),
    category: notification.category,
    unread: notification.unread,
    actionLabel: notification.actionLabel,
  };
}

export function toUiCreatorPlan(plan: ApiCreatorPlan | undefined): CreatorPlanType {
  return plan?.type ?? "free";
}
