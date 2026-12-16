import {
  findUpcomingEvents,
  findEventById,
} from "../repositories/even.repository";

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
