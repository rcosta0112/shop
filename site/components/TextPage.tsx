import type { ReactNode } from "react";
import NextLink from "next/link";
import { BackIcon } from "@/components/BackIcon";

type MetaEntry = {
  label?: ReactNode;
  value?: ReactNode;
};

type TextPageProps = {
  title: string;
  /** Smaller column — basic facts. */
  meta: MetaEntry[];
  /** Bigger column — body copy. */
  children: ReactNode;
};

/**
 * Shared template for secondary, text-heavy pages (about, privacy, terms, shipping-returns,
 * legal-notice). Figma: "Privacy policy" frame (iUrwNx193V93fuD0vhkrT7, node 176:78) — duplicated
 * literally (fixed pixel gaps/widths straight from Figma, not approximated design-system tokens,
 * except where a token happens to match exactly) rather than built from cataplasma-ui-kit's
 * Container/Section/Stack/MetaItem, whose own spacing/structure doesn't match this frame. Only
 * the kit's actual type-style utility classes survive (text-heading-project, text-heading-name,
 * text-body, text-body-strong) since those values ARE the Figma type styles.
 *
 * Styled like `ProductDetail` (plain flex row, normal document flow) rather than the homepage
 * slider's `.csd-root` — these pages are static, not a scroll-snapped slider, so there's no reason
 * for `position: fixed`. The Figma frame itself is a dark canvas (black background, white text),
 * matching product detail/home rather than the white/capped treatment these routes had before —
 * see `MainSurface.tsx`, which now puts these routes on the same uncapped, fluid-width path as
 * `/` and `/shop/*` for exactly that reason (capped white-surface width left no room for this
 * frame's 320px meta column + 40px gap + 640px body column to ever actually fit).
 *
 * The two-column row (meta column fixed 320px + 40px gap + body column capped at 640px, centered
 * in what's left) is gated on the content block's own available width via a container query, not
 * a viewport breakpoint — stacks whenever there isn't room, independent of the sidebar nav's own
 * (unrelated) breakpoint. 768px is a judgment call (no container-width tokens exist to pick from)
 * chosen so the body column doesn't flip into a cramped row before it has reasonable room.
 *
 * Back link: identical markup/style to `/shop/[illustration]`'s own (same `BackIcon`/classes/
 * `md:-mt-2xl md:pt-lg` offset — that combo is what lines it up with the floating `CartButton` at
 * `lg:top-[11px]` on desktop. Below `lg`, `CartButton` instead sits at a fixed `top-[calc(4rem+11px)]`
 * (just under `SiteMobileNav`'s sticky header) regardless of `md`, but `<main>`'s own top padding
 * jumps from `p-lg` to `md:p-2xl` at that same breakpoint — so the `-mt-2xl`/`pt-lg` pair, sized to
 * cancel that jump back out, must itself only kick in from `md` up: applied unconditionally it
 * overcorrects below `md`, landing the link noticeably above `CartButton` instead of level with
 * it), minus its `mb-lg` — this wrapper's own `gap-[13px]`
 * already spaces it from the title, so keeping both would double up. Also adds `self-start`:
 * unlike `/shop/[illustration]`'s plain block `<Section>`, this wrapper is a column flex
 * container, whose default `align-items: stretch` would otherwise stretch the link's box to the
 * full column width. These pages have no listing page of their own to go "back" to the way
 * product detail has `/shop`, so this points at `/` instead.
 *
 * Title alignment: lines up with the body column, not the meta column — mirroring the same
 * meta-column-width spacer + `flex-1 @min-[768px]:justify-center` structure the content row uses,
 * rather than a fixed left margin, since the body column's own left edge isn't fixed either (it
 * recenters within whatever's left over once the container is wider than the 320+40+640 the two
 * columns + gap need). A margin tuned for one container width would drift out of alignment at any
 * other. The spacer collapses below the container-query breakpoint, where both columns (and now
 * the title) stack flush left anyway.
 */
export function TextPage({ title, meta, children }: TextPageProps) {
  return (
    <div className="flex flex-col gap-[13px] pb-4xl md:-mt-2xl md:pt-lg">
      <NextLink
        href="/"
        className="inline-flex items-center self-start"
        aria-label="Back"
      >
        <BackIcon className="h-[22px] w-[14px]" />
      </NextLink>
      <div className="@container">
        <div className="flex flex-col gap-[13px]">
          <div className="flex flex-col gap-x-[40px] @min-[768px]:flex-row">
            <div className="hidden w-[320px] shrink-0 @min-[768px]:block" aria-hidden="true" />
            <div className="flex flex-1 @min-[768px]:justify-center">
              {/* Triple the 13px rhythm the rest of this stack shares (back link/content row
                  gaps) — owner's call, more breathing room around the title specifically. 3×13 =
                  39px; no exact token for that, so py-2xl (40px, 1px off) is the closest on the
                  spacing scale rather than an arbitrary value. */}
              <h1 className="w-full max-w-[640px] py-2xl text-heading-project text-inverse">
                {title}
              </h1>
            </div>
          </div>
          <div className="flex flex-col gap-x-[40px] gap-y-[13px] @min-[768px]:flex-row">
            <div className="flex w-[320px] shrink-0 flex-col gap-[10px]">
              {meta.map((entry, i) => (
                <div key={i} className="flex flex-col">
                  {entry.label != null && (
                    <p className="text-body-strong text-inverse">{entry.label}</p>
                  )}
                  <p className="text-body text-inverse">{entry.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-1 @min-[768px]:justify-center">
              <div className="flex w-full max-w-[640px] flex-col gap-[10px] text-inverse">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
