"use client";

import { usePathname } from "next/navigation";
import { cx } from "cataplasma-ui-kit";

/**
 * Figma: the Baka Kaiju Store page ("Desktop – 1440 · Home" frame) runs the whole page on the
 * dark canvas, unlike the previous design's white surface behind the product grid. Per owner's
 * call, that originally applied only to Home/Store — every other route (cart, checkout, legal
 * pages, product detail) kept the white surface, because product detail had no Figma mockup yet.
 * It now does ("Desktop – 1440 · Product detail", node 157:74) and it also runs on the dark
 * canvas — only the image itself gets a white mat, not the whole page — so `/shop/[slug]` joins
 * Home here. Cart/checkout/legal pages still have no Figma mockup and keep the white surface.
 * Picking the background here, in one shared wrapper, keeps `layout.tsx` as the single source of
 * truth instead of duplicating the surface chrome per page.
 *
 * `min-h-screen` keeps short pages full-height on mobile (no footer competing for space there).
 * On desktop, `layout.tsx` wraps this in a `lg:flex lg:flex-col` column with `SiteFooter`, so
 * `lg:min-h-0 lg:flex-1` lets this shrink and share height with the footer instead of forcing a
 * full extra viewport above it — the footer then sits right after short content instead of a full
 * screen below it, while still never rising above the viewport bottom (sticky-footer layout).
 *
 * Width cap: the dark-canvas pages (home, product detail) fill the full remaining width next to
 * the sidebar, matching the homepage slider's own fluid `.csd-stage` (no max-width — see
 * `collection-slider.css`), rather than sitting in a centered, capped column with dead space on
 * either side at wide viewports. White-surface pages (cart, checkout, legal) keep the capped,
 * centered reading column — they're text-heavy, not image/layout pages, so an edge-to-edge column
 * would hurt readability rather than help it.
 */
export function MainSurface({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDarkCanvas = pathname === "/" || pathname.startsWith("/shop/");

  return (
    <main
      className={cx(
        "flex min-h-screen flex-col p-lg md:p-2xl lg:min-h-0 lg:w-full lg:flex-1",
        isDarkCanvas ? "bg-canvas" : "bg-surface lg:mx-auto lg:max-w-240",
      )}
    >
      {children}
    </main>
  );
}
