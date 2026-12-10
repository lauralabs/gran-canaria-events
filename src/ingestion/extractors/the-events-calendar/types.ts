import type { z } from "zod";
import type {
  theEventsCalendarEventSchema,
  theEventsCalendarResponseSchema,
} from "./schemas";

export type TheEventsCalendarEvent = z.infer<
  typeof theEventsCalendarEventSchema
>;

export type TheEventsCalendarResponse = z.infer<
  typeof theEventsCalendarResponseSchema
>;
