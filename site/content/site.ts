import avatar from "./media/common/rcosta-avatar.jpg";

// Bio copy carried over verbatim from the Store Figma file's "Desktop – 1440 · Home" Nav/Bio
// node — real owner copy, not lorem ipsum. That Bio instance has no title/tagline row (just
// avatar, name, and this one intro paragraph), unlike cataplasma.net's own Profile usage — so
// `title`/`taglines` are left empty rather than inventing placeholder text for a row Figma
// doesn't show. `Profile` still renders that row unconditionally (no "hide title" prop), so an
// empty, invisible row remains in the DOM — a known, flagged imperfection, not a bug to silently
// work around in this repo (`Profile` lives in the separate `cataplasma-ui-kit` package).
export const profile = {
  name: "Ricardo Costa",
  title: "",
  intro:
    "This page has my recent illustration work. Done mostly in Blender with some bits of Photoshop and Figma here and there.",
  avatar,
};

export const taglines: string[] = [];

export const mainLinks = [
  { href: "/", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

// Real values, confirmed against cataplasma.net's own live Contact links (Figma's Home nav
// doesn't carry real hrefs — these buttons had none in the file).
export const contactLinks = [
  { href: "mailto:rcosta@cataplasma.net", label: "Email", icon: "email" as const },
  { href: "https://mastodon.art/@rcosta0112", label: "Mastodon", icon: "mastodon" as const },
];

// "Livro de Reclamações" links out to the official complaints-book platform rather than an
// in-site page — required by Portuguese law to be reachable from the site (see
// docs/legal/portugal-specific.md §1); owner opted for a text-only sidebar entry, not the
// official icon that DGC guidance otherwise asks for.
export const legalLinks = [
  { href: "/legal-notice", label: "Legal notice" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/shipping-returns", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "https://www.livroreclamacoes.pt/inicio", label: "Livro de Reclamações" },
];
