import type { ReactNode } from "react";
import { Container, MetaItem, Section, Stack } from "cataplasma-ui-kit";

type MetaEntry = {
  label?: ReactNode;
  value?: ReactNode;
};

type TextPageProps = {
  title: string;
  /** Smaller column — basic facts, same role as ProjectCard's meta column. */
  meta: MetaEntry[];
  /** Bigger column — body copy. */
  children: ReactNode;
};

/**
 * Shared template for secondary, text-heavy pages (about, privacy, terms, shipping-returns,
 * legal-notice). Title over a two-column layout — mirrors cataplasma-ui-kit's ProjectCard
 * (meta column + body column, same `sm:grid-cols-[1.4fr_2.5fr]` split and 59ch body measure).
 * Uses the default `Container` (same width as the shop/home pages), not `measure="measure"`,
 * so the main column stays consistent across the site.
 */
export function TextPage({ title, meta, children }: TextPageProps) {
  return (
    <Section py="2xl" className="pt-0">
      <Container>
        <Stack gap="xl">
          <h1 className="text-heading-project">{title}</h1>
          <div className="grid gap-x-2xl gap-y-md sm:grid-cols-[1.4fr_2.5fr]">
            <div className="flex flex-col gap-paragraph">
              {meta.map((entry, i) => (
                <MetaItem key={i} label={entry.label}>
                  {entry.value}
                </MetaItem>
              ))}
            </div>
            <div className="flex max-w-[59ch] flex-col gap-paragraph">
              {children}
            </div>
          </div>
        </Stack>
      </Container>
    </Section>
  );
}
