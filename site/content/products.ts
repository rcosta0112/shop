// GENERATED FILE — do not edit by hand.
// Source: docs/ecommerce/products.md + docs/ecommerce/price-table.md
// Regenerate with: npm run sync:products

import type { StaticImageData } from "next/image";
import brothIsTheSoulOfRamen from "./media/products/broth-is-the-soul-of-ramen.jpg";
import skatepark from "./media/products/skatepark.jpg";
import letsDensha from "./media/products/lets-densha.jpg";
import sugarcrush from "./media/products/sugarcrush.jpg";
import brothIsTheSoulOfRamenPreview13x18cm from "./media/products/broth-is-the-soul-of-ramen--13x18cm.jpg";
import brothIsTheSoulOfRamenPreview32x32cm from "./media/products/broth-is-the-soul-of-ramen--32x32cm.jpg";
import brothIsTheSoulOfRamenPreview50x70cm from "./media/products/broth-is-the-soul-of-ramen--50x70cm.jpg";
import skateparkPreview13x18cm from "./media/products/skatepark--13x18cm.jpg";
import skateparkPreview32x32cm from "./media/products/skatepark--32x32cm.jpg";
import skateparkPreview50x70cm from "./media/products/skatepark--50x70cm.jpg";
import letsDenshaPreview13x18cm from "./media/products/lets-densha--13x18cm.jpg";
import letsDenshaPreview32x32cm from "./media/products/lets-densha--32x32cm.jpg";
import letsDenshaPreview50x70cm from "./media/products/lets-densha--50x70cm.jpg";
import sugarcrushPreview13x18cm from "./media/products/sugarcrush--13x18cm.jpg";
import sugarcrushPreview32x32cm from "./media/products/sugarcrush--32x32cm.jpg";
import sugarcrushPreview50x70cm from "./media/products/sugarcrush--50x70cm.jpg";

export type ProductType = "poster" | "t-shirt" | "mug";

export type CollectionSlug = "baka-kaiju";

export const collectionOrder: CollectionSlug[] = ["baka-kaiju"];

export const collectionLabels: Record<CollectionSlug, string> = {
  "baka-kaiju": "Baka Kaiju",
};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  /** Prodigi product SKU for this variant — see docs/ecommerce/price-table.md. */
  prodigiSku: string;
  /**
   * Web-resolution copy of this size's real passe-partout print export (mat baked in — see
   * resources/print-sizing/export_sizes.py's --web-mat-slug). Absent when that export hasn't
   * been generated for this variant yet; callers should fall back to the product's own `image`.
   */
  previewImage?: StaticImageData;
  /**
   * Full-res print-ready export hosted on Vercel Blob (see content/print-assets.json) — what
   * gets sent to Prodigi as the print asset. Absent when that size hasn't been uploaded yet;
   * callers should fall back to the product's web-resolution `image` (not print-ready).
   */
  printAssetUrl?: string;
};

export type Product = {
  slug: string;
  title: string;
  blurb: string;
  type: ProductType;
  collection: CollectionSlug;
  variants: ProductVariant[];
  image: StaticImageData;
  aspectRatio: number;
};

export const products: Product[] = [
  {
    slug: "broth-is-the-soul-of-ramen",
    title: "Broth is the soul of ramen",
    blurb: "Last time we were in Japan we went to this place near Ueno station. Nothing to it. You buy the little ticket at the door. The guy brings you water. Your order comes almost immediately. I usually order aka miso if they have it.",
    type: "poster",
    collection: "baka-kaiju",
    image: brothIsTheSoulOfRamen,
    aspectRatio: 1.82,
    variants: [
      { id: "broth-is-the-soul-of-ramen-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7", previewImage: brothIsTheSoulOfRamenPreview13x18cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/broth-is-the-soul-of-ramen--13x18cm.jpg", },
      { id: "broth-is-the-soul-of-ramen-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12", previewImage: brothIsTheSoulOfRamenPreview32x32cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/broth-is-the-soul-of-ramen--32x32cm.jpg", },
      { id: "broth-is-the-soul-of-ramen-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28", previewImage: brothIsTheSoulOfRamenPreview50x70cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/broth-is-the-soul-of-ramen--50x70cm.jpg", },
    ],
  },
  {
    slug: "skatepark",
    title: "Skatepark",
    blurb: "When you start, the cement looks oh so very hard and I'm surely going to die. Slowly, you gain a bit of confidence and after a couple spills you learn that it's not that bad. Just get up. Dust yourself off and keep riding. Just, please wear a helmet.",
    type: "poster",
    collection: "baka-kaiju",
    image: skatepark,
    aspectRatio: 1.44,
    variants: [
      { id: "skatepark-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7", previewImage: skateparkPreview13x18cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/skatepark--13x18cm.jpg", },
      { id: "skatepark-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12", previewImage: skateparkPreview32x32cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/skatepark--32x32cm.jpg", },
      { id: "skatepark-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28", previewImage: skateparkPreview50x70cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/skatepark--50x70cm.jpg", },
    ],
  },
  {
    slug: "lets-densha",
    title: "Let's Densha!",
    blurb: "The ride to Kamakura by the ocean. People looking quietly at their phones. Some of the illustrations on the ads I made on an iPad, riding the train to Kichijōji in the morning.",
    type: "poster",
    collection: "baka-kaiju",
    image: letsDensha,
    aspectRatio: 1.74,
    variants: [
      { id: "lets-densha-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7", previewImage: letsDenshaPreview13x18cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/lets-densha--13x18cm.jpg", },
      { id: "lets-densha-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12", previewImage: letsDenshaPreview32x32cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/lets-densha--32x32cm.jpg", },
      { id: "lets-densha-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28", previewImage: letsDenshaPreview50x70cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/lets-densha--50x70cm.jpg", },
    ],
  },
  {
    slug: "sugarcrush",
    title: "Sugarcrush",
    blurb: "This is named after the Joanna Gruesome song because of reasons. Just try to hang on.",
    type: "poster",
    collection: "baka-kaiju",
    image: sugarcrush,
    aspectRatio: 2.31,
    variants: [
      { id: "sugarcrush-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7", previewImage: sugarcrushPreview13x18cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/sugarcrush--13x18cm.jpg", },
      { id: "sugarcrush-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12", previewImage: sugarcrushPreview32x32cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/sugarcrush--32x32cm.jpg", },
      { id: "sugarcrush-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28", previewImage: sugarcrushPreview50x70cm, printAssetUrl: "https://dni2bk9ljgq9vbcl.public.blob.vercel-storage.com/print-assets/sugarcrush--50x70cm.jpg", },
    ],
  },
];

export function getActiveVariants(product: Product): ProductVariant[] {
  return product.variants;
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
