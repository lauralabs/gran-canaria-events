import type { Extractor } from "../extractor";
import type {
  TheEventsCalendarEvent,
  TheEventsCalendarResponse,
} from "./types";
import { theEventsCalendarResponseSchema } from "./schemas";

export class TheEventsCalendarExtractor implements Extractor<TheEventsCalendarEvent> {
  async extract(endpointUrl: string): Promise<TheEventsCalendarEvent[]> {
    const events: TheEventsCalendarEvent[] = [];
    let nextUrl: string | undefined = endpointUrl;
    const visitedUrls = new Set<string>();

    while (nextUrl) {
      if (visitedUrls.has(nextUrl)) {
        throw new Error(`Pagination loop detected: ${nextUrl}`);
      }

      visitedUrls.add(nextUrl);
      const response = await fetch(nextUrl, {
        signal: AbortSignal.timeout(15000),
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const rawData: unknown = await response.json();
      const data = theEventsCalendarResponseSchema.parse(rawData);

      events.push(...data.events);

      nextUrl = data.next_rest_url ?? undefined;
    }

    return events;
  }
}
