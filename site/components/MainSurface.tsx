"use client";

import { usePathname } from "next/navigation";
import { cx } from "cataplasma-ui-kit";

/**
 * Figma: the Baka Kaiju Store page ("Desktop – 1440 · Home" frame) runs the whole page on the
 * dark canvas, unlike the previous design's white surface behind the product grid. Per owner's
 * call, that only applies to Home/Store — every other route (cart, checkout, legal pages, product
 * detail) keeps the white surface. Picking the background here, in one shared wrapper, keeps
 * `layout.tsx` as the single source of truth instead of duplicating the surface chrome per page.
 */
export function MainSurface({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      className={cx(
        "flex min-h-screen flex-col p-lg md:p-2xl lg:mx-auto lg:max-w-240",
        isHome ? "bg-canvas" : "bg-surface",
      )}
    >
      {children}
    </main>
  );
}
