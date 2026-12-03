import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Shipping & returns — Print Shop" };

// Boilerplate drafted from docs/legal/consumer-protection.md §§5-7 (14-day withdrawal mechanics)
// and Prodigi's own FAQs (prodigi.com/faq/shipping, prodigi.com/faq/returns-and-cancellations):
// dispatch within 1-4 days generally / 24-48h for wall art; orders routed to the nearest
// facility, no guaranteed per-country transit time; Prodigi itself treats print-on-demand items
// as exempt from its own return right and only accepts damaged/incorrect-item returns, billed to
// the merchant unless the fault is Prodigi's. We deliberately do NOT rely on that stance or on
// the CRD Art. 16(c) "made to consumer specifications" exception here — consumer-protection.md §6
// flags that exception as genuinely unresolved for stock-design, standard-size posters, and
// recommends the safer posture of still honoring the ordinary 14-day withdrawal right until a
// lawyer reads the Möbel Kraft judgment / 2021 Commission Notice. Revisit this page once that
// advice comes back. Still [pending]: exact cancellation-window cutoff (Prodigi doesn't commit to
// an hour/day figure once in production), contact email, model withdrawal form. Needs legal
// sign-off before launch — this is a structural draft, not reviewed copy.
export default function ShippingReturnsPage() {
  return (
    <TextPage
      title="Shipping & returns"
      meta={[
        { label: "Ships to", value: "Portugal and the EU" },
        { label: "Fulfillment partner", value: "Prodigi" },
        { label: "Withdrawal period", value: "14 days" },
        { label: "Contact", value: "[pending email]" },
      ]}
    >
      <h2 className="text-heading-name">Shipping</h2>
      <p>
        Every order is produced to order and shipped by our print partner,
        Prodigi, from whichever of its facilities is nearest your delivery
        address. Most orders are dispatched within 1–4 days of being placed;
        shipping time is added on top of that and depends on your destination —
        we'll show an estimated delivery window at checkout.
      </p>
      <p>
        If your order hasn't arrived within 30 days of dispatch, contact us and
        we'll arrange a replacement. If it arrives damaged or incorrect, contact
        us within [pending] days with your order number and photos of the
        problem, and we'll arrange a replacement or refund at no cost to you.
      </p>
      <h2 className="text-heading-name">Cancelling before dispatch</h2>
      <p>
        You can cancel an order for a full refund any time before it enters
        production. Once production has started, we may not be able to cancel
        it, since each piece is printed specifically for your order.
      </p>
      <h2 className="text-heading-name">Right of withdrawal (14 days)</h2>
      <p>
        You have the right to withdraw from your order within 14 days of
        receiving it, without giving a reason. To withdraw, tell us clearly — by
        email to [pending email], using a model withdrawal form [pending — not
        yet published], or any other clear statement — before the 14 days are
        up.
      </p>
      <p>
        You'll need to send the item back within 14 days of telling us. Unless
        we've agreed otherwise, return shipping is at your own cost. We'll
        refund the full amount you paid, including the original delivery cost,
        within 14 days of being notified — using the same payment method you
        used to pay, and only once we've received the item back (or you've shown
        proof of posting it).
      </p>
      <h2 className="text-heading-name">Legal guarantee</h2>
      <p>
        Separately from the 14-day withdrawal right above, every order is
        covered by the legal guarantee of conformity for 3 years from delivery.
        If a product is faulty or doesn't match its description, contact us and
        we'll arrange a repair, replacement, or refund at no cost to you.
      </p>
    </TextPage>
  );
}
