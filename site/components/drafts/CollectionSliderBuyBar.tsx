import Link from "next/link";
import { getActiveVariants, type Product } from "@/content/products";

/**
 * Compact price/CTA cluster rendered under the caption title in the section footer. Used to be a
 * full inline add-to-cart (size select + qty-1 Add to cart) — collapsed to a single "Buy print"
 * link into `/shop/[slug]` (see `docs/website/product-detail-page-plan.md`, item 6): the detail
 * page is now the only place a sale happens, so every buyer sees the real size/material/shipping
 * information there instead of skipping it via this shortcut.
 */
export function CollectionSliderBuyBar({ product }: { product: Product }) {
  const variants = getActiveVariants(product);

  if (variants.length === 0) {
    return <p className="csd-buy">Pricing coming soon</p>;
  }

  return (
    <div className="csd-buy">
      <Link href={`/shop/${product.slug}`} className="csd-buy-add">
        Buy print
      </Link>
    </div>
  );
}
