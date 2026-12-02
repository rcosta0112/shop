import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Shipping & returns — Print Shop" };

// Real copy pending: the 14-day withdrawal period, model withdrawal form, refund timeline, and
// who bears return shipping are not finalized — blocked on a legal read of the Art. 16(c) "made
// to consumer specifications" exception (does it cover standard-size posters/merch?). See
// docs/legal/legal.md. Lorem ipsum below is placeholder only.
export default function ShippingReturnsPage() {
  return (
    <TextPage
      title="Shipping & returns"
      meta={[
        { label: "Ships to", value: "Portugal and the EU" },
        { label: "Lorem ipsum", value: "Dolor sit amet" },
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
