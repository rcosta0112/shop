import Image from "next/image";
import Link from "next/link";
import { getActiveVariants, type Product } from "@/content/products";

/**
 * Figma: ProductCard (Baka Kaiju Store file, Components page, node 42:333) — illustration with a
 * 12px white border + title + "from €X". `imageHeight` comes from the Home grid's skyline packing
 * (`SkylineGrid`/`docs/website/home-media-grid.md`), sized from the product's own `aspectRatio`;
 * the image crops with `object-cover` to fill it, same as Figma's own image fill. Figma also adds
 * a 12px transparent padding ring around the bordered image (its "Card padding" note) — left out
 * here so `imageHeight` still matches exactly what `SkylineGrid` packed the row around; adding it
 * would make every card ~24px taller than the grid's own math expects. See decision log.
 */
export function ProductCard({ product, imageHeight }: { product: Product; imageHeight: number }) {
  const variants = getActiveVariants(product);
  return (
    <Link href={`/shop/${product.slug}`} className="flex flex-col gap-xs">
      <div
        className="relative w-full overflow-hidden border-[12px] box-border"
        style={{ height: imageHeight, borderColor: "var(--image-border)" }}
      >
        <Image src={product.image} alt="" fill sizes="50vw" className="object-cover" />
      </div>
      <div className="flex flex-col gap-1 text-inverse">
        <p
          className="text-[26px] leading-[28px] font-normal"
          style={{ fontFamily: "var(--font-heading-pixel)" }}
        >
          {product.title}
        </p>
        <p className="text-[16px] leading-[1.5]">
          {variants.length > 0 ? `from €${Math.min(...variants.map((v) => v.price))}` : "Pricing coming soon"}
        </p>
      </div>
    </Link>
  );
}
