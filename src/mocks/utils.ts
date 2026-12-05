import { HttpResponse, delay } from "msw";
import type {
  ApiErrorResponse,
  ApiResponse,
  ApiValidationError,
  Paginated,
} from "../types/api.types";

/**
 * Envelope returned by the mock helpers below. Typing it as a union lets every
 * handler return either a success or an error payload without each resolver
 * pinning MSW's inferred response body type to a single shape.
 */
type MockHttpResponse = HttpResponse<ApiResponse<unknown> | ApiErrorResponse>;

const BASE_DELAY_MS = 120;

/** Small randomized latency so loading states are visible in dev. */
export async function mockDelay(): Promise<void> {
  await delay(BASE_DELAY_MS + Math.floor(Math.random() * 120));
}

export function ok<T>(
  data: T,
  message = "OK",
): MockHttpResponse {
  return HttpResponse.json<ApiResponse<T>>({
    success: true,
    message,
    data,
  });
}

export function fail(
  status: number,
  message: string,
  errors?: ApiValidationError[],
): MockHttpResponse {
  return HttpResponse.json<ApiErrorResponse>(
    { success: false, message, errors },
    { status },
  );
}

export function unauthorized(
  message = "Please sign in to continue.",
): MockHttpResponse {
  return fail(401, message);
}

export function forbidden(
  message = "You do not have access to this resource.",
): MockHttpResponse {
  return fail(403, message);
}

export function notFound(
  message = "Not found.",
): MockHttpResponse {
  return fail(404, message);
}

export function validationError(
  message: string,
  errors: ApiValidationError[],
): MockHttpResponse {
  return fail(422, message, errors);
}

export function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function nowISO(): string {
  return new Date().toISOString();
}

export function paginate<T>(items: T[], requestUrl: string): Paginated<T> {
  const url = new URL(requestUrl);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1") || 1);
  const pageSize = Math.max(
    1,
    Math.min(100, Number(url.searchParams.get("pageSize") ?? "20") || 20),
  );
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
  };
}

export async function readJson<T>(request: Request): Promise<T> {
  return (await request.json()) as T;
}

/** Quick query-param helper. */
export function searchParam(requestUrl: string, key: string): string | null {
  return new URL(requestUrl).searchParams.get(key);
}
