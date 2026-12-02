import { notFound } from "next/navigation";
import { Container, Grid, Section } from "cataplasma-ui-kit";
import { getProduct, products } from "@/content/products";
import { ProductPurchasePanel } from "@/components/ProductPurchasePanel";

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
    <Section py="2xl">
      <Container>
        <Grid cols={2} gap="2xl">
          <div className="aspect-square bg-disabled/20" aria-hidden />
          <div className="flex flex-col gap-lg">
            <h1 className="text-heading-project">{product.title}</h1>
            <p>{product.blurb}</p>
            <ProductPurchasePanel product={product} />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
