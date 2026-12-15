import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { EmailLink } from "@/components/EmailLink";
import { ProdigiLink } from "@/components/ProdigiLink";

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
// advice comes back. Needs legal sign-off before launch — this is a structural draft, not
// reviewed copy.
//
// No cancellation window: orders are submitted to Prodigi for production immediately on
// payment (see lib/prodigi.ts), with no site-side review/cancel flow and no deliberate delay.
// Holding orders for a manual cancellation window was considered and rejected — it would make
// the window depend on staff reliably reading and acting on an email in time, with no system of
// record if that failed — so the checkout flow instead warns upfront (CheckoutConfirmDialog)
// that orders can't be cancelled once paid, and this page no longer promises otherwise.
export default function ShippingReturnsPage() {
  return (
    <TextPage
      title="Shipping & returns"
      meta={[
        { label: "Ships to", value: "Portugal and the EU" },
        { label: "Fulfillment partner", value: <ProdigiLink /> },
        { label: "Withdrawal period", value: "14 days" },
        { label: "Contact", value: <EmailLink /> },
      ]}
    >
      <h2 className="text-heading-name">Shipping</h2>
      <p>
        Every order is produced to order and shipped by our print partner,{" "}
        <ProdigiLink />, from whichever of its facilities is nearest your
        delivery address. Most orders are dispatched within 1–4 days of being
        placed; shipping time is added on top of that and depends on your
        destination — we&apos;ll show an estimated delivery window at checkout.
      </p>
      <p>
        If your order hasn&apos;t arrived within two weeks of dispatch, contact
        us and we&apos;ll arrange a replacement. If it arrives damaged or
        incorrect, contact us within 30 days with your order number and photos
        of the problem, and we&apos;ll arrange a replacement or refund at no
        cost to you.
      </p>
      <h2 className="text-heading-name">Cancelling an order</h2>
      <p>
        Each print is made to order, and production starts as soon as your
        payment is confirmed — we show a warning about this at checkout before
        you pay. Because of that, we can&apos;t cancel or change an order once
        it&apos;s placed, even if you contact us right away.
      </p>
      <h2 className="text-heading-name">Right of withdrawal (14 days)</h2>
      <p>
        You have the right to withdraw from your order within 14 days of
        receiving it, without giving a reason. To withdraw, tell us clearly — by
        email to <EmailLink /> before the 14 days are up.
      </p>
      <p>
        You&apos;ll need to send the item back within 14 days of telling us.
        Unless we&apos;ve agreed otherwise, return shipping is at your own cost.
        We&apos;ll refund the full amount you paid, including the original
        delivery cost, within 14 days of being notified — using the same payment
        method you used to pay, and only once we&apos;ve received the item back
        (or you&apos;ve shown proof of posting it).
      </p>
      <h2 className="text-heading-name">Model withdrawal form</h2>
      <p>
        You don&apos;t have to use this form — any clear statement that
        you&apos;re withdrawing is enough — but you can copy it into an email to{" "}
        <EmailLink /> if you&apos;d rather:
      </p>
      <p>
        To Baka Kaiju, <EmailLink /> — I hereby give notice that I withdraw from
        my contract for the sale of the following goods: [description of the
        goods]. Ordered on [date] / received on [date]. Name of consumer.
        Address of consumer. Date.
      </p>
      <h2 className="text-heading-name">Legal guarantee</h2>
      <p>
        Separately from the 14-day withdrawal right above, every order is
        covered by the legal guarantee of conformity for 3 years from delivery.
        If a product is faulty or doesn&apos;t match its description, contact us
        and we&apos;ll arrange a repair, replacement, or refund at no cost to
        you.
      </p>
    </TextPage>
  );
}
