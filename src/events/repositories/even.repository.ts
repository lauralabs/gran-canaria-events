import { prisma } from "../../database/client";
import type { NormalizedEvent } from "../../ingestion/normalizers/types";

export async function upsertNormalizedEvent(
  sourceId: number,
  normalizedEvent: NormalizedEvent,
) {
  return prisma.$transaction(async (transaction) => {
    const event = await transaction.event.upsert({
      where: {
        sourceId_externalId: {
          sourceId,
          externalId: normalizedEvent.externalId,
        },
      },
      update: {
        sourceUrl: normalizedEvent.sourceUrl,
        title: normalizedEvent.title,
        description: normalizedEvent.description,
        imageUrl: normalizedEvent.imageUrl,
        organizerName: normalizedEvent.organizerName,
        venueName: normalizedEvent.venueName,
        address: normalizedEvent.address,
        registrationUrl: normalizedEvent.registrationUrl,
        priceType: normalizedEvent.priceType,
        registrationStatus: normalizedEvent.registrationStatus,
        publishedAt: normalizedEvent.publishedAt,
        sourceUpdatedAt: normalizedEvent.sourceUpdatedAt,
        availabilityStartsAt: normalizedEvent.availabilityStartsAt,
        availabilityEndsAt: normalizedEvent.availabilityEndsAt,
        lastSeenAt: new Date(),
      },
      create: {
        sourceId,
        externalId: normalizedEvent.externalId,
        sourceUrl: normalizedEvent.sourceUrl,
        title: normalizedEvent.title,
        description: normalizedEvent.description,
        imageUrl: normalizedEvent.imageUrl,
        organizerName: normalizedEvent.organizerName,
        venueName: normalizedEvent.venueName,
        address: normalizedEvent.address,
        registrationUrl: normalizedEvent.registrationUrl,
        priceType: normalizedEvent.priceType,
        registrationStatus: normalizedEvent.registrationStatus,
        publishedAt: normalizedEvent.publishedAt,
        sourceUpdatedAt: normalizedEvent.sourceUpdatedAt,
        availabilityStartsAt: normalizedEvent.availabilityStartsAt,
        availabilityEndsAt: normalizedEvent.availabilityEndsAt,
      },
    });

    // Replace sessions only when new session data is available.
    if (normalizedEvent.sessions.length > 0) {
      await transaction.eventSession.deleteMany({
        where: {
          eventId: event.id,
        },
      });

      await transaction.eventSession.createMany({
        data: normalizedEvent.sessions.map((session) => ({
          eventId: event.id,
          startsAt: session.startsAt,
          endsAt: session.endsAt,
          timePrecision: session.timePrecision,
          timezone: session.timezone,
        })),
      });
    }

    return event;
  });
}

export async function findUpcomingEvents(fromDate: Date) {
  return prisma.event.findMany({
    where: {
      isArchived: false,
      status: {
        not: "CANCELLED",
      },
      sessions: {
        some: {
          OR: [
            { endsAt: { gte: fromDate } },
            { endsAt: null, startsAt: { gte: fromDate } },
          ],
        },
      },
    },
    include: {
      sessions: {
        where: {
          OR: [
            { endsAt: { gte: fromDate } },
            { endsAt: null, startsAt: { gte: fromDate } },
          ],
        },
        orderBy: {
          startsAt: "asc",
        },
      },
    },
    orderBy: {
      availabilityStartsAt: "asc",
    },
  });
}
export async function findEventById(id: number) {
  return prisma.event.findUnique({
    where: { id },
    include: {
      source: true,
      originMunicipality: true,
      locationMunicipality: true,
      sessions: {
        orderBy: {
          startsAt: "asc",
        },
      },
    },
  });
}

export interface EventFilterOptions {
  priceType?: "FREE" | "PAID";
  registrationStatus?: "UPCOMING" | "OPEN" | "NOT_REQUIRED";
}

export async function findEventsInRange(
  rangeStart: Date,
  rangeEnd: Date,
  fromDate: Date,
  filters: EventFilterOptions = {},
) {
  const effectiveStart = fromDate > rangeStart ? fromDate : rangeStart;

  return prisma.event.findMany({
    where: {
      isArchived: false,
      status: {
        not: "CANCELLED",
      },
      ...(filters.priceType === "FREE"
        ? { priceType: { in: ["FREE", "UNKNOWN"] } }
        : filters.priceType === "PAID"
          ? { priceType: "PAID" }
          : {}),
      ...(filters.registrationStatus
        ? { registrationStatus: filters.registrationStatus }
        : {}),
      sessions: {
        some: {
          startsAt: {
            gte: effectiveStart,
            lt: rangeEnd,
          },
        },
      },
    },
    include: {
      sessions: {
        where: {
          startsAt: {
            gte: effectiveStart,
            lt: rangeEnd,
          },
        },
        orderBy: {
          startsAt: "asc",
        },
      },
    },
  });
}
export async function findLatestSuccessfulSyncAt(): Promise<Date | null> {
  const result = await prisma.source.aggregate({
    where: {
      isActive: true,
      lastSuccessfulSyncAt: { not: null },
    },
    _max: {
      lastSuccessfulSyncAt: true,
    },
  });

  return result._max.lastSuccessfulSyncAt;
}
