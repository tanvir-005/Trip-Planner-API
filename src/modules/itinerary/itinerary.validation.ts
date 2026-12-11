import { z } from "zod";

export const createItinerarySchema = z.object({
  title: z.string().min(2).max(150),
  description: z.string().max(1000).optional(),
  date: z.iso.date(),
  estimatedCost: z.number().nonnegative().default(0),
});

export const updateItinerarySchema = z
  .object({
    title: z.string().min(2).max(150).optional(),
    description: z.string().max(1000).optional(),
    date: z.iso.date().optional(),
    estimatedCost: z.number().nonnegative().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });