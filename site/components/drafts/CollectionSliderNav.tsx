"use client";

import { useState } from "react";
import Link from "next/link";
import { IconButton } from "cataplasma-ui-kit";
import { BakaKaijuLogo } from "@/components/BakaKaijuLogo";
import { CollectionSliderSidebar } from "./CollectionSliderSidebar";

/**
 * Below 1024px the fixed sidebar doesn't fit alongside a full-height slider, so this swaps in the
 * same pattern the real site already uses for mobile (SiteMobileNav): a sticky top bar + a
 * slide-in drawer, both just wrapping the one `CollectionSliderSidebar` so the real sidebar's
 * content/links are identical on every breakpoint.
 */
export function CollectionSliderNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="csd-sidebar-desktop">
        <CollectionSliderSidebar />
      </div>

      <header className="csd-mobile-bar">
        <Link href="/" className="csd-logo csd-mobile-logo">
          <BakaKaijuLogo className="w-full" />
        </Link>
        <IconButton icon="menu" label="Open menu" variant="ghost" onClick={() => setOpen(true)} />
      </header>

      {open && (
        <div className="csd-mobile-drawer">
          <IconButton
            icon="close"
            label="Close menu"
            variant="ghost"
            className="csd-mobile-drawer-close"
            onClick={() => setOpen(false)}
          />
          <CollectionSliderSidebar onNavigate={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
