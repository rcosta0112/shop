import { NavLink, Profile } from "cataplasma-ui-kit";
import { collectionLabels, collectionOrder } from "@/content/products";
import { legalLinks, profile, taglines } from "@/content/site";

/**
 * Store Figma's "Desktop – 1440 · Home" Nav frame (not cataplasma-ui-kit's generic portfolio
 * `Nav`): Bio + standalone "About me" link, then Collections/Legal link lists pinned to the top
 * and bottom of the remaining height — both group headings are hidden in Figma, so these render
 * as plain lists rather than `NavGroup` (which always shows its title). Collections link to the
 * Home page's in-page anchors (see `products.ts`'s `collectionOrder`/`collectionLabels`); unlike
 * the Figma prototype's SCROLL_TO reactions these are plain route/anchor links, so they reload
 * the page when navigated to from elsewhere — same as every other nav link here.
 * Per decision log ("Confirmed the store's direction..."): the sidebar having no "Shop"/Cart
 * link is confirmed intentional in the design, not a gap to fill in.
 */
export function SiteNav() {
  return (
    <header className="hidden bg-nav lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:flex lg:w-105 lg:flex-col lg:gap-2xl lg:overflow-y-auto lg:p-3xl nav-compact:lg:py-2xl">
      <div className="flex flex-col gap-xl">
        <Profile {...profile} taglines={taglines} aboutHref="/about" showAbout={false} />
        <NavLink href="/about">About me</NavLink>
      </div>
      <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col justify-between">
        <ul className="flex flex-col items-start gap-nav-item">
          {collectionOrder.map((slug) => (
            <li key={slug}>
              <NavLink href={`/#${slug}`}>{collectionLabels[slug]}</NavLink>
            </li>
          ))}
        </ul>
        <ul className="flex flex-col items-start gap-nav-item">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
