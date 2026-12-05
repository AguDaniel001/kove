import type { PaginationQuery } from "../../types/api.types";

/**
 * Centralized TanStack Query key registry.
 *
 * Every query and mutation must use these factories so cache invalidation
 * stays consistent across features. Keys are grouped by domain and follow the
 * `[domain, scope, ...args]` convention.
 */

export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => ["auth", "me"] as const,
  },
  users: {
    all: ["users"] as const,
    profile: (userId: string) => ["users", "profile", userId] as const,
    preferences: (userId: string) =>
      ["users", "preferences", userId] as const,
  },
  kyc: {
    all: ["kyc"] as const,
    status: () => ["kyc", "status"] as const,
    draft: () => ["kyc", "draft"] as const,
    documents: () => ["kyc", "documents"] as const,
  },
  creator: {
    all: ["creator"] as const,
    plan: () => ["creator", "plan"] as const,
    metrics: () => ["creator", "metrics"] as const,
  },
  products: {
    all: ["products"] as const,
    filter: () => ["products", "filter"] as const,
    list: (params?: PaginationQuery) =>
      ["products", "list", params ?? {}] as const,
    detail: (productId: string) => ["products", "detail", productId] as const,
  },
  tickets: {
    all: ["tickets"] as const,
    list: (productId: string) =>
      ["tickets", "list", productId] as const,
  },
  campaigns: {
    all: ["campaigns"] as const,
    available: (params?: PaginationQuery) =>
      ["campaigns", "available", params ?? {}] as const,
    detail: (campaignId: string) =>
      ["campaigns", "detail", campaignId] as const,
  },
  affiliate: {
    all: ["affiliate"] as const,
    profile: () => ["affiliate", "profile"] as const,
    applications: (params?: PaginationQuery) =>
      ["affiliate", "applications", params ?? {}] as const,
    invitations: () => ["affiliate", "invitations"] as const,
    commissions: () => ["affiliate", "commissions"] as const,
  },
  links: {
    all: ["affiliate", "links"] as const,
    list: () => ["affiliate", "links", "list"] as const,
    stats: (linkId: string) =>
      ["affiliate", "links", "stats", linkId] as const,
  },
  payouts: {
    all: ["payouts"] as const,
    accounts: () => ["payouts", "accounts"] as const,
    history: () => ["payouts", "history"] as const,
    balance: () => ["payouts", "balance"] as const,
  },
  checkout: {
    all: ["checkout"] as const,
    purchase: (productId: string) =>
      ["checkout", "purchase", productId] as const,
  },
  library: {
    all: ["library"] as const,
    list: () => ["library", "list"] as const,
    item: (itemId: string) => ["library", "item", itemId] as const,
  },
  notifications: {
    all: ["notifications"] as const,
    list: () => ["notifications", "list"] as const,
  },
} as const;
