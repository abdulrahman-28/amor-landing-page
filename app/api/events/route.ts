import { NextResponse } from "next/server";
import { getEventStore } from "@/lib/analytics/store";
import {
  EVENT_NAMES,
  type AnalyticsEvent,
  type EventName,
} from "@/lib/analytics/types";

const MAX_FIELD_LENGTH = 120;

function cleanField(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, MAX_FIELD_LENGTH);
  return trimmed || null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const event = cleanField(body.event);
  if (!event || !(EVENT_NAMES as readonly string[]).includes(event)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const record: AnalyticsEvent = {
    event: event as EventName,
    source: cleanField(body.source),
    medium: cleanField(body.medium),
    campaign: cleanField(body.campaign),
    content: cleanField(body.content),
    term: cleanField(body.term),
    path: cleanField(body.path) ?? "/",
    timestamp: cleanField(body.timestamp) ?? new Date().toISOString(),
  };

  try {
    await getEventStore().save(record);
  } catch (error) {
    // Persistence failures are logged but never surfaced to the client.
    console.error("[amor:event] failed to persist", error);
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
