"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";

/**
 * layout.tsx renders this after every page's content — except the homepage, which already embeds
 * its own `SiteFooter` inside `CollectionSliderHome`'s `.csd-root` (a full-viewport `position:
 * fixed` overlay). Without this guard, home got a second, hidden copy stacked in normal document
 * flow below the overlay — invisible (covered by the overlay's higher z-index) but still adding to
 * the document's height. Below the `lg` breakpoint, `MainSurface` stops shrinking to fit
 * (`lg:min-h-0 lg:flex-1` only applies at `lg`+), so that hidden footer made `<body>` taller than
 * the viewport: a second, non-interactive scrollbar, since the fixed overlay above it still
 * intercepts all pointer/wheel input.
 */
export function SiteFooterSlot() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <SiteFooter />;
}
