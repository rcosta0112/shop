import { NavGroup, NavLink, Profile } from "cataplasma-ui-kit";
import { legalLinks, mainLinks, profile, taglines } from "@/content/site";

/**
 * Adapted from cataplasma-ui-kit's `Nav` (itself ported from cataplasma.net): same fixed
 * 420px sidebar, same Profile block + two NavGroups structure, 1280px breakpoint. Differs from
 * the source only in content — real routes (mainLinks/legalLinks) instead of single-page anchors
 * to project sections, so there's no `projects`/`contactLinks` wiring and no `#bio` target.
 */
export function SiteNav() {
  return (
    <header className="hidden bg-nav lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:block lg:w-105 lg:overflow-y-auto lg:p-3xl nav-compact:lg:py-2xl nav-compact:[&_h2]:leading-10">
      <div className="flex flex-col gap-xl">
        <Profile {...profile} taglines={taglines} aboutHref="/about" showAbout={false} />
        <nav
          aria-label="Main"
          className="flex flex-col gap-xl nav-columns:grid nav-columns:grid-cols-2 nav-columns:items-start nav-columns:[&_a]:whitespace-nowrap"
        >
          <NavGroup title="Shop">
            {mainLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
          <NavGroup title="Legal">
            {legalLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
        </nav>
      </div>
    </header>
  );
}
