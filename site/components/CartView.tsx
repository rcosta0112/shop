"use client";

import { useEffect, useState } from "react";
import { Button, Stack } from "cataplasma-ui-kit";
import {
  type CartItem,
  cartSubtotal,
  getCart,
  removeFromCart,
  updateQuantity,
} from "@/lib/cart";
import { QuantityStepper } from "@/components/QuantityStepper";

export function CartView() {
  const [items, setItems] = useState<CartItem[] | null>(null);

  useEffect(() => {
    const refresh = () => setItems(getCart());
    refresh();
    window.addEventListener("cart:updated", refresh);
    return () => window.removeEventListener("cart:updated", refresh);
  }, []);

  if (items === null) return null;

  if (items.length === 0) {
    return (
      <Stack gap="md">
        <p>Your cart is empty.</p>
        <Button href="/" className="btn-solid btn-solid-light max-w-50">
          Browse the shop
        </Button>
      </Stack>
    );
  }

  return (
    <Stack gap="xl">
      <Stack gap="lg">
        {items.map((item) => (
          <div
            key={item.variantId}
            className="flex flex-wrap items-center justify-between gap-md border-b border-disabled/30 pb-lg"
          >
            <div>
              <p className="text-body-strong">{item.productTitle}</p>
              <p className="text-caption">{item.variantLabel}</p>
            </div>
            <QuantityStepper
              quantity={item.quantity}
              onChange={(q) => updateQuantity(item.variantId, q)}
            />
            <p className="text-body-strong">€{(item.unitPrice * item.quantity).toFixed(2)}</p>
            <button
              type="button"
              className="text-caption underline"
              onClick={() => removeFromCart(item.variantId)}
            >
              Remove
            </button>
          </div>
        ))}
      </Stack>
      <div className="flex items-center justify-between">
        <p className="text-heading-name">Subtotal: €{cartSubtotal(items).toFixed(2)}</p>
        <Button href="/checkout/success" className="btn-solid btn-solid-light">Proceed to checkout</Button>
      </div>
      <p className="text-caption">
        Checkout wires up to Stripe in a later step — this placeholder goes straight to the
        post-payment confirmation page.
      </p>
    </Stack>
  );
}
