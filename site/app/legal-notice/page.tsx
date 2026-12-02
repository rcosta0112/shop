import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Legal notice — Print Shop" };

// Real copy pending: final business registration details below are placeholders, not lorem
// ipsum, since they're structured fields (not prose) that will be filled in directly.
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
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
    </TextPage>
  );
}
