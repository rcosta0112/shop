import avatar from "./media/common/rcosta-avatar.jpg";

// Real copy pending — see docs/website/website.md. cataplasma.net has no shop/product content
// to carry over, so the fields below are lorem ipsum placeholders only, not final copy.
export const profile = {
  name: "Print Shop",
  title: "Lorem ipsum",
  intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  avatar,
};

/** Rotating tagline under the title — same mechanic as cataplasma.net's Profile. Placeholder only. */
export const taglines = ["Lorem ipsum", "Dolor sit amet", "Consectetur adipiscing", "Sed do eiusmod"];

export const mainLinks = [
  { href: "/", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export const legalLinks = [
  { href: "/legal-notice", label: "Legal notice" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/shipping-returns", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy policy" },
];
