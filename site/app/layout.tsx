import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SiteNav } from "@/components/SiteNav";
import { SiteMobileNav } from "@/components/SiteMobileNav";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: "normal",
  display: "block",
});

const poppinsItalic = Poppins({
  variable: "--font-poppins-italic",
  subsets: ["latin", "latin-ext"],
  weight: "300",
  style: "italic",
  display: "block",
});

// Real copy pending — lorem ipsum placeholder only, see docs/website/website.md.
export const metadata: Metadata = {
  title: "Print Shop",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${poppinsItalic.variable} antialiased`}
    >
      <body className="bg-surface">
        <SiteNav />
        <SiteMobileNav />
        <div className="flex min-h-screen flex-col lg:pl-105">
          <main className="flex-1 px-lg md:px-2xl lg:px-3xl">{children}</main>
        </div>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
