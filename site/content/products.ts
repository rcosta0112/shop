export type ProductType = "poster" | "t-shirt" | "mug";

// Figma: Home groups products into named "Collection" sections (Store file, "Desktop – 1440 ·
// Home"), replacing the old single-grid + type-filter layout. Slugs double as in-page anchors.
export type CollectionSlug = "the-baka-gaijin-years" | "eigodojo";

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
};

// Placeholder catalog — a handful of illustrations × variants, per the v1 launch scope
// (catalog as code, not a CMS). Real artwork, Prodigi SKUs, and live Quotes-API pricing
// land in the e-commerce build (see docs/website/website.md); prices and copy below are
// lorem ipsum placeholders only — cataplasma.net has no shop/product content to carry over.
// Slugs stay as stable route placeholders; titles and blurbs are lorem ipsum.
export const products: Product[] = [
  {
    slug: "coastal-cliffs",
    title: "Lorem Ipsum",
    blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    type: "poster",
    collection: "the-baka-gaijin-years",
    variants: [
      { id: "coastal-cliffs-a4", label: "A4", price: 25 },
      { id: "coastal-cliffs-a3", label: "A3", price: 35 },
      { id: "coastal-cliffs-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "lisbon-rooftops",
    title: "Dolor Sit Amet",
    blurb: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    type: "poster",
    collection: "the-baka-gaijin-years",
    variants: [
      { id: "lisbon-rooftops-a4", label: "A4", price: 25 },
      { id: "lisbon-rooftops-a3", label: "A3", price: 35 },
      { id: "lisbon-rooftops-a2", label: "A2", price: 48 },
    ],
  },
  {
    slug: "harbor-cat",
    title: "Consectetur Adipiscing",
    blurb: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    type: "t-shirt",
    collection: "eigodojo",
    variants: [
      { id: "harbor-cat-s", label: "S", price: 22 },
      { id: "harbor-cat-m", label: "M", price: 22 },
      { id: "harbor-cat-l", label: "L", price: 22 },
      { id: "harbor-cat-xl", label: "XL", price: 24 },
    ],
  },
  {
    slug: "morning-espresso",
    title: "Elit Sed Do",
    blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    type: "mug",
    collection: "eigodojo",
    variants: [{ id: "morning-espresso-mug", label: "Standard mug", price: 16 }],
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
