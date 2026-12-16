import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Section } from "cataplasma-ui-kit";
import { getProduct, products } from "@/content/products";
import { BackIcon } from "@/components/BackIcon";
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
  if (!product) return { title: "Not found" };
  return {
    title: product.title,
    description: product.blurb,
    openGraph: { images: [product.image.src] },
    twitter: { card: "summary_large_image", images: [product.image.src] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { illustration } = await params;
  const product = getProduct(illustration);
  if (!product) notFound();

  return (
    <Section key={product.slug} py="3xl" className="pt-0 md:-mt-2xl md:pt-lg">
      <NextLink
        href="/shop"
        className="mb-lg inline-flex items-center"
        aria-label="Back"
      >
        <BackIcon className="h-[22px] w-[14px]" />
      </NextLink>
      <ProductDetail product={product} storeOpen={isStoreOpen()} />
    </Section>
  );
}
