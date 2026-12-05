import type { ISODateString, ID } from "../../../types/common.types";
import type { PaginationQuery } from "../../../types/api.types";

/**
 * Product / event domain types.
 *
 * KOVE products carry a `format` (Course, eBook, Music, Software, Event
 * Ticket). Whether tickets are a separate resource is pending backend
 * confirmation (BACKEND TODO §1); both shapes are modelled here.
 */

export type ProductFormat =
  | "eBook"
  | "Course"
  | "Music"
  | "Templates"
  | "Software"
  | "Event Ticket";

export type ProductStatus =
  | "draft"
  | "in_review"
  | "published"
  | "archived";

export type ProductPublishTarget = "draft" | "review" | "published";

export interface Product {
  id: ID;
  title: string;
  slug?: string;
  description: string;
  category: string;
  subCategory: string;
  format: ProductFormat;
  price: number;
  currency: string;
  commissionRate: number;
  status: ProductStatus;
  creatorId: ID;
  creatorName: string;
  creatorHandle: string;
  creatorAvatar?: string;
  coverImage: string;
  galleryImages: string[];
  features: string[];
  requirements: string[];
  videoUrl?: string;
  audioUrl?: string;
  instantDownload: boolean;
  totalAffiliates: number;
  salesCount: number;
  rating: number;
  reviewCount: number;
  publishedAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface ProductListParams extends PaginationQuery {
  search?: string;
  category?: string;
  format?: ProductFormat;
  creatorId?: ID;
  status?: ProductStatus;
}

export interface CreateProductPayload {
  title: string;
  description: string;
  category: string;
  subCategory: string;
  format: ProductFormat;
  price: number;
  commissionRate: number;
  coverImage?: string;
  galleryImages?: string[];
  features?: string[];
  requirements?: string[];
  videoUrl?: string;
  audioUrl?: string;
  instantDownload?: boolean;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export interface PublishProductPayload {
  target: ProductPublishTarget;
  visibility?: "public" | "private";
  allowedChannels?: string[];
  termsAndConditions?: string;
}

export interface FileUploadResponse {
  url: string;
  fileName?: string;
}

export type TicketStatus = "active" | "sold_out" | "ended";

export interface TicketType {
  id: ID;
  productId: ID;
  name: string;
  description?: string;
  price: number;
  currency: string;
  quantityTotal: number;
  quantitySold: number;
  salesStart?: ISODateString;
  salesEnd?: ISODateString;
  status: TicketStatus;
}

export interface CreateTicketTypePayload {
  name: string;
  description?: string;
  price: number;
  quantityTotal: number;
  salesStart?: ISODateString;
  salesEnd?: ISODateString;
}

export type UpdateTicketTypePayload = Partial<CreateTicketTypePayload>;
