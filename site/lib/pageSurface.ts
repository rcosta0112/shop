/**
 * Routes that run on the dark canvas (black background, fluid uncapped width next to the
 * sidebar) instead of the white, capped reading column. Shared by `MainSurface` (the page
 * background/width) and `SiteFooter` (which must track the same split — see its own comment) so
 * the two can't drift out of sync the way they did before this existed.
 */
const DARK_CANVAS_ROUTES = ["/about", "/privacy", "/terms", "/shipping-returns", "/legal-notice"];

export function isDarkCanvasRoute(pathname: string): boolean {
  return pathname === "/" || pathname.startsWith("/shop/") || DARK_CANVAS_ROUTES.includes(pathname);
}
