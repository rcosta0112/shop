import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";

/**
 * Figma: ProductCard (local) / Desktop — illustration + title + "from €X". `imageHeight` comes
 * from the Home grid's skyline packing (`SkylineGrid`/`docs/website/home-media-grid.md`), sized
 * from the product's own `aspectRatio`; the image crops with `object-cover` to fill it, same as
 * Figma's own image fill.
 */
export function ProductCard({ product, imageHeight }: { product: Product; imageHeight: number }) {
  return (
    <Link href={`/shop/${product.slug}`} className="flex flex-col gap-xs">
      <div className="relative w-full overflow-hidden rounded-sm" style={{ height: imageHeight }}>
        <Image src={product.image} alt="" fill sizes="50vw" className="object-cover" />
      </div>
      <p className="text-body-strong">{product.title}</p>
      <p className="text-caption">from €{Math.min(...product.variants.map((v) => v.price))}</p>
    </Link>
  );
}
