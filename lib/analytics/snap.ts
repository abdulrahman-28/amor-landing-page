/**
 * Centralized Snap Pixel utility.
 *
 * The base pixel is injected by `components/analytics/Pixels.tsx`
 * only when NEXT_PUBLIC_SNAP_PIXEL_ID is configured; that base code
 * also fires the initial PAGE_VIEW. Every helper here is a defensive
 * no-op when the pixel isn't loaded.
 */

type SnapPixel = (
  method: string,
  event: string,
  params?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    snaptr?: SnapPixel;
  }
}

/** CUSTOM_EVENT_1 = "Directions Click" in Snap Ads Manager. */
export function trackSnapDirectionsClick(): void {
  try {
    window.snaptr?.("track", "CUSTOM_EVENT_1");
  } catch {
    // Pixel failures must never affect the user.
  }
}
