import { QueryClient } from "@tanstack/react-query";
import { isNormalizedApiError } from "./api/errors";

/**
 * Shared TanStack Query client.
 *
 * Retries are disabled for 4xx responses (they will not succeed on retry) and
 * capped at two attempts for everything else.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        const status = isNormalizedApiError(error) ? error.status : 0;
        if (status >= 400 && status < 500) return false;
        return failureCount < 2;
      },
    },
    mutations: {
      retry: 0,
    },
  },
});
