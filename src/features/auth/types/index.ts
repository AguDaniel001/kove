/**
 * Auth domain types.
 *
 * `AuthUser` intentionally mirrors the app's existing user shape (minus the
 * in-memory token) so it can replace the mocked flows without UI churn.
 * Field names are assumptions pending backend confirmation (BACKEND TODO §1).
 */

export type AuthRole = "creator" | "affiliate" | "buyer";

export type OtpPurpose = "register" | "login" | "reset";

export type OtpChannel = "email" | "sms";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AuthRole;
  isVerified: boolean;
  avatar?: string;
  username?: string;
  bio?: string;
  location?: string;
  website?: string;
  createdAt?: string;
}

export interface AuthSession {
  user: AuthUser;
  /** Short-lived access token held in memory (never localStorage). */
  accessToken: string;
  /** ISO timestamp for access-token expiry, when provided. */
  expiresAt?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: AuthRole;
}

export interface RegisterResponse {
  /** True when the backend requires OTP verification before a session. */
  requiresOtp: boolean;
  user?: AuthUser;
  session?: AuthSession;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RequestOtpPayload {
  phone: string;
  purpose: OtpPurpose;
}

export interface ResendOtpPayload {
  phone: string;
  purpose: OtpPurpose;
}

export interface VerifyOtpPayload {
  phone: string;
  code: string;
  purpose: OtpPurpose;
}

export interface OtpRequestResponse {
  expiresInSeconds: number;
  deliveryChannel: OtpChannel;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}
