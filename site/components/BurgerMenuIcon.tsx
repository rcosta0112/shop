/**
 * Figma: Logo page > "Mobile" frame > "Burger Menu Button" (file iUrwNx193V93fuD0vhkrT7, node
 * 185:751) — three 4px-thick teal bars, 4px gaps, no rounding. No "menu" glyph in
 * `cataplasma-ui-kit`'s `Icon` set matches this (its icons use the coral `accent` token, not the
 * wordmark's teal) — local SVG instead, same precedent as `CartButton`'s local `CartIcon`. Built
 * off a `viewBox="0 0 28 20"` matching the Figma geometry 1:1, so scaling this via `className`
 * (width/height) scales the 4px bars together with it, keeping them stroke-matched to the logo's
 * own 4px pixel weight at any size — same mechanism `BakaKaijuLogoHorizontal` uses.
 */
export function BurgerMenuIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ display: "block" }}
      width="28"
      height="20"
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="28" height="4" fill="#89C9D0" />
      <rect x="0" y="8" width="28" height="4" fill="#89C9D0" />
      <rect x="0" y="16" width="28" height="4" fill="#89C9D0" />
    </svg>
  );
}
