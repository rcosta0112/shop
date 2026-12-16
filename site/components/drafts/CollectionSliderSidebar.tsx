import Link from "next/link";
import { NavGroup, NavLink } from "cataplasma-ui-kit";
import { BakaKaijuLogo } from "@/components/BakaKaijuLogo";
import { IntroText } from "@/components/IntroText";
import { collectionLabels, collectionOrder } from "@/content/products";
import { contactLinks, legalLinks, profile } from "@/content/site";

/**
 * Same sidebar as the real site's `SiteNav` (same logo, bio copy, NavGroup/NavLink components
 * and tokens) — not a new design. The one difference: "Prints" links are same-page anchors
 * (`#slug`) instead of `/#slug` — this is mounted at `/` itself, and each collection here is a
 * full-height slider section rather than a grid. `SiteNav` itself is untouched.
 *
 * `onNavigate` is only passed by the mobile drawer instance (`CollectionSliderNav`), never by the
 * always-visible desktop sidebar — reused here as the signal for whether this render is that
 * mobile drawer, to also show the legal-links block `SiteMobileNav` shows (same reasoning: no
 * footer equivalent readily reachable from inside an open mobile nav). The desktop sidebar keeps
 * matching `SiteNav`, which intentionally omits them (legal links live in `SiteFooter` there).
 */
export function CollectionSliderSidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <header className="bg-nav flex h-full w-full flex-col gap-2xl overflow-y-auto p-3xl">
      <div className="flex flex-col gap-sm">
        <Link href="/" className="csd-logo mb-xs block w-full" onClick={onNavigate}>
          <BakaKaijuLogo className="w-full" />
        </Link>
        <IntroText text={profile.intro} className="text-body text-inverse whitespace-pre-wrap" />
      </div>
      <nav
        aria-label="Collections"
        className="flex min-h-0 flex-1 flex-col justify-between gap-2xl"
      >
        <div className="flex flex-col gap-2xl">
          <NavGroup title="Prints">
            {collectionOrder.map((slug) => (
              <NavLink key={slug} href={`#${slug}`} onClick={onNavigate}>
                {collectionLabels[slug]}
              </NavLink>
            ))}
          </NavGroup>
          <NavGroup title="Contact">
            {contactLinks.map((link) => (
              <NavLink key={link.href} href={link.href} icon={link.icon} onClick={onNavigate}>
                {link.label}
              </NavLink>
            ))}
          </NavGroup>
        </div>
        <div>
          {onNavigate && (
            <ul className="flex flex-col items-start gap-nav-item">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} onClick={onNavigate}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
          {/* Explicit spacer, not padding: `header`'s own `pb-3xl` goes uncounted in its
              scrollable overflow once this flex child (`nav`) outgrows it and needs scrolling —
              a long-standing cross-browser quirk where trailing padding on a scroll container is
              dropped once a flex/grid item inside it overflows. A real sized element's height
              always counts. Nested inside this `justify-between` group (rather than a third
              sibling of `nav`) so it stays attached to the legal links instead of splitting the
              `justify-between` gap. */}
          <div aria-hidden className="h-3xl shrink-0" />
        </div>
      </nav>
    </header>
  );
}
