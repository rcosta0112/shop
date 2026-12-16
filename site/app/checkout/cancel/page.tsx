import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, Container, Section, Stack } from "cataplasma-ui-kit";
import { BackIcon } from "@/components/BackIcon";

export const metadata: Metadata = {
  title: "Checkout cancelled",
  robots: { index: false, follow: false },
};

// Dark-canvas treatment matching `TextPage`/`/cart` — see cart/page.tsx's comment.
export default function CheckoutCancelPage() {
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
            <h1 className="text-heading-project text-inverse">Checkout cancelled</h1>
            <p>Your payment was not completed. Your cart is still saved.</p>
            <Button href="/cart" className="btn-solid max-w-50">
              Back to cart
            </Button>
          </Stack>
        </Container>
      </div>
    </Section>
  );
}
