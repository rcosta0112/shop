import avatar from "./media/common/rcosta-avatar.jpg";

// Bio copy carried over verbatim from the Baka Kaiju Figma's "Store" page, Nav/Bio node
// (iUrwNx193V93fuD0vhkrT7, node 36:591) — real owner copy, not lorem ipsum. That Bio node has no
// avatar photo/name heading at all (just the logo wordmark + this intro, rendered as one
// paragraph with a blank line in the middle) — see `SiteNav`'s bespoke Bio block, which doesn't
// use the kit's `Profile` component for this reason. `name`/`avatar` are kept here (still used by
// `SiteMobileNav`'s sticky bar, which has no Baka Kaiju mobile mockup yet to replace it with).
export const profile = {
  name: "Ricardo Costa",
  title: "",
  intro:
    "This page has some of my recent illustration work. It's all done in Blender for the most part. I have a really good time working on them.\n\nA bit more <a>about me</a> in case you're curious.",
  avatar,
};

// Real values, confirmed against cataplasma.net's own live Contact links (Figma's Home nav
// doesn't carry real hrefs — these buttons had none in the file).
export const contactLinks = [
  { href: "mailto:info@bakakaiju.com", label: "Email", icon: "email" as const },
  { href: "https://mastodon.art/@rcosta0112", label: "Mastodon", icon: "mastodon" as const },
];

// "Livro de Reclamações" links out to the official complaints-book platform rather than an
// in-site page — required by Portuguese law to be reachable from the site (see
// docs/legal/portugal-specific.md §1); owner opted for a text-only sidebar entry, not the
// official icon that DGC guidance otherwise asks for.
export const legalLinks = [
  { href: "/legal-notice", label: "Company info" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/shipping-returns", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "https://www.livroreclamacoes.pt/inicio", label: "Livro de Reclamações" },
];
