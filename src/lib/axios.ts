import axios, { type AxiosRequestConfig } from "axios";
import { API_TIMEOUT_MS, API_URL } from "../config";
import type { ApiResponse } from "../types/api.types";
import { normalizeApiError } from "./api/errors";
import {
  clearAccessToken,
  emitSessionExpired,
  getAccessToken,
} from "./auth-token";

/**
 * Centralized Axios client. Components must never import this directly —
 * all HTTP calls belong in `features/<domain>/services/*`.
 *
 * - JSON requests are the default; pass a `FormData` body for multipart
 *   uploads and Axios will set the correct content type.
 * - The access token is attached from the in-memory auth-token holder.
 * - Responses are unwrapped to `ApiResponse.data` by `apiRequest`.
 * - Every failure is normalized via `normalizeApiError`.
 */
export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT_MS,
  headers: { Accept: "application/json" },
  // Send the httpOnly refresh cookie with auth requests.
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const url = error.config?.url ?? "";
      const isAuthEndpoint = url.includes("/auth/");
      clearAccessToken();
      // A 401 from an auth call (bad credentials, expired refresh token) is
      // expected and handled by the auth hooks — only broadcast session
      // expiry for protected resources.
      if (!isAuthEndpoint) {
        emitSessionExpired();
      }
    }
    return Promise.reject(normalizeApiError(error));
  },
);

/** Perform a request and unwrap the standard `ApiResponse.data` envelope. */
export async function apiRequest<T>(
  config: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.request<ApiResponse<T>>(config);
  return response.data.data;
}

/** Multipart upload helper for document/file endpoints. */
export async function apiUpload<T>(
  url: string,
  formData: FormData,
  config?: Omit<AxiosRequestConfig, "url" | "data" | "method">,
): Promise<T> {
  return apiRequest<T>({
    ...config,
    url,
    method: "POST",
    data: formData,
  });
}
