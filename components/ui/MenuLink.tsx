"use client";

import { trackEvent } from "@/lib/analytics/track";

/**
 * Deliberately quiet secondary action. Only rendered when
 * NEXT_PUBLIC_MENU_URL is configured (see Hero).
 */
export function MenuLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("menu_click")}
      className="inline-flex min-h-12 items-center gap-3 px-3 font-arabic text-sm font-light text-wine/70 transition-colors duration-300 hover:text-wine"
    >
      <span aria-hidden="true" className="h-px w-5 bg-wine/25" />
      المنيو
      <span aria-hidden="true" className="h-px w-5 bg-wine/25" />
    </a>
  );
}
