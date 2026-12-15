import { z } from "zod";

export const idParamSchema = z.object({
  id: z.string().regex(/^[1-9]\d*$/, "Invalid ID"),
});

export const tripIdParamSchema = z.object({
  tripId: z.string().regex(/^[1-9]\d*$/, "Invalid trip ID"),
});

export const budgetQuerySchema = z.object({
  strategy: z.enum(["fixed", "per-person", "daily"]).optional(),
  people: z.coerce.number().int().positive().optional(),
});

export const destinationIdParamSchema = z.object({
  destinationId: z.string().regex(/^[1-9]\d*$/, "Invalid destination ID"),
});

export const itineraryIdParamSchema = z.object({
  itineraryId: z.string().regex(/^[1-9]\d*$/, "Invalid itinerary ID"),
});

export const expenseIdParamSchema = z.object({
  expenseId: z.string().regex(/^[1-9]\d*$/, "Invalid expense ID"),
});

export const weatherQuerySchema = z.object({
  location: z.string().trim().max(200).optional(),
});