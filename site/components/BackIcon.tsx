/**
 * Figma: Logo page > "Back Button" (file iUrwNx193V93fuD0vhkrT7, node 187:1227) — a left-pointing
 * caret made of two filled bars, teal, no rounding. Same local-SVG precedent as `CloseIcon`/
 * `BurgerMenuIcon`: `cataplasma-ui-kit`'s `Icon` caret glyph uses the coral `accent` token, not
 * this teal, and is thin/hairline rather than this shape's filled bars. `viewBox` matches the
 * Figma geometry 1:1, so scaling via `className` keeps the bars proportional at any size.
 */
export function BackIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ display: "block" }}
      width="14.1416"
      height="22.627"
      viewBox="0 0 14.1416 22.627"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 11.3135L2.82812 14.1426L2.8291 14.1416L11.3135 22.627L14.1416 19.7988L5.65723 11.3135L14.1416 2.82812L11.3135 0L0 11.3135Z"
        fill="#89C9D0"
      />
    </svg>
  );
}
