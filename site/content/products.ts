// GENERATED FILE — do not edit by hand.
// Source: docs/ecommerce/products.md + docs/ecommerce/price-table.md
// Regenerate with: npm run sync:products

import type { StaticImageData } from "next/image";
import brothIsTheSoulOfRamen from "./media/products/broth-is-the-soul-of-ramen.jpg";
import skatepark from "./media/products/skatepark.jpg";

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
    blurb: "lorem ipsum",
    type: "poster",
    collection: "baka-kaiju",
    image: brothIsTheSoulOfRamen,
    aspectRatio: 1.82,
    variants: [
      { id: "broth-is-the-soul-of-ramen-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7" },
      { id: "broth-is-the-soul-of-ramen-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12" },
      { id: "broth-is-the-soul-of-ramen-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28" },
    ],
  },
  {
    slug: "skatepark",
    title: "Lorem ipsum dolor sit amet",
    blurb: "lorem ipsum",
    type: "poster",
    collection: "baka-kaiju",
    image: skatepark,
    aspectRatio: 1.44,
    variants: [
      { id: "skatepark-5x7", label: "13 × 18 cm", price: 40, prodigiSku: "GLOBAL-FAP-5X7" },
      { id: "skatepark-12x12", label: "32 × 32 cm", price: 60, prodigiSku: "GLOBAL-FAP-12X12" },
      { id: "skatepark-20x28", label: "50 × 70 cm", price: 100, prodigiSku: "GLOBAL-FAP-20X28" },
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
