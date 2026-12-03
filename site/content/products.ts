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
export type CollectionSlug = "the-baka-gaijin-years" | "eigodojo" | "big-moon-tiny-moon";

export const collectionOrder: CollectionSlug[] = [
  "the-baka-gaijin-years",
  "eigodojo",
  "big-moon-tiny-moon",
];

export const collectionLabels: Record<CollectionSlug, string> = {
  "the-baka-gaijin-years": "The baka gaijin years",
  eigodojo: "Eigodojo",
  "big-moon-tiny-moon": "Big Moon Tiny Moon",
};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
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
// (2007:1103, 2026:1298, 2047:1448). Pricing/variants are still placeholders (lorem-ipsum
// -equivalent): no real SKUs/pricing exist yet (see docs/website/website.md), but the images and
// titles are the owner's actual draft artwork/copy, not filler. `aspectRatio` is each card's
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
    collection: "the-baka-gaijin-years",
    image: brothIsTheSoulOfRamen,
    aspectRatio: 1.82,
    variants: [
      { id: "broth-is-the-soul-of-ramen-a4", label: "A4", price: 25 },
      { id: "broth-is-the-soul-of-ramen-a3", label: "A3", price: 35 },
      { id: "broth-is-the-soul-of-ramen-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "sugarcrush",
    title: "Sugarcrush",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "the-baka-gaijin-years",
    image: sugarcrush,
    aspectRatio: 1.0,
    variants: [
      { id: "sugarcrush-a4", label: "A4", price: 25 },
      { id: "sugarcrush-a3", label: "A3", price: 35 },
      { id: "sugarcrush-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "skatepark",
    title: "Skatepark",
    blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    type: "poster",
    collection: "the-baka-gaijin-years",
    image: skatepark,
    aspectRatio: 1.81,
    variants: [
      { id: "skatepark-a4", label: "A4", price: 25 },
      { id: "skatepark-a3", label: "A3", price: 35 },
      { id: "skatepark-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "lets-densha",
    title: "Let’s densha!",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "poster",
    collection: "the-baka-gaijin-years",
    image: letsDensha,
    aspectRatio: 1.81,
    variants: [
      { id: "lets-densha-a4", label: "A4", price: 25 },
      { id: "lets-densha-a3", label: "A3", price: 35 },
      { id: "lets-densha-a2", label: "A2", price: 48 },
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
      { id: "whats-new-a4", label: "A4", price: 25 },
      { id: "whats-new-a3", label: "A3", price: 35 },
      { id: "whats-new-a2", label: "A2", price: 48 },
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
      { id: "what-can-i-get-you-a4", label: "A4", price: 25 },
      { id: "what-can-i-get-you-a3", label: "A3", price: 35 },
      { id: "what-can-i-get-you-a2", label: "A2", price: 48 },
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
      { id: "hi-a4", label: "A4", price: 25 },
      { id: "hi-a3", label: "A3", price: 35 },
      { id: "hi-a2", label: "A2", price: 48 },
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
      { id: "ami-drinks-coffee-a4", label: "A4", price: 25 },
      { id: "ami-drinks-coffee-a3", label: "A3", price: 35 },
      { id: "ami-drinks-coffee-a2", label: "A2", price: 48 },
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
      { id: "bunny-on-the-phone-a4", label: "A4", price: 25 },
      { id: "bunny-on-the-phone-a3", label: "A3", price: 35 },
      { id: "bunny-on-the-phone-a2", label: "A2", price: 48 },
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
      { id: "ami-drinks-coffee-2-a4", label: "A4", price: 25 },
      { id: "ami-drinks-coffee-2-a3", label: "A3", price: 35 },
      { id: "ami-drinks-coffee-2-a2", label: "A2", price: 48 },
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
      { id: "bmtm-whats-new-a4", label: "A4", price: 25 },
      { id: "bmtm-whats-new-a3", label: "A3", price: 35 },
      { id: "bmtm-whats-new-a2", label: "A2", price: 48 },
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
      { id: "bmtm-what-can-i-get-you-a4", label: "A4", price: 25 },
      { id: "bmtm-what-can-i-get-you-a3", label: "A3", price: 35 },
      { id: "bmtm-what-can-i-get-you-a2", label: "A2", price: 48 },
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
      { id: "bmtm-what-can-i-get-you-2-a4", label: "A4", price: 25 },
      { id: "bmtm-what-can-i-get-you-2-a3", label: "A3", price: 35 },
      { id: "bmtm-what-can-i-get-you-2-a2", label: "A2", price: 48 },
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
      { id: "bmtm-hi-a4", label: "A4", price: 25 },
      { id: "bmtm-hi-a3", label: "A3", price: 35 },
      { id: "bmtm-hi-a2", label: "A2", price: 48 },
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
      { id: "bmtm-hi-2-a4", label: "A4", price: 25 },
      { id: "bmtm-hi-2-a3", label: "A3", price: 35 },
      { id: "bmtm-hi-2-a2", label: "A2", price: 48 },
    ],
  },
];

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
