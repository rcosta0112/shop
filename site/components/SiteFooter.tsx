import { NavGroup, NavLink } from "cataplasma-ui-kit";
import { collectionLabels, collectionOrder } from "@/content/products";
import { contactLinks, legalLinks } from "@/content/site";

/**
 * Figma: Baka Kaiju Store page, "Footer" node (iUrwNx193V93fuD0vhkrT7, node 67:1230). Built from
 * the same `NavGroup`/`NavLink` pieces as `SiteNav` — the footer's "Prints"/"Contact"/"Legal
 * stuff" groups are the same data, just laid out horizontally on a dark band instead of the
 * sidebar's vertical stack. "Prints" renders all of `collectionOrder` rather than Figma's 2-of-3
 * list, matching `SiteNav`'s existing per-owner's-request override (see that component's comment)
 * so the two stay in sync. Always dark (`bg-canvas`), independent of the page surface behind it
 * (`MainSurface` goes white on every route but Home), since the Figma footer is dark on every
 * page it appears on.
 */
export function SiteFooter() {
  return (
    <footer className="bg-canvas px-lg pt-4xl pb-2xl md:px-2xl lg:mx-auto lg:w-full lg:max-w-240">
      <div className="flex flex-col items-start justify-between gap-2xl lg:flex-row">
        <div className="flex flex-col items-start gap-2xl">
          <div className="flex flex-col items-start gap-2xl sm:flex-row sm:gap-3xl">
            <NavGroup title="Prints">
              {collectionOrder.map((slug) => (
                <NavLink key={slug} href={`/#${slug}`}>
                  {collectionLabels[slug]}
                </NavLink>
              ))}
            </NavGroup>
            <NavGroup title="Contact">
              {contactLinks.map((link) => (
                <NavLink key={link.href} href={link.href} icon={link.icon}>
                  {link.label}
                </NavLink>
              ))}
            </NavGroup>
          </div>
          <p className="text-body text-inverse whitespace-pre-line">
            Copyright 2026 Ricardo Costa{"\n"}All Rights Reserved
          </p>
        </div>
        <NavGroup title="Legal stuff">
          {legalLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </NavGroup>
      </div>
    </footer>
  );
}
