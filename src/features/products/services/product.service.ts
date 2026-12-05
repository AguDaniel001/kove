import { apiRequest, apiUpload } from "@/lib/axios";
import type { Paginated } from "../../../types/api.types";
import type {
  CreateProductPayload,
  FileUploadResponse,
  Product,
  ProductListParams,
  PublishProductPayload,
  UpdateProductPayload,
} from "../types";

/**
 * Product HTTP calls (list, CRUD, publish, media uploads).
 */

const BASE = "/products";

export const productService = {
  list(params: ProductListParams = {}): Promise<Paginated<Product>> {
    return apiRequest<Paginated<Product>>({
      url: BASE,
      method: "GET",
      params,
    });
  },

  get(productId: string): Promise<Product> {
    return apiRequest<Product>({
      url: `${BASE}/${encodeURIComponent(productId)}`,
      method: "GET",
    });
  },

  create(payload: CreateProductPayload): Promise<Product> {
    return apiRequest<Product>({
      url: BASE,
      method: "POST",
      data: payload,
    });
  },

  update(productId: string, payload: UpdateProductPayload): Promise<Product> {
    return apiRequest<Product>({
      url: `${BASE}/${encodeURIComponent(productId)}`,
      method: "PATCH",
      data: payload,
    });
  },

  remove(productId: string): Promise<void> {
    return apiRequest<void>({
      url: `${BASE}/${encodeURIComponent(productId)}`,
      method: "DELETE",
    });
  },

  publish(
    productId: string,
    payload: PublishProductPayload,
  ): Promise<Product> {
    return apiRequest<Product>({
      url: `${BASE}/${encodeURIComponent(productId)}/publish`,
      method: "POST",
      data: payload,
    });
  },

  uploadCover(productId: string, file: File): Promise<FileUploadResponse> {
    const formData = new FormData();
    formData.append("file", file);
    return apiUpload<FileUploadResponse>(
      `${BASE}/${encodeURIComponent(productId)}/cover`,
      formData,
    );
  },

  uploadGalleryImage(
    productId: string,
    file: File,
  ): Promise<FileUploadResponse> {
    const formData = new FormData();
    formData.append("file", file);
    return apiUpload<FileUploadResponse>(
      `${BASE}/${encodeURIComponent(productId)}/gallery`,
      formData,
    );
  },
};
