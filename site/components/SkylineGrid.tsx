"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { packSkyline, type PackedBox } from "@/lib/skylinePack";

type SkylineGridProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  /** width / height of each item's own image. */
  getRatio: (item: T) => number;
  /** Extra height (px) below the image for a caption block (title/price) — see `packSkyline`. */
  captionHeight?: number;
  /** Target area as a percentage of viewport area, per `docs/website/home-media-grid.md`. */
  targetAreaPct?: number;
  gap?: number;
  renderItem: (item: T, box: { width: number; imageHeight: number }) => ReactNode;
  className?: string;
};

const RESIZE_DEBOUNCE_MS = 120;

/**
 * Equal-area skyline packing grid (`docs/website/home-media-grid.md`): each item keeps its own
 * aspect ratio and targets the same rendered area, placed by scanning for the lowest open slot —
 * not locked to rows or fixed columns, so the layout is uneven by design. Re-packs on resize
 * (container width via `ResizeObserver`, target area via viewport size) — the `targetArea`
 * percentage and `captionHeight` estimate are tuned against placeholder data for now (see the
 * doc's open items); revisit once real illustrations/catalog copy land.
 */
export function SkylineGrid<T>({
  items,
  getKey,
  getRatio,
  captionHeight = 56,
  targetAreaPct = 5,
  gap = 16,
  renderItem,
  className,
}: SkylineGridProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<{ boxes: PackedBox[]; totalHeight: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let resizeTimer: number | undefined;

    const recompute = () => {
      const containerWidth = el.getBoundingClientRect().width;
      const targetArea = (targetAreaPct / 100) * window.innerWidth * window.innerHeight;
      setResult(
        packSkyline(
          items.map((item) => ({ ratio: getRatio(item), extraHeight: captionHeight })),
          { containerWidth, targetArea, gap },
        ),
      );
    };

    const debouncedRecompute = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(recompute, RESIZE_DEBOUNCE_MS);
    };

    recompute();
    const observer = new ResizeObserver(debouncedRecompute);
    observer.observe(el);
    window.addEventListener("resize", debouncedRecompute);
    return () => {
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", debouncedRecompute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- items identity changes per render; key fields are read via getKey/getRatio below
  }, [items.map(getKey).join(","), captionHeight, targetAreaPct, gap]);

  return (
    <div ref={containerRef} className={className} style={{ position: "relative", height: result?.totalHeight }}>
      {result &&
        items.map((item, i) => {
          const box = result.boxes[i];
          return (
            <div
              key={getKey(item)}
              style={{ position: "absolute", left: box.x, top: box.y, width: box.width }}
            >
              {renderItem(item, { width: box.width, imageHeight: box.contentHeight })}
            </div>
          );
        })}
    </div>
  );
}
