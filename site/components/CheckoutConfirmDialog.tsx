"use client";

import { useEffect } from "react";
import { Button } from "cataplasma-ui-kit";

export function CheckoutConfirmDialog({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
    }
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,10,10,0.92)] p-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Confirm your order"
      onClick={onCancel}
    >
      <div
        className="flex w-full max-w-135 flex-col gap-lg rounded-[12px] bg-overlay p-xl text-inverse shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-heading-name">Before you pay</p>
        <p className="text-body">
          Each print is made to order. Once payment is confirmed, your order goes into
          production immediately and can&apos;t be cancelled or changed — even if you contact us
          right away.
        </p>
        <p className="text-body">
          You&apos;re still covered by your 14-day right of withdrawal after the order is
          delivered — see{" "}
          <a href="/shipping-returns" className="text-link-inverse underline-offset-2 hover:underline">
            Shipping &amp; returns
          </a>{" "}
          for how that works.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-md">
          <button
            type="button"
            className="text-caption underline"
            onClick={onCancel}
          >
            Go back
          </button>
          <Button href="#" className="btn-solid" onClick={(e) => { e.preventDefault(); onConfirm(); }}>
            Confirm &amp; pay
          </Button>
        </div>
      </div>
    </div>
  );
}
