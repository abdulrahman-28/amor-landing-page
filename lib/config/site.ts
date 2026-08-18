/**
 * Centralized site configuration.
 *
 * Every external value lives here and is driven by environment
 * variables, so links and pixel IDs can be changed per environment
 * without touching component code.
 */

function optional(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export const siteConfig = {
  name: "Amor",
  title: "Amor | Drive-Thru Coffee",
  description: "Your daily coffee stop, made with Amor.",

  /** Canonical site URL, used for metadata / Open Graph. */
  url: optional(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://go.amor-sa.com",

  /** Primary conversion target — opened by the "Get Directions" CTA. */
  mapsUrl:
    optional(process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL) ??
    "https://maps.google.com",

  /** Optional secondary action — the menu link is hidden when unset. */
  menuUrl: optional(process.env.NEXT_PUBLIC_MENU_URL),

  /** Ad pixels — each integration only loads when its ID is set. */
  tiktokPixelId: optional(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
  snapPixelId: optional(process.env.NEXT_PUBLIC_SNAP_PIXEL_ID),

  /** Social links — hidden in the footer when unset. */
  instagramUrl: optional(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  tiktokUrl: optional(process.env.NEXT_PUBLIC_TIKTOK_URL),
} as const;
