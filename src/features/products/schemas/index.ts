import { z } from "zod";

/**
 * Product and ticket schemas.
 */

export const productFormatSchema = z.enum([
  "eBook",
  "Course",
  "Music",
  "Templates",
  "Software",
  "Event Ticket",
]);

export const createProductSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(160, "Title is too long."),
  description: z
    .string()
    .trim()
    .min(20, "Add a description of at least 20 characters.")
    .max(5000, "Description is too long."),
  category: z.string().trim().min(1, "Choose a category."),
  subCategory: z.string().trim().min(1, "Choose a sub-category."),
  format: productFormatSchema,
  price: z.coerce.number().positive("Enter a price greater than zero."),
  commissionRate: z.coerce
    .number()
    .min(0, "Commission cannot be negative.")
    .max(100, "Commission cannot exceed 100%."),
  coverImage: z.string().trim().url("Enter a valid image URL.").or(z.literal("")).optional(),
  galleryImages: z.array(z.string().trim().url("Enter a valid image URL.")).optional(),
  features: z.array(z.string().trim().min(1)).optional(),
  requirements: z.array(z.string().trim().min(1)).optional(),
  videoUrl: z.string().trim().url("Enter a valid video URL.").or(z.literal("")).optional(),
  audioUrl: z.string().trim().url("Enter a valid audio URL.").or(z.literal("")).optional(),
  instantDownload: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const ticketTypeSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a ticket name.").max(120),
    description: z.string().trim().max(500, "Description is too long."),
    price: z.coerce.number().positive("Enter a price greater than zero."),
    quantityTotal: z.coerce
      .number()
      .int("Quantity must be a whole number.")
      .nonnegative("Quantity cannot be negative."),
    salesStart: z.string().optional(),
    salesEnd: z.string().optional(),
  })
  .refine(
    (values) =>
      !values.salesStart ||
      !values.salesEnd ||
      values.salesStart <= values.salesEnd,
    {
      path: ["salesEnd"],
      message: "End date must be after the start date.",
    },
  );

export type CreateProductFormValues = z.infer<typeof createProductSchema>;
export type UpdateProductFormValues = z.infer<typeof updateProductSchema>;
export type TicketTypeFormValues = z.infer<typeof ticketTypeSchema>;
