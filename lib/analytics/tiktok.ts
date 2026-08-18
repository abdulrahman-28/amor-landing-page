/**
 * Centralized TikTok Pixel utility.
 *
 * The base pixel is injected by `components/analytics/Pixels.tsx`
 * only when NEXT_PUBLIC_TIKTOK_PIXEL_ID is configured; that base
 * code also fires the initial `ttq.page()` PageView. Every helper
 * here is a defensive no-op when the pixel isn't loaded, so
 * analytics can never break the page or block navigation.
 */

interface TikTokPixel {
  page: () => void;
  track: (event: string, params?: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    ttq?: TikTokPixel;
  }
}

/**
 * Manual PageView. Not called on initial load — the base pixel code
 * already fires `ttq.page()` once; use this only if a virtual
 * navigation ever needs to be recorded.
 */
export function trackTikTokPageView(): void {
  try {
    window.ttq?.page();
  } catch {
    // Pixel failures must never affect the user.
  }
}

/** Standard TikTok event for the "Get Directions" CTA click. */
export function trackTikTokFindLocation(): void {
  try {
    window.ttq?.track("FindLocation");
  } catch {
    // Pixel failures must never affect the user.
  }
}
