import { z } from "zod";

export const createReferralLinkSchema = z.object({
  productId: z.string().trim().min(1, "Choose a product."),
  applicationId: z.string().trim().optional(),
  campaignId: z.string().trim().optional(),
});

export type CreateReferralLinkFormValues = z.infer<
  typeof createReferralLinkSchema
>;
