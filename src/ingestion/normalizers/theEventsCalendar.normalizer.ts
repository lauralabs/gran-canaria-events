import type { TheEventsCalendarEvent } from "../extractors/the-events-calendar/types";
import type { NormalizedEvent, NormalizedEventSession } from "./types";

function parseUtcDate(value: string): Date {
  const date = new Date(`${value.replace(" ", "T")}Z`);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid UTC date: ${value}`);
  }

  return date;
}

function isSameCanaryDay(start: Date, end: Date): boolean {
  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Atlantic/Canary",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);

  return formatDate(start) === formatDate(end);
}
export function normalizeTheEventsCalendarEvent(
  event: TheEventsCalendarEvent,
): NormalizedEvent {
  const startsAt = parseUtcDate(event.utc_start_date);
  const endsAt = parseUtcDate(event.utc_end_date);

  const sessions: NormalizedEventSession[] = isSameCanaryDay(startsAt, endsAt)
    ? [
        {
          startsAt,
          endsAt,
          timePrecision: event.all_day ? "ALL_DAY" : "DATE_TIME",
          timezone: "Atlantic/Canary",
        },
      ]
    : [];

  return {
    externalId: String(event.id),
    sourceUrl: event.url,
    title: event.title,
    description: event.description.trim() || null,
    availabilityStartsAt: startsAt,
    availabilityEndsAt: endsAt,
    sessions,
  };
}
