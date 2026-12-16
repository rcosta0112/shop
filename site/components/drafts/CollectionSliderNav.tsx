"use client";

import { useState } from "react";
import Link from "next/link";
import { BakaKaijuLogoHorizontal } from "@/components/BakaKaijuLogoHorizontal";
import { BurgerMenuIcon } from "@/components/BurgerMenuIcon";
import { CloseIcon } from "@/components/CloseIcon";
import { CollectionSliderSidebar } from "./CollectionSliderSidebar";

/**
 * Below 1024px the fixed sidebar doesn't fit alongside a full-height slider, so this swaps in the
 * same pattern the real site already uses for mobile (SiteMobileNav): a sticky top bar + a
 * slide-in drawer, both just wrapping the one `CollectionSliderSidebar` so the real sidebar's
 * content/links are identical on every breakpoint. The bar itself mirrors SiteMobileNav's own
 * logo-left/burger-right treatment (`.csd-mobile-bar` in collection-slider.css) so the two mobile
 * bars stay visually identical.
 */
export function CollectionSliderNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="csd-sidebar-desktop">
        <CollectionSliderSidebar />
      </div>

      <header className="csd-mobile-bar">
        <Link href="/" className="csd-mobile-logo">
          <BakaKaijuLogoHorizontal className="h-8 w-auto" />
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          className="csd-mobile-burger"
          onClick={() => setOpen(true)}
        >
          <BurgerMenuIcon className="h-5 w-auto" />
        </button>
      </header>

      {open && (
        <div className="csd-mobile-drawer">
          <button
            type="button"
            aria-label="Close menu"
            className="csd-mobile-drawer-close"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
          <CollectionSliderSidebar onNavigate={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
