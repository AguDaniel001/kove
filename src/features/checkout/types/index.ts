import type { ISODateString, ID } from "../../../types/common.types";

/**
 * Checkout, purchases and the buyer library.
 */

export type PaymentMethod = "paystack" | "card" | "bank_transfer";

export interface InitializeCheckoutPayload {
  productId: ID;
  fullName: string;
  email: string;
  phone?: string;
  paymentMethod: PaymentMethod;
  affiliateCode?: string;
}

export interface InitializeCheckoutResponse {
  reference: string;
  authorizationUrl?: string;
  accessCode?: string;
  amount: number;
  currency: string;
  publicKey?: string;
}

export interface VerifyPaymentPayload {
  reference: string;
}

export type PurchaseStatus = "pending" | "paid" | "failed" | "refunded";

export interface Purchase {
  id: ID;
  reference: string;
  productId: ID;
  productTitle: string;
  buyerId?: ID;
  buyerEmail: string;
  amount: number;
  currency: string;
  status: PurchaseStatus;
  paymentMethod: PaymentMethod;
  affiliateCode?: string;
  purchasedAt?: ISODateString;
  createdAt: ISODateString;
}

export type LibraryFormat =
  | "eBook"
  | "Course"
  | "Music"
  | "Templates"
  | "Software"
  | "Event Ticket";

export interface LibraryLesson {
  title: string;
  duration: string;
  videoUrl?: string;
  completed?: boolean;
}

export interface LibraryTrack {
  title: string;
  duration: string;
  audioUrl?: string;
}

export interface LibraryItem {
  id: ID;
  productId: ID;
  title: string;
  format: LibraryFormat;
  coverImage: string;
  purchasedAt: ISODateString;
  downloadUrl: string;
  fileSize: string;
  videoUrl?: string;
  audioUrl?: string;
  totalPages?: number;
  contentSnippet?: string;
  lessons?: LibraryLesson[];
  tracks?: LibraryTrack[];
  progress?: number;
}

export interface LibraryListParams {
  search?: string;
  format?: LibraryFormat;
}
