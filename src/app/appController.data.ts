import type {
  AffiliateApplication,
  AuthUser,
  LibraryItem,
  Product,
} from "../types";

export function createAffiliateApplication(
  product: Product,
  currentUser: AuthUser | null,
): AffiliateApplication {
  const applicantName = currentUser?.name ?? "Guest Affiliate";
  return {
    id: `app-${Date.now()}`,
    productId: product.id,
    productTitle: product.title,
    applicantName,
    applicantHandle: `@${applicantName.toLowerCase().replace(/\s+/g, "_")}`,
    applicantAvatar:
      currentUser?.avatar ||
      "/images/photo-1534528741775-53994a69daeb-w150.jpg",
    applicantBio:
      "Verified affiliate marketer on KOVE network with verified phone and audience channels.",
    socialLinks: [
      { platform: "Twitter", url: "https://x.com/tayopromotes" },
      { platform: "Instagram", url: "https://instagram.com/tayopromotes" },
    ],
    status: "approved",
    submittedDate: "Just now",
    commissionRate: product.commissionRate,
    clicks: 1,
    conversions: 0,
    earnings: 0,
    uniqueRefCode: applicantName.toLowerCase().replace(/\s+/g, ""),
  };
}

export function createLibraryItem(product: Product): LibraryItem {
  const effectiveVideoUrl =
    product.videoUrl ||
    (product.format === "Course"
      ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      : undefined);

  return {
    id: `lib-${Date.now()}`,
    productId: product.id,
    title: product.title,
    format: product.format,
    coverImage: product.coverImage,
    purchasedDate: "Today",
    downloadUrl: effectiveVideoUrl || "#",
    videoUrl: effectiveVideoUrl,
    fileSize:
      product.format === "eBook"
        ? "18.4 MB (PDF)"
        : product.format === "Course"
          ? "4.5 Hours Video Stream (1080p)"
          : "Digital Workspace Pack",
    totalPages: 48,
    contentSnippet: "Chapter 1: The Modern Content Flywheel.",
  };
}
