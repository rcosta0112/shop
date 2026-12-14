"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button, Stack } from "cataplasma-ui-kit";
import { VariantPicker } from "@/components/VariantPicker";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ImageZoomModal } from "@/components/ImageZoomModal";
import { addToCart } from "@/lib/cart";
import { getActiveVariants, type Product } from "@/content/products";

export function ProductDetail({ product }: { product: Product }) {
  const variants = getActiveVariants(product);
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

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
    <div className="grid grid-cols-1 gap-2xl sm:grid-cols-2">
      {/* No fixed height here — the column is a grid item, so it stretches (CSS Grid's default
          `align-items: stretch`) to match the info column's height instead of a hardcoded px
          value. That still avoids layout shift across variant switches: the info column's height
          doesn't change when the size changes, only the media column does, and it's now driven by
          the stable column rather than by its own (variable, per-variant) image aspect ratio. */}
      <div className="flex w-full flex-col">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`View ${product.title} full size`}
          className="relative min-h-0 w-full flex-1 cursor-zoom-in bg-nav p-xs"
        >
          {/* `fill` + `object-contain` (not `max-w-full`/`h-full` on an intrinsic-size `<Image>`)
              — that combination caps width without recomputing height, which squashes the image
              whenever the column is narrower than the ratio wants at full height. `fill` sizes to
              this button's own box (set by the flex layout above) and `object-contain` always
              scales the image down to fit inside it preserving its real aspect ratio, letterboxing
              rather than ever stretching — no image on this site should ever be squashed. */}
          <Image
            src={previewImage}
            alt=""
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </button>
        {variant && (
          <p className="text-caption text-inverse mt-xs shrink-0">
            {variant.previewImage
              ? `Shown at actual proportions for ${variant.label}, printed border included.`
              : `Preview shown at ${variant.label} isn't ready yet — showing the full artwork instead.`}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-lg">
        <h1 className="text-heading-project text-inverse uppercase">{product.title}</h1>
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
              onClick={(e) => (e.preventDefault(), handleAddToCart())}
            >
              Add to cart
            </Button>
            {added && (
              <p className="text-caption text-inverse" role="status">
                Added to cart. <Link href="/cart" className="text-link-inverse underline-offset-2 hover:underline">View cart</Link>
              </p>
            )}
          </Stack>
        )}

        <Stack gap="xs">
          <p className="text-caption text-inverse">
            Printed by Prodigi on Enhanced Matte Art paper (EMA) 200g — an archival-quality fine
            art stock, color-matched to what you see here rather than a generic poster print.{" "}
            <a
              href="https://www.prodigi.com/products/prints-and-posters/art-prints/enhanced-matte-art/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-inverse underline-offset-2 hover:underline"
            >
              More info
            </a>
          </p>
          <p className="text-caption text-inverse">Free shipping within the EU and Portugal.</p>
        </Stack>
      </div>
      {zoomOpen && (
        <ImageZoomModal image={previewImage} alt={product.title} onClose={() => setZoomOpen(false)} />
      )}
    </div>
  );
}
