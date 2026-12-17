export const occurrenceTypes = [
  "delay",
  "address_issue",
  "damage",
  "documentation",
  "communication",
  "other",
] as const;

export type OccurrenceType = (typeof occurrenceTypes)[number];

export type OccurrenceStatus = "pending" | "resolved";

export interface OccurrenceStatusInfo {
  status: OccurrenceStatus;
}

export function isOccurrenceType(value: string): value is OccurrenceType {
  return occurrenceTypes.some((type) => type === value);
}

export function normalizeOccurrenceDescription(
  value: string | null | undefined,
): string {
  return value?.trim() ?? "";
}

export function isValidOccurrenceDescription(value: string): boolean {
  return value.length > 0 && value.length <= 1000;
}

export function hasPendingOccurrences(
  occurrences: readonly OccurrenceStatusInfo[],
): boolean {
  return occurrences.some((occurrence) => occurrence.status === "pending");
}
