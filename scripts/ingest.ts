import "dotenv/config";

import { prisma } from "../src/database/client";
import { upsertNormalizedEvent } from "../src/events/repositories/even.repository";
import { TheEventsCalendarExtractor } from "../src/ingestion/extractors/the-events-calendar/extractor";
import { normalizeTheEventsCalendarEvent } from "../src/ingestion/normalizers/theEventsCalendar.normalizer";

async function main() {
  console.log("Starting event ingestion...");

  const source = await prisma.source.findUnique({
    where: {
      slug: "santa-brigida-events",
    },
  });

  if (!source) {
    throw new Error("Santa Brígida event source not found");
  }

  const extractor = new TheEventsCalendarExtractor();

  const events = await extractor.extract(source.endpointUrl!);

  console.log(`Events extracted: ${events.length}`);

  let processed = 0;

  for (const event of events) {
    const normalizedEvent = normalizeTheEventsCalendarEvent(event);

    await upsertNormalizedEvent(source.id, normalizedEvent);

    processed++;
  }

  await prisma.source.update({
    where: {
      id: source.id,
    },
    data: {
      lastSuccessfulSyncAt: new Date(),
    },
  });

  console.log(`Events processed: ${processed}`);
  console.log("Event ingestion completed successfully");
}

main()
  .catch((error) => {
    console.error("Event ingestion failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
