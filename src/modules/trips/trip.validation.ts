import { z } from "zod";

export const createTripSchema = z.object({
  title: z.string().min(2).max(150),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  budget: z.number().positive(),
});

export const updateTripSchema = createTripSchema.partial();