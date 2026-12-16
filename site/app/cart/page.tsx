import type { Metadata } from "next";
import NextLink from "next/link";
import { Container, Section } from "cataplasma-ui-kit";
import { BackIcon } from "@/components/BackIcon";
import { CartView } from "@/components/CartView";
import { isStoreOpen } from "@/lib/store-status";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false, follow: false },
};

// Dark-canvas treatment matching `TextPage` (about, privacy, etc.): same back link, same
// `text-heading-project text-inverse` title. Not `TextPage` itself — that component's two-column
// meta/body grid is built for static facts, which a cart has none of — but the content is still
// capped at the `measure` reading width rather than running the full fluid page width like
// `ProductDetail`'s image, since this is line items and text, not a product shot.
export default function CartPage() {
  return (
    <Section py="2xl" className="flex flex-1 flex-col pt-0">
      <NextLink
        href="/"
        className="mb-lg inline-flex items-center self-start"
        aria-label="Back"
      >
        <BackIcon className="h-[22px] w-[14px]" />
      </NextLink>
      {/* This box's own bottom edge sits at the top of `SiteFooter`, which still has its own
          `pt-4xl` (120px) before any visible content — so centering plainly within this box looks
          off, too high against what's actually on screen below it. Padding-top (not bottom) on
          *this* box corrects it: centering offsets by half of whatever padding is added, so
          matching that 120px visual gap takes double on this side. Verified by measuring the
          rendered block's vertical center against the back link and the footer's "Contact"
          heading with Playwright — landed on `3xl` (60) + `4xl` (120) = 180px. */}
      <div className="flex flex-1 items-center pt-[calc(var(--spacing-3xl)+var(--spacing-4xl))]">
        <Container measure="measure">
          <h1 className="mb-xl text-heading-project text-inverse">Cart</h1>
          <CartView storeOpen={isStoreOpen()} />
        </Container>
      </div>
    </Section>
  );
}
