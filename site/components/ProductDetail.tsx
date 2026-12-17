"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button, Stack } from "cataplasma-ui-kit";
import { VariantPicker } from "@/components/VariantPicker";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ImageZoomModal } from "@/components/ImageZoomModal";
import { ShareLinks } from "@/components/ShareLinks";
import { ProdigiLink } from "@/components/ProdigiLink";
import { addToCart } from "@/lib/cart";
import { getActiveVariants, type Product } from "@/content/products";

const siteUrl = "https://bakakaiju.com";

export function ProductDetail({ product, storeOpen }: { product: Product; storeOpen: boolean }) {
  const variants = getActiveVariants(product);
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  // Undefined until measured — falls back to no cap (`max-h-none`) for the very first paint so
  // there's nothing to flash away; `useLayoutEffect` then sets the real value before the browser
  // paints, so in practice this fallback is never visible.
  const [previewMaxHeight, setPreviewMaxHeight] = useState<number>();

  useLayoutEffect(() => {
    function updatePreviewMaxHeight() {
      const el = previewRef.current;
      if (!el) return;
      // The square's own top offset (header/back-link/padding above it) isn't something a CSS
      // `calc(100vh - ...)` can reach — only this element knows where it actually sits. Measuring
      // it directly, then subtracting a fixed gap (`--spacing-3xl`, 60px — the same top/bottom
      // padding the page itself uses, see `app/shop/[illustration]/page.tsx`'s `py="3xl"`) means
      // the square stops exactly that far short of the fold instead of running flush to the
      // viewport edge, matching the page's own top/bottom rhythm.
      const gapToken = getComputedStyle(document.documentElement).getPropertyValue("--spacing-3xl");
      const gap = parseFloat(gapToken) || 60;
      const top = el.getBoundingClientRect().top;
      setPreviewMaxHeight(window.innerHeight - top - gap);
    }
    updatePreviewMaxHeight();
    window.addEventListener("resize", updatePreviewMaxHeight);
    return () => window.removeEventListener("resize", updatePreviewMaxHeight);
  }, []);

  const variant = variants.find((v) => v.id === variantId) ?? variants[0];
  // The real per-size export (mat baked in) when it exists; otherwise fall back to the single
  // full-bleed product image — no mat, but still the right artwork.
  const previewImage = variant?.previewImage ?? product.image;

  function handleAddToCart() {
    if (!variant) return;
    addToCart({
      productSlug: product.slug,
      productTitle: product.title,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      quantity,
    });
    setAdded(true);
  }

  return (
    <div className="flex flex-col gap-2xl md:flex-row md:items-start">
      {/* The preview column is a square that scales with the available width (`flex-1` on
          `md:`, `w-full` stacked below that) up to a viewport-height cap. Past that point
          `aspect-square` is overridden by the height cap — per spec, a constrained max-height
          wins over the aspect-ratio-derived height without the browser shrinking width back down
          to match — so the box keeps widening and stops being square instead of running off past
          one screen's height. Owner's call: that's preferred over capping width too (dead gap next
          to a fixed-size square) or growing unbounded (preview taller than the viewport).
          The cap (`previewMaxHeight`, computed above) is the viewport height minus the square's
          own top offset minus `<main>`'s side padding — so the box stops short of the fold by the
          same gap as the margin to the sidebar, instead of running flush to the bottom viewport
          edge. That offset can't be reached from a plain CSS `calc(100vh - ...)`, hence measuring
          it in JS rather than doing this with a Tailwind `max-h-[...]` class.
          Row layout switches at `md` (768px), not this project's narrower `sm` (480px): below
          ~700px of actual column width, the fixed 420px text column leaves too little room for a
          usable square next to it — stacking (full-width square on top) reads better there than a
          squeezed sliver. */}
      <div className="flex w-full flex-col md:flex-1">
        <div
          ref={previewRef}
          className="relative aspect-square w-full"
          style={{ maxHeight: previewMaxHeight }}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`View ${product.title} full size`}
            // `!` forces this over Tailwind preflight's `button:not(:disabled) { cursor: pointer }`,
            // which otherwise wins on specificity and silently keeps the cursor as a plain pointer.
            className="absolute inset-0 cursor-zoom-in! bg-nav p-xs"
          >
            {/* `fill` + `object-contain` (not `max-w-full`/`h-full` on an intrinsic-size `<Image>`)
                — that combination caps width without recomputing height, which squashes the image
                whenever the column is narrower than the ratio wants at full height. `fill` sizes to
                this button's own box (set by the aspect-ratio/max-height box above) and
                `object-contain` always scales the image down to fit inside it preserving its real
                aspect ratio, letterboxing rather than ever stretching — no image on this site
                should ever be squashed. */}
            <Image
              src={previewImage}
              alt=""
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-contain"
            />
          </button>
        </div>
        {variant && (
          <p className="text-caption text-inverse mt-xs shrink-0">
            {variant.previewImage
              ? `Shown at actual proportions for ${variant.label}, printed border included.`
              : `Preview shown at ${variant.label} isn't ready yet — showing the full artwork instead.`}
          </p>
        )}
      </div>
      <div className="flex w-full flex-col gap-lg md:w-[420px] md:shrink-0">
        <h1 className="text-heading-project text-inverse">{product.title}</h1>
        <p className="text-inverse">{product.blurb}</p>

        {variants.length === 0 || !variant ? (
          <p className="text-body">Pricing coming soon.</p>
        ) : (
          <Stack gap="lg">
            <VariantPicker variants={variants} selectedId={variant.id} onSelect={setVariantId} />
            <div className="flex items-center gap-md">
              <QuantityStepper quantity={quantity} onChange={setQuantity} />
              <p className="text-heading-name text-inverse uppercase">
                €{(variant.price * quantity).toFixed(2)}{" "}
                <span className="text-caption normal-case">incl. VAT</span>
              </p>
            </div>
            <Button
              href="#"
              className="btn-solid max-w-50"
              disabled={!storeOpen}
              onClick={(e) => {
                e.preventDefault();
                if (storeOpen) handleAddToCart();
              }}
            >
              Add to cart
            </Button>
            {!storeOpen && (
              <p className="text-caption text-inverse" role="status">
                The shop isn&apos;t open yet — check back soon.
              </p>
            )}
            {added && (
              <p className="text-caption text-inverse" role="status">
                Added to cart. <Link href="/cart" className="text-link-inverse underline-offset-2 hover:underline">View cart</Link>
              </p>
            )}
          </Stack>
        )}

        <Stack gap="xs">
          <p className="text-caption text-inverse">
            Printed by <ProdigiLink /> on{" "}
            <a
              href="https://www.prodigi.com/products/prints-and-posters/art-prints/enhanced-matte-art/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-inverse underline-offset-2 hover:underline"
            >
              Enhanced Matte Art paper (EMA) 200g
            </a>{" "}
            — an archival-quality fine art stock.
          </p>
          <p className="text-caption text-inverse">Free shipping within the EU and Portugal.</p>
        </Stack>

        <ShareLinks
          url={`${siteUrl}/shop/${product.slug}`}
          title={product.title}
          image={`${siteUrl}${product.image.src}`}
        />
      </div>
      {zoomOpen && (
        <ImageZoomModal image={previewImage} alt={product.title} onClose={() => setZoomOpen(false)} />
      )}
    </div>
  );
}
