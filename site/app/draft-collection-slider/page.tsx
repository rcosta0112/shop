import { CollectionSliderHome } from "@/components/drafts/CollectionSliderHome";
import "./collection-slider.css";

// Draft-only route — a sidebar + full-screen slider variant of the homepage, not linked from
// anywhere on the live site. See docs/agent/decision-log.md for context. The real homepage stays
// at app/page.tsx, untouched.
export default function CollectionSliderDraftPage() {
  return <CollectionSliderHome />;
}
