import { useMutation } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { OtpRequestResponse, ResendOtpPayload } from "../types";

/** Resend an OTP to the user's phone. */
export function useResendOtp() {
  return useMutation<OtpRequestResponse, unknown, ResendOtpPayload>({
    mutationFn: (payload) => authService.resendOtp(payload),
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
