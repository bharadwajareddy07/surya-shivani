import type { Language } from "@/data/wedding";

export const OFFICIAL_WEDDING_TIMEZONE = "America/New_York";

export interface FormattedWeddingDateTime {
  dateFull: string;
  dateShort: string;
  time: string;
  timeZone: string;
  timeZoneShort: string;
  isOfficialTimeZone: boolean;
}

/** Validate an IANA timezone string using Intl.DateTimeFormat, falling back to official timezone. */
export function normalizeTimeZone(timeZone?: string | null): string {
  if (!timeZone || typeof timeZone !== "string") {
    return OFFICIAL_WEDDING_TIMEZONE;
  }
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return timeZone;
  } catch {
    return OFFICIAL_WEDDING_TIMEZONE;
  }
}

/** Detect the visitor's IANA timezone, falling back to Greensboro's official timezone. */
export function resolveVisitorTimeZone(): string {
  try {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return normalizeTimeZone(detected);
  } catch {
    return OFFICIAL_WEDDING_TIMEZONE;
  }
}

/**
 * Format the fixed wedding instant into the given IANA timezone.
 * Uses native Date + Intl.DateTimeFormat so DST and date rollovers are handled accurately.
 */
export function formatWeddingDateTime(
  dateISO: string,
  requestedTimeZone: string | undefined,
  language: Language,
): FormattedWeddingDateTime {
  const timeZone = normalizeTimeZone(requestedTimeZone);
  const weddingInstant = new Date(dateISO);
  const locale = language === "te" ? "te-IN" : "en-US";

  const dateFull = new Intl.DateTimeFormat(locale, {
    timeZone,
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(weddingInstant);

  const dateShort = new Intl.DateTimeFormat(language === "te" ? "te-IN" : "en-GB", {
    timeZone,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(weddingInstant);

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(weddingInstant);

  const tzParts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "short",
  }).formatToParts(weddingInstant);
  const timeZoneShort =
    tzParts.find((part) => part.type === "timeZoneName")?.value ?? timeZone;

  return {
    dateFull,
    dateShort,
    time,
    timeZone,
    timeZoneShort,
    isOfficialTimeZone: timeZone === OFFICIAL_WEDDING_TIMEZONE,
  };
}
