import type { QueryClient } from "@tanstack/react-query";
import { setAccessToken } from "@/lib/auth-token";
import { queryKeys } from "@/lib/query/keys";
import type { AuthSession } from "../types";

/**
 * Apply an authenticated session: store the access token in memory and seed
 * the current-user cache. Shared by login / OTP / refresh flows.
 */
export function applyAuthSession(
  queryClient: QueryClient,
  session: AuthSession,
): void {
  setAccessToken(session.accessToken);
  queryClient.setQueryData(queryKeys.auth.me(), session.user);
}
