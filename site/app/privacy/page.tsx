import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Privacy policy — Print Shop" };

// Real copy pending: GDPR Art. 13 disclosure set (controller identity, purposes/legal basis for
// processing, retention periods, data subject rights, recipients such as Stripe/Prodigi/Neon).
// The retention-vs-erasure tension for invoice data is still open — see docs/legal/legal.md.
// Lorem ipsum below is placeholder only.
export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy policy"
      meta={[
        { label: "Lorem ipsum", value: "Dolor sit amet" },
        { label: "Lorem ipsum", value: "Consectetur adipiscing" },
      ]}
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </TextPage>
  );
}
