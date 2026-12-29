import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../src/events/repositories/even.repository", () => ({
  findEventById: vi.fn(),
  findEventsInRange: vi.fn(),
}));

import {
  findEventById,
  findEventsInRange,
} from "../../../src/events/repositories/even.repository";
import {
  getEventById,
  getEventsByCalendarRange,
} from "../../../src/events/services/event.service";

describe("event.service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getEventById", () => {
    it("returns the event when it exists and is not archived", async () => {
      const mockEvent = {
        id: 42,
        title: "Concierto en la Plaza",
        isArchived: false,
      };
      vi.mocked(findEventById).mockResolvedValueOnce(mockEvent as never);

      const result = await getEventById(42);

      expect(findEventById).toHaveBeenCalledWith(42);
      expect(result).toEqual(mockEvent);
    });

    it("returns null when the event is archived", async () => {
      vi.mocked(findEventById).mockResolvedValueOnce({
        id: 42,
        title: "Evento pasado",
        isArchived: true,
      } as never);

      const result = await getEventById(42);

      expect(result).toBeNull();
    });

    it("returns null when the event does not exist", async () => {
      vi.mocked(findEventById).mockResolvedValueOnce(null);

      const result = await getEventById(999);

      expect(result).toBeNull();
    });
  });

  describe("getEventsByCalendarRange", () => {
    it("resolves range and filters before querying the repository", async () => {
      vi.mocked(findEventsInRange).mockResolvedValueOnce([] as never);

      const result = await getEventsByCalendarRange(
        "month",
        "2026-12-16",
        "FREE",
        "OPEN",
      );

      expect(findEventsInRange).toHaveBeenCalledTimes(1);
      expect(result.range.view).toBe("month");
      expect(result.range.anchorDate).toBe("2026-12-01");
      expect(result.events).toEqual([]);
    });
  });
});
