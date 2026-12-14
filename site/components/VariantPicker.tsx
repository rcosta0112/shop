"use client";

import { cx } from "cataplasma-ui-kit";
import type { ProductVariant } from "@/content/products";

type VariantPickerProps = {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
};

// Site-local primitive — no cataplasma.net equivalent (per development-plan.md Part B step 2).
export function VariantPicker({ variants, selectedId, onSelect }: VariantPickerProps) {
  return (
    <fieldset className="flex flex-col gap-xs">
      <legend className="text-body-strong text-inverse">Size</legend>
      <div className="flex flex-wrap gap-xs" role="radiogroup">
        {variants.map((variant) => {
          const selected = variant.id === selectedId;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelect(variant.id)}
              className={cx(
                "min-w-10 rounded-sm border px-3.75 py-xs text-label",
                // Selected: solid teal fill, white text — the "teal button" treatment, same as
                // Add to cart (uses `border-accent`'s global --teal-dark: needs that darker shade
                // for the white text sitting on the fill to clear WCAG AA). Unselected: outline
                // only — no text-on-fill contrast problem, so it uses the brighter `--teal` the
                // rest of this dark-canvas page's non-fill accents use (nav/footer links via
                // `text-link-inverse`), matching Figma and reading far clearer against the near-
                // black canvas than `--teal-dark` does. This component only ever renders on the
                // (dark-canvas) product detail page.
                selected ? "border-accent bg-accent text-icon-inverse" : "border-[var(--teal)] text-inverse",
              )}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
