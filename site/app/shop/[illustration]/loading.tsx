import { Container, Section } from "cataplasma-ui-kit";

/**
 * Shown while a product page's RSC payload is still in flight (no instant client-side cache hit —
 * routine in dev, and possible in prod per Next's docs on dynamic-route navigation). Without this,
 * Next leaves the *previous* page's real content on screen until the new one streams in, which can
 * read as the wrong product rendering rather than a loading state.
 */
export default function ProductLoading() {
  return (
    <Section py="2xl" className="pt-0">
      <Container className="w-full">
        <div className="mb-lg h-[1lh] w-16 animate-pulse rounded-sm bg-disabled/20" />
        <div className="grid grid-cols-1 gap-2xl sm:grid-cols-2">
          <div className="aspect-square w-full animate-pulse rounded-sm bg-disabled/20" />
          <div className="flex flex-col gap-lg">
            <div className="h-10 w-3/4 animate-pulse rounded-sm bg-disabled/20" />
            <div className="h-20 w-full animate-pulse rounded-sm bg-disabled/20" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
