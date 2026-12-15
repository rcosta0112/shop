import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { RevealAddress } from "@/components/RevealAddress";
import { EmailLink } from "@/components/EmailLink";

export const metadata: Metadata = { title: "Terms & conditions — Print Shop" };

// Boilerplate covering the CRD Art. 6(1) pre-contractual disclosure set, drafted from
// docs/legal/consumer-protection.md §§2-4, §8-9. Production/shipping description reflects
// Prodigi's public FAQ (prodigi.com/faq/shipping) — dispatch within 1-4 days generally, 24-48h
// for wall art, orders routed to the nearest of its facilities, no guaranteed country-level
// transit time. Withdrawal rights are covered separately on the shipping-returns page, not
// duplicated here. Registered address is disclosed via RevealAddress (see
// app/legal-notice/page.tsx for rationale) rather than printed directly — owner's call.
// Needs legal sign-off before launch — this is a structural draft, not reviewed copy.
export default function TermsPage() {
  return (
    <TextPage
      title="Terms & conditions"
      meta={[
        { label: "Seller", value: "Ricardo Caetano Costa de Sousa, trading as Baka Kaiju" },
        { label: "Governing law", value: "Portuguese and EU consumer law" },
        { label: "Contact", value: <EmailLink /> },
        { label: "Last updated", value: "2026-12-15" },
      ]}
    >
      <p>
        These terms apply to any order placed on this website with Baka
        Kaiju, operated by Ricardo Caetano Costa de Sousa, NIF 275865533,
        registered at <RevealAddress /> (&quot;we,&quot; &quot;us&quot;). By placing
        an order, you agree to them.
      </p>
      <h2 className="text-heading-name">Products and pricing</h2>
      <p>
        We sell original illustration prints (posters, multiple sizes) and
        related merchandise, produced to order. All prices shown include VAT.
        The total price shown at checkout — goods, VAT, and shipping — is the
        full amount you&apos;ll be charged; no cost is added after payment.
      </p>
      <h2 className="text-heading-name">Payment</h2>
      <p>
        Payment is taken at the time of order via Stripe.
        Clicking the order button confirms an order with an obligation to pay.
      </p>
      <h2 className="text-heading-name">Production and delivery</h2>
      <p>
        Orders are produced on demand by our print partner and shipped directly
        to you from the facility nearest your delivery address. Most orders are
        dispatched within 1–4 days of being placed; we&apos;ll show an estimated
        delivery window at checkout. If we haven&apos;t delivered within 30 days of
        your order and no later date was agreed, you can ask us to deliver
        within a reasonable extra period, and cancel for a full refund if we
        still miss it.
      </p>
      <h2 className="text-heading-name">Right of withdrawal</h2>
      <p>
        See our{" "}
        <a href="/shipping-returns" className="text-link-inverse underline-offset-2 hover:underline">
          Shipping &amp; returns
        </a>{" "}
        page for the 14-day right of withdrawal, how to exercise it, and the
        returns process.
      </p>
      <h2 className="text-heading-name">Legal guarantee</h2>
      <p>
        Products are covered by the legal guarantee of conformity for 3 years
        from delivery, as required under Portuguese law. If a product arrives
        damaged, defective, or not matching its description, contact us and
        we&apos;ll arrange a repair, replacement, or refund.
      </p>
      <h2 className="text-heading-name">Complaints</h2>
      <p>
        If something goes wrong, contact us first at <EmailLink />. You can
        also use our Livro de Reclamações Eletrónico (electronic complaints
        book, required by Portuguese law) or refer unresolved complaints to an
        alternative dispute resolution entity — see our{" "}
        <a href="/legal-notice" className="text-link-inverse underline-offset-2 hover:underline">
          Legal notice
        </a>{" "}
        page.
      </p>
    </TextPage>
  );
}
