-- CreateEnum
CREATE TYPE "ServiceStatus" AS ENUM ('requested', 'registered', 'planned', 'executing', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "StopType" AS ENUM ('pickup', 'delivery', 'other');

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "client" TEXT NOT NULL,
    "status" "ServiceStatus" NOT NULL DEFAULT 'registered',
    "notes" TEXT,
    "needsAttention" BOOLEAN NOT NULL DEFAULT false,
    "attentionReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceStop" (
    "id" TEXT NOT NULL,
    "sequence" INTEGER NOT NULL,
    "type" "StopType" NOT NULL,
    "description" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "executedAt" TIMESTAMP(3),
    "notes" TEXT,
    "serviceId" TEXT NOT NULL,

    CONSTRAINT "ServiceStop_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Service_status_idx" ON "Service"("status");

-- CreateIndex
CREATE INDEX "Service_needsAttention_idx" ON "Service"("needsAttention");

-- CreateIndex
CREATE INDEX "ServiceStop_serviceId_idx" ON "ServiceStop"("serviceId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceStop_serviceId_sequence_key" ON "ServiceStop"("serviceId", "sequence");

-- AddForeignKey
ALTER TABLE "ServiceStop" ADD CONSTRAINT "ServiceStop_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
