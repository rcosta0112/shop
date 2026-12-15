/**
 * Routes that run on the dark canvas (black background, fluid uncapped width next to the
 * sidebar) instead of the white, capped reading column. Shared by `MainSurface` (the page
 * background/width) and `SiteFooter` (which must track the same split — see its own comment) so
 * the two can't drift out of sync the way they did before this existed.
 */
const DARK_CANVAS_ROUTES = [
  // Keep this in sync with the pages that actually exist — see `MainSurface`'s doc comment for
  // the Figma-mockup history behind each addition. `/cart`, `/checkout/success`, and
  // `/checkout/cancel` have no Figma mockup of their own but join the dark canvas anyway, per
  // owner's call, rather than being the only routes left on the old white surface.
  "/about",
  "/privacy",
  "/terms",
  "/shipping-returns",
  "/legal-notice",
  "/cart",
  "/checkout/success",
  "/checkout/cancel",
];

export function isDarkCanvasRoute(pathname: string): boolean {
  return pathname === "/" || pathname.startsWith("/shop/") || DARK_CANVAS_ROUTES.includes(pathname);
}
