/**
 * Shared, domain-agnostic types used across features.
 */

export type ID = string;

export type ISODateString = string;

export type Nullable<T> = T | null;

export type Maybe<T> = T | null | undefined;

export type SortDirection = "asc" | "desc";

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface SortParams {
  sortBy?: string;
  sortDirection?: SortDirection;
}

export interface Option<TValue = string> {
  label: string;
  value: TValue;
  disabled?: boolean;
}

/** Generic UI request state used by loading/error surfaces. */
export type RequestStatus = "idle" | "loading" | "success" | "error";
