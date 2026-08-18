/**
 * UTM handling for paid traffic (TikTok / Snapchat ads).
 *
 * Params found in the URL are persisted to sessionStorage so they
 * survive reloads inside in-app browsers that may strip the query
 * string. Nothing here ever removes params from the URL.
 */

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export interface UtmParams {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
}

const STORAGE_KEY = "amor_utm";
const MAX_LENGTH = 120;

function sanitize(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, MAX_LENGTH);
  return trimmed || undefined;
}

/** Extract UTM params from a search string. Pure — safe to unit test. */
export function parseUtmParams(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const utm: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = sanitize(params.get(key));
    if (value) utm[key.replace("utm_", "") as keyof UtmParams] = value;
  }
  return utm;
}

/** Resolve UTM params for the current visit (URL first, then session). */
export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  const fromUrl = parseUtmParams(window.location.search);
  try {
    if (Object.keys(fromUrl).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UtmParams) : {};
  } catch {
    return fromUrl;
  }
}
