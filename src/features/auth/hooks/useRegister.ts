import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { RegisterPayload, RegisterResponse } from "../types";
import { applyAuthSession } from "./session-cache";

/**
 * Account registration. When the backend returns a session immediately it is
 * applied; otherwise the caller continues to the OTP step.
 */
export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation<RegisterResponse, unknown, RegisterPayload>({
    mutationFn: (payload) => authService.register(payload),
    onSuccess: (result) => {
      if (result.session) {
        applyAuthSession(queryClient, result.session);
      }
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
