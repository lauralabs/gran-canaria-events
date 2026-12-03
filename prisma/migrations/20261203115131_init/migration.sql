-- CreateEnum
CREATE TYPE "ExtractorType" AS ENUM ('THE_EVENTS_CALENDAR');

-- CreateEnum
CREATE TYPE "PriceType" AS ENUM ('FREE', 'PAID', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "RegistrationStatus" AS ENUM ('UPCOMING', 'OPEN', 'CLOSED', 'SOLD_OUT', 'NOT_REQUIRED', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('SCHEDULED', 'CANCELLED', 'POSTPONED', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "TimePrecision" AS ENUM ('DATE_TIME', 'DATE_ONLY', 'ALL_DAY');

-- CreateTable
CREATE TABLE "Municipality" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Municipality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Source" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "baseUrl" TEXT NOT NULL,
    "endpointUrl" TEXT,
    "extractorType" "ExtractorType" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastSuccessfulSyncAt" TIMESTAMPTZ(3),

    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" SERIAL NOT NULL,
    "sourceId" INTEGER NOT NULL,
    "externalId" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "organizerName" TEXT,
    "requirements" TEXT,
    "originMunicipalityId" INTEGER,
    "locationMunicipalityId" INTEGER,
    "venueName" TEXT,
    "address" TEXT,
    "priceType" "PriceType" NOT NULL DEFAULT 'UNKNOWN',
    "priceMin" DECIMAL(10,2),
    "priceMax" DECIMAL(10,2),
    "priceNotes" TEXT,
    "registrationRequired" BOOLEAN,
    "registrationStatus" "RegistrationStatus" NOT NULL DEFAULT 'UNKNOWN',
    "registrationOpensAt" TIMESTAMPTZ(3),
    "registrationClosesAt" TIMESTAMPTZ(3),
    "registrationOpeningPrecision" "TimePrecision",
    "registrationClosingPrecision" "TimePrecision",
    "registrationUrl" TEXT,
    "registrationNotes" TEXT,
    "status" "EventStatus" NOT NULL DEFAULT 'UNKNOWN',
    "isArchived" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMPTZ(3),
    "sourceUpdatedAt" TIMESTAMPTZ(3),
    "firstSeenAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventSession" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "startsAt" TIMESTAMPTZ(3) NOT NULL,
    "endsAt" TIMESTAMPTZ(3),
    "timePrecision" "TimePrecision" NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'Atlantic/Canary',

    CONSTRAINT "EventSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Municipality_name_key" ON "Municipality"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Municipality_slug_key" ON "Municipality"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Source_slug_key" ON "Source"("slug");

-- CreateIndex
CREATE INDEX "Event_originMunicipalityId_idx" ON "Event"("originMunicipalityId");

-- CreateIndex
CREATE INDEX "Event_locationMunicipalityId_idx" ON "Event"("locationMunicipalityId");

-- CreateIndex
CREATE INDEX "Event_registrationOpensAt_idx" ON "Event"("registrationOpensAt");

-- CreateIndex
CREATE INDEX "Event_registrationClosesAt_idx" ON "Event"("registrationClosesAt");

-- CreateIndex
CREATE UNIQUE INDEX "Event_sourceId_externalId_key" ON "Event"("sourceId", "externalId");

-- CreateIndex
CREATE INDEX "EventSession_startsAt_idx" ON "EventSession"("startsAt");

-- CreateIndex
CREATE INDEX "EventSession_endsAt_idx" ON "EventSession"("endsAt");

-- CreateIndex
CREATE UNIQUE INDEX "EventSession_eventId_startsAt_key" ON "EventSession"("eventId", "startsAt");

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_originMunicipalityId_fkey" FOREIGN KEY ("originMunicipalityId") REFERENCES "Municipality"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_locationMunicipalityId_fkey" FOREIGN KEY ("locationMunicipalityId") REFERENCES "Municipality"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventSession" ADD CONSTRAINT "EventSession_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;



-- Municipality check constraints
ALTER TABLE "Municipality"
ADD CONSTRAINT "municipality_name_not_empty"
CHECK (BTRIM("name") <> ''),
ADD CONSTRAINT "municipality_slug_not_empty"
CHECK (BTRIM("slug") <> '');

-- Source check constraints
ALTER TABLE "Source"
ADD CONSTRAINT "source_name_not_empty"
CHECK (BTRIM("name") <> ''),
ADD CONSTRAINT "source_slug_not_empty"
CHECK (BTRIM("slug") <> ''),
ADD CONSTRAINT "source_base_url_not_empty"
CHECK (BTRIM("baseUrl") <> '');

-- Event text check constraints
ALTER TABLE "Event"
ADD CONSTRAINT "event_title_not_empty"
CHECK (BTRIM("title") <> ''),
ADD CONSTRAINT "event_external_id_not_empty"
CHECK (BTRIM("externalId") <> ''),
ADD CONSTRAINT "event_source_url_not_empty"
CHECK (BTRIM("sourceUrl") <> '');

-- Event price check constraints
ALTER TABLE "Event"
ADD CONSTRAINT "event_price_min_non_negative"
CHECK ("priceMin" >= 0),
ADD CONSTRAINT "event_price_max_non_negative"
CHECK ("priceMax" >= 0),
ADD CONSTRAINT "event_price_range_valid"
CHECK ("priceMax" >= "priceMin"),
ADD CONSTRAINT "event_free_price_valid"
CHECK (
    "priceType" <> 'FREE'
    OR (
        ("priceMin" IS NULL OR "priceMin" = 0)
        AND
        ("priceMax" IS NULL OR "priceMax" = 0)
    )
);

-- EventSession check constraints
ALTER TABLE "EventSession"
ADD CONSTRAINT "event_session_date_range_valid"
CHECK ("endsAt" >= "startsAt");


-- Registration precision check constraints
ALTER TABLE "Event"
ADD CONSTRAINT "event_registration_opening_precision_valid"
CHECK (
    ("registrationOpensAt" IS NULL
        AND "registrationOpeningPrecision" IS NULL)
    OR
    ("registrationOpensAt" IS NOT NULL
        AND "registrationOpeningPrecision" IS NOT NULL
        AND "registrationOpeningPrecision" IN ('DATE_TIME', 'DATE_ONLY'))
),
ADD CONSTRAINT "event_registration_closing_precision_valid"
CHECK (
    ("registrationClosesAt" IS NULL
        AND "registrationClosingPrecision" IS NULL)
    OR
    ("registrationClosesAt" IS NOT NULL
        AND "registrationClosingPrecision" IS NOT NULL
        AND "registrationClosingPrecision" IN ('DATE_TIME', 'DATE_ONLY'))
);

-- Registration chronological check constraint
ALTER TABLE "Event"
ADD CONSTRAINT "event_registration_date_range_valid"
CHECK (
    "registrationOpensAt" IS NULL
    OR "registrationClosesAt" IS NULL
    OR (
        CASE
            WHEN "registrationOpeningPrecision" = 'DATE_TIME'
                AND "registrationClosingPrecision" = 'DATE_TIME'
            THEN "registrationClosesAt" >= "registrationOpensAt"
            ELSE
                ("registrationClosesAt" AT TIME ZONE 'Atlantic/Canary')::date
                >=
                ("registrationOpensAt" AT TIME ZONE 'Atlantic/Canary')::date
        END
    )
);

-- Registration status check constraint
ALTER TABLE "Event"
ADD CONSTRAINT "event_registration_status_valid"
CHECK (
    (
        "registrationRequired" IS DISTINCT FROM false
        OR "registrationStatus" IN ('NOT_REQUIRED', 'UNKNOWN')
    )
    AND
    (
        "registrationRequired" IS DISTINCT FROM true
        OR "registrationStatus" <> 'NOT_REQUIRED'
    )
);