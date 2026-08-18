"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

// Module-level guard: fire exactly once per page load, including
// under React Strict Mode's double effect invocation in development.
let hasTracked = false;

/** Records the first-party `page_view` event. Renders nothing. */
export function PageView() {
  useEffect(() => {
    if (hasTracked) return;
    hasTracked = true;
    trackEvent("page_view");
  }, []);

  return null;
}
