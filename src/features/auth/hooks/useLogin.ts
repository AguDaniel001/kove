import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { AuthSession, LoginPayload } from "../types";
import { applyAuthSession } from "./session-cache";

/** Email + password login. */
export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<AuthSession, unknown, LoginPayload>({
    mutationFn: (payload) => authService.login(payload),
    onSuccess: (session) => {
      applyAuthSession(queryClient, session);
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
