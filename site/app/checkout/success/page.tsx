import type { Metadata } from "next";
import { Button, Container, Section, Stack } from "cataplasma-ui-kit";

export const metadata: Metadata = { title: "Order confirmed — Print Shop" };

export default function CheckoutSuccessPage() {
  return (
    <Section py="2xl" className="pt-0">
      <Container measure="measure">
        <Stack gap="md">
          <h1 className="text-heading-project">Thank you for your order</h1>
          <p>
            Placeholder confirmation page. Once Stripe Checkout and the Prodigi
            order pipeline are wired up (see docs/website/website.md), this page
            will show the real order number, a summary of what was ordered, and
            what happens next.
          </p>
          <Button href="/" className="max-w-50">
            Continue shopping
          </Button>
        </Stack>
      </Container>
    </Section>
  );
}
