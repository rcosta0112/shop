"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Stack } from "cataplasma-ui-kit";
import { VariantPicker } from "@/components/VariantPicker";
import { QuantityStepper } from "@/components/QuantityStepper";
import { addToCart } from "@/lib/cart";
import { getActiveVariants, type Product } from "@/content/products";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const variants = getActiveVariants(product);
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (variants.length === 0) {
    return <p className="text-body">Pricing coming soon.</p>;
  }

  const variant = variants.find((v) => v.id === variantId)!;

  function handleAddToCart() {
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
    <Stack gap="lg">
      <VariantPicker variants={variants} selectedId={variantId} onSelect={setVariantId} />
      <QuantityStepper quantity={quantity} onChange={setQuantity} />
      <p className="text-heading-name">
        €{(variant.price * quantity).toFixed(2)}{" "}
        <span className="text-caption text-primary">incl. VAT, excl. shipping</span>
      </p>
      <Button
        href="#"
        className="btn-solid btn-solid-light max-w-50"
        onClick={(e) => (e.preventDefault(), handleAddToCart())}
      >
        Add to cart
      </Button>
      {added && (
        <p className="text-caption" role="status">
          Added to cart. <Link href="/cart" className="underline underline-offset-2">View cart</Link>
        </p>
      )}
    </Stack>
  );
}
