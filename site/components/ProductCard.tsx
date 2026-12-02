import Link from "next/link";
import type { Product } from "@/content/products";

/**
 * Figma: ProductCard (local) / Desktop — image placeholder (no real product photography yet)
 * + title + "from €X". Grid layout (masonry sizing per card) is being iterated separately in
 * Figma; this renders in a plain 2-column grid for now (see Grid cols={2} in app/page.tsx).
 */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="flex flex-col gap-xs">
      <div className="aspect-square rounded-sm bg-disabled/20" aria-hidden />
      <p className="text-body-strong">{product.title}</p>
      <p className="text-caption">from €{Math.min(...product.variants.map((v) => v.price))}</p>
    </Link>
  );
}
