import { DirectionsButton } from "@/components/ui/DirectionsButton";
import { MenuLink } from "@/components/ui/MenuLink";
import { siteConfig } from "@/lib/config/site";

export function Hero() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-10 text-center sm:py-14">
      {/* Oversized serif monogram — a whisper of brand in the background. */}
      <span
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute top-1/2 -right-[14%] -translate-y-1/2 font-serif text-[24rem] leading-none font-medium text-wine/[0.05] italic select-none sm:-right-[6%] sm:text-[38rem]"
      >
        A
      </span>

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <p
          dir="ltr"
          lang="en"
          className="animate-rise flex items-center gap-4 text-[10px] font-medium tracking-[0.42em] text-wine/70 sm:gap-5 sm:text-[11px]"
        >
          <span aria-hidden="true" className="h-px w-8 bg-wine/25 sm:w-12" />
          DRIVE-THRU COFFEE
          <span aria-hidden="true" className="h-px w-8 bg-wine/25 sm:w-12" />
        </p>

        <h1 className="animate-rise mt-6 font-arabic text-[13.5vw]/[1.35] font-medium [animation-delay:100ms] sm:mt-8 sm:text-8xl/[1.3] lg:text-[6.75rem]/[1.25]">
          آمور بطريقك
        </h1>

        <p className="animate-rise mt-4 font-arabic text-lg font-light text-wine/80 [animation-delay:200ms] sm:mt-5 sm:text-xl">
          قهوتك، وأنت بطريقك.
        </p>

        <div className="animate-rise mt-9 flex w-full flex-col items-center gap-4 [animation-delay:300ms] sm:mt-11">
          <DirectionsButton />
          {siteConfig.menuUrl && <MenuLink href={siteConfig.menuUrl} />}
        </div>
      </div>
    </section>
  );
}
