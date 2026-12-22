import { z } from "zod";

// Only these fields are accepted. .strict() rejects any extra field
// (such as "id" or "isFeatured"), which prevents mass assignment.
export const newEventSchema = z
  .object({
    title: z.string().trim().min(3).max(100),
    category: z.enum(["Workshop", "Seminar", "Competition", "Sports"]),
    date: z.iso.date(), // YYYY-MM-DD
    venue: z.string().trim().min(2).max(100),
    description: z.string().trim().min(10).max(500),
  })
  .strict();

export type NewEvent = z.infer<typeof newEventSchema>;
