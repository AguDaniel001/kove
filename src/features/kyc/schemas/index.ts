import { z } from "zod";
import type { AuthRole } from "../../auth/types";
import type { KycIdType, KycFormState } from "../types";

/**
 * Role-specific KYC schemas. Creator and affiliate verification are separate
 * because affiliates must declare their promotion channel.
 */

export const kycIdTypeSchema = z.enum([
  "nin",
  "passport",
  "drivers_license",
  "voters_card",
]);

export const affiliatePlatformSchema = z.enum([
  "instagram",
  "tiktok",
  "youtube",
  "x",
  "blog",
  "other",
]);

const baseFields = {
  legalName: z
    .string()
    .trim()
    .min(3, "Enter your full legal name.")
    .max(120, "Name is too long."),
  dateOfBirth: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD."),
  bvn: z.string().trim().regex(/^\d{11}$/, "BVN must be 11 digits."),
  idType: kycIdTypeSchema,
  idNumber: z
    .string()
    .trim()
    .min(4, "Enter your ID number.")
    .max(40, "ID number is too long."),
  address: z
    .string()
    .trim()
    .min(5, "Enter your residential address.")
    .max(160, "Address is too long."),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city.")
    .max(60, "City is too long."),
};

export const creatorKycSchema = z.object({
  ...baseFields,
  businessName: z.string().trim().max(120, "Business name is too long."),
  businessRegistrationNumber: z
    .string()
    .trim()
    .max(40, "Registration number is too long."),
});

export const affiliateKycSchema = z.object({
  ...baseFields,
  audienceNiche: z
    .string()
    .trim()
    .min(2, "Tell us about your audience niche.")
    .max(80, "Niche is too long."),
  primaryPlatform: affiliatePlatformSchema,
  primaryPlatformUrl: z
    .string()
    .trim()
    .url("Enter a valid profile URL."),
});

export type CreatorKycValues = z.infer<typeof creatorKycSchema>;
export type AffiliateKycValues = z.infer<typeof affiliateKycSchema>;

export function getKycSchema(role: AuthRole) {
  return role === "creator" ? creatorKycSchema : affiliateKycSchema;
}

/** Flatten Zod issues into a `field -> message` map for form display. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}

export const EMPTY_KYC_FORM: KycFormState = {
  legalName: "",
  dateOfBirth: "",
  bvn: "",
  idType: "nin" as KycIdType,
  idNumber: "",
  address: "",
  city: "",
  businessName: "",
  businessRegistrationNumber: "",
  audienceNiche: "",
  primaryPlatform: "instagram",
  primaryPlatformUrl: "",
};
