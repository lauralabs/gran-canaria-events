export function formatSessionDate(
  startsAt: Date,
  endsAt: Date | null,
  timePrecision: "DATE_TIME" | "DATE_ONLY" | "ALL_DAY",
): string {
  const dateFormatter = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Atlantic/Canary",
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const dateText = dateFormatter.format(startsAt);

  if (timePrecision !== "DATE_TIME") {
    return dateText;
  }

  const timeFormatter = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Atlantic/Canary",
    hour: "2-digit",
    minute: "2-digit",
  });

  const startTime = timeFormatter.format(startsAt);
  const endTime = endsAt ? ` - ${timeFormatter.format(endsAt)}` : "";

  return `${dateText} · ${startTime}${endTime}`;
}
