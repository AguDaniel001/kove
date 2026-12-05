import { apiRequest } from "@/lib/axios";
import type {
  AuthSession,
  AuthUser,
  ForgotPasswordPayload,
  LoginPayload,
  OtpRequestResponse,
  RegisterPayload,
  RegisterResponse,
  RequestOtpPayload,
  ResendOtpPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from "../types";

/**
 * Auth HTTP calls. This is the only module that knows the auth endpoints.
 */

const AUTH_BASE = "/auth";

export const authService = {
  register(payload: RegisterPayload): Promise<RegisterResponse> {
    return apiRequest<RegisterResponse>({
      url: `${AUTH_BASE}/register`,
      method: "POST",
      data: payload,
    });
  },

  login(payload: LoginPayload): Promise<AuthSession> {
    return apiRequest<AuthSession>({
      url: `${AUTH_BASE}/login`,
      method: "POST",
      data: payload,
    });
  },

  logout(): Promise<void> {
    return apiRequest<void>({
      url: `${AUTH_BASE}/logout`,
      method: "POST",
    });
  },

  refresh(): Promise<AuthSession> {
    return apiRequest<AuthSession>({
      url: `${AUTH_BASE}/refresh`,
      method: "POST",
    });
  },

  me(): Promise<AuthUser> {
    return apiRequest<AuthUser>({
      url: `${AUTH_BASE}/me`,
      method: "GET",
    });
  },

  requestOtp(payload: RequestOtpPayload): Promise<OtpRequestResponse> {
    return apiRequest<OtpRequestResponse>({
      url: `${AUTH_BASE}/otp/request`,
      method: "POST",
      data: payload,
    });
  },

  resendOtp(payload: ResendOtpPayload): Promise<OtpRequestResponse> {
    return apiRequest<OtpRequestResponse>({
      url: `${AUTH_BASE}/otp/resend`,
      method: "POST",
      data: payload,
    });
  },

  verifyOtp(payload: VerifyOtpPayload): Promise<AuthSession> {
    return apiRequest<AuthSession>({
      url: `${AUTH_BASE}/otp/verify`,
      method: "POST",
      data: payload,
    });
  },

  forgotPassword(payload: ForgotPasswordPayload): Promise<void> {
    return apiRequest<void>({
      url: `${AUTH_BASE}/forgot-password`,
      method: "POST",
      data: payload,
    });
  },

  resetPassword(payload: ResetPasswordPayload): Promise<void> {
    return apiRequest<void>({
      url: `${AUTH_BASE}/reset-password`,
      method: "POST",
      data: payload,
    });
  },
};
