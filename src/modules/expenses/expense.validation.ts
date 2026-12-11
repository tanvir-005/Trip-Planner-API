import { z } from "zod";

const baseFields = {
  title: z.string().min(2).max(150),
  amount: z.number().positive(),
  date: z.iso.date(),
  description: z.string().max(1000).optional(),
};

export const createExpenseSchema = z.discriminatedUnion("type", [
  z.object({
    ...baseFields,
    type: z.literal("ACCOMMODATION"),
    details: z.object({
      accommodationName: z.string().min(2),
      nights: z.number().int().positive(),
    }),
  }),

  z.object({
    ...baseFields,
    type: z.literal("TRANSPORT"),
    details: z.object({
      mode: z.string().min(2),
      origin: z.string().min(2),
      destination: z.string().min(2),
    }),
  }),

  z.object({
    ...baseFields,
    type: z.literal("FOOD"),
    details: z.object({
      vendor: z.string().optional(),
      mealType: z.string().min(2),
    }),
  }),

  z.object({
    ...baseFields,
    type: z.literal("ACTIVITY"),
    details: z.object({
      activityName: z.string().min(2),
      location: z.string().optional(),
    }),
  }),
]);

export const updateExpenseSchema = z
  .object({
    title: z.string().min(2).max(150).optional(),
    amount: z.number().positive().optional(),
    date: z.iso.date().optional(),
    description: z.string().max(1000).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });