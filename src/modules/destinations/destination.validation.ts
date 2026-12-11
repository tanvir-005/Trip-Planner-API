import { z } from "zod";

export const createDestinationSchema = z.object({
  name: z.string().min(2).max(150),
  location: z.string().min(2).max(255),
  description: z.string().max(1000).optional(),
});

export const updateDestinationSchema =
  createDestinationSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field must be provided" }
  );