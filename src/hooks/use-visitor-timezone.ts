"use client";

import { useSyncExternalStore } from "react";
import { OFFICIAL_WEDDING_TIMEZONE, resolveVisitorTimeZone } from "@/lib/timezone";

const emptySubscribe = () => () => {};

/** Returns the visitor's detected IANA timezone on the client, and official timezone during SSR. */
export function useVisitorTimeZone(): string {
  return useSyncExternalStore(
    emptySubscribe,
    resolveVisitorTimeZone,
    () => OFFICIAL_WEDDING_TIMEZONE,
  );
}
