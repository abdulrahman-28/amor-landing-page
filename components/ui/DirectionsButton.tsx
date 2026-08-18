"use client";

import { trackSnapDirectionsClick } from "@/lib/analytics/snap";
import { trackTikTokFindLocation } from "@/lib/analytics/tiktok";
import { trackEvent } from "@/lib/analytics/track";
import { siteConfig } from "@/lib/config/site";

/**
 * Primary conversion action.
 *
 * Tracking is strictly fire-and-forget: the anchor navigates
 * natively (new tab) and never waits on — or can be blocked by —
 * any analytics call. Visual styling lives in `.cta-primary`
 * (globals.css).
 */
export function DirectionsButton() {
  const handleClick = () => {
    trackTikTokFindLocation();
    trackEvent("directions_click");
    trackSnapDirectionsClick();
  };

  return (
    <div className="flex w-full flex-col items-center gap-2.5">
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="الموقع — يفتح الخرائط في تبويب جديد"
        className="cta-primary flex min-h-14 w-full max-w-sm items-center justify-center rounded-[18px] px-8 py-4 text-ivory"
      >
        <span className="font-arabic text-[22px]/snug font-medium">
          الموقع
        </span>
      </a>
      <p className="flex items-center gap-1.5 font-arabic text-[13px] font-light text-wine/70">
        افتح الخرائط
        <span aria-hidden="true">←</span>
      </p>
    </div>
  );
}
