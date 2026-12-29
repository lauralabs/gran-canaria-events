import { describe, expect, it } from "vitest";
import type { TheEventsCalendarEvent } from "../../../src/ingestion/extractors/the-events-calendar/types";
import { normalizeTheEventsCalendarEvent } from "../../../src/ingestion/normalizers/theEventsCalendar.normalizer";

function createBaseEvent(
  overrides: Partial<TheEventsCalendarEvent> = {},
): TheEventsCalendarEvent {
  return {
    id: 30805,
    title: "Taller de Navidad",
    description: "<p>Actividad gratuita</p>",
    url: "https://eventos.santabrigida.es/eventos/taller-navidad/",
    website: "",
    date_utc: "2026-12-03 16:54:33",
    modified_utc: "2026-12-04 10:00:00",
    utc_start_date: "2026-12-16 10:00:00",
    utc_end_date: "2026-12-16 12:00:00",
    all_day: false,
    cost: "",
    image: false,
    venue: [],
    organizer: [],
    ...overrides,
  };
}

describe("normalizeTheEventsCalendarEvent", () => {
  it("creates a DATE_TIME session and maps structured metadata for a single-day event", () => {
    const rawEvent = createBaseEvent({
      website: "https://inscripciones.santabrigida.es/taller",
      image: {
        url: "https://eventos.santabrigida.es/wp-content/uploads/cartel.jpg",
      },
      venue: {
        venue: "Club Municipal de Mayores",
        address: "C. Mirador de la Villa s/n",
        city: "Santa Brígida",
      },
      organizer: [
        { organizer: "Ayuntamiento de Santa Brígida" },
        { organizer: "Club Municipal de Mayores" },
      ],
    });

    const normalized = normalizeTheEventsCalendarEvent(rawEvent);

    expect(normalized.externalId).toBe("30805");
    expect(normalized.imageUrl).toBe(
      "https://eventos.santabrigida.es/wp-content/uploads/cartel.jpg",
    );
    expect(normalized.venueName).toBe("Club Municipal de Mayores");
    expect(normalized.address).toBe(
      "C. Mirador de la Villa s/n, Santa Brígida",
    );
    expect(normalized.organizerName).toBe(
      "Ayuntamiento de Santa Brígida, Club Municipal de Mayores",
    );
    expect(normalized.registrationUrl).toBe(
      "https://inscripciones.santabrigida.es/taller",
    );
    expect(normalized.publishedAt).toEqual(new Date("2026-12-03T16:54:33Z"));
    expect(normalized.sourceUpdatedAt).toEqual(
      new Date("2026-12-04T10:00:00Z"),
    );
    expect(normalized.sessions).toEqual([
      {
        startsAt: new Date("2026-12-16T10:00:00Z"),
        endsAt: new Date("2026-12-16T12:00:00Z"),
        timePrecision: "DATE_TIME",
        timezone: "Atlantic/Canary",
      },
    ]);
  });

  it("uses ALL_DAY precision when all_day is true on a single-day event", () => {
    const rawEvent = createBaseEvent({
      all_day: true,
      utc_start_date: "2026-12-16 00:00:00",
      utc_end_date: "2026-12-16 23:59:59",
    });

    const normalized = normalizeTheEventsCalendarEvent(rawEvent);

    expect(normalized.sessions).toHaveLength(1);
    expect(normalized.sessions[0]?.timePrecision).toBe("ALL_DAY");
  });

  it("sets availability period without inventing sessions for multi-day events", () => {
    const rawEvent = createBaseEvent({
      utc_start_date: "2026-12-20 11:00:00",
      utc_end_date: "2026-12-23 19:00:00",
    });

    const normalized = normalizeTheEventsCalendarEvent(rawEvent);

    expect(normalized.availabilityStartsAt).toEqual(
      new Date("2026-12-20T11:00:00Z"),
    );
    expect(normalized.availabilityEndsAt).toEqual(
      new Date("2026-12-23T19:00:00Z"),
    );
    expect(normalized.sessions).toEqual([]);
  });

  it("normalizes empty or invalid optional fields to null", () => {
    const rawEvent = createBaseEvent({
      description: "    ",
      website: "not-a-valid-url",
      image: false,
      venue: [],
      organizer: [],
    });

    const normalized = normalizeTheEventsCalendarEvent(rawEvent);

    expect(normalized.description).toBeNull();
    expect(normalized.registrationUrl).toBeNull();
    expect(normalized.imageUrl).toBeNull();
    expect(normalized.venueName).toBeNull();
    expect(normalized.address).toBeNull();
    expect(normalized.organizerName).toBeNull();
  });
});
