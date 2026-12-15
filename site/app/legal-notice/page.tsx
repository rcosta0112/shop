import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Legal notice — Print Shop" };

// Real copy pending: registered address still not set (owner choice, see decision-log) — see
// docs/legal/portugal-specific.md §2 (RAL/ADR) and §4 (trader identification, DL 7/2004 Art. 10).
export default function LegalNoticePage() {
  return (
    <TextPage
      title="Legal notice (Quem Somos)"
      meta={[
        { label: "Trading name", value: "Baka Kaiju" },
        { label: "NIF", value: "275865533" },
        { label: "Registered address", value: "[pending]" },
        { label: "Contact email", value: "info@bakakaiju.com" },
      ]}
    >
      <p>
        Baka Kaiju, operated by Ricardo Caetano Costa de Sousa, NIF 275865533,
        with registered address at [pending], is the operator of this website
        and the seller of the products listed on it. For any questions,
        complaints, or requests, you can reach us at info@bakakaiju.com.
      </p>
      <h2 className="text-heading-name">Alternative dispute resolution</h2>
      <p>
        If you have a complaint that we have not resolved directly, you are
        entitled to refer it to an alternative dispute resolution (ADR)
        entity. Under Portuguese law (Lei 144/2015), we are required to
        inform you of the ADR entity available to you, not to join one: the
        Centro Nacional de Informação e Arbitragem de Conflitos de Consumo
        (CNIACC), which can be reached at{" "}
        <a
          href="https://www.cniacc.pt/pt/"
          className="text-link-inverse underline-offset-2 hover:underline"
        >
          cniacc.pt
        </a>{" "}
        (geral@cniacc.pt, +351 253 619 107). A full list of officially
        recognised ADR entities in Portugal is available at{" "}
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
