/**
 * Figma: Logo page > "Close Button" (file iUrwNx193V93fuD0vhkrT7, node 186:808) — an X made of
 * two filled 4px-thick diagonal bars, teal, no rounding. Same 4px stroke weight as the logo and
 * `BurgerMenuIcon`, so it's a local SVG for the same reason: `cataplasma-ui-kit`'s `Icon`
 * close glyph uses the coral `accent` token, not this teal. `viewBox` matches the Figma geometry
 * 1:1 (22.6275 = 16 * sqrt(2), the diagonal of a 16px square), so scaling via `className` keeps
 * the 4px bars proportional at any size.
 */
export function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ display: "block" }}
      width="22.6275"
      height="22.6274"
      viewBox="0 0 22.6275 22.6274"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.799 0L22.6274 2.82843L2.82843 22.6274L0 19.799L19.799 0Z" fill="#89C9D0" />
      <path d="M3.86238e-05 2.82843L2.82847 2.08792e-06L22.6275 19.799L19.799 22.6274L3.86238e-05 2.82843Z" fill="#89C9D0" />
    </svg>
  );
}
