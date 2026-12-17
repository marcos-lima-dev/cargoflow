/*
  Warnings:

  - You are about to drop the column `attentionReason` on the `Service` table. All the data in the column will be lost.
  - You are about to drop the column `needsAttention` on the `Service` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "OccurrenceType" AS ENUM ('delay', 'address_issue', 'damage', 'documentation', 'communication', 'other');

-- CreateEnum
CREATE TYPE "OccurrenceStatus" AS ENUM ('pending', 'resolved');

-- DropIndex
DROP INDEX "Service_needsAttention_idx";

-- AlterTable
ALTER TABLE "Service" DROP COLUMN "attentionReason",
DROP COLUMN "needsAttention";

-- CreateTable
CREATE TABLE "ServiceOccurrence" (
    "id" TEXT NOT NULL,
    "type" "OccurrenceType" NOT NULL,
    "description" TEXT NOT NULL,
    "status" "OccurrenceStatus" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "serviceId" TEXT NOT NULL,

    CONSTRAINT "ServiceOccurrence_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ServiceOccurrence_serviceId_status_idx" ON "ServiceOccurrence"("serviceId", "status");

-- AddForeignKey
ALTER TABLE "ServiceOccurrence" ADD CONSTRAINT "ServiceOccurrence_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
