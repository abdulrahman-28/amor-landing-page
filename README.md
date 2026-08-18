# Amor — Landing Page

A minimal, mobile-first landing page for the **Amor** drive-thru coffee brand.
Built to receive TikTok / Snapchat ad traffic and convert visitors into
**Get Directions** clicks.

Stack: Next.js (App Router) · TypeScript · Tailwind CSS · deployable to Vercel.

## 1. Install

```bash
npm install
```

## 2. Run locally

```bash
cp .env.example .env.local   # then fill in the values you have
npm run dev
```

Open http://localhost:3000. Useful checks:

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build
```

## 3. Logo

The logo lives at `public/logo.svg` and is rendered by
`components/ui/Wordmark.tsx` (used by both Header and Footer).
Replace that file to update the logo everywhere.

Tip: export the SVG with text converted to outlines
(Inkscape: Path > Object to Path) so it renders identically on
devices that don't ship the Georgia font.

## 4. Google Maps (the main CTA)

Set the destination in `.env.local` / Vercel env vars:

```env
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.app.goo.gl/XXXXXXXX
```

Clicking **الموقع / GET DIRECTIONS** records the `directions_click`
event, fires the ad pixels, and opens this URL in a new tab. Until the
variable is set, it falls back to `https://maps.google.com`.

## 5. TikTok Pixel

```env
NEXT_PUBLIC_TIKTOK_PIXEL_ID=XXXXXXXXXX
```

When set, the pixel loads and tracks:

- `PageView` on load
- `FindLocation` on Get Directions click

When unset, no TikTok code is loaded at all.

## 6. Snap Pixel

```env
NEXT_PUBLIC_SNAP_PIXEL_ID=XXXXXXXXXX
```

When set, the pixel loads and tracks:

- `PAGE_VIEW` on load
- `CUSTOM_EVENT_1` on Get Directions click (treat `CUSTOM_EVENT_1` as
  "Directions Click" inside Snap Ads Manager)

When unset, no Snap code is loaded at all.

## 7. UTM tracking

Send each ad creative to the page with UTM parameters:

```text
https://go.amor-sa.com/?utm_source=tiktok&utm_medium=paid&utm_campaign=opening&utm_content=video01
https://go.amor-sa.com/?utm_source=snapchat&utm_medium=paid&utm_campaign=opening&utm_content=video02
```

`lib/utm` reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`
and `utm_term` from the URL (persisting them to `sessionStorage` so they
survive in-app-browser reloads) and attaches them to every first-party
event.

First-party events (`page_view`, `directions_click`, `menu_click`) are
POSTed to `/api/events`. Persistence lives behind the `EventStore`
interface in `lib/analytics/store.ts` — currently it logs events
server-side; swap in a Neon/PostgreSQL implementation there when the
database is ready. No personal information is collected.

## 8. Deploy on Vercel

1. Push the repo to GitHub/GitLab.
2. Import the project in Vercel (framework auto-detected as Next.js).
3. Add the environment variables from `.env.example` in
   **Project → Settings → Environment Variables**.
4. Deploy, then point the `go.amor-sa.com` domain at the project in
   **Settings → Domains**.

## Optional extras

- `NEXT_PUBLIC_MENU_URL` — shows a quiet "المنيو / View Menu" link under
  the CTA (hidden when empty).
- `NEXT_PUBLIC_INSTAGRAM_URL` / `NEXT_PUBLIC_TIKTOK_URL` — footer social
  links (hidden when empty).
