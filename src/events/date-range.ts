export type CalendarView = "day" | "week" | "month";

export interface DateRangeResult {
  view: CalendarView;
  anchorDate: string; // YYYY-MM-DD
  rangeStart: Date;
  rangeEnd: Date; // exclusive upper bound
  prevDate: string; // YYYY-MM-DD
  nextDate: string; // YYYY-MM-DD
  canGoPrev: boolean;
  label: string;
}

const CANARY_TZ = "Atlantic/Canary";

function getCanaryTodayString(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CANARY_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function isValidDateString(value?: string): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return false;
  const check = new Date(Date.UTC(y, m - 1, d));
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  );
}

function parseDateParts(dateStr: string): {
  year: number;
  month: number;
  day: number;
} {
  const [year, month, day] = dateStr.split("-").map(Number) as [
    number,
    number,
    number,
  ];
  return { year, month, day };
}

function formatUtcDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Converts a local wall-clock midnight (YYYY-MM-DD 00:00:00) in Atlantic/Canary
 * into the exact UTC Date instant (handles WET +00:00 and WEST +01:00).
 */
function canaryMidnightToUtc(year: number, month: number, day: number): Date {
  const utcGuess = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
  const tzParts = new Intl.DateTimeFormat("en-US", {
    timeZone: CANARY_TZ,
    timeZoneName: "shortOffset",
  }).formatToParts(utcGuess);

  const offsetStr =
    tzParts.find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const match = offsetStr.match(/^GMT([+-]\d{1,2})(?::(\d{2}))?$/);
  if (!match) {
    return utcGuess;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2] ?? "0");
  const totalOffsetMinutes = hours * 60 + (hours < 0 ? -minutes : minutes);

  return new Date(utcGuess.getTime() - totalOffsetMinutes * 60_000);
}

export function resolveCalendarRange(
  rawView?: string,
  rawDate?: string,
  now: Date = new Date(),
): DateRangeResult {
  const view: CalendarView =
    rawView === "month" ? "month" : rawView === "day" ? "day" : "week";
  const todayStr = getCanaryTodayString(now);
  const anchorDate = isValidDateString(rawDate) ? rawDate : todayStr;

  const { year, month, day } = parseDateParts(anchorDate);
  const anchorUtc = new Date(Date.UTC(year, month - 1, day));

  if (view === "day") {
    const nextDayUtc = new Date(anchorUtc);
    nextDayUtc.setUTCDate(anchorUtc.getUTCDate() + 1);

    const prevDayUtc = new Date(anchorUtc);
    prevDayUtc.setUTCDate(anchorUtc.getUTCDate() - 1);

    const rangeStart = canaryMidnightToUtc(year, month, day);
    const rangeEnd = canaryMidnightToUtc(
      nextDayUtc.getUTCFullYear(),
      nextDayUtc.getUTCMonth() + 1,
      nextDayUtc.getUTCDate(),
    );

    const dayLabel = new Intl.DateTimeFormat("es-ES", {
      timeZone: CANARY_TZ,
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(rangeStart);

    return {
      view,
      anchorDate,
      rangeStart,
      rangeEnd,
      prevDate: formatUtcDate(prevDayUtc),
      nextDate: formatUtcDate(nextDayUtc),
      canGoPrev: anchorDate > todayStr,
      label: dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1),
    };
  }

  if (view === "month") {
    const startUtc = new Date(Date.UTC(year, month - 1, 1));
    const endUtc = new Date(Date.UTC(year, month, 1));
    const prevUtc = new Date(Date.UTC(year, month - 2, 1));
    const currentMonthStart = `${todayStr.slice(0, 7)}-01`;

    const rangeStart = canaryMidnightToUtc(
      startUtc.getUTCFullYear(),
      startUtc.getUTCMonth() + 1,
      1,
    );
    const rangeEnd = canaryMidnightToUtc(
      endUtc.getUTCFullYear(),
      endUtc.getUTCMonth() + 1,
      1,
    );

    const monthLabel = new Intl.DateTimeFormat("es-ES", {
      timeZone: CANARY_TZ,
      month: "long",
      year: "numeric",
    }).format(rangeStart);

    return {
      view,
      anchorDate: formatUtcDate(startUtc),
      rangeStart,
      rangeEnd,
      prevDate: formatUtcDate(prevUtc),
      nextDate: formatUtcDate(endUtc),
      canGoPrev: formatUtcDate(startUtc) > currentMonthStart,
      label: monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1),
    };
  }

  // Week view: Monday (1) to Sunday (7)
  const dayOfWeek = anchorUtc.getUTCDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  const mondayUtc = new Date(anchorUtc);
  mondayUtc.setUTCDate(anchorUtc.getUTCDate() + diffToMonday);

  const nextMondayUtc = new Date(mondayUtc);
  nextMondayUtc.setUTCDate(mondayUtc.getUTCDate() + 7);

  const prevMondayUtc = new Date(mondayUtc);
  prevMondayUtc.setUTCDate(mondayUtc.getUTCDate() - 7);

  const sundayUtc = new Date(mondayUtc);
  sundayUtc.setUTCDate(mondayUtc.getUTCDate() + 6);

  const { year: ty, month: tm, day: td } = parseDateParts(todayStr);
  const todayUtc = new Date(Date.UTC(ty, tm - 1, td));
  const todayDow = todayUtc.getUTCDay();
  const todayMonday = new Date(todayUtc);
  todayMonday.setUTCDate(
    todayUtc.getUTCDate() + (todayDow === 0 ? -6 : 1 - todayDow),
  );

  const rangeStart = canaryMidnightToUtc(
    mondayUtc.getUTCFullYear(),
    mondayUtc.getUTCMonth() + 1,
    mondayUtc.getUTCDate(),
  );
  const rangeEnd = canaryMidnightToUtc(
    nextMondayUtc.getUTCFullYear(),
    nextMondayUtc.getUTCMonth() + 1,
    nextMondayUtc.getUTCDate(),
  );

  const shortFmt = new Intl.DateTimeFormat("es-ES", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  });

  return {
    view,
    anchorDate: formatUtcDate(mondayUtc),
    rangeStart,
    rangeEnd,
    prevDate: formatUtcDate(prevMondayUtc),
    nextDate: formatUtcDate(nextMondayUtc),
    canGoPrev: formatUtcDate(mondayUtc) > formatUtcDate(todayMonday),
    label: `Semana del ${shortFmt.format(mondayUtc)} al ${shortFmt.format(sundayUtc)}`,
  };
}
