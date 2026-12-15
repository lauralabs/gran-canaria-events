import { z } from "zod";

const theEventsCalendarImageSchema = z.object({
  url: z.url(),
});

const theEventsCalendarVenueSchema = z.object({
  venue: z.string().trim().optional(),
  address: z.string().trim().optional(),
  city: z.string().trim().optional(),
});

const theEventsCalendarOrganizerSchema = z.object({
  organizer: z.string().trim(),
});

export const theEventsCalendarEventSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  description: z.string(),
  url: z.url(),
  website: z.string().optional(),
  date_utc: z.string().optional(),
  modified_utc: z.string().optional(),
  utc_start_date: z.string(),
  utc_end_date: z.string(),
  all_day: z.boolean(),
  cost: z.string(),
  image: z.union([theEventsCalendarImageSchema, z.literal(false)]).nullish(),
  venue: z.union([theEventsCalendarVenueSchema, z.array(z.never())]).nullish(),
  organizer: z.array(theEventsCalendarOrganizerSchema).optional(),
});

export const theEventsCalendarResponseSchema = z.object({
  events: z.array(theEventsCalendarEventSchema),
  rest_url: z.url(),
  next_rest_url: z.url().nullish(),
  total: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
});
