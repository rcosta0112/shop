import { NavGroup, NavLink } from "cataplasma-ui-kit";
import { contactLinks, legalLinks } from "@/content/site";

/**
 * Figma: Baka Kaiju Store page, "Footer" node (iUrwNx193V93fuD0vhkrT7, node 67:1230). Built from
 * the same `NavGroup`/`NavLink` pieces as `SiteNav` — the footer's "Contact"/legal-links groups
 * are the same data, just laid out horizontally on a dark band instead of the sidebar's vertical
 * stack. The legal-links group renders without a heading, unlike the sidebar's "Legal stuff"
 * group. The Figma footer's "Prints" group is dropped per owner's request. Always dark
 * (`bg-canvas`), independent of the page surface behind it (`MainSurface` goes white on every
 * route but Home), since the Figma footer is dark on every page it appears on.
 */
export function SiteFooter() {
  return (
    <footer className="bg-canvas px-lg pt-4xl pb-2xl md:px-2xl lg:mx-auto lg:w-full lg:max-w-240">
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
