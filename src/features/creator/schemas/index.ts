import { z } from "zod";

export const creatorPlanTypeSchema = z.enum(["free", "pro"]);

export const updateCreatorPlanSchema = z.object({
  plan: creatorPlanTypeSchema,
});

export type UpdateCreatorPlanFormValues = z.infer<
  typeof updateCreatorPlanSchema
>;
