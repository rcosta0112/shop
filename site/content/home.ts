import type { CollectionSlug } from "./products";

// Home-page-only copy. Carried over verbatim from the Store Figma file's "Desktop – 1440 ·
// Home" frame (owner's own draft narrative text, not lorem ipsum) — see docs/agent/handover.md.
// `title` is the section heading text, which in Figma doesn't always match `collectionLabels`
// (nav link text) verbatim — e.g. the baka-gaijin-years heading uses a hyphen ("The baka-gaijin
// years") where its nav link doesn't ("The baka gaijin years") — both kept exactly as Figma has
// them rather than reconciled.
type CollectionCopy = {
  title: string;
  note: string;
  body: string[];
};

export const collectionCopy: Record<CollectionSlug, CollectionCopy> = {
  "the-baka-gaijin-years": {
    title: "The baka-gaijin years",
    note: "Sometimes I write stuff just so the page layout looks balanced. Do you think it’s working? Should I put a link here?",
    body: [
      "These are inspired a lot by my time in Japan. We lived there for almost 10 years and I very much miss the feeling of being lost in this incredibly interesting place where there's always something wild going on and you barely speak the language.",
      "That feeling of stumbling about, heavily jetlaged, just looking at stuff, trying to find some coffee while this absurdly cheerful person, dressed in full Pikachu regalia hands you a tiny bag of tissues.",
    ],
  },
  eigodojo: {
    title: "Eigodojo",
    note: "Eigodojo is going to be released some time next year. You can sign up for the beta here if you’re into that sort of thing.",
    body: [
      "Eigodojo is an educational app made to help Japanese people learn colloquial English. All the lessons are fully voiced 3d animations. We designed and animated all the characters and scenes for the app. We keep making more. It’s really good fun.",
    ],
  },
  "big-moon-tiny-moon": {
    title: "Big Moon Tiny Moon",
    note: "Making a website for the game is on my very long todo list that is exceptionally good at never getting any shorter.",
    body: [
      "I’ve been working on this game since a bit before the pandemic. I have so many models, prototypes and notes. So many notes and bits of dialogue. Am I even close of having a release date? Not really. No. Do I care? Not really. Every time I sit down to write some silly dialogue or animate a character drinking coffee, my day gets immediately better. That’s all I need really.",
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
