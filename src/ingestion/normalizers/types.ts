export type NormalizedPriceType = "FREE" | "PAID" | "UNKNOWN";
export type NormalizedRegistrationStatus =
  "UPCOMING" | "OPEN" | "NOT_REQUIRED" | "UNKNOWN";

export interface NormalizedEvent {
  externalId: string;
  sourceUrl: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  organizerName: string | null;
  venueName: string | null;
  address: string | null;
  registrationUrl: string | null;
  priceType: NormalizedPriceType;
  registrationStatus: NormalizedRegistrationStatus;
  publishedAt: Date | null;
  sourceUpdatedAt: Date | null;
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
