import { z } from "zod";

/**
 * Affiliate profile, campaign application and social link schemas.
 */

export const socialPlatformSchema = z.enum([
  "Twitter",
  "Instagram",
  "TikTok",
  "YouTube",
]);

export const socialLinkSchema = z.object({
  platform: socialPlatformSchema,
  url: z.string().trim().url("Enter a valid URL."),
});

export const updateAffiliateProfileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  username: z
    .string()
    .trim()
    .min(2, "Enter a username.")
    .max(40)
    .regex(
      /^@?[a-zA-Z0-9_.]+$/,
      "Use letters, numbers, underscores or dots.",
    ),
  bio: z.string().trim().max(500, "Bio is too long."),
  niche: z.string().trim().min(1, "Choose a niche."),
  storefrontTitle: z.string().trim().max(80, "Title is too long."),
  storefrontTagline: z.string().trim().max(140, "Tagline is too long."),
  socialLinks: z.array(socialLinkSchema).optional(),
});

export const applyToCampaignSchema = z.object({
  campaignId: z.string().trim().min(1),
  message: z.string().trim().max(500, "Message is too long.").optional(),
  socialLinks: z.array(socialLinkSchema).optional(),
});

export type UpdateAffiliateProfileFormValues = z.infer<
  typeof updateAffiliateProfileSchema
>;
export type ApplyToCampaignFormValues = z.infer<typeof applyToCampaignSchema>;
