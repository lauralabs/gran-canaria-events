import { afterEach, describe, expect, it, vi } from "vitest";
import { TheEventsCalendarExtractor } from "../../../src/ingestion/extractors/the-events-calendar/extractor";

function createApiPage(overrides: Record<string, unknown> = {}) {
  return {
    events: [
      {
        id: 101,
        title: "Concierto de Navidad",
        description: "<p>Entrada libre</p>",
        url: "https://eventos.santabrigida.es/eventos/concierto/",
        utc_start_date: "2026-12-18 20:00:00",
        utc_end_date: "2026-12-18 21:00:00",
        all_day: false,
        cost: "",
      },
    ],
    rest_url: "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events",
    next_rest_url: null,
    total: 1,
    total_pages: 1,
    ...overrides,
  };
}

describe("TheEventsCalendarExtractor", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("extracts and concatenates events across paginated responses", async () => {
    const page1Url =
      "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events";
    const page2Url =
      "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events?page=2";

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify(
            createApiPage({
              next_rest_url: page2Url,
              total: 2,
              total_pages: 2,
            }),
          ),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify(
            createApiPage({
              events: [
                {
                  id: 102,
                  title: "Taller Infantil",
                  description: "",
                  url: "https://eventos.santabrigida.es/eventos/taller/",
                  utc_start_date: "2026-12-19 10:00:00",
                  utc_end_date: "2026-12-19 12:00:00",
                  all_day: false,
                  cost: "",
                },
              ],
              rest_url: page2Url,
              next_rest_url: null,
              total: 2,
              total_pages: 2,
            }),
          ),
          { status: 200 },
        ),
      );

    vi.stubGlobal("fetch", fetchMock);

    const extractor = new TheEventsCalendarExtractor();
    const events = await extractor.extract(page1Url);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(events).toHaveLength(2);
    expect(events.map((e) => e.id)).toEqual([101, 102]);
  });

  it("throws an error when a pagination loop is detected", async () => {
    const url =
      "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events";

    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify(
          createApiPage({
            next_rest_url: url,
          }),
        ),
        { status: 200 },
      ),
    );

    vi.stubGlobal("fetch", fetchMock);

    const extractor = new TheEventsCalendarExtractor();

    await expect(extractor.extract(url)).rejects.toThrow(
      `Pagination loop detected: ${url}`,
    );
  });

  it("throws a validation error when the API payload does not match the schema", async () => {
    const url =
      "https://eventos.santabrigida.es/wp-json/tribe/events/v1/events";

    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ unexpected: true }), { status: 200 }),
      );

    vi.stubGlobal("fetch", fetchMock);

    const extractor = new TheEventsCalendarExtractor();

    await expect(extractor.extract(url)).rejects.toThrow();
  });
});
