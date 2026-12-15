#!/usr/bin/env node
// Generates site/content/products.ts from docs/ecommerce/products.md + price-table.md.
// See docs/agent/static-page-generation-plan.md for the design this implements.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, "..");
const docsRoot = path.resolve(siteRoot, "../docs/ecommerce");

const productsMdPath = path.join(docsRoot, "products.md");
const priceTableMdPath = path.join(docsRoot, "price-table.md");
const printAssetsJsonPath = path.join(siteRoot, "content/print-assets.json");
const outPath = path.join(siteRoot, "content/products.ts");

const productsMd = readFileSync(productsMdPath, "utf8");
const priceTableMd = readFileSync(priceTableMdPath, "utf8");
const printAssets = JSON.parse(readFileSync(printAssetsJsonPath, "utf8"));

// --- price-table.md: markdown table -> Map<sku, { outputSize, price }> ---

function parsePriceTable(md) {
  const prices = new Map();
  for (const line of md.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    const cells = trimmed
      .slice(1, trimmed.endsWith("|") ? -1 : undefined)
      .split("|")
      .map((c) => c.trim());
    if (cells.length < 5) continue;
    const [sku, , outputSizeCm, , price] = cells;
    if (sku === "Prodigi SKU" || /^-+$/.test(sku)) continue; // header / separator row
    const priceNum = Number(price.replace(/[^\d.]/g, ""));
    if (!sku || Number.isNaN(priceNum)) continue;
    prices.set(sku, { outputSizeCm, price: priceNum });
  }
  return prices;
}

const priceTable = parsePriceTable(priceTableMd);

// --- products.md: hand-rolled line parser ---

function parseProductsMd(md) {
  const lines = md.split("\n");

  const collectionOrder = [];
  const collectionLabels = {};
  const products = [];

  let i = 0;

  // ## Collections bullet list
  while (i < lines.length && lines[i].trim() !== "## Collections") i++;
  i++;
  while (i < lines.length) {
    const line = lines[i];
    const m = line.match(/^-\s+(\S+)\s+—\s+(.+)$/);
    if (!m) {
      if (line.trim() === "" || line.trim().startsWith("---")) {
        i++;
        continue;
      }
      break;
    }
    collectionOrder.push(m[1]);
    collectionLabels[m[1]] = m[2].trim();
    i++;
  }

  // Map collection "## <Label>" headings to slugs by label text.
  const labelToSlug = new Map(Object.entries(collectionLabels).map(([slug, label]) => [label, slug]));

  let currentCollection = null;
  let currentProduct = null;

  function flushProduct() {
    if (currentProduct) {
      if (!currentProduct.slug) {
        throw new Error(`[generate-products] product "${currentProduct.title}" is missing a **Slug:** bullet`);
      }
      products.push(currentProduct);
    }
    currentProduct = null;
  }

  for (; i < lines.length; i++) {
    const line = lines[i];

    const collectionHeading = line.match(/^##\s+(.+)$/);
    if (collectionHeading && labelToSlug.has(collectionHeading[1].trim())) {
      flushProduct();
      currentCollection = labelToSlug.get(collectionHeading[1].trim());
      continue;
    }

    const productHeading = line.match(/^###\s+(.+?)\s*$/);
    if (productHeading) {
      flushProduct();
      currentProduct = {
        slug: null,
        title: productHeading[1].trim(),
        collection: currentCollection,
        type: null,
        blurb: null,
        imagePath: null,
        aspectRatio: null,
        skus: [],
      };
      continue;
    }

    if (!currentProduct) continue;

    const slugMatch = line.match(/^\s*-\s+\*\*Slug:\*\*\s+(.+)$/);
    if (slugMatch) {
      currentProduct.slug = slugMatch[1].trim();
      continue;
    }

    const typeMatch = line.match(/^\s*-\s+\*\*Type:\*\*\s+(.+)$/);
    if (typeMatch) {
      currentProduct.type = typeMatch[1].trim();
      continue;
    }

    const blurbMatch = line.match(/^\s*-\s+\*\*Blurb:\*\*\s+(.+)$/);
    if (blurbMatch) {
      currentProduct.blurb = blurbMatch[1].trim();
      continue;
    }

    // "- **Blurb:**" with the text as a separate paragraph below (blank line, then one or more
    // non-blank lines, ending at the next blank line or bullet).
    const blurbHeading = line.match(/^\s*-\s+\*\*Blurb:\*\*\s*$/);
    if (blurbHeading) {
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === "") j++;
      const blurbLines = [];
      while (j < lines.length && lines[j].trim() !== "" && !lines[j].match(/^\s*-\s+\*\*/)) {
        blurbLines.push(lines[j].trim());
        j++;
      }
      currentProduct.blurb = blurbLines.join(" ").trim();
      i = j - 1;
      continue;
    }

    const imageMatch = line.match(/^\s*-\s+\*\*Card image:\*\*\s+(.+?),\s+aspect ratio\s+([\d.]+)\s*$/);
    if (imageMatch) {
      currentProduct.imagePath = imageMatch[1].trim();
      currentProduct.aspectRatio = Number(imageMatch[2]);
      continue;
    }

    // SKU sub-bullets are indented under the "**SKUs**" bullet.
    const skuMatch = line.match(/^\s+-\s+(\S+)(?:\s+—\s+€([\d.]+))?\s*$/);
    if (skuMatch) {
      currentProduct.skus.push({
        sku: skuMatch[1],
        overridePrice: skuMatch[2] ? Number(skuMatch[2]) : null,
      });
      continue;
    }
  }
  flushProduct();

  return { collectionOrder, collectionLabels, products };
}

const { collectionOrder, collectionLabels, products: parsedProducts } = parseProductsMd(productsMd);

// --- Resolve variants (override -> price-table -> drop with warning) ---

function skuToSizeSlug(sku) {
  // e.g. GLOBAL-FAP-20X28 -> "20x28"
  const parts = sku.split("-");
  return parts[parts.length - 1].toLowerCase();
}

// "13 × 18 cm" -> "13x18cm" — matches the SIZES keys / output filenames in
// resources/print-sizing/export_sizes.py's --web-mat-slug output.
function cmLabelToFileSlug(label) {
  return label.replace(/\s+/g, "").replace("×", "x");
}

const webMediaDir = path.join(siteRoot, "content/media/products");

const resolvedProducts = parsedProducts.map((product) => {
  const variants = [];
  for (const { sku, overridePrice } of product.skus) {
    const entry = priceTable.get(sku);
    const price = overridePrice ?? entry?.price ?? null;
    if (price == null) {
      console.warn(
        `[generate-products] dropping variant: product="${product.slug}" sku="${sku}" has no resolvable price (no override, not in price-table.md)`,
      );
      continue;
    }
    const sizeSlug = skuToSizeSlug(sku);
    const label = entry?.outputSizeCm ?? sizeSlug;
    // Per-size web preview (passe-partout mat baked in — see export_sizes.py's --web-mat-slug).
    // Optional: not every variant necessarily has one exported yet, so fall back to the
    // product's single full-bleed image client-side when this is absent.
    const previewFileSlug = entry?.outputSizeCm ? cmLabelToFileSlug(entry.outputSizeCm) : null;
    const previewFileName = previewFileSlug ? `${product.slug}--${previewFileSlug}.jpg` : null;
    const hasPreviewImage = previewFileName != null && existsSync(path.join(webMediaDir, previewFileName));
    // Full-res print-ready export sent to Prodigi (see content/print-assets.json); falls back to
    // the web catalog image client-side only if that size hasn't been uploaded yet.
    const printAssetKey = previewFileSlug ? `${product.slug}--${previewFileSlug}` : null;
    const printAssetUrl = printAssetKey ? (printAssets[printAssetKey] ?? null) : null;
    if (hasPreviewImage && !printAssetUrl) {
      console.warn(
        `[generate-products] variant has a web preview but no printAssetUrl: product="${product.slug}" size="${previewFileSlug}" — Prodigi orders for this size will get the web-resolution image, not a print-ready one. Run scripts/upload-print-assets.mjs.`,
      );
    }
    variants.push({
      id: `${product.slug}-${sizeSlug}`,
      label,
      price,
      prodigiSku: sku,
      previewFileSlug: hasPreviewImage ? previewFileSlug : null,
      printAssetUrl,
    });
  }
  return { ...product, variants };
});

// --- Emit site/content/products.ts ---

function tsString(value) {
  return JSON.stringify(value);
}

function toImportName(slug) {
  return slug
    .split("-")
    .map((part, i) => (i === 0 ? part : part[0].toUpperCase() + part.slice(1)))
    .join("");
}

// imagePath in products.md is given relative to the repo root (e.g. "site/content/media/...").
function toRelativeImportPath(imagePath) {
  const withoutSitePrefix = imagePath.replace(/^site\//, "");
  return `./${path.relative("content", withoutSitePrefix).split(path.sep).join("/")}`;
}

function toPreviewImportName(slug, fileSlug) {
  return `${toImportName(slug)}Preview${fileSlug.replace(/[^a-zA-Z0-9]/g, "")}`;
}

const importLines = resolvedProducts.map(
  (p) => `import ${toImportName(p.slug)} from "${toRelativeImportPath(p.imagePath)}";`,
);

const previewImportLines = resolvedProducts.flatMap((p) =>
  p.variants
    .filter((v) => v.previewFileSlug)
    .map(
      (v) =>
        `import ${toPreviewImportName(p.slug, v.previewFileSlug)} from "./media/products/${p.slug}--${v.previewFileSlug}.jpg";`,
    ),
);

const collectionSlugUnion = collectionOrder.map((s) => tsString(s)).join(" | ");

const collectionOrderLiteral = `[${collectionOrder.map(tsString).join(", ")}]`;

const collectionLabelsLiteral = `{\n${collectionOrder
  .map((slug) => `  ${tsString(slug)}: ${tsString(collectionLabels[slug])},`)
  .join("\n")}\n}`;

const productsLiteral = resolvedProducts
  .map((p) => {
    const variantsLiteral = p.variants
      .map((v) => {
        const previewField = v.previewFileSlug
          ? ` previewImage: ${toPreviewImportName(p.slug, v.previewFileSlug)},`
          : "";
        const printAssetField = v.printAssetUrl ? ` printAssetUrl: ${tsString(v.printAssetUrl)},` : "";
        return `      { id: ${tsString(v.id)}, label: ${tsString(v.label)}, price: ${v.price}, prodigiSku: ${tsString(v.prodigiSku)},${previewField}${printAssetField} },`;
      })
      .join("\n");
    return `  {
    slug: ${tsString(p.slug)},
    title: ${tsString(p.title)},
    blurb: ${tsString(p.blurb)},
    type: ${tsString(p.type)},
    collection: ${tsString(p.collection)},
    image: ${toImportName(p.slug)},
    aspectRatio: ${p.aspectRatio},
    variants: [
${variantsLiteral}
    ],
  },`;
  })
  .join("\n");

const output = `// GENERATED FILE — do not edit by hand.
// Source: docs/ecommerce/products.md + docs/ecommerce/price-table.md
// Regenerate with: npm run sync:products

import type { StaticImageData } from "next/image";
${importLines.join("\n")}
${previewImportLines.join("\n")}

export type ProductType = "poster" | "t-shirt" | "mug";

export type CollectionSlug = ${collectionSlugUnion};

export const collectionOrder: CollectionSlug[] = ${collectionOrderLiteral};

export const collectionLabels: Record<CollectionSlug, string> = ${collectionLabelsLiteral};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  /** Prodigi product SKU for this variant — see docs/ecommerce/price-table.md. */
  prodigiSku: string;
  /**
   * Web-resolution copy of this size's real passe-partout print export (mat baked in — see
   * resources/print-sizing/export_sizes.py's --web-mat-slug). Absent when that export hasn't
   * been generated for this variant yet; callers should fall back to the product's own \`image\`.
   */
  previewImage?: StaticImageData;
  /**
   * Full-res print-ready export hosted on Vercel Blob (see content/print-assets.json) — what
   * gets sent to Prodigi as the print asset. Absent when that size hasn't been uploaded yet;
   * callers should fall back to the product's web-resolution \`image\` (not print-ready).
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
${productsLiteral}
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
`;

writeFileSync(outPath, output, "utf8");
console.log(`[generate-products] wrote ${path.relative(siteRoot, outPath)} (${resolvedProducts.length} product(s))`);
