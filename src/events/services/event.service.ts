import {
  findUpcomingEvents,
  findEventById,
  findEventsInRange,
} from "../repositories/even.repository";

import { resolveCalendarRange } from "../date-range";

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
) {
  const now = new Date();
  const range = resolveCalendarRange(rawView, rawDate, now);
  const events = await findEventsInRange(range.rangeStart, range.rangeEnd, now);

  const sortedEvents = [...events].sort((a, b) => {
    const aTime = a.sessions[0]?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.sessions[0]?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  });

  return {
    range,
    events: sortedEvents,
  };
}
