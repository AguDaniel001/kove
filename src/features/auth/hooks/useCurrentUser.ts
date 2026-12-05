import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { authService } from "../services/auth.service";
import type { AuthUser } from "../types";

interface UseCurrentUserOptions {
  /** Set false to defer the request until a token/session is known. */
  enabled?: boolean;
}

/** Fetch and cache the authenticated user (`["auth", "me"]`). */
export function useCurrentUser(options: UseCurrentUserOptions = {}) {
  const { enabled = true } = options;

  return useQuery<AuthUser>({
    queryKey: queryKeys.auth.me(),
    queryFn: () => authService.me(),
    enabled,
    retry: false,
    staleTime: 60_000,
  });
}
