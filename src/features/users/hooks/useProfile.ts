import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { userService } from "../services/user.service";
import type { UserProfile } from "../types";

interface UseProfileOptions {
  enabled?: boolean;
}

/** Fetch the authenticated user's profile. */
export function useProfile(options: UseProfileOptions = {}) {
  const { enabled = true } = options;

  return useQuery<UserProfile>({
    queryKey: queryKeys.users.profile("me"),
    queryFn: () => userService.getProfile(),
    enabled,
    retry: false,
  });
}
