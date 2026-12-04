"use client";

import type { Product } from "@/content/products";
import { ProductCard } from "./ProductCard";
import { SkylineGrid } from "./SkylineGrid";

/**
 * Client wrapper around `SkylineGrid`: `renderItem`/`getKey`/`getRatio` are functions, which
 * can't be passed as props from the (server) Home page into a client component — so this takes
 * only serializable `products` and builds those callbacks itself.
 */
export function CollectionGrid({ products }: { products: Product[] }) {
  return (
    <SkylineGrid
      items={products}
      getKey={(product) => product.slug}
      getRatio={(product) => product.aspectRatio}
      // Images 10% bigger linearly: area scales with the square, so targetAreaPct is the
      // default 5 * 1.1^2. Gap tripled (default 16 -> 48) for more space between cards.
      targetAreaPct={6.05}
      gap={48}
      renderItem={(product, box) => <ProductCard product={product} imageHeight={box.imageHeight} />}
    />
  );
}
