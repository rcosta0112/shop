"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import type { Product } from "@/content/products";
import { CollectionSliderBuyBar } from "./CollectionSliderBuyBar";
import { ShareLinks } from "@/components/ShareLinks";

const siteUrl = "https://bakakaiju.com";

/**
 * One collection's full-height slider section — scrolled to via the sidebar's `#slug` anchors,
 * or via a direct link to one of its own images: `#<product-slug>` (see the deep-link effect
 * below).
 */
export function CollectionSliderSection({
  slug,
  title,
  products,
}: {
  slug: string;
  title: string;
  products: Product[];
}) {
  // loop: true so both autoplay and manual prev/next wrap around seamlessly at the ends.
  //
  // `duration` governs Embla's slide-change animation — not a CSS transition, so there's no
  // separate "easing" setting to swap out: it's a friction-based physics glide (velocity decays
  // by a fixed 0.68/frame each tick), already a smooth deceleration curve rather than a linear or
  // stepped one, so the "abrupt" feel was really just its default speed (duration: 25) being too
  // snappy for a full-bleed image, not the curve shape itself. Measured against this page's own
  // slide width, the default reaches ~95% of the way there in ~470ms; 25 * 1.7 = 42.5, rounded to
  // 43, measures at ~900ms to that same 95% mark — within the physics model, `duration` isn't a
  // literal millisecond count (the friction decay compounds with it), so 70% more `duration`
  // lands on roughly +90% wall-clock here rather than exactly +70%, but it's the direct, correct
  // way to apply "70% longer" against Embla's own API rather than hand-tuning for an exact
  // stopwatch match that would only hold at this one slide width anyway.
  // watchResize: false — Embla's default resize handling reInits on every resize tick (not just
  // once settled), and with loop: true that rebuilds the clone slides each time, visibly
  // snapping/flashing while a window edge is being dragged. Debounced manual reInit below instead.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 43, watchResize: false });
  const sectionRef = useRef<HTMLElement>(null);

  // Synced straight from Embla's own imperative API (an external store, not React state it owns)
  // via useSyncExternalStore rather than an effect + setState — avoids the extra synchronous
  // render-after-mount that the mirrored-state version caused.
  const subscribeToEmblaSelect = useCallback(
    (callback: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", callback);
      emblaApi.on("reInit", callback);
      return () => {
        emblaApi.off("select", callback);
        emblaApi.off("reInit", callback);
      };
    },
    [emblaApi],
  );
  const getSelectedIndex = useCallback(() => emblaApi?.selectedScrollSnap() ?? 0, [emblaApi]);
  const selectedIndex = useSyncExternalStore(subscribeToEmblaSelect, getSelectedIndex, () => 0);

  // Manual resize handling (watchResize: false above) — reInit once 150ms after resizing settles,
  // instead of on every resize tick while a window edge is still being dragged.
  useEffect(() => {
    if (!emblaApi) return;
    let timeoutId: number | undefined;
    const onResize = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => emblaApi.reInit(), 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("resize", onResize);
    };
  }, [emblaApi]);

  // Auto-advance every 9s (3s x3) until the user ever slides, clicks this slider, or scrolls the
  // page — then it's off for good (this component's lifetime, i.e. until the page reloads), not
  // just paused for a bit.
  const AUTOPLAY_INTERVAL_MS = 3000 * 3;
  const autoplayStoppedRef = useRef(false);
  const autoplayIntervalIdRef = useRef<number | null>(null);

  const clearAutoplayInterval = useCallback(() => {
    if (autoplayIntervalIdRef.current !== null) {
      window.clearInterval(autoplayIntervalIdRef.current);
      autoplayIntervalIdRef.current = null;
    }
  }, []);

  const stopAutoplay = useCallback(() => {
    autoplayStoppedRef.current = true;
    clearAutoplayInterval();
  }, [clearAutoplayInterval]);

  // Deep link: visiting #<product-slug> (product slugs are unique across every collection)
  // should land on that exact image, in its collection's section, with no scroll or slide
  // animation — a layout effect so it (mostly) beats first paint instead of flashing slide 1
  // first. Hash fragments never reach the server, so there's no way to SSR the right slide;
  // this is as early as client JS can act. Runs once: a ref guard, not a dependency-array trick,
  // since `emblaApi` legitimately flips from undefined to defined after mount and would otherwise
  // re-run this. Collection-only links (e.g. #eigodojo) aren't handled here — the browser's own
  // native anchor scroll already does that, since `id={slug}` is a real element id.
  const didHandleDeepLinkRef = useRef(false);
  useLayoutEffect(() => {
    if (!emblaApi || didHandleDeepLinkRef.current) return;
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const index = products.findIndex((p) => p.slug === hash);
    if (index === -1) return;
    didHandleDeepLinkRef.current = true;
    stopAutoplay(); // landing on a specifically linked image shouldn't slide away 9s later
    emblaApi.scrollTo(index, true); // true = jump, no animation
    sectionRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, [emblaApi, products, stopAutoplay]);

  // Keep the URL reflecting whatever's actually on screen, so the current view is always
  // bookmarkable/shareable: the hash tracks this section's active slide (product slugs are
  // unique across collections, so no separate collection segment is needed), but only while
  // *this* section is the one in view. An IntersectionObserver (not a scroll-position
  // calculation) decides that — `.csd-main` is the real scroll container (same one autoplay's
  // scroll listener above uses), and each full-height section crosses the 50% threshold roughly
  // when it becomes the dominant one on screen, matching the page's scroll-snap behavior. Plain
  // `history.replaceState` (not `location.hash =`) updates the URL without firing `hashchange` or
  // adding a history entry — scrolling through a whole collection shouldn't produce dozens of
  // Back-button stops.
  const isSectionActiveRef = useRef(false);
  const selectedIndexRef = useRef(selectedIndex);
  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  const syncHashToActiveSlide = useCallback(() => {
    if (!isSectionActiveRef.current) return;
    const activeSlug = products[selectedIndexRef.current]?.slug;
    if (!activeSlug) return;
    if (decodeURIComponent(window.location.hash.slice(1)) !== activeSlug) {
      window.history.replaceState(null, "", `#${activeSlug}`);
    }
  }, [products]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const root = section.closest(".csd-main");
    const observer = new IntersectionObserver(
      ([entry]) => {
        isSectionActiveRef.current = entry.intersectionRatio > 0.5;
        syncHashToActiveSlide();
      },
      { root, threshold: 0.5 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [syncHashToActiveSlide]);

  useEffect(() => {
    syncHashToActiveSlide();
  }, [selectedIndex, syncHashToActiveSlide]);

  useEffect(() => {
    if (!emblaApi) return;

    // A background tab's timers are throttled, not frozen — setInterval ticks still land, just
    // (very) late and batched, so minutes spent on another tab could fire a burst of queued
    // scrollNext() calls the instant this one regains focus, snapping several slides ahead with
    // no visible animation in between (reported as "jumps to the last slide for no reason" after
    // tabbing back in). Tearing the interval down on `visibilitychange` and starting a fresh one
    // on return means hidden time never accumulates ticks at all.
    const startAutoplayInterval = () => {
      if (autoplayStoppedRef.current) return;
      clearAutoplayInterval();
      autoplayIntervalIdRef.current = window.setInterval(() => {
        emblaApi.scrollNext();
      }, AUTOPLAY_INTERVAL_MS);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") clearAutoplayInterval();
      else startAutoplayInterval();
    };

    startAutoplayInterval();
    document.addEventListener("visibilitychange", onVisibilityChange);
    // "pointerDown" fires on both a drag and the mousedown that precedes any click inside the
    // carousel viewport (the click zones included) — covers both interaction kinds at once.
    emblaApi.on("pointerDown", stopAutoplay);

    // Scrolling the page between collections counts as "the user is doing something here" too,
    // even though it's a different element (.csd-main) than the one Embla itself listens on.
    const scrollContainer = sectionRef.current?.closest(".csd-main");
    scrollContainer?.addEventListener("scroll", stopAutoplay, { passive: true });

    return () => {
      clearAutoplayInterval();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      emblaApi.off("pointerDown", stopAutoplay);
      scrollContainer?.removeEventListener("scroll", stopAutoplay);
    };
  }, [emblaApi, stopAutoplay, clearAutoplayInterval, AUTOPLAY_INTERVAL_MS]);

  // Embla's public API has no click-vs-drag disambiguation, so a mouseup that lands back on the
  // same click zone after a drag would otherwise also fire navigation. Track pointer displacement
  // ourselves and only treat it as a tap below a small threshold.
  const pointerDownX = useRef<number | null>(null);
  const onPointerDown = (e: PointerEvent) => {
    pointerDownX.current = e.clientX;
  };
  const wasDrag = (e: MouseEvent) => {
    const moved = pointerDownX.current === null ? 0 : Math.abs(e.clientX - pointerDownX.current);
    return moved >= 10;
  };
  const goPrev = (e: MouseEvent) => {
    if (!wasDrag(e)) emblaApi?.scrollPrev();
  };
  const goNext = (e: MouseEvent) => {
    if (!wasDrag(e)) emblaApi?.scrollNext();
  };

  // The image itself now links straight to `/shop/[slug]` — the zoom/pan view moved to the
  // detail page (see `docs/website/product-detail-page-plan.md`). A drag that ends back over the
  // image shouldn't also navigate, so swallow the click same as goPrev/goNext; Link still needs
  // `preventDefault` here since it fires navigation on click by default.
  const onImageClick = (e: MouseEvent) => {
    if (wasDrag(e)) e.preventDefault();
  };

  // Cursor-following "Buy print" tooltip, shown only while hovering the image itself (not the
  // prev/next click zones, which sit in their own stacking context above it).
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const onImagePointerMove = (e: PointerEvent) => {
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const activeProduct = products[selectedIndex];

  return (
    <section id={slug} ref={sectionRef} className="csd-section">
      <div className="csd-stage">
        <div className="csd-viewport" ref={emblaRef}>
          <div className="csd-track">
            {products.map((product, i) => (
              <div className="csd-slide" key={product.slug}>
                <Link
                  href={`/shop/${product.slug}`}
                  className="csd-slide-img-link"
                  onPointerDown={onPointerDown}
                  onClick={onImageClick}
                  onPointerEnter={() => setHoveredSlug(product.slug)}
                  onPointerMove={onImagePointerMove}
                  onPointerLeave={() => setHoveredSlug(null)}
                  aria-label={`Buy print: ${product.title}`}
                >
                  {/* Autoplay (every 9s) guarantees every slide is shown soon after mount, so
                      lazy-loading would only risk a slide still being blank when it becomes
                      active — loaded eagerly instead, with `priority` on the one visible at
                      first paint. `placeholder="blur"` (free via the static import's generated
                      blurDataURL) covers the gap before a slide's full image finishes loading. */}
                  <Image
                    src={product.image}
                    alt={product.title}
                    className="csd-slide-img"
                    loading="eager"
                    priority={i === 0}
                    placeholder="blur"
                  />
                </Link>
                <button
                  type="button"
                  className="csd-click-zone csd-click-zone--prev"
                  aria-label="Previous image"
                  onPointerDown={onPointerDown}
                  onClick={goPrev}
                />
                <button
                  type="button"
                  className="csd-click-zone csd-click-zone--next"
                  aria-label="Next image"
                  onPointerDown={onPointerDown}
                  onClick={goNext}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="csd-footer">
        <div className="csd-footer-info">
          <p className="csd-section-title">{title}</p>
          {activeProduct && (
            <>
              <p className="csd-caption-title">{activeProduct.title}</p>
              <CollectionSliderBuyBar key={activeProduct.slug} product={activeProduct} />
            </>
          )}
        </div>
        <div className="csd-footer-right">
          <div className="csd-dots">
            {products.map((product, i) => (
              <button
                key={product.slug}
                type="button"
                className="csd-dot"
                aria-current={i === selectedIndex}
                aria-label={`Go to ${product.title}`}
                onClick={() => {
                  stopAutoplay();
                  emblaApi?.scrollTo(i);
                }}
              />
            ))}
          </div>
          {activeProduct && (
            <ShareLinks
              key={activeProduct.slug}
              url={`${siteUrl}/shop/${activeProduct.slug}`}
              title={activeProduct.title}
              image={`${siteUrl}${activeProduct.image.src}`}
            />
          )}
        </div>
      </div>
      {hoveredSlug && (
        <div
          className="csd-cursor-tooltip"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
          aria-hidden="true"
        >
          Buy print
        </div>
      )}
    </section>
  );
}
