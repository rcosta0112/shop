import Link from "next/link";
import { Container, Grid, Section, Stack } from "cataplasma-ui-kit";
import { productTypeLabels, products, type ProductType } from "@/content/products";

type HomePageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { type } = await searchParams;
  const activeType = type as ProductType | undefined;
  const filtered = activeType ? products.filter((p) => p.type === activeType) : products;

  return (
    <Section py="2xl">
      <Container>
        <Stack gap="xl">
          <h1 className="text-heading-project">Shop</h1>
          <nav aria-label="Filter by product type" className="flex flex-wrap gap-md text-label">
            <Link href="/" className={!activeType ? "text-link" : undefined}>
              All
            </Link>
            {(Object.entries(productTypeLabels) as [ProductType, string][]).map(([key, label]) => (
              <Link
                key={key}
                href={`/?type=${key}`}
                className={activeType === key ? "text-link" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Grid cols={3} gap="lg">
            {filtered.map((product) => (
              <Link key={product.slug} href={`/shop/${product.slug}`} className="flex flex-col gap-xs">
                <div className="aspect-square bg-disabled/20" aria-hidden />
                <p className="text-body-strong">{product.title}</p>
                <p className="text-caption">
                  from €{Math.min(...product.variants.map((v) => v.price))}
                </p>
              </Link>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
