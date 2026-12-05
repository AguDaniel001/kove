import { z } from "zod";

export const paymentMethodSchema = z.enum([
  "paystack",
  "card",
  "bank_transfer",
]);

export const initializeCheckoutSchema = z.object({
  productId: z.string().trim().min(1),
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  paymentMethod: paymentMethodSchema,
  affiliateCode: z.string().trim().optional(),
});

export const verifyPaymentSchema = z.object({
  reference: z.string().trim().min(1),
});

export type InitializeCheckoutFormValues = z.infer<
  typeof initializeCheckoutSchema
>;
export type VerifyPaymentFormValues = z.infer<typeof verifyPaymentSchema>;
