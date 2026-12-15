import { findUpcomingEvents } from "../repositories/even.repository";

export async function getUpcomingEvents() {
  const now = new Date();
  return findUpcomingEvents(now);
}
