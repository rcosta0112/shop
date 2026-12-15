"use client";

import { usePathname } from "next/navigation";
import { cx, NavGroup, NavLink } from "cataplasma-ui-kit";
import { contactLinks, legalLinks } from "@/content/site";
import { isDarkCanvasRoute } from "@/lib/pageSurface";

/**
 * Figma: Baka Kaiju Store page, "Footer" node (iUrwNx193V93fuD0vhkrT7, node 67:1230). Built from
 * the same `NavGroup`/`NavLink` pieces as `SiteNav` — the footer's "Contact"/legal-links groups
 * are the same data, just laid out horizontally on a dark band instead of the sidebar's vertical
 * stack. The legal-links group renders without a heading, unlike the sidebar's "Legal stuff"
 * group. The Figma footer's "Prints" group is dropped per owner's request. Always dark
 * (`bg-canvas`), independent of the page surface behind it (`MainSurface` is white only on routes
 * outside `DARK_CANVAS_ROUTES`, which by now is every real route), since the Figma footer is dark
 * on every page it appears on.
 *
 * Width must track `MainSurface`'s own per-route logic (shared via `isDarkCanvasRoute`):
 * dark-canvas routes (home, product detail, the text-heavy pages, cart, checkout) run the footer
 * edge-to-edge next to the sidebar, matching their uncapped main column; any remaining
 * white-surface route caps/centers it at the same `max-w-240` reading column the main content
 * uses. A single fixed width for every route would mismatch one or the other.
 */
export function SiteFooter() {
  const pathname = usePathname();
  const isDarkCanvas = isDarkCanvasRoute(pathname);

  return (
    <footer
      className={cx(
        "bg-canvas px-lg pt-4xl pb-2xl md:px-2xl lg:w-full",
        !isDarkCanvas && "lg:mx-auto lg:max-w-240",
      )}
    >
      <div className="flex flex-col items-start justify-between gap-2xl lg:flex-row">
        <div className="flex flex-col items-start gap-2xl">
          <NavGroup title="Contact">
            {contactLinks.map((link) => (
              <NavLink key={link.href} href={link.href} icon={link.icon}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
          <p className="text-body text-inverse whitespace-pre-line">
            Copyright 2026 Ricardo Costa{"\n"}All Rights Reserved
          </p>
        </div>
        {/* pt-[48px] mimics NavGroup's own title (text-heading-nav, 48px line-height) so this
            list's links align with Contact's, without rendering a heading of its own. */}
        <ul className="flex flex-col items-start gap-nav-item pt-[48px]">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
