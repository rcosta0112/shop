import { NavGroup, NavLink } from "cataplasma-ui-kit";
import { BakaKaijuLogo } from "@/components/BakaKaijuLogo";
import { collectionLabels, collectionOrder } from "@/content/products";
import { contactLinks, legalLinks, profile } from "@/content/site";

/**
 * Store Figma's "Desktop – 1440 · Home" Nav frame (not cataplasma-ui-kit's generic portfolio
 * `Nav`): Bio, then "Prints"/"Contact" link groups pinned to the top and "Legal stuff" pinned to
 * the bottom of the remaining height — all three group headings are visible in Figma now (an
 * earlier version had them hidden; see decision log), hence `NavGroup` for all three rather than
 * plain `<ul>`s. No standalone "About me" link — Figma's Bio node doesn't have one in this
 * version (`/about` is still reachable from `SiteMobileNav`'s `mainLinks`, just not from this
 * sidebar — it's a standalone `NavLink` in `SiteMobileNav` instead, since that's its only nav
 * entry point anywhere on the site). "Prints" links to the Home page's in-page anchors (see
 * `products.ts`'s `collectionOrder`/`collectionLabels`); unlike the Figma prototype's SCROLL_TO
 * reactions these are plain route/anchor links, so they reload the page when navigated to from
 * elsewhere — same as every other nav link here. Figma's own "Prints" group only lists 2 of the
 * page's 3 collections (no link for "Big Moon Tiny Moon") — per owner's explicit request this
 * renders all of `collectionOrder` instead, so every section stays reachable from the sidebar.
 * Per decision log ("Confirmed the store's direction..."): the sidebar having no "Shop"/Cart
 * link is confirmed intentional in the design, not a gap to fill in — cart is reachable instead
 * via the floating `CartButton` (see `layout.tsx`).
 *
 * Bio block: Baka Kaiju's Figma Bio swaps the kit's generic `Profile` (circular photo avatar +
 * name heading + optional title/tagline/about-link) for a logo wordmark + intro paragraph only —
 * structurally different enough from what `Profile` renders that reusing it isn't possible here;
 * built directly instead. See docs/website/website.md for the rebrand write-up.
 */
export function SiteNav() {
  return (
    <header className="sidebar-scroll hidden bg-nav lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:flex lg:w-105 lg:flex-col lg:gap-2xl lg:overflow-y-auto lg:p-3xl nav-compact:lg:py-2xl">
      <div className="flex flex-col gap-sm">
        <BakaKaijuLogo className="mb-xs w-full" />
        <p className="text-body text-inverse whitespace-pre-wrap">{profile.intro}</p>
      </div>
      <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="flex flex-col gap-2xl">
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
        <NavGroup title="Legal stuff">
          {legalLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </NavGroup>
      </nav>
    </header>
  );
}
