export interface NormalizedEvent {
  externalId: string;
  sourceUrl: string;
  title: string;
  description: string | null;
  availabilityStartsAt: Date | null;
  availabilityEndsAt: Date | null;
  sessions: NormalizedEventSession[];
}

export interface NormalizedEventSession {
  startsAt: Date;
  endsAt: Date | null;
  timePrecision: "DATE_TIME" | "DATE_ONLY" | "ALL_DAY";
  timezone: string;
}
