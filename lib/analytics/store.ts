import type { AnalyticsEvent } from "./types";

/**
 * Persistence abstraction for first-party analytics events.
 *
 * To move to Neon/PostgreSQL later, add e.g.:
 *
 *   class PostgresEventStore implements EventStore {
 *     async save(event: AnalyticsEvent) {
 *       await sql`INSERT INTO events ...`;
 *     }
 *   }
 *
 * and return it from `getEventStore()` when `DATABASE_URL` is set.
 * Nothing else in the app needs to change.
 */
export interface EventStore {
  save(event: AnalyticsEvent): Promise<void>;
}

/** Development / no-database fallback: structured server-side logs. */
class ConsoleEventStore implements EventStore {
  async save(event: AnalyticsEvent): Promise<void> {
    console.log("[amor:event]", JSON.stringify(event));
  }
}

let store: EventStore | null = null;

export function getEventStore(): EventStore {
  store ??= new ConsoleEventStore();
  return store;
}
