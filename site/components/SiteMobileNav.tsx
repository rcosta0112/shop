"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavGroup, NavLink, showModalWithoutRing, cx } from "cataplasma-ui-kit";
import { BakaKaijuLogo } from "@/components/BakaKaijuLogo";
import { BakaKaijuLogoHorizontal } from "@/components/BakaKaijuLogoHorizontal";
import { BurgerMenuIcon } from "@/components/BurgerMenuIcon";
import { CloseIcon } from "@/components/CloseIcon";
import { IntroText } from "@/components/IntroText";
import { collectionLabels, collectionOrder } from "@/content/products";
import { contactLinks, legalLinks, profile } from "@/content/site";

const SLIDE_MS = 300;

/**
 * Adapted from cataplasma-ui-kit's `MobileNav` (itself ported from cataplasma.net): same sticky
 * TopBar + slide-in SideMenu `<dialog>` structure and animation. Differences, all because there's
 * no single-page "intro" to scroll past on a multi-route shop:
 * - The identity is the horizontal wordmark (`BakaKaijuLogoHorizontal`), left-aligned opposite the
 *   burger button per Figma (file iUrwNx193V93fuD0vhkrT7, node 185:733), nudged 4px down from
 *   vertical center (`mt-1`) to match the design's optical balance against the burger's 4px
 *   stroke weight, always shown rather than revealed only once an `#intro` section scrolls out of
 *   view (there's no such section outside the home page).
 * - Links are real routes, so closing the menu on click is enough — no scrollIntoView/pushState.
 * Content below the sticky bar now mirrors `SiteNav`'s structure (square `BakaKaijuLogo` at
 * 100% width, then bio copy, then Prints/Contact pinned to the top, legal links pinned to the
 * bottom via `justify-between`) instead of the old single "Shop" (mainLinks) + "Legal" layout, so
 * the two menus stay in sync — the drawer's own square logo (distinct from the sticky bar's
 * horizontal wordmark above) is per owner's request, for tablet widths too (`md:w-90` drawer).
 * The legal-links group renders without a heading, matching `SiteFooter`. No standalone "About" nav link (removed per
 * owner's request to match `SiteNav`) — `/about` is reachable via the inline link in the bio copy,
 * same as on desktop. No "Cart" link either: cart is reachable instead via the floating `CartButton` (see
 * `layout.tsx`), which replaces the old always-present link.
 */
export function SiteMobileNav() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(false);

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const open = () => {
    showModalWithoutRing(dialogRef.current);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };

  const close = (immediate = false) => {
    setShown(false);
    const delay = immediate || reducedMotion() ? 0 : SLIDE_MS;
    window.setTimeout(() => dialogRef.current?.close(), delay);
  };

  // Home (CollectionSliderHome) is a `position: fixed; inset: 0` overlay that renders its own
  // mobile top bar + drawer (CollectionSliderNav) — without this guard this header still mounted
  // underneath it, invisible but focusable: tabbing from the top of the page reached this burger
  // button before the overlay's own, and activating it opened *this* dialog, which rendered on
  // top of (not behind) the overlay, showing the old nav drawer instead of the real one. See
  // SiteFooterSlot's doc comment for the matching footer-duplication issue.
  if (pathname === "/") return null;

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-nav px-lg md:px-md lg:hidden">
        <Link href="/" className="mt-1">
          <BakaKaijuLogoHorizontal className="h-8 w-auto" />
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls="side-menu"
          onClick={open}
          className={cx(
            "flex size-10 cursor-pointer items-center justify-center",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
          )}
        >
          <BurgerMenuIcon className="h-5 w-auto" />
        </button>
      </header>

      <dialog
        id="side-menu"
        ref={dialogRef}
        tabIndex={-1}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left) close();
        }}
        className={cx(
          "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none bg-nav p-0 outline-none md:w-90 lg:hidden",
          "transition-transform duration-300 ease-out motion-reduce:transition-none",
          "backdrop:bg-canvas/60 backdrop:transition-opacity backdrop:duration-300",
          shown ? "translate-x-0 backdrop:opacity-100" : "translate-x-full backdrop:opacity-0",
        )}
      >
        <div className="relative flex h-full flex-col gap-xl px-lg pt-2xl md:px-2xl">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => close()}
            className={cx(
              "absolute top-3 right-lg flex size-10 cursor-pointer items-center justify-center md:right-md",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
            )}
          >
            <CloseIcon />
          </button>
          <nav
            aria-label="Main"
            className="flex min-h-0 flex-1 flex-col justify-between gap-xl overflow-y-auto"
          >
            <div className="flex flex-col gap-xl">
              <Link href="/" className="mb-xs block w-full" onClick={() => close(true)}>
                <BakaKaijuLogo className="w-full" />
              </Link>
              <IntroText text={profile.intro} className="text-body text-inverse whitespace-pre-wrap" />
              <NavGroup title="Prints">
                {collectionOrder.map((slug) => (
                  <NavLink key={slug} href={`/#${slug}`} onClick={() => close(true)}>
                    {collectionLabels[slug]}
                  </NavLink>
                ))}
              </NavGroup>
              <NavGroup title="Contact">
                {contactLinks.map((link) => (
                  <NavLink
                    key={link.href}
                    href={link.href}
                    icon={link.icon}
                    onClick={() => close(true)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </NavGroup>
            </div>
            <div>
              <ul className="flex flex-col items-start gap-nav-item">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} onClick={() => close(true)}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              {/* Explicit spacer, not padding: trailing padding on a scroll container is dropped
                  from its scrollable overflow in some browsers once content needs scrolling — a
                  real sized element's height always counts instead. Nested one level inside this
                  `justify-between` group (rather than a third sibling of `nav`) so it stays
                  attached to the legal links instead of splitting the `justify-between` gap. */}
              <div aria-hidden className="h-2xl shrink-0" />
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
