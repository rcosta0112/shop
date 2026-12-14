import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Container, Icon, Section } from "cataplasma-ui-kit";
import { getProduct, products } from "@/content/products";
import { ProductDetail } from "@/components/ProductDetail";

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
    <Section key={product.slug} py="2xl" className="pt-0">
      <Container className="w-full">
        <NextLink
          href="/shop"
          className="mb-lg inline-flex items-center gap-xs text-body text-inverse"
        >
          <Icon name="caret-left" size={12} />
          Back
        </NextLink>
        <ProductDetail product={product} />
      </Container>
    </Section>
  );
}
