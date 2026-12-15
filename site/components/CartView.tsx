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
import { CheckoutConfirmDialog } from "@/components/CheckoutConfirmDialog";

export function CartView({ storeOpen }: { storeOpen: boolean }) {
  const [items, setItems] = useState<CartItem[] | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const refresh = () => setItems(getCart());
    refresh();
    window.addEventListener("cart:updated", refresh);
    return () => window.removeEventListener("cart:updated", refresh);
  }, []);

  async function handleCheckout() {
    if (!items || items.length === 0) return;
    setShowConfirm(false);
    setIsCheckingOut(true);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productSlug: i.productSlug,
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });
      if (!res.ok) throw new Error("Checkout failed");
      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setCheckoutError("Something went wrong starting checkout. Please try again.");
      setIsCheckingOut(false);
    }
  }

  if (items === null) return null;

  if (items.length === 0) {
    return (
      <Stack gap="md" className="text-inverse">
        <p>Your cart is empty.</p>
        <Button href="/" className="btn-solid max-w-50">
          Browse the shop
        </Button>
      </Stack>
    );
  }

  return (
    <Stack gap="xl" className="text-inverse">
      <Stack gap="lg">
        {items.map((item) => (
          <div
            key={item.variantId}
            className="flex flex-wrap items-center gap-md border-b border-disabled/30 pb-lg"
          >
            <div className="min-w-0 flex-1">
              <p className="text-body-strong">{item.productTitle}</p>
              <p className="text-caption">{item.variantLabel}</p>
            </div>
            <div className="w-28 shrink-0">
              <QuantityStepper
                quantity={item.quantity}
                onChange={(q) => updateQuantity(item.variantId, q)}
              />
            </div>
            <p className="w-20 shrink-0 text-right text-body-strong">
              €{(item.unitPrice * item.quantity).toFixed(2)}
            </p>
            <div className="w-16 shrink-0 text-right">
              <button
                type="button"
                className="text-caption underline"
                onClick={() => removeFromCart(item.variantId)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </Stack>
      <div className="flex items-center justify-between">
        <p className="text-heading-name">Subtotal: €{cartSubtotal(items).toFixed(2)}</p>
        <Button
          href="#"
          className="btn-solid"
          disabled={isCheckingOut || !storeOpen}
          onClick={(e) => {
            e.preventDefault();
            if (storeOpen) setShowConfirm(true);
          }}
        >
          {isCheckingOut ? "Redirecting to checkout…" : "Proceed to checkout"}
        </Button>
      </div>
      {!storeOpen && <p className="text-caption">The shop isn&apos;t open yet — check back soon.</p>}
      {checkoutError && <p className="text-caption">{checkoutError}</p>}
      {showConfirm && (
        <CheckoutConfirmDialog onConfirm={handleCheckout} onCancel={() => setShowConfirm(false)} />
      )}
    </Stack>
  );
}
