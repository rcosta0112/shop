import type { Metadata } from "next";
import { Button, Container, Section, Stack } from "cataplasma-ui-kit";

export const metadata: Metadata = { title: "Checkout cancelled — Print Shop" };

export default function CheckoutCancelPage() {
  return (
    <Section py="2xl" className="pt-0">
      <Container measure="measure">
        <Stack gap="md">
          <h1 className="text-heading-project">Checkout cancelled</h1>
          <p>Your payment was not completed. Your cart is still saved.</p>
          <Button href="/cart">Back to cart</Button>
        </Stack>
      </Container>
    </Section>
  );
}
