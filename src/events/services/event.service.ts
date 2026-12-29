import {
  type EventFilterOptions,
  findUpcomingEvents,
  findEventById,
  findEventsInRange,
} from "../repositories/even.repository";

import { resolveCalendarRange } from "../date-range";
import { findLatestSuccessfulSyncAt } from "../repositories/even.repository";

export function parseEventFilters(
  rawPrice?: string,
  rawRegistration?: string,
): EventFilterOptions {
  const filters: EventFilterOptions = {};

  if (rawPrice === "FREE" || rawPrice === "PAID") {
    filters.priceType = rawPrice;
  }

  if (rawRegistration === "OPEN" || rawRegistration === "NOT_REQUIRED") {
    filters.registrationStatus = rawRegistration;
  }
  if (
    rawRegistration === "UPCOMING" ||
    rawRegistration === "OPEN" ||
    rawRegistration === "NOT_REQUIRED"
  ) {
    filters.registrationStatus = rawRegistration;
  }

  return filters;
}

export async function getUpcomingEvents() {
  const now = new Date();
  return findUpcomingEvents(now);
}

export async function getEventById(id: number) {
  const event = await findEventById(id);

  if (!event || event.isArchived) {
    return null;
  }

  return event;
}

export async function getEventsByCalendarRange(
  rawView?: string,
  rawDate?: string,
  rawPrice?: string,
  RawRegistration?: string,
) {
  const now = new Date();
  const range = resolveCalendarRange(rawView, rawDate, now);
  const filters = parseEventFilters(rawPrice, RawRegistration);

  const events = await findEventsInRange(
    range.rangeStart,
    range.rangeEnd,
    now,
    filters,
  );

  const sortedEvents = [...events].sort((a, b) => {
    const aTime = a.sessions[0]?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.sessions[0]?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  });

  return {
    range,
    filters,
    events: sortedEvents,
  };
}

export async function getLastSuccessfulSyncAt(): Promise<Date | null> {
  return findLatestSuccessfulSyncAt();
}
