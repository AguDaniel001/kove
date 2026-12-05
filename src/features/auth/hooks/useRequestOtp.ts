import { useMutation } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { authService } from "../services/auth.service";
import type { OtpRequestResponse, RequestOtpPayload } from "../types";

/** Request the first OTP for phone/OTP sign-in or registration. */
export function useRequestOtp() {
  return useMutation<OtpRequestResponse, unknown, RequestOtpPayload>({
    mutationFn: (payload) => authService.requestOtp(payload),
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
