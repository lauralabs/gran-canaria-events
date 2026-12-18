import type { TheEventsCalendarEvent } from "../extractors/the-events-calendar/types";
import type {
  NormalizedEvent,
  NormalizedEventSession,
  NormalizedPriceType,
  NormalizedRegistrationStatus,
} from "./types";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function inferPriceType(
  description: string | null,
): NormalizedPriceType {
  if (!description) return "UNKNOWN";
  const text = stripHtml(description).toLowerCase();

  if (
    /gratuit[oa]|entrada libre|acceso libre|gratis|coste cero|entrada de car[aá]cter gratuito|libre y gratuito/.test(
      text,
    )
  ) {
    return "FREE";
  }
  if (
    /precio\s*:\s*\d|\d+(?:[.,]\d{1,2})?\s*€|\d+(?:[.,]\d{1,2})?\s*euros?|venta de entradas/.test(
      text,
    )
  ) {
    return "PAID";
  }

  return "UNKNOWN";
}

export function inferRegistrationStatus(
  description: string | null,
): NormalizedRegistrationStatus {
  if (!description) return "UNKNOWN";
  const text = stripHtml(description).toLowerCase();

  if (
    /pr[oó]ximamente.*inscripci[oó]n|inscripci[oó]n.*(a partir del|abre el|se abrir[aá])|apertura de inscripciones/.test(
      text,
    )
  ) {
    return "UPCOMING";
  }
  if (
    /requiere inscripci[oó]n|inscripci[oó]n previa|tramitar su inscripci[oó]n|inscripci[oó]n\s*:|plazas limitadas/.test(
      text,
    )
  ) {
    return "OPEN";
  }

  if (
    /acceso (es de car[aá]cter )?libre|entrada libre|hasta completar aforo|sin inscripci[oó]n|convocatoria abierta|invitaci[oó]n a todos los vecinos|dirigido al p[uú]blico general/.test(
      text,
    )
  ) {
    return "NOT_REQUIRED";
  }

  return "UNKNOWN";
}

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
  const description = event.description.trim() || null;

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
    priceType: inferPriceType(description),
    registrationStatus: inferRegistrationStatus(description),
    publishedAt: event.date_utc ? parseUtcDate(event.date_utc) : null,
    sourceUpdatedAt: event.modified_utc
      ? parseUtcDate(event.modified_utc)
      : null,
    availabilityStartsAt: startsAt,
    availabilityEndsAt: endsAt,
    sessions,
  };
}
