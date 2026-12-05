import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { AuthSession, VerifyOtpPayload } from "../types";
import { applyAuthSession } from "./session-cache";

/** Verify a registration / login OTP and establish a session. */
export function useVerifyOtp() {
  const queryClient = useQueryClient();

  return useMutation<AuthSession, unknown, VerifyOtpPayload>({
    mutationFn: (payload) => authService.verifyOtp(payload),
    onSuccess: (session) => {
      applyAuthSession(queryClient, session);
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
