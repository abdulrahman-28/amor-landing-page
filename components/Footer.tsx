import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig } from "@/lib/config/site";

export function Footer() {
  const socials = [
    { label: "Instagram", href: siteConfig.instagramUrl },
    { label: "TikTok", href: siteConfig.tiktokUrl },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="border-t border-wine/15 px-6 py-9 text-center">
      <Wordmark className="h-6" />
      <p dir="ltr" lang="en" className="mt-3 text-[11px] tracking-[0.18em] text-wine/70 uppercase">
        Inspired by Luv, served with passion.
      </p>

      {socials.length > 0 && (
        <nav aria-label="Social media" className="mt-5 flex justify-center gap-9">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-[10px] font-medium tracking-[0.32em] text-wine/70 uppercase transition-colors duration-300 hover:text-wine"
            >
              {social.label}
            </a>
          ))}
        </nav>
      )}

      <p dir="ltr" className="mt-5 text-[10px] tracking-[0.24em] text-wine/70">
        © {new Date().getFullYear()} AMOR
      </p>
    </footer>
  );
}
