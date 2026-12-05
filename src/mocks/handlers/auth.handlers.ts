import { http } from "msw";
import { API_URL } from "../../config";
import type {
  LoginPayload,
  RegisterPayload,
  RequestOtpPayload,
  ResendOtpPayload,
  VerifyOtpPayload,
} from "../../features/auth/types";
import type {
  PublicProfile,
  UpdateProfilePayload,
  UserPreferences,
} from "../../features/users/types";
import type { KycDocumentType, KycDraft } from "../../features/kyc/types";
import {
  db,
  clearRefreshSession,
  currentUser,
  defaultKycStatus,
  getRefreshSessionUser,
  MOCK_OTP_CODE,
  rememberRegisteredUser,
  sessionFor,
  toAuthUser,
  type MockUser,
} from "../db";
import {
  fail,
  mockDelay,
  notFound,
  nowISO,
  ok,
  readJson,
  uid,
  unauthorized,
} from "../utils";

const AUTH = `${API_URL}/auth`;
const USERS = `${API_URL}/users`;
const KYC = `${API_URL}/kyc`;

function findByEmail(email: string): MockUser | undefined {
  return db.users.find(
    (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
  );
}

function normalizePhone(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

function findByPhone(phone: string): MockUser | undefined {
  const normalized = normalizePhone(phone);
  return db.users.find((user) => normalizePhone(user.phone) === normalized);
}

export const authHandlers = [
  http.post(`${AUTH}/login`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<LoginPayload>(request);
    const user = findByEmail(body.email);
    if (!user || body.password !== user.password) {
      return fail(401, "Invalid email or password.");
    }
    return ok(sessionFor(user), "Welcome back.");
  }),

  http.post(`${AUTH}/register`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<RegisterPayload>(request);
    if (findByEmail(body.email)) {
      return fail(409, "An account with this email already exists.");
    }
    const user: MockUser = {
      id: uid("u"),
      name: body.name,
      email: body.email,
      phone: body.phone,
      role: body.role,
      isVerified: false,
      createdAt: nowISO(),
      password: body.password,
    };
    db.users.push(user);
    rememberRegisteredUser(user);
    db.otpCodes.set(body.phone, MOCK_OTP_CODE);
    return ok(
      { requiresOtp: true, user: toAuthUser(user) },
      "Account created. Verify your phone to continue.",
    );
  }),

  http.post(`${AUTH}/otp/request`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<RequestOtpPayload>(request);
    db.otpCodes.set(body.phone, MOCK_OTP_CODE);
    return ok({ expiresInSeconds: 300, deliveryChannel: "sms" });
  }),

  http.post(`${AUTH}/otp/resend`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<ResendOtpPayload>(request);
    db.otpCodes.set(body.phone, MOCK_OTP_CODE);
    return ok({ expiresInSeconds: 300, deliveryChannel: "sms" });
  }),

  http.post(`${AUTH}/otp/verify`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<VerifyOtpPayload>(request);
    const user = findByPhone(body.phone);
    if (!user) {
      return notFound("No account found for this phone number.");
    }
    // The mock accepts any 6-digit code, mirroring the documented test-mode
    // behaviour without leaking a client-side "accept any code" flag.
    if (!/^\d{6}$/.test(body.code)) {
      return fail(400, "Enter the 6-digit code sent to your phone.");
    }
    user.isVerified = true;
    rememberRegisteredUser(user);
    db.otpCodes.delete(body.phone);
    return ok(sessionFor(user), "Phone verified.");
  }),

  http.post(`${AUTH}/logout`, async () => {
    await mockDelay();
    clearRefreshSession();
    return ok(null);
  }),

  http.post(`${AUTH}/refresh`, async () => {
    await mockDelay();
    const user = getRefreshSessionUser();
    if (!user) {
      return unauthorized("Session expired. Please sign in again.");
    }
    return ok(sessionFor(user), "Session restored.");
  }),

  http.get(`${AUTH}/me`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    return ok(toAuthUser(user));
  }),

  http.post(`${AUTH}/forgot-password`, async () => {
    await mockDelay();
    return ok(null, "If that email exists, a reset link is on its way.");
  }),

  http.post(`${AUTH}/reset-password`, async () => {
    await mockDelay();
    return ok(null, "Password reset. You can sign in now.");
  }),
];

export const userHandlers = [
  http.get(`${USERS}/me`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    return ok(toAuthUser(user));
  }),

  http.patch(`${USERS}/me/preferences`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<Partial<UserPreferences>>(request);
    const current = db.preferences.get(user.id) ?? { theme: "system" };
    const next: UserPreferences = { ...current, ...body };
    db.preferences.set(user.id, next);
    return ok(next, "Preferences saved.");
  }),

  http.patch(`${USERS}/me`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<UpdateProfilePayload>(request);
    Object.assign(user, body);
    rememberRegisteredUser(user);
    return ok(toAuthUser(user), "Profile updated.");
  }),

  http.get(`${USERS}/:username`, async ({ params }) => {
    await mockDelay();
    const user = db.users.find((candidate) => candidate.username === params.username);
    if (!user) return notFound("Profile not found.");
    const profile: PublicProfile = {
      id: user.id,
      name: user.name,
      username: user.username ?? "",
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
      location: user.location,
      website: user.website,
    };
    return ok(profile);
  }),
];

export const kycHandlers = [
  http.get(`${KYC}/status`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    return ok(db.kycStatus.get(user.id) ?? defaultKycStatus(user));
  }),

  http.post(`${KYC}/start`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const status = {
      status: "draft" as const,
      role: user.role,
    };
    db.kycStatus.set(user.id, status);
    return ok(status);
  }),

  http.get(`${KYC}/draft`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    return ok(db.kycDrafts.get(user.id) ?? null);
  }),

  http.put(`${KYC}/draft`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<KycDraft>(request);
    db.kycDrafts.set(user.id, body);
    const status = { status: "draft" as const, role: body.role };
    db.kycStatus.set(user.id, status);
    return ok(body, "Draft saved.");
  }),

  http.post(`${KYC}/submit`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<KycDraft>(request);
    db.kycDrafts.set(user.id, body);
    const status = {
      status: "pending" as const,
      role: body.role,
      submittedAt: nowISO(),
    };
    db.kycStatus.set(user.id, status);
    return ok(status, "Verification submitted for review.");
  }),

  http.post(`${KYC}/resubmit`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<KycDraft>(request);
    db.kycDrafts.set(user.id, body);
    const status = {
      status: "pending" as const,
      role: body.role,
      submittedAt: nowISO(),
    };
    db.kycStatus.set(user.id, status);
    return ok(status, "Verification resubmitted.");
  }),

  http.post(`${KYC}/documents`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const form = await request.formData();
    const file = form.get("file");
    const type = (form.get("type") as KycDocumentType | null) ?? "id_document";
    return ok(
      {
        id: uid("doc"),
        type,
        fileName: file instanceof File ? file.name : "document.pdf",
        uploadedAt: nowISO(),
      },
      "Document uploaded.",
    );
  }),
];
