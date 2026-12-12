import type { CollectionSlug } from "./products";

// Home-page-only copy. Carried over verbatim from the Store Figma file's "Desktop – 1440 ·
// Home" frame (owner's own draft narrative text, not lorem ipsum) — see docs/agent/handover.md.
// `title` is the section heading text, which in Figma doesn't always match `collectionLabels`
// (nav link text) verbatim — both are kept exactly as Figma has them rather than reconciled.
type CollectionCopy = {
  title: string;
  note: string;
  body: string[];
};

export const collectionCopy: Record<CollectionSlug, CollectionCopy> = {
  "baka-kaiju": {
    title: "Baka Kaiju",
    note: "Sometimes I write stuff just so the page layout looks balanced. Do you think it’s working? Should I put a link here?",
    body: [
      "These are inspired a lot by my time in Japan. We lived there for almost 10 years and I very much miss the feeling of being lost in this incredibly interesting place where there's always something wild going on and you barely speak the language.",
      "That feeling of stumbling about, heavily jetlaged, just looking at stuff, trying to find some coffee while this absurdly cheerful person, dressed in full Pikachu regalia hands you a tiny bag of tissues.",
    ],
  },
};
