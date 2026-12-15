-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "availabilityEndsAt" TIMESTAMPTZ(3),
ADD COLUMN     "availabilityStartsAt" TIMESTAMPTZ(3);

-- CreateIndex
CREATE INDEX "Event_availabilityStartsAt_idx" ON "Event"("availabilityStartsAt");

-- CreateIndex
CREATE INDEX "Event_availabilityEndsAt_idx" ON "Event"("availabilityEndsAt");
