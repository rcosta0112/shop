import type { Metadata } from "next";
import { Container, Section, Stack } from "cataplasma-ui-kit";
import { CollectionGrid } from "@/components/CollectionGrid";
import { collectionCopy } from "@/content/home";
import { collectionOrder, getCollectionProducts } from "@/content/products";

// Preserved copy of the original grid-based homepage, kept reachable at this route after the
// real homepage (app/page.tsx) was swapped to the collection-slider variant. See
// docs/agent/decision-log.md for context.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function OriginalHomeDraftPage() {
  return (
    <Section py="2xl" className="pt-0">
      <Container>
        <Stack gap="xl">
          {collectionOrder.map((slug) => {
            const copy = collectionCopy[slug];
            const collectionProducts = getCollectionProducts(slug);
            return (
              <section
                key={slug}
                id={slug}
                className="flex w-full flex-col gap-lg"
              >
                <h2 className="text-heading-project text-inverse">{copy.title}</h2>
                <CollectionGrid products={collectionProducts} />
                <div className="grid w-full gap-x-2xl gap-y-md pb-lg sm:grid-cols-[1.4fr_2.5fr]">
                  <p className="text-body text-inverse">{copy.note}</p>
                  <div className="flex max-w-[59ch] flex-col gap-paragraph">
                    {copy.body.map((paragraph, i) => (
                      <p key={i} className="text-body text-inverse">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </Stack>
      </Container>
    </Section>
  );
}
