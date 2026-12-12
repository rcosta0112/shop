"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { getActiveVariants, type Product } from "@/content/products";

/**
 * Compact size/price/add-to-cart cluster rendered under the caption title in the section footer
 * — this template has no per-image detail page, so buying has to happen right here instead of
 * linking out to `/shop/[slug]`. Deliberately small (native `<select>`, no quantity stepper,
 * "Add to cart" styled as a plain icon+text link rather than a filled button) to stay compact
 * under the title, unlike the full-size `ProductPurchasePanel` used on `/shop/[slug]`.
 *
 * Render with `key={product.slug}` from the caller — that remounts this (resetting the selected
 * variant and "Added" state) whenever the active slide changes, instead of an effect watching it.
 */
export function CollectionSliderBuyBar({ product }: { product: Product }) {
  const variants = getActiveVariants(product);
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const [added, setAdded] = useState(false);

  if (variants.length === 0) {
    return <p className="csd-buy">Pricing coming soon</p>;
  }

  const variant = variants.find((v) => v.id === variantId) ?? variants[0];

  function handleAddToCart() {
    addToCart({
      productSlug: product.slug,
      productTitle: product.title,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="csd-buy">
      <select
        className="csd-buy-select"
        aria-label="Size"
        value={variantId}
        onChange={(e) => setVariantId(e.target.value)}
      >
        {variants.map((v) => (
          <option key={v.id} value={v.id}>
            {v.label}
          </option>
        ))}
      </select>
      <span className="csd-buy-price">€{variant.price}</span>
      <button type="button" className="csd-buy-add" onClick={handleAddToCart}>
        <svg
          className="csd-buy-add-icon"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1h2l1.6 8.4a1 1 0 0 0 1 .8h6.2a1 1 0 0 0 1-.8L14 4H3.2"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="14" r="1" fill="currentColor" />
          <circle cx="12" cy="14" r="1" fill="currentColor" />
        </svg>
        {added ? "Added" : "Add to cart"}
      </button>
      <p className="csd-paper-info">
        — Prints by Prodigi on EMA 200g{" "}
        <a
          href="https://www.prodigi.com/products/prints-and-posters/art-prints/enhanced-matte-art/"
          target="_blank"
          rel="noopener noreferrer"
        >
          More Info
        </a>
      </p>
    </div>
  );
}
