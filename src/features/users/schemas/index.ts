import { z } from "zod";
import { emailSchema, phoneSchema } from "../../auth/schemas";

/**
 * User profile / preferences schemas, aligned with the settings UI fields.
 */

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name is too long."),
  email: emailSchema,
  phone: phoneSchema,
});

export const publicProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter a display name.")
    .max(60, "Display name is too long."),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters.")
    .max(30, "Username is too long.")
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, and underscores only."),
  bio: z.string().max(240, "Bio must be 240 characters or fewer."),
  location: z.string().max(60, "Location is too long."),
  website: z.union([
    z.string().trim().url("Enter a valid URL."),
    z.literal(""),
  ]),
});

export const preferencesSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type PublicProfileFormValues = z.infer<typeof publicProfileSchema>;
export type PreferencesFormValues = z.infer<typeof preferencesSchema>;
