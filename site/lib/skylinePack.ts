/**
 * Equal-area skyline packing — ported from `masonry-demo.html` (repo root) per
 * `docs/website/home-media-grid.md`. Each box gets its own width (not a shared column width) so
 * rendered area stays roughly constant across aspect ratios: `width = sqrt(targetArea * ratio)`,
 * `height = width / ratio`. Placement scans for the lowest open slot wide enough for the box, so
 * the layout is uneven both horizontally and vertically by design — not locked to rows or columns.
 */

export type PackItem = {
  /** width / height of the item's own content (e.g. an image), before any caption is added. */
  ratio: number;
  /** Extra height (px) reserved below the ratio-sized content, e.g. a card's title/price block. */
  extraHeight?: number;
};

export type PackedBox = {
  x: number;
  y: number;
  /** Rendered width of the box, inset by `gap / 2` on all sides. */
  width: number;
  /** Rendered height of the ratio-sized content only (excludes `extraHeight`). */
  contentHeight: number;
};

export type PackResult = {
  boxes: PackedBox[];
  /** Height the container must reserve to fit every box. */
  totalHeight: number;
};

type PackOptions = {
  containerWidth: number;
  /** Target rendered area (px²) for a box with ratio 1, before `extraHeight` is added. */
  targetArea: number;
  gap?: number;
  /** px resolution for the skyline scan — finer = more precise placement, slower. */
  unit?: number;
  /** Don't shrink a box below this fraction of its ideal width to snap into a shelf. */
  snapMinRatio?: number;
};

export function packSkyline(items: PackItem[], options: PackOptions): PackResult {
  const { containerWidth, targetArea, gap = 16, unit = 4, snapMinRatio = 0.7 } = options;

  if (containerWidth <= 0 || items.length === 0) {
    return { boxes: [], totalHeight: 0 };
  }

  const totalUnits = Math.max(1, Math.floor(containerWidth / unit));
  const heights = new Array<number>(totalUnits).fill(0);
  const maxBoxWidth = containerWidth - gap;

  function getShelves() {
    const shelves: { start: number; end: number; height: number }[] = [];
    let start = 0;
    for (let u = 1; u <= totalUnits; u++) {
      if (u === totalUnits || heights[u] !== heights[start]) {
        shelves.push({ start, end: u, height: heights[start] });
        start = u;
      }
    }
    return shelves;
  }

  function placeBox(idealWidthPx: number, footprintRatio: number) {
    const shelves = getShelves();
    let snapped: { shelf: (typeof shelves)[number]; widthPx: number } | null = null;
    for (const shelf of shelves) {
      const shelfFootprintPx = (shelf.end - shelf.start) * unit;
      const renderWidthPx = shelfFootprintPx - gap;
      if (renderWidthPx <= 0) continue;
      if (shelfFootprintPx >= idealWidthPx + gap) continue;
      if (renderWidthPx < idealWidthPx * snapMinRatio) continue;
      if (!snapped || shelf.height < snapped.shelf.height) {
        snapped = { shelf, widthPx: renderWidthPx };
      }
    }

    const widthUnitsFull = Math.min(totalUnits, Math.max(1, Math.round((idealWidthPx + gap) / unit)));
    let bestX = 0;
    let bestY = Infinity;
    for (let x = 0; x <= totalUnits - widthUnitsFull; x++) {
      let maxH = 0;
      for (let u = x; u < x + widthUnitsFull; u++) {
        if (heights[u] > maxH) maxH = heights[u];
      }
      if (maxH < bestY) {
        bestY = maxH;
        bestX = x;
      }
    }

    let chosenWidthPx = idealWidthPx;
    let chosenX = bestX;
    let chosenY = bestY;
    let widthUnits = widthUnitsFull;
    if (snapped && snapped.shelf.height < bestY) {
      chosenWidthPx = snapped.widthPx;
      chosenX = snapped.shelf.start;
      chosenY = snapped.shelf.height;
      widthUnits = snapped.shelf.end - snapped.shelf.start;
    }

    const contentHeightPx = chosenWidthPx / footprintRatio;
    return { x: chosenX, y: chosenY, widthUnits, widthPx: chosenWidthPx, contentHeightPx };
  }

  const boxes: PackedBox[] = [];
  let maxBottom = 0;

  for (const item of items) {
    const extraHeight = item.extraHeight ?? 0;
    const idealWidth = Math.min(Math.sqrt(targetArea * item.ratio), maxBoxWidth);
    const { x, y, widthUnits, widthPx, contentHeightPx } = placeBox(idealWidth, item.ratio);

    const footprintHeight = contentHeightPx + extraHeight + gap;
    for (let u = x; u < x + widthUnits; u++) {
      heights[u] = y + footprintHeight;
    }

    boxes.push({
      x: x * unit + gap / 2,
      y: y + gap / 2,
      width: widthPx,
      contentHeight: contentHeightPx,
    });
    maxBottom = Math.max(maxBottom, y + footprintHeight);
  }

  return { boxes, totalHeight: maxBottom + gap };
}
