import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteNav } from "@/components/SiteNav";
import { SiteMobileNav } from "@/components/SiteMobileNav";
import { SiteFooterSlot } from "@/components/SiteFooterSlot";
import { CartButton } from "@/components/CartButton";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { MainSurface } from "@/components/MainSurface";
import "./globals.css";

// Figma's Baka Kaiju "PIXELIFY" heading face isn't a Google Font and the only copy found online
// has a conflicting license (see docs/website/website.md) — substituting Pixelify Sans everywhere
// pixel-style headings are used, per owner's call, until PIXELIFY is sourced legitimately.
const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: "normal",
  display: "block",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: "normal",
  display: "block",
});

const siteUrl = "https://bakakaiju.com";
const siteDescription =
  "Baka Kaiju: illustration prints by Ricardo Costa. Posters, art prints, and more, printed on demand and shipped worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Baka Kaiju - Illustrations",
    template: "%s | Baka Kaiju",
  },
  description: siteDescription,
  keywords: [
    "Baka Kaiju",
    "illustration prints",
    "art prints",
    "posters",
    "Ricardo Costa illustration",
  ],
  authors: [{ name: "Ricardo Costa" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Baka Kaiju - Illustrations",
    description: siteDescription,
    url: siteUrl,
    siteName: "Baka Kaiju",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baka Kaiju - Illustrations",
    description: siteDescription,
  },
  // Advisory opt-out some AI crawlers check, alongside the user-agent rules in app/robots.ts.
  other: {
    robots: "noai, noimageai",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
  // "cover" is required for `env(safe-area-inset-*)` to resolve to anything but 0 on iOS Safari
  // (used by the homepage slider's footer bar, app/collection-slider.css) — without it, content
  // can render fully behind the home indicator / rounded corners on notched devices.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${pixelifySans.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="bg-[#000]">
        <SiteNav />
        <SiteMobileNav />
        <CartButton />
        <div className="page-cap lg:flex lg:min-h-screen lg:flex-col lg:pl-105">
          <MainSurface>{children}</MainSurface>
          <SiteFooterSlot />
        </div>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
