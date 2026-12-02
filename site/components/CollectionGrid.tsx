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
      renderItem={(product, box) => <ProductCard product={product} imageHeight={box.imageHeight} />}
    />
  );
}
