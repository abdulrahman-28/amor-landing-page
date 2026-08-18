import type { Metadata, Viewport } from "next";
import { Alexandria, Cormorant_Garamond, Inter } from "next/font/google";
import { Pixels } from "@/components/analytics/Pixels";
import { siteConfig } from "@/lib/config/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Arabic display + text face. Alexandria is a contemporary geometric
 * Arabic family that reads premium at large sizes without feeling
 * decorative or traditional — the Arabic headline is the visual
 * centerpiece of the page.
 */
const arabic = Alexandria({
  subsets: ["arabic"],
  variable: "--font-alexandria",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "ar_SA",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f1e6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${serif.variable} ${sans.variable} ${arabic.variable}`}
    >
      <body className="bg-ivory font-sans text-wine antialiased">
        {children}
        <Pixels />
      </body>
    </html>
  );
}
