import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Icon, Section } from "cataplasma-ui-kit";
import { getProduct, products } from "@/content/products";
import { ProductDetail } from "@/components/ProductDetail";
import { isStoreOpen } from "@/lib/store-status";

export function generateStaticParams() {
  return products.map((p) => ({ illustration: p.slug }));
}

type ProductPageProps = {
  params: Promise<{ illustration: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { illustration } = await params;
  const product = getProduct(illustration);
  return { title: product ? `${product.title} — Print Shop` : "Print Shop" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { illustration } = await params;
  const product = getProduct(illustration);
  if (!product) notFound();

  return (
    <Section key={product.slug} py="3xl" className="-mt-2xl pt-lg">
      <NextLink
        href="/shop"
        className="mb-lg inline-flex items-center gap-xs text-body text-link-inverse"
      >
        <Icon name="caret-left" size={12} />
        Back
      </NextLink>
      <ProductDetail product={product} storeOpen={isStoreOpen()} />
    </Section>
  );
}
