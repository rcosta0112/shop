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
      <legend className="text-body-strong">Size</legend>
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
                "min-w-10 rounded-sm border border-accent px-3.75 py-xs text-label",
                // `text-accent` (button accent, light teal), not `text-link` (text-link token,
                // kept darker for actual hyperlinks) — this is a button, not a link.
                selected ? "text-accent" : "text-primary",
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
