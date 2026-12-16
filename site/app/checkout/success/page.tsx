import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, Container, Section, Stack } from "cataplasma-ui-kit";
import { BackIcon } from "@/components/BackIcon";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

// Dark-canvas treatment matching `TextPage`/`/cart` — see cart/page.tsx's comment. `.btn-solid`
// (not `.btn-solid-light`, which is for the white page body) matches the dark-canvas convention
// (ProductDetail), and keeps contrast safe: the default outline Button's teal-dark border/text
// is only AA-safe on white.
export default function CheckoutSuccessPage() {
  return (
    <Section py="2xl" className="flex flex-1 flex-col pt-0">
      <NextLink
        href="/"
        className="mb-lg inline-flex items-center self-start"
        aria-label="Back"
      >
        <BackIcon className="h-[22px] w-[14px]" />
      </NextLink>
      {/* `pt-4xl` offsets the centering for `SiteFooter`'s own `pt-4xl` — see cart/page.tsx's
          comment. */}
      <div className="flex flex-1 items-center pt-[calc(var(--spacing-3xl)+var(--spacing-4xl))]">
        <Container measure="measure">
          <Stack gap="md" className="text-inverse">
            <h1 className="text-heading-project text-inverse">Thank you for your order</h1>
            <p>
              Placeholder confirmation page. Once Stripe Checkout and the Prodigi
              order pipeline are wired up (see docs/website/website.md), this page
              will show the real order number, a summary of what was ordered, and
              what happens next.
            </p>
            <Button href="/" className="btn-solid max-w-50">
              Continue shopping
            </Button>
          </Stack>
        </Container>
      </div>
    </Section>
  );
}
