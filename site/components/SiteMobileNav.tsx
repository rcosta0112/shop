"use client";

import { useRef, useState } from "react";
import { Avatar, IconButton, NavGroup, NavLink, showModalWithoutRing, cx } from "cataplasma-ui-kit";
import { collectionLabels, collectionOrder } from "@/content/products";
import { contactLinks, legalLinks, profile } from "@/content/site";

const SLIDE_MS = 300;

/**
 * Adapted from cataplasma-ui-kit's `MobileNav` (itself ported from cataplasma.net): same sticky
 * TopBar + slide-in SideMenu `<dialog>` structure and animation. Differences, all because there's
 * no single-page "intro" to scroll past on a multi-route shop:
 * - The identity (avatar/name/title) is always shown in the bar, not revealed only once an
 *   `#intro` section scrolls out of view (there's no such section outside the home page).
 * - Links are real routes, so closing the menu on click is enough — no scrollIntoView/pushState.
 * Content below the identity now mirrors `SiteNav`'s structure (Prints/Contact pinned to the top,
 * legal links pinned to the bottom via `justify-between`) instead of the old single "Shop"
 * (mainLinks) + "Legal" layout, so the two menus stay in sync. The legal-links group renders
 * without a heading, matching `SiteFooter`. One deliberate addition `SiteNav`
 * doesn't have: a standalone "About" link, since `/about` has no other nav entry point on this
 * site (`SiteNav`'s `Profile` renders it with `showAbout={false}`) — dropping it here would make
 * the page unreachable from navigation entirely. No "Cart" link either: cart is reachable instead
 * via the floating `CartButton` (see `layout.tsx`), which replaces the old always-present link.
 */
export function SiteMobileNav() {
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

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-nav px-lg md:px-md lg:hidden">
        <div className="flex items-center gap-sm">
          <Avatar src={profile.avatar} width={40} className="size-10" />
          <div className="flex flex-col text-inverse">
            <span className="text-heading-bar">{profile.name}</span>
            <span className="text-caption">{profile.title}</span>
          </div>
        </div>
        <IconButton
          icon="menu"
          label="Open menu"
          variant="ghost"
          aria-haspopup="dialog"
          aria-controls="side-menu"
          onClick={open}
        />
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
        <div className="relative flex h-full flex-col gap-xl px-lg py-2xl md:px-2xl">
          <IconButton
            icon="close"
            label="Close menu"
            variant="ghost"
            onClick={() => close()}
            className="absolute top-3 right-lg md:right-md"
          />
          <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col justify-between gap-xl">
            <div className="flex flex-col gap-xl">
              <p>
                <NavLink href="/about" onClick={() => close(true)}>
                  About
                </NavLink>
              </p>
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
            <ul className="flex flex-col items-start gap-nav-item">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} onClick={() => close(true)}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
