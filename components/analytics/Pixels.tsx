import Script from "next/script";
import { siteConfig } from "@/lib/config/site";

/**
 * Third-party ad pixels (TikTok + Snap).
 *
 * Each base script is only rendered when its pixel ID is configured,
 * so the page works normally without any ad credentials. The base
 * codes fire the initial PageView / PAGE_VIEW exactly once; click
 * events are fired from `lib/analytics/tiktok.ts` / `snap.ts`.
 *
 * `next/script` with an `id` guarantees single injection — no
 * duplicate initialization, no hydration issues (scripts run only
 * in the browser, after hydration).
 */
export function Pixels() {
  return (
    <>
      {siteConfig.tiktokPixelId && (
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};

  ttq.load("${siteConfig.tiktokPixelId}");
  ttq.page();
}(window, document, 'ttq');`}
        </Script>
      )}
      {siteConfig.snapPixelId && (
        <Script id="snap-pixel" strategy="afterInteractive">
          {`(function (e, t, n) {
  if (e.snaptr) return; var a = e.snaptr = function () { a.handleRequest ? a.handleRequest.apply(a, arguments) : a.queue.push(arguments) };
  a.queue = []; var s = "script"; var r = t.createElement(s); r.async = !0; r.src = n;
  var u = t.getElementsByTagName(s)[0]; u.parentNode.insertBefore(r, u);
})(window, document, "https://sc-static.net/scevent.min.js");
snaptr("init", "${siteConfig.snapPixelId}");
snaptr("track", "PAGE_VIEW");`}
        </Script>
      )}
    </>
  );
}
