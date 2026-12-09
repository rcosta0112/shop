import { CartButton } from "@/components/CartButton";
import { SiteFooter } from "@/components/SiteFooter";
import { collectionCopy } from "@/content/home";
import { collectionLabels, collectionOrder, getCollectionProducts } from "@/content/products";
import { CollectionSliderNav } from "./CollectionSliderNav";
import { CollectionSliderSection } from "./CollectionSliderSection";

/**
 * First draft of a homepage layout variant inspired by anonymous-project.com's structure:
 * a sidebar listing collections + a slider that fills most of the screen, one collection at a
 * time. Images keep their native aspect ratio (object-contain, 8px white border) rather than
 * cropping to fill.
 *
 * The sidebar reuses the real site's `SiteNav` building blocks as-is (see
 * CollectionSliderSidebar) rather than a new design. Each collection is a full-height,
 * scroll-snapped section (`id={slug}`), reachable both by scrolling and via the sidebar's
 * anchor links — same pattern the real homepage already uses, just with a slider instead of a
 * grid inside each section. `SiteFooter` (the real one, unmodified) closes out the page below
 * the last section; it gets one snap point of its own (`csd-footer-wrap`) so it's reachable by
 * scrolling at all — `scroll-snap-type: y mandatory` with no snap point past the last section
 * would otherwise trap scrolling there — but nothing forces snapping to anything *inside* it.
 *
 * Deliberately isolated from the real homepage (app/page.tsx) and its CSS — see
 * app/draft-collection-slider/collection-slider.css. Nothing here is wired into the live site.
 *
 * `CartButton` is the real site-wide one (unmodified) — root layout.tsx already renders a copy
 * too, but this page's own `.csd-root` is a full-viewport opaque overlay sitting above it (z-50
 * vs. its z-30), so that instance is permanently covered here regardless of cart state. Rendering
 * it again inside the overlay is what actually makes it visible on this page, with the exact same
 * style/behavior (floating, hidden while the cart is empty) as the real homepage.
 */
export function CollectionSliderHome() {
  return (
    <div className="csd-root">
      <CartButton />
      <CollectionSliderNav />
      <div className="csd-main">
        {collectionOrder.map((slug) => (
          <CollectionSliderSection
            key={slug}
            slug={slug}
            title={collectionCopy[slug]?.title ?? collectionLabels[slug]}
            products={getCollectionProducts(slug)}
          />
        ))}
        <div className="csd-footer-wrap">
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
