import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearAccessToken } from "@/lib/auth-token";
import { authService } from "../services/auth.service";

/**
 * Sign out. Local session state is always cleared, even if the network call
 * fails (e.g. the refresh cookie is already gone).
 */
export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, unknown, void>({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      clearAccessToken();
      queryClient.clear();
    },
  });
}
