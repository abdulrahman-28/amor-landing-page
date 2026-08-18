import { getUtmParams } from "@/lib/utm";
import type { AnalyticsEvent, EventName } from "./types";

const ENDPOINT = "/api/events";

/**
 * Fire-and-forget first-party event.
 *
 * Never throws and never blocks navigation: it prefers
 * `navigator.sendBeacon` (survives the page unloading) and silently
 * swallows every failure — analytics must never break the page.
 */
export function trackEvent(event: EventName): void {
  if (typeof window === "undefined") return;
  try {
    const utm = getUtmParams();
    const payload: AnalyticsEvent = {
      event,
      source: utm.source ?? null,
      medium: utm.medium ?? null,
      campaign: utm.campaign ?? null,
      content: utm.content ?? null,
      term: utm.term ?? null,
      path: window.location.pathname,
      timestamp: new Date().toISOString(),
    };
    const body = JSON.stringify(payload);

    if (
      navigator.sendBeacon?.(
        ENDPOINT,
        new Blob([body], { type: "application/json" }),
      )
    ) {
      return;
    }

    void fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Intentionally silent.
  }
}
