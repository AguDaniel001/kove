import { useMutation } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { ResetPasswordPayload } from "../types";

/** Complete a password reset with a token. */
export function useResetPassword() {
  return useMutation<void, unknown, ResetPasswordPayload>({
    mutationFn: (payload) => authService.resetPassword(payload),
    onSuccess: () => {
      toast.success("Password reset. You can sign in now.");
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
