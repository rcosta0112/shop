import type { StaticImageData } from "next/image";
import brothIsTheSoulOfRamen from "./media/products/broth-is-the-soul-of-ramen.png";
import sugarcrush from "./media/products/sugarcrush.jpg";
import skatepark from "./media/products/skatepark.png";
import letsDensha from "./media/products/lets-densha.png";
import whatsNew from "./media/products/whats-new.png";
import whatCanIGetYou from "./media/products/what-can-i-get-you.jpg";
import hi from "./media/products/hi.jpg";
import letsDenshaScooter from "./media/products/lets-densha-scooter.jpg";

export type ProductType = "poster" | "t-shirt" | "mug";

// Figma: Home groups products into named "Collection" sections (Store file, "Desktop – 1440 ·
// Home"), replacing the old single-grid + type-filter layout. Slugs double as in-page anchors.
export type CollectionSlug = "the-baka-gaijin-years" | "eigodojo";

export const collectionOrder: CollectionSlug[] = ["the-baka-gaijin-years", "eigodojo"];

export const collectionLabels: Record<CollectionSlug, string> = {
  "the-baka-gaijin-years": "The baka gaijin years",
  eigodojo: "Eigodojo",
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
// ProductCard instances (see decision log) — downloaded from the two Collection Grids
// (2007:1103, 2026:1298). Pricing/variants are still placeholders (lorem-ipsum-equivalent): no
// real SKUs/pricing exist yet (see docs/website/website.md), but the images and titles are the
// owner's actual draft artwork/copy, not filler.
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
    aspectRatio: 1.51,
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
    aspectRatio: 1.43,
    variants: [
      { id: "hi-a4", label: "A4", price: 25 },
      { id: "hi-a3", label: "A3", price: 35 },
      { id: "hi-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "lets-densha-scooter",
    title: "Let’s densha!",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "poster",
    collection: "eigodojo",
    image: letsDenshaScooter,
    aspectRatio: 1.0,
    variants: [
      { id: "lets-densha-scooter-a4", label: "A4", price: 25 },
      { id: "lets-densha-scooter-a3", label: "A3", price: 35 },
      { id: "lets-densha-scooter-a2", label: "A2", price: 48 },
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
