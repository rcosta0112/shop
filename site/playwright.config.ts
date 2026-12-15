import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const CI = !!process.env.CI;

// Setup modeled on eigodojo's apps/gallery/playwright.config.ts (Playwright + @axe-core/playwright,
// dev-server-backed, low-tolerance visual regression). Unlike that gallery — which is mobile-only —
// this site is fully responsive (docs/website/development-plan.md), so a desktop project is included
// alongside the phone presets rather than just varying phone width.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  // Small tolerance for visual-regression screenshots specifically: sub-pixel text has tiny
  // anti-aliasing jitter between renders even with zero code changes. 2% is a small buffer above
  // that noise floor, well below what an actual layout break would produce.
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.02 },
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "iphone-se",
      use: { ...devices["iPhone SE"] },
    },
    {
      name: "iphone-14",
      use: { ...devices["iPhone 14"] },
    },
    {
      name: "pixel-7",
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: {
    // Pass the port via env var, not `pnpm dev -- --port`: on Windows, pnpm forwards the
    // literal "--" into the script instead of stripping it, so `next dev` sees it as the
    // (invalid) project directory argument. `next dev` honors PORT directly.
    command: "pnpm dev",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
    env: { PORT: String(PORT) },
  },
});
