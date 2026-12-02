import type { CollectionSlug } from "./products";

// Home-page-only copy. Carried over verbatim from the Store Figma file's "Desktop – 1440 ·
// Home" frame (owner's own draft narrative text, not lorem ipsum) — see docs/agent/handover.md.
// The same "Sometimes I write stuff..." note is duplicated across both collections and About in
// Figma too; owner has flagged it but asked to leave it as-is for now.
type CollectionCopy = {
  note: string;
  body: string[];
};

export const collectionCopy: Record<CollectionSlug, CollectionCopy> = {
  "the-baka-gaijin-years": {
    note: "Sometimes I write stuff just so the page layout looks balanced. Do you think it’s working? Should I put a link here?",
    body: [
      "These illustrations are inspired a lot by my time in Japan. We lived there for almost 10 years and I very much miss the feeling of being lost in this incredibly interesting place where there's always something wild going on and you barely speak the language.",
      "That feeling of stumbling about, heavily jetlaged, just looking at stuff, trying to find some coffee while this absurdly cheerful person, dressed in full Pikachu regalia hands you a tiny bag of tissues.",
    ],
  },
  eigodojo: {
    note: "Sometimes I write stuff just so the page layout looks balanced. Do you think it’s working? Should I put a link here?",
    body: [
      "These illustrations are inspired a lot by my time in Japan. We lived there for 10 years and I very much miss the feeling of being lost in this incredibly interesting place where there's always something wild going on and you barely speak the language.",
      "That feeling of stumbling about, heavily jetlaged, just looking at stuff, trying to find some coffee while this absurdly cheerful person, dressed in full Pikachu regalia hands you a tiny bag of tissues.",
    ],
  },
};

export const about = {
  title: "About things and stuff",
  note: "Sometimes I write stuff just so the page layout looks balanced. Do you think it’s working? Should I put a link here?",
  body: [
    "These illustrations are inspired a lot by my time in Japan. We lived there for 10 years and I very much miss the feeling of being in this incredibly interesting place where there's always something wild going on and you barely speak the language.",
    "That feeling of stumbling about, heavily jetlaged, just looking at stuff, trying to find some coffee and then this person dressed in full Pikachu regalia hands you a tiny bag of tissues.",
    "I've been using Blender pretty much exclusively for illustration work for a while now. I'll use Photoshop if I need to do very precise texture work or Figma for vector stuff, but everything else is done in Blender. Even texture painting.",
    "The cast of characters has been growing over the years. They somehow come ready-made with names and personalities. Not sure where any of it comes from. Probably the by-product of a life spent consuming pop culture like nobody's business. That stuff will come out somehow.",
    "I try to put as much of it on screen as I can, but if you absolutely need to know what's up with that panda wearing a banda, just drop me a line. I'm always up for explaining very specific traits of imaginary anthropomorphic animals.",
  ],
};
