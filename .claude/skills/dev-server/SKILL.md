---
name: dev-server
description: Start, check, or stop the Next.js dev server for the Print Shop site (site/). Use when asked to run, start, preview, or open the dev server, or to verify a UI change is live before screenshotting it.
---

The app lives in `site/`, uses `pnpm`, and is Next.js 16 (`next dev`).

**Start:**
1. Check it's not already running: `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000` — a `200`/`30x` means it's already up, skip straight to using it.
2. If not running, start it in the background from `site/`: `pnpm dev` (runs `predev` → `sync:products` → `next dev`), with `run_in_background: true`. Default port is `3000`; if that's taken, Next.js will print the port it actually bound (check the background output) — don't assume 3000 blindly after a "port in use" message.
3. Wait for the "Ready" line in its output (or poll `curl` on the port) before treating it as up — don't guess a fixed delay.

**Stop:** kill only the background task/process you started this session for it, by id — never a `next dev` you didn't launch.

**Using it:** once up, hit routes with `curl` or drive it with Playwright (see `site/CLAUDE.md` — screenshot verification is mandatory for any color/spacing/typography/markup change, via a throwaway Playwright script, not just `tsc`/lint).
