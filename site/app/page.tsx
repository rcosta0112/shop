import Image from "next/image";
import { Container, Grid, Section, Stack } from "cataplasma-ui-kit";
import { ProductCard } from "@/components/ProductCard";
import { about, collectionCopy } from "@/content/home";
import { collectionLabels, getCollectionProducts, type CollectionSlug } from "@/content/products";
import { profile } from "@/content/site";

const collectionOrder: CollectionSlug[] = ["the-baka-gaijin-years", "eigodojo"];

export default function Home() {
  return (
    <Section py="2xl">
      <Container>
        <Stack gap="xl">
          {collectionOrder.map((slug) => {
            const copy = collectionCopy[slug];
            const collectionProducts = getCollectionProducts(slug);
            return (
              <section key={slug} id={slug} className="flex w-full flex-col gap-lg">
                <h2 className="text-heading-project">{collectionLabels[slug]}</h2>
                <Grid cols={2} gap="lg">
                  {collectionProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </Grid>
                <div className="grid w-full gap-x-2xl gap-y-md pb-lg sm:grid-cols-[1.4fr_2.5fr]">
                  <p className="text-body">{copy.note}</p>
                  <div className="flex max-w-[59ch] flex-col gap-paragraph">
                    {copy.body.map((paragraph, i) => (
                      <p key={i} className="text-body">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}

          <section id="about" className="flex w-full flex-col gap-lg">
            <div className="flex w-full items-center justify-center">
              <Image
                src={profile.avatar}
                alt=""
                width={256}
                height={256}
                className="size-64 rounded-sm object-cover"
              />
            </div>
            <h2 className="text-heading-project">{about.title}</h2>
            <div className="grid w-full gap-x-2xl gap-y-md pb-lg sm:grid-cols-[1.4fr_2.5fr]">
              <p className="text-body">{about.note}</p>
              <div className="flex max-w-[59ch] flex-col gap-paragraph">
                {about.body.map((paragraph, i) => (
                  <p key={i} className="text-body">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
        </Stack>
      </Container>
    </Section>
  );
}
