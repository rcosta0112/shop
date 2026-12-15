import type { Metadata } from "next";
import { Container, Section } from "cataplasma-ui-kit";
import { CartView } from "@/components/CartView";
import { isStoreOpen } from "@/lib/store-status";

export const metadata: Metadata = { title: "Cart — Print Shop" };

export default function CartPage() {
  return (
    <Section py="2xl" className="pt-0">
      <Container>
        <h1 className="mb-xl text-heading-project">Cart</h1>
        <CartView storeOpen={isStoreOpen()} />
      </Container>
    </Section>
  );
}
