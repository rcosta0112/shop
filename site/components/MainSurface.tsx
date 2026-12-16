"use client";

import { usePathname } from "next/navigation";
import { cx } from "cataplasma-ui-kit";
import { isDarkCanvasRoute } from "@/lib/pageSurface";

/**
 * Figma: the Baka Kaiju Store page ("Desktop – 1440 · Home" frame) runs the whole page on the
 * dark canvas, unlike the previous design's white surface behind the product grid. Per owner's
 * call, that originally applied only to Home/Store — every other route (cart, checkout, legal
 * pages, product detail) kept the white surface, because product detail had no Figma mockup yet.
 * It now does ("Desktop – 1440 · Product detail", node 157:74) and it also runs on the dark
 * canvas — only the image itself gets a white mat, not the whole page — so `/shop/[slug]` joins
 * Home here. The text-heavy pages (about, privacy, terms, shipping-returns, legal-notice) now
 * have a Figma mockup too ("Privacy policy" frame, node 176:78) — also a dark canvas — so they
 * join this list as well. Cart and checkout (success/cancel) still have no Figma mockup of their
 * own, but per owner's call they now join the dark canvas too rather than staying the odd ones
 * out with the old white surface — no route is left on it any more. Picking the background here,
 * in one shared wrapper, keeps `layout.tsx` as the single source of truth instead of duplicating
 * the surface chrome per page.
 *
 * `min-h-screen` keeps short pages full-height on mobile (no footer competing for space there).
 * On desktop, `layout.tsx` wraps this in a `lg:flex lg:flex-col` column with `SiteFooter`, so
 * `lg:min-h-0 lg:flex-1` lets this shrink and share height with the footer instead of forcing a
 * full extra viewport above it — the footer then sits right after short content instead of a full
 * screen below it, while still never rising above the viewport bottom (sticky-footer layout).
 *
 * Width cap: the dark-canvas pages fill the full remaining width next to the sidebar, matching
 * the homepage slider's own fluid `.csd-stage` (no max-width — see `collection-slider.css`),
 * rather than sitting in a centered, capped column with dead space on either side at wide
 * viewports — `TextPage`'s own fixed-width meta column + capped body column need that full width
 * to ever reach their own spec (see its doc comment). The white-surface branch below is now only
 * reachable by routes outside `DARK_CANVAS_ROUTES` (e.g. `/draft-original-home`), since every
 * real route is on the dark canvas.
 */
export function MainSurface({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDarkCanvas = isDarkCanvasRoute(pathname);
  // Home's content (CollectionSliderHome) is a `position: fixed; inset: 0` overlay that already
  // fills the viewport on its own — it contributes no flow height here, so `min-h-screen` would
  // only add dead space below `lg` (on top of the sticky mobile-nav header's own height, pushing
  // the document past the viewport — a second, non-interactive scrollbar hidden under the
  // overlay; see SiteFooterSlot's comment for the matching footer-duplication issue).
  const isHome = pathname === "/";

  return (
    <main
      className={cx(
        "flex flex-col p-lg md:p-2xl lg:min-h-0 lg:w-full lg:flex-1",
        isHome ? "min-h-0 p-0 md:p-0" : "min-h-screen",
        isDarkCanvas ? "bg-canvas" : "bg-surface lg:mx-auto lg:max-w-240",
      )}
    >
      {children}
    </main>
  );
}
