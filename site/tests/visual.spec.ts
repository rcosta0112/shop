import { test, expect } from "@playwright/test";

// Baselines live in tests/visual.spec.ts-snapshots/ and are committed to the repo. Run
// `pnpm test:visual:update` after an intentional visual change and review the diff before
// committing the new baseline.
test.describe("visual regression", () => {
  test("home / shop listing", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveScreenshot("home.png", { fullPage: true });
  });
});
