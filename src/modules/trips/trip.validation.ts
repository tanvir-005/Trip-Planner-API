import { z } from "zod";

export const createTripSchema = z.object({
  title: z.string().min(2).max(150),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  budget: z.number().positive(),
});

export const updateTripSchema = createTripSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field must be provided" }
  );