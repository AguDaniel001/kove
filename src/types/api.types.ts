/**
 * Backend API contracts.
 *
 * The response envelope and pagination shape are assumptions that must be
 * confirmed with the backend before integration (see BACKEND TODO §1).
 */

/** Field-level validation error returned by the API. */
export interface ApiValidationError {
  field: string;
  message: string;
}

/** Standard success envelope returned by every endpoint. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: ApiValidationError[];
}

/** Standard error envelope returned by the API on failure. */
export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: ApiValidationError[];
}

/** A page of results for list endpoints. */
export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Options for paginated list queries. */
export interface PaginationQuery {
  page?: number;
  pageSize?: number;
}

/** Common toggle accepted by feature query hooks. */
export interface QueryToggle {
  enabled?: boolean;
}

/**
 * Normalized error shape exposed to the UI. Every layer above the Axios
 * client should deal with this instead of raw Axios/network errors.
 */
export interface NormalizedApiError {
  /** HTTP status code, or 0 for network/unknown failures. */
  status: number;
  /** Human-readable message safe to show in the UI. */
  message: string;
  /** Optional machine-readable code from the backend. */
  code?: string;
  /** Field-level validation errors, when present. */
  fields?: ApiValidationError[];
  /** True when the request never reached the server. */
  isNetworkError: boolean;
  /** Original thrown value, for logging/debugging only. */
  original: unknown;
}
