import axios from "axios";
import type {
  ApiErrorResponse,
  NormalizedApiError,
} from "../../types/api.types";

const DEFAULT_MESSAGE = "Something went wrong. Please try again.";

const STATUS_MESSAGES: Record<number, string> = {
  400: "Please check the information you entered and try again.",
  401: "Your session has expired. Please sign in again.",
  403: "You don't have permission to do that.",
  404: "We couldn't find what you were looking for.",
  409: "That action conflicts with the current state. Please refresh.",
  422: "Please correct the highlighted fields and try again.",
  429: "Too many requests. Please wait a moment and try again.",
  500: "Our servers hit a snag. Please try again.",
  502: "Our servers hit a snag. Please try again.",
  503: "The service is temporarily unavailable. Please try again.",
};

/** Type guard for values produced by `normalizeApiError`. */
export function isNormalizedApiError(
  value: unknown,
): value is NormalizedApiError {
  return (
    typeof value === "object" &&
    value !== null &&
    "status" in value &&
    "message" in value &&
    "isNetworkError" in value
  );
}

function fallbackMessage(status: number): string {
  return STATUS_MESSAGES[status] ?? DEFAULT_MESSAGE;
}

/**
 * Convert any thrown value (Axios error, Error, unknown) into a single
 * normalized shape the UI can safely render.
 */
export function normalizeApiError(error: unknown): NormalizedApiError {
  if (isNormalizedApiError(error)) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const payload = error.response?.data as
      | Partial<ApiErrorResponse & { code?: string }>
      | undefined;

    const isNetworkError =
      status === 0 || error.code === "ERR_NETWORK" || error.code === "ECONNABORTED";

    return {
      status,
      message: payload?.message || fallbackMessage(status),
      code: payload?.code,
      fields: payload?.errors,
      isNetworkError,
      original: error,
    };
  }

  if (error instanceof Error) {
    return {
      status: 0,
      message: error.message || DEFAULT_MESSAGE,
      isNetworkError: false,
      original: error,
    };
  }

  return {
    status: 0,
    message: DEFAULT_MESSAGE,
    isNetworkError: false,
    original: error,
  };
}

/** Convenience helper for surfaces that only need the display message. */
export function getErrorMessage(error: unknown): string {
  return normalizeApiError(error).message;
}
