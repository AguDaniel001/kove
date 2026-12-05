import { useMutation } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { ForgotPasswordPayload } from "../types";

/** Request a password-reset email. */
export function useForgotPassword() {
  return useMutation<void, unknown, ForgotPasswordPayload>({
    mutationFn: (payload) => authService.forgotPassword(payload),
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
