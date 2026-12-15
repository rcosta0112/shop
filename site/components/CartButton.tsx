"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cx } from "cataplasma-ui-kit";
import { getCart } from "@/lib/cart";

/**
 * No "cart"/"bag" icon exists in `cataplasma-ui-kit`'s `Icon` component (it only ships the
 * contact-icon set plus a handful of UI glyphs), and that package is an external git dependency,
 * not editable from this repo — so this is a local placeholder glyph, not a design-system icon.
 */
function CartIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 8h12l-1.2 10.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinejoin="round"
      />
      <path d="M9 8V6a3 3 0 1 1 6 0v2" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Floating capsule button to `/cart`, visible once something's in it. Both `SiteNav` and
 * `SiteMobileNav` dropped their static "Cart" link (see those files' comments) — this is the
 * cart's only nav entry point now. Hidden on an empty cart: there's nothing to resume, and no
 * persistent cart affordance beyond this was asked for.
 */
export function CartButton() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const refresh = () => setCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
    refresh();
    window.addEventListener("cart:updated", refresh);
    return () => window.removeEventListener("cart:updated", refresh);
  }, []);

  if (!count) return null;

  return (
    <Link
      href="/cart"
      className={cx(
        "fixed top-[calc(4rem+11px)] right-lg z-30 inline-flex items-center gap-xs rounded-full bg-accent px-lg py-[10.8px]",
        "text-label text-icon-inverse shadow-lg transition-colors hover:bg-accent-hover",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
        "lg:top-[11px] lg:right-[calc(var(--page-bar-width)_+_var(--spacing-md))]",
      )}
    >
      <CartIcon />
      Cart · {count}
    </Link>
  );
}
