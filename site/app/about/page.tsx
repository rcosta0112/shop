import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "About — Print Shop" };

// Real copy pending — see docs/website/website.md sitemap. Lorem ipsum below is placeholder only.
export default function AboutPage() {
  return (
    <TextPage
      title="About"
      meta={[
        { label: "Lorem ipsum", value: "Dolor sit amet" },
        { label: "Lorem ipsum", value: "Consectetur adipiscing elit" },
        { label: "Lorem ipsum", value: "Sed do eiusmod tempor" },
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
