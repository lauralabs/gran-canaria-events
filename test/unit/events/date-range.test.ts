import { describe, expect, it } from "vitest";
import { resolveCalendarRange } from "../../../src/events/date-range";

describe("resolveCalendarRange", () => {
  it("resolves Monday-to-Monday week range and navigation dates", () => {
    // Wednesday 2026-12-16 -> Monday 2026-12-14 to Monday 2026-12-21
    const result = resolveCalendarRange("week", "2026-12-16");

    expect(result.view).toBe("week");
    expect(result.anchorDate).toBe("2026-12-14");
    expect(result.rangeStart.toISOString()).toBe("2026-12-14T00:00:00.000Z");
    expect(result.rangeEnd.toISOString()).toBe("2026-12-21T00:00:00.000Z");
    expect(result.prevDate).toBe("2026-12-07");
    expect(result.nextDate).toBe("2026-12-21");
  });

  it("resolves full month range and navigation dates", () => {
    const result = resolveCalendarRange("month", "2026-12-16");

    expect(result.view).toBe("month");
    expect(result.anchorDate).toBe("2026-12-01");
    expect(result.rangeStart.toISOString()).toBe("2026-12-01T00:00:00.000Z");
    expect(result.rangeEnd.toISOString()).toBe("2027-01-01T00:00:00.000Z");
    expect(result.prevDate).toBe("2026-11-01");
    expect(result.nextDate).toBe("2027-01-01");
  });

  it("accounts for Atlantic/Canary summer offset (UTC+1) in July", () => {
    const result = resolveCalendarRange("month", "2026-07-10");

    // 2026-07-01 00:00 WEST (UTC+1) is 2026-06-30T23:00:00.000Z
    expect(result.rangeStart.toISOString()).toBe("2026-06-30T23:00:00.000Z");
  });

  it("falls back to week view and today when invalid parameters are passed", () => {
    const fixedNow = new Date("2026-12-16T12:00:00.000Z");
    const result = resolveCalendarRange("invalid", "not-a-date", fixedNow);

    expect(result.view).toBe("week");
    expect(result.anchorDate).toBe("2026-12-14");
  });
});
