import { test, expect, type Page } from "@playwright/test";

// Regression guard for the fixed-sidebar layout (SiteNav + the lg:pl-105 offset on the main
// wrapper in app/layout.tsx), ported from cataplasma.net. The sidebar and the content offset
// share the same `lg` (1280px) breakpoint, but nothing enforces that they stay in sync — a future
// change to one without the other would make the main column slide under the sidebar. The existing
// visual-regression project only covers 1440px desktop + phone presets, which never exercises the
// 1024–1300px range straddling that breakpoint. This sweeps it explicitly.
const PAGES = ["/", "/shop", "/shop/broth-is-the-soul-of-ramen", "/about", "/cart"];
const WIDTHS = [
  1024, 1180, 1240, 1270, 1279, 1280, 1281, 1300, 1366, 1440, 1920,
];
const HEIGHT = 900;

async function checkNoSidebarOverlap(page: Page) {
  const sidebar = page.locator('header:has(nav[aria-label="Main"])').first();
  const main = page.locator("main").first();

  const sidebarVisible =
    (await sidebar.count()) > 0 && (await sidebar.isVisible());
  const sidebarBox = sidebarVisible ? await sidebar.boundingBox() : null;
  const mainBox = await main.boundingBox();

  expect(mainBox).not.toBeNull();

  if (sidebarBox && mainBox) {
    const verticalOverlap =
      sidebarBox.y < mainBox.y + mainBox.height &&
      mainBox.y < sidebarBox.y + sidebarBox.height;
    const sidebarRight = sidebarBox.x + sidebarBox.width;
    if (verticalOverlap) {
      expect(
        mainBox.x,
        "main column must start at or after the sidebar's right edge",
      ).toBeGreaterThanOrEqual(sidebarRight - 1);
    }
  }

  const scrollWidth = await page.evaluate(
    () => document.documentElement.scrollWidth,
  );
  const clientWidth = await page.evaluate(
    () => document.documentElement.clientWidth,
  );
  expect(
    scrollWidth,
    "page must not grow a horizontal scrollbar",
  ).toBeLessThanOrEqual(clientWidth + 1);
}

test.describe("sidebar / main column layout", () => {
  for (const path of PAGES) {
    for (const width of WIDTHS) {
      test(`${path} @ ${width}px keeps the main column clear of the sidebar`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: HEIGHT });
        await page.goto(path);
        await checkNoSidebarOverlap(page);
      });
    }
  }
});
