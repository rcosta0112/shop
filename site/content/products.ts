import type { StaticImageData } from "next/image";
import brothIsTheSoulOfRamen from "./media/products/broth-is-the-soul-of-ramen.png";
import sugarcrush from "./media/products/sugarcrush.jpg";
import skatepark from "./media/products/skatepark.png";
import letsDensha from "./media/products/lets-densha.png";
import whatsNew from "./media/products/whats-new.png";
import whatCanIGetYou from "./media/products/what-can-i-get-you.jpg";
import hi from "./media/products/hi.jpg";
import amiDrinksCoffee from "./media/products/eigodojo-ami-drinks-coffee.jpg";
import bunnyOnThePhone from "./media/products/eigodojo-bunny-on-the-phone.jpg";
import amiDrinksCoffee2 from "./media/products/eigodojo-ami-drinks-coffee-2.jpg";
import bmtmWhatsNew from "./media/products/bmtm-whats-new.jpg";
import bmtmWhatCanIGetYou from "./media/products/bmtm-what-can-i-get-you.jpg";
import bmtmWhatCanIGetYou2 from "./media/products/bmtm-what-can-i-get-you-2.jpg";
import bmtmHi from "./media/products/bmtm-hi.jpg";
import bmtmHi2 from "./media/products/bmtm-hi-2.jpg";

export type ProductType = "poster" | "t-shirt" | "mug";

// Figma: Home groups products into named "Collection" sections (Store file, "Desktop – 1440 ·
// Home"), replacing the old single-grid + type-filter layout. Slugs double as in-page anchors.
export type CollectionSlug = "baka-kaiju" | "eigodojo" | "big-moon-tiny-moon";

export const collectionOrder: CollectionSlug[] = [
  "baka-kaiju",
  "eigodojo",
  "big-moon-tiny-moon",
];

export const collectionLabels: Record<CollectionSlug, string> = {
  "baka-kaiju": "Baka Kaiju",
  eigodojo: "Eigodojo",
  "big-moon-tiny-moon": "Big Moon Tiny Moon",
};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  /** Prodigi product SKU for this variant — see docs/website/website.md Prodigi API findings. */
  prodigiSku: string;
};

export type Product = {
  slug: string;
  title: string;
  blurb: string;
  type: ProductType;
  collection: CollectionSlug;
  variants: ProductVariant[];
  /** The product image — also drives the Home grid's skyline packing via `aspectRatio` below. */
  image: StaticImageData;
  /**
   * width / height of the rendered card image (see docs/website/home-media-grid.md) — matches
   * each card's own box in the Store Figma file, not necessarily the source image's native ratio
   * (cards crop with `object-cover`, same as Figma's own placeholder image fill).
   */
  aspectRatio: number;
};

// Real illustrations and titles carried over from the Store Figma file's "Desktop – 1440 · Home"
// ProductCard instances (see decision log) — downloaded from the three Collection Grids
// (2007:1103, 2026:1298, 2047:1448). Every variant maps to a real Prodigi SKU (GLOBAL-FAP-*,
// confirmed against the sandbox Products/Quotes API — see docs/website/website.md). A4/A3/A2
// use a flat €100 retail price across all sizes (owner's call, 2026-12-08) — print cost is
// €5/€7/€10 (A4/A3/A2) excl. shipping/tax, confirmed destination-independent via the Quotes API,
// so this margin holds everywhere; shipping is resolved separately at checkout. The larger sizes
// (20x28/A1/24x36/30x40/A0/40x60, added 2026-12-08) are priced at 2× the all-in EU cost (print +
// Standard EU shipping + tax, from a DE sandbox quote) — **PLACEHOLDER pricing, owner's call to
// revisit** (flat/tiered-but-different/other — not decided, just "double cost for now"). The
// 100x50" size was quoted too (€178 landed cost) but the owner rejected it outright — not in the
// catalog at all, any size, any price. Several `blurb` fields are still lorem ipsum (see
// docs/plan.md step 6) — only pricing/SKUs were in scope here. `aspectRatio` is each card's
// current Figma box width divided by (box height minus the ~56px caption block, matching
// `SkylineGrid`'s own `captionHeight` estimate) — Eigodojo's grid was rearranged to fit 6 cards
// instead of 4, so cards that kept their image (`whats-new`/`what-can-i-get-you`/`hi`) still got
// new ratios from their new box sizes.
export const products: Product[] = [
  {
    slug: "broth-is-the-soul-of-ramen",
    title: "Broth is the soul of ramen",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "baka-kaiju",
    image: brothIsTheSoulOfRamen,
    aspectRatio: 1.82,
    variants: [
      { id: "broth-is-the-soul-of-ramen-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "broth-is-the-soul-of-ramen-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "broth-is-the-soul-of-ramen-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "broth-is-the-soul-of-ramen-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "broth-is-the-soul-of-ramen-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "broth-is-the-soul-of-ramen-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "broth-is-the-soul-of-ramen-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "broth-is-the-soul-of-ramen-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "broth-is-the-soul-of-ramen-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "sugarcrush",
    title: "Sugarcrush",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "baka-kaiju",
    image: sugarcrush,
    aspectRatio: 1.0,
    variants: [
      { id: "sugarcrush-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "sugarcrush-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "sugarcrush-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "sugarcrush-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "sugarcrush-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "sugarcrush-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "sugarcrush-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "sugarcrush-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "sugarcrush-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "skatepark",
    title: "Skatepark",
    blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    type: "poster",
    collection: "baka-kaiju",
    image: skatepark,
    aspectRatio: 1.81,
    variants: [
      { id: "skatepark-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "skatepark-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "skatepark-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "skatepark-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "skatepark-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "skatepark-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "skatepark-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "skatepark-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "skatepark-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "lets-densha",
    title: "Let’s densha!",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "poster",
    collection: "baka-kaiju",
    image: letsDensha,
    aspectRatio: 1.81,
    variants: [
      { id: "lets-densha-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "lets-densha-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "lets-densha-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "lets-densha-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "lets-densha-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "lets-densha-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "lets-densha-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "lets-densha-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "lets-densha-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "whats-new",
    title: "What’s new?",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "eigodojo",
    image: whatsNew,
    aspectRatio: 0.82,
    variants: [
      { id: "whats-new-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "whats-new-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "whats-new-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "whats-new-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "whats-new-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "whats-new-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "whats-new-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "whats-new-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "whats-new-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "what-can-i-get-you",
    title: "What can I get you?",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "eigodojo",
    image: whatCanIGetYou,
    aspectRatio: 1.53,
    variants: [
      { id: "what-can-i-get-you-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "what-can-i-get-you-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "what-can-i-get-you-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "what-can-i-get-you-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "what-can-i-get-you-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "what-can-i-get-you-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "what-can-i-get-you-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "what-can-i-get-you-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "what-can-i-get-you-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "hi",
    title: "Hi!",
    blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    type: "poster",
    collection: "eigodojo",
    image: hi,
    aspectRatio: 0.74,
    variants: [
      { id: "hi-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "hi-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "hi-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "hi-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "hi-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "hi-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "hi-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "hi-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "hi-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "ami-drinks-coffee",
    title: "Ami drinks coffee",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "poster",
    collection: "eigodojo",
    image: amiDrinksCoffee,
    aspectRatio: 0.76,
    variants: [
      { id: "ami-drinks-coffee-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "ami-drinks-coffee-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "ami-drinks-coffee-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "ami-drinks-coffee-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "ami-drinks-coffee-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "ami-drinks-coffee-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "ami-drinks-coffee-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "ami-drinks-coffee-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "ami-drinks-coffee-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "bunny-on-the-phone",
    title: "Bunny on the phone",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "eigodojo",
    image: bunnyOnThePhone,
    aspectRatio: 0.76,
    variants: [
      { id: "bunny-on-the-phone-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bunny-on-the-phone-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bunny-on-the-phone-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bunny-on-the-phone-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bunny-on-the-phone-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bunny-on-the-phone-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bunny-on-the-phone-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bunny-on-the-phone-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bunny-on-the-phone-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    // Figma has two distinct "Ami drinks coffee" ProductCard instances (2026:1302, 2052:1498),
    // same title text, different illustrations — carried over as-is, same pattern as the old
    // duplicated "Let's densha!" title.
    slug: "ami-drinks-coffee-2",
    title: "Ami drinks coffee",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "eigodojo",
    image: amiDrinksCoffee2,
    aspectRatio: 0.76,
    variants: [
      { id: "ami-drinks-coffee-2-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "ami-drinks-coffee-2-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "ami-drinks-coffee-2-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "ami-drinks-coffee-2-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "ami-drinks-coffee-2-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "ami-drinks-coffee-2-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "ami-drinks-coffee-2-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "ami-drinks-coffee-2-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "ami-drinks-coffee-2-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "bmtm-whats-new",
    title: "What’s new?",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "big-moon-tiny-moon",
    image: bmtmWhatsNew,
    aspectRatio: 1.53,
    variants: [
      { id: "bmtm-whats-new-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bmtm-whats-new-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bmtm-whats-new-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bmtm-whats-new-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bmtm-whats-new-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bmtm-whats-new-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bmtm-whats-new-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bmtm-whats-new-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bmtm-whats-new-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "bmtm-what-can-i-get-you",
    title: "What can I get you?",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "big-moon-tiny-moon",
    image: bmtmWhatCanIGetYou,
    aspectRatio: 1.48,
    variants: [
      { id: "bmtm-what-can-i-get-you-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bmtm-what-can-i-get-you-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bmtm-what-can-i-get-you-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bmtm-what-can-i-get-you-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bmtm-what-can-i-get-you-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bmtm-what-can-i-get-you-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bmtm-what-can-i-get-you-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bmtm-what-can-i-get-you-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bmtm-what-can-i-get-you-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    // Second "What can I get you?" ProductCard instance (2047:1482), same title convention as
    // Eigodojo's duplicated titles above.
    slug: "bmtm-what-can-i-get-you-2",
    title: "What can I get you?",
    blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    type: "poster",
    collection: "big-moon-tiny-moon",
    image: bmtmWhatCanIGetYou2,
    aspectRatio: 1.02,
    variants: [
      { id: "bmtm-what-can-i-get-you-2-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bmtm-what-can-i-get-you-2-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bmtm-what-can-i-get-you-2-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bmtm-what-can-i-get-you-2-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bmtm-what-can-i-get-you-2-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bmtm-what-can-i-get-you-2-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bmtm-what-can-i-get-you-2-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bmtm-what-can-i-get-you-2-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bmtm-what-can-i-get-you-2-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    slug: "bmtm-hi",
    title: "Hi!",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "poster",
    collection: "big-moon-tiny-moon",
    image: bmtmHi,
    aspectRatio: 1.0,
    variants: [
      { id: "bmtm-hi-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bmtm-hi-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bmtm-hi-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bmtm-hi-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bmtm-hi-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bmtm-hi-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bmtm-hi-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bmtm-hi-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bmtm-hi-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
  {
    // Second "Hi!" ProductCard instance (2047:1476), same title convention as above.
    slug: "bmtm-hi-2",
    title: "Hi!",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "big-moon-tiny-moon",
    image: bmtmHi2,
    aspectRatio: 1.8,
    variants: [
      { id: "bmtm-hi-2-a4", label: "A4", price: 100, prodigiSku: "GLOBAL-FAP-A4" },
      { id: "bmtm-hi-2-a3", label: "A3", price: 100, prodigiSku: "GLOBAL-FAP-A3" },
      { id: "bmtm-hi-2-a2", label: "A2", price: 100, prodigiSku: "GLOBAL-FAP-A2" },
      { id: "bmtm-hi-2-20x28", label: "20x28", price: 54, prodigiSku: "GLOBAL-FAP-20X28" },
      { id: "bmtm-hi-2-a1", label: "A1", price: 59, prodigiSku: "GLOBAL-FAP-A1" },
      { id: "bmtm-hi-2-24x36", label: "24x36", price: 68, prodigiSku: "GLOBAL-FAP-24X36" },
      { id: "bmtm-hi-2-30x40", label: "30x40", price: 80, prodigiSku: "GLOBAL-FAP-30X40" },
      { id: "bmtm-hi-2-a0", label: "A0", price: 90, prodigiSku: "GLOBAL-FAP-A0" },
      { id: "bmtm-hi-2-40x60", label: "40x60", price: 116, prodigiSku: "GLOBAL-FAP-40X60" },
    ],
  },
];

// Launch scope is capped at A2 and below — larger sizes blow out Prodigi render times and would
// bottleneck launch (owner's call, 2026-12-09). The A1–40x60 variant data above stays in place so
// it just needs this list extended once larger sizes come back; nothing about `products` itself
// changes since the full catalog is still correct for shipping/pricing reference.
const activeSizeLabels: string[] = ["A4", "A3", "A2"];

export function getActiveVariants(product: Product): ProductVariant[] {
  return product.variants.filter((v) => activeSizeLabels.includes(v.label));
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCollectionProducts(collection: CollectionSlug): Product[] {
  return products.filter((p) => p.collection === collection);
}

export const productTypeLabels: Record<ProductType, string> = {
  poster: "Posters",
  "t-shirt": "T-shirts",
  mug: "Mugs",
};
