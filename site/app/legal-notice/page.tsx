import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Legal notice — Print Shop" };

// Real copy pending: final business registration/ADR details below are placeholders, not lorem
// ipsum, since this page exists to satisfy specific disclosure duties — see
// docs/legal/portugal-specific.md §2 (RAL/ADR) and §4 (trader identification, DL 7/2004 Art. 10).
export default function LegalNoticePage() {
  return (
    <TextPage
      title="Legal notice (Quem Somos)"
      meta={[
        { label: "Trading name", value: "[pending]" },
        { label: "NIF", value: "[pending]" },
        { label: "Registered address", value: "[pending]" },
        { label: "Contact email", value: "[pending]" },
        { label: "Commercial registry number", value: "[pending]" },
      ]}
    >
      <p>
        [Trading name], NIF [pending], with registered address at [pending],
        is the operator of this website and the seller of the products listed
        on it. For any questions, complaints, or requests, you can reach us at
        [pending email].
      </p>
      <h2 className="text-heading-name">Alternative dispute resolution</h2>
      <p>
        If you have a complaint that we have not resolved directly, you are
        entitled to refer it to an alternative dispute resolution (ADR)
        entity. We are bound by / information to [pending — name of
        applicable ADR entity], which can be reached at [pending — entity
        website]. A full list of officially recognised ADR entities in
        Portugal is available at{" "}
        <a
          href="https://www.consumidor.gov.pt"
          className="text-link-inverse underline-offset-2 hover:underline"
        >
          consumidor.gov.pt
        </a>
        .
      </p>
      <p>
        Note: the EU Online Dispute Resolution (ODR) platform was
        discontinued by the European Commission in 2025 and no longer accepts
        complaints — it is intentionally not linked here.
      </p>
    </TextPage>
  );
}
