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
function normalizeImageUrl(
  image: TheEventsCalendarEvent["image"],
): string | null {
  if (!image || typeof image !== "object") {
    return null;
  }

  return image.url;
}

function normalizeVenue(venue: TheEventsCalendarEvent["venue"]): {
  venueName: string | null;
  address: string | null;
} {
  if (!venue || Array.isArray(venue)) {
    return { venueName: null, address: null };
  }

  const venueName = venue.venue?.trim() || null;
  const addressParts = [venue.address?.trim(), venue.city?.trim()].filter(
    (part): part is string => Boolean(part),
  );

  return {
    venueName,
    address: addressParts.length > 0 ? addressParts.join(", ") : null,
  };
}

function normalizeOrganizerName(
  organizers: TheEventsCalendarEvent["organizer"],
): string | null {
  if (!organizers || organizers.length === 0) {
    return null;
  }

  const names = organizers
    .map((item) => item.organizer.trim())
    .filter((name) => name.length > 0);

  return names.length > 0 ? names.join(", ") : null;
}

function normalizeOptionalUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();

  if (!trimmed || !URL.canParse(trimmed)) {
    return null;
  }

  return trimmed;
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

  const { venueName, address } = normalizeVenue(event.venue);

  return {
    externalId: String(event.id),
    sourceUrl: event.url,
    title: event.title,
    description: event.description.trim() || null,
    imageUrl: normalizeImageUrl(event.image),
    organizerName: normalizeOrganizerName(event.organizer),
    venueName,
    address,
    registrationUrl: normalizeOptionalUrl(event.website),
    publishedAt: event.date_utc ? parseUtcDate(event.date_utc) : null,
    sourceUpdatedAt: event.modified_utc
      ? parseUtcDate(event.modified_utc)
      : null,
    availabilityStartsAt: startsAt,
    availabilityEndsAt: endsAt,
    sessions,
  };
}
