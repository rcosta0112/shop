import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Privacy policy — Print Shop" };

// Boilerplate covering the GDPR Art. 13 disclosure set, drafted from docs/legal/gdpr-and-privacy.md
// and docs/tech/stack.md (confirmed recipients: Prodigi as fulfillment processor — see its DPA at
// prodigi.com/dpa and sub-processor notice; Neon as database host; Vercel as hosting). Still
// [pending]: controller identity/contact, final payment processor (Stripe vs. Mollie, see
// docs/tech/stack.md), and the retention-vs-erasure resolution for invoice data (see
// docs/legal/legal.md). Needs legal sign-off before launch — this is a structural draft, not
// reviewed copy.
export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy policy"
      meta={[
        { label: "Data controller", value: "[pending]" },
        { label: "Contact", value: "[pending email]" },
        { label: "Data protection contact", value: "[pending]" },
        { label: "Last updated", value: "[pending]" },
      ]}
    >
      <p>
        [Trading name] ("we," "us") is the data controller for personal data
        collected through this website. This policy explains what we collect,
        why, who we share it with, and the rights you have over it.
      </p>
      <h2 className="text-heading-name">What we collect and why</h2>
      <p>
        When you place an order, we collect your name, delivery address, email
        address, and order details (products, sizes, price paid). We process
        this to fulfil your contract with us — producing and shipping your
        order, handling payment, and dealing with any returns or complaints. If
        you sign up for our newsletter, we collect your email address on the
        basis of your consent, which you can withdraw at any time.
      </p>
      <p>
        We do not sell your personal data, and we only collect what is needed to
        run the shop and meet our legal obligations.
      </p>
      <h2 className="text-heading-name">Who we share it with</h2>
      <p>
        Order and delivery details (name, address, contact details) are shared
        with <strong>Prodigi (UK) Ltd</strong>, our print-on-demand fulfilment
        partner, strictly to produce and ship your order. Prodigi acts as our
        data processor under a Data Processing Addendum and may process this
        data at print facilities in the UK, EEA, US, and Australia, under
        Standard Contractual Clauses / the UK IDTA where required. Prodigi
        deletes the artwork file associated with an order 45 days after
        dispatch.
      </p>
      <p>
        Payment is processed by [pending — Stripe or Mollie], who receive your
        payment details directly and act as an independent controller for that
        data under their own privacy policy. Our database is hosted with Neon,
        and the site itself is hosted on Vercel; both process data on our behalf
        as needed to run the site.
      </p>
      <h2 className="text-heading-name">How long we keep it</h2>
      <p>
        Invoice and order records are kept for 10 years, as required by
        Portuguese tax law (CIVA art. 52), even if you later ask us to delete
        your account. Newsletter email addresses are kept until you unsubscribe.
        [Pending: full retention schedule and how the invoice retention duty is
        reconciled with erasure requests below.]
      </p>
      <h2 className="text-heading-name">Your rights</h2>
      <p>
        Under GDPR, you can ask to access, correct, delete, or export your
        personal data, and you can object to or restrict certain processing. To
        exercise any of these rights, contact us at [pending email]. You also
        have the right to lodge a complaint with the Comissão Nacional de
        Proteção de Dados (CNPD), Portugal's data protection authority.
      </p>
      <h2 className="text-heading-name">Cookies</h2>
      <p>
        We only load analytics or marketing cookies after you've given consent
        via the cookie banner; strictly necessary cookies (e.g. for the shopping
        cart) run without consent, as GDPR allows.
      </p>
    </TextPage>
  );
}
