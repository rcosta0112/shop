import { Container, ProjectVideo, Section, Stack } from "cataplasma-ui-kit";
import { CollectionGrid } from "@/components/CollectionGrid";
import { about, collectionCopy } from "@/content/home";
import { collectionOrder, getCollectionProducts } from "@/content/products";
import bioPoster from "@/content/media/bio/bio.jpg";
import { videos } from "@/content/videos";

export default function Home() {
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

          <section id="about" className="flex w-full flex-col gap-lg">
            <div className="flex w-full items-center justify-center">
              <div className="size-64 overflow-hidden rounded-sm">
                <ProjectVideo
                  video={videos["bio/bio"]}
                  poster={bioPoster}
                  alt="Two penguin characters working at a desk"
                  sizes="256px"
                />
              </div>
            </div>
            <h2 className="text-heading-project text-inverse">{about.title}</h2>
            <div className="grid w-full gap-x-2xl gap-y-md pb-lg sm:grid-cols-[1.4fr_2.5fr]">
              <p className="text-body text-inverse">{about.note}</p>
              <div className="flex max-w-[59ch] flex-col gap-paragraph">
                {about.body.map((paragraph, i) => (
                  <p key={i} className="text-body text-inverse">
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
