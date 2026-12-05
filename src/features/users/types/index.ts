import type { AuthUser } from "../../auth/types";

/** Full user profile as returned by `/users/me` (same shape as AuthUser). */
export type UserProfile = AuthUser;

export interface UpdateProfilePayload {
  name?: string;
  email?: string;
  phone?: string;
  username?: string;
  bio?: string;
  location?: string;
  website?: string;
  avatar?: string;
}

/** Public-facing profile shown on a storefront. */
export interface PublicProfile {
  id: string;
  name: string;
  username: string;
  role: AuthUser["role"];
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
}
