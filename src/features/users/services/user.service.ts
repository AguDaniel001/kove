import { apiRequest } from "@/lib/axios";
import type { AuthUser } from "../../auth/types";
import type {
  PublicProfile,
  UpdateProfilePayload,
  UserPreferences,
} from "../types";

/**
 * User profile HTTP calls.
 */

export const userService = {
  getProfile(): Promise<AuthUser> {
    return apiRequest<AuthUser>({
      url: "/users/me",
      method: "GET",
    });
  },

  updateProfile(payload: UpdateProfilePayload): Promise<AuthUser> {
    return apiRequest<AuthUser>({
      url: "/users/me",
      method: "PATCH",
      data: payload,
    });
  },

  getPublicProfile(username: string): Promise<PublicProfile> {
    return apiRequest<PublicProfile>({
      url: `/users/${encodeURIComponent(username)}`,
      method: "GET",
    });
  },

  updatePreferences(
    payload: Partial<UserPreferences>,
  ): Promise<UserPreferences> {
    return apiRequest<UserPreferences>({
      url: "/users/me/preferences",
      method: "PATCH",
      data: payload,
    });
  },
};
