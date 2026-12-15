// Uploads per-size print-ready exports to Vercel Blob and writes the resulting URLs into
// content/print-assets.json, keyed by `<product-slug>--<size>` (read by generate-products.mjs
// to populate each variant's printAssetUrl).
//
// Source-of-truth for which illustration file belongs to which product slug is
// docs/agent/print-production-files.md's "Full-res print master" line per product — this script
// parses that doc rather than hardcoding paths, so a newly-added product only needs an entry
// there (plus a real export_sizes.py run) before re-running this script; no code change here.
//
// Run with: node scripts/upload-print-assets.mjs
// Requires BLOB_READ_WRITE_TOKEN in the environment (see .env.local).

import { put } from "@vercel/blob";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

const SITE_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(SITE_ROOT, "..");
const printAssetsJsonPath = path.join(SITE_ROOT, "content/print-assets.json");
const printProductionFilesMdPath = path.join(REPO_ROOT, "docs/agent/print-production-files.md");

// Every size export_sizes.py knows how to produce (see its SIZES dict) — upload whichever of
// these actually exist on disk for a given product; which ones the catalog currently uses is
// decided by content/products.ts via docs/ecommerce/price-table.md, not by this script.
const KNOWN_SIZES = ["13x18cm", "21x30cm", "40x50cm", "50x50cm", "32x32cm", "50x70cm"];

function parseProductMasterPaths(md) {
  // "### <Title> (`<slug>`)" ... "- Full-res print master: `<path>`" (path relative to repo root).
  const entries = [];
  const headingRe = /^###\s+.+\(`([^`]+)`\)\s*$/gm;
  let match;
  while ((match = headingRe.exec(md))) {
    const slug = match[1];
    const afterHeading = md.slice(match.index, md.indexOf("\n###", match.index + 1) === -1 ? undefined : md.indexOf("\n###", match.index + 1));
    const masterMatch = afterHeading.match(/Full-res print master:\s+`([^`]+)`/);
    if (masterMatch) entries.push({ slug, masterPath: masterMatch[1] });
  }
  return entries;
}

const productionFilesMd = readFileSync(printProductionFilesMdPath, "utf8");
const products = parseProductMasterPaths(productionFilesMd);

if (products.length === 0) {
  throw new Error(`No products parsed from ${printProductionFilesMdPath} — check its format hasn't changed.`);
}

const existingPrintAssets = JSON.parse(readFileSync(printAssetsJsonPath, "utf8"));
const updatedPrintAssets = { ...existingPrintAssets };

for (const { slug, masterPath } of products) {
  const masterAbsPath = path.join(REPO_ROOT, masterPath);
  const dir = path.dirname(masterAbsPath);
  const base = path.basename(masterAbsPath, ".jpg");

  for (const size of KNOWN_SIZES) {
    const candidates = [`${base}_${size}.jpg`, `${base}_${size}_landscape.jpg`];
    const found = candidates.map((name) => path.join(dir, name)).find((p) => existsSync(p));
    if (!found) continue; // this size hasn't been exported for this product (yet)

    const buffer = await readFile(found);
    const blob = await put(`print-assets/${slug}--${size}.jpg`, buffer, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    updatedPrintAssets[`${slug}--${size}`] = blob.url;
    console.log(`${slug} ${size} -> ${blob.url}`);
  }
}

writeFileSync(printAssetsJsonPath, JSON.stringify(updatedPrintAssets, null, 2) + "\n", "utf8");
console.log(`[upload-print-assets] wrote ${path.relative(SITE_ROOT, printAssetsJsonPath)}`);
