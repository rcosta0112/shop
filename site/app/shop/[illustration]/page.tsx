import Image from "next/image";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Container, Icon, Section } from "cataplasma-ui-kit";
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

  // Landscape source images run full column width (and stack above the copy); square/portrait
  // images keep the 2-column layout. Mobile always stacks to a single full-width column.
  const isLandscape = product.image.width > product.image.height;

  return (
    <Section py="2xl" className="pt-0">
      <Container>
        <NextLink
          href="/shop"
          className="mb-lg inline-flex items-center gap-xs text-body"
        >
          <Icon name="caret-left" size={12} />
          Back
        </NextLink>
        <div
          className={`grid grid-cols-1 gap-2xl ${isLandscape ? "" : "sm:grid-cols-2"}`}
        >
          <div
            className={`relative overflow-hidden rounded-sm ${isLandscape ? "" : "aspect-square"}`}
            style={
              isLandscape
                ? {
                    aspectRatio: `${product.image.width} / ${product.image.height}`,
                  }
                : undefined
            }
          >
            <Image
              src={product.image}
              alt=""
              fill
              sizes={isLandscape ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-lg">
            <h1 className="text-heading-project">{product.title}</h1>
            <p>{product.blurb}</p>
            <ProductPurchasePanel product={product} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
