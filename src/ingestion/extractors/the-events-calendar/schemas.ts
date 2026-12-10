import { z } from "zod";

export const theEventsCalendarEventSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  description: z.string(),
  url: z.url(),
  utc_start_date: z.string(),
  utc_end_date: z.string(),
  all_day: z.boolean(),
  cost: z.string(),
});

export const theEventsCalendarResponseSchema = z.object({
  events: z.array(theEventsCalendarEventSchema),
  rest_url: z.url(),
  next_rest_url: z.url().nullish(),
  total: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
});
