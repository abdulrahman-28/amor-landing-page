/** Event names accepted by the first-party analytics endpoint. */
export const EVENT_NAMES = [
  "page_view",
  "directions_click",
  "menu_click",
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

/** Shape of a first-party analytics event (client payload + stored record). */
export interface AnalyticsEvent {
  event: EventName;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  content: string | null;
  term: string | null;
  path: string;
  timestamp: string;
}
