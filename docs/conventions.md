# Conventions

How this project's docs and agent files are organized and written.

## Layout
- `docs/` — human-facing reference pages, one topic per folder (`marketing/`, `ecommerce/`, `business/`, `legal/`, `website/`, `print-production/`). Each page describes **how things are now**, not a dated narrative.
- `docs/agent/` — not for casual reading. Working memory for the assistant.
  - `context.md` — owner profile + house rules + pointers. Overwritten, not appended to; kept short.
  - `decision-log.md` — one entry per real decision: what, why, what it replaced. Routine fixes aren't logged.
  - `tasks.md` — current, active work only. Finished/deferred items are removed, not left ticked.
- `docs/notes/` — ad hoc research notes not yet promoted into a `docs/` topic.
- `site/` — the Next.js implementation, part of this same repo (see its own `CLAUDE.md`/`AGENTS.md`).
- `tools/` — standalone scripts for this store's print production pipeline (`print-sizing/`, `blender-pipeline/`), version-controlled. Manual, not part of the site build.
- `resources/` — gitignored entirely. Binary print assets only (source renders, masters, per-size exports) — no scripts belong here; see `print-production/print-pipeline.md`.

## Writing rules
- No editorializing: stick to facts in both docs and chat replies.
- Every factual claim is sourced (cite it). Anything unsourced is tagged **(not sourced)**.
- A claim can be correctly cited and still be circular — check that a research angle can actually answer the question before writing it up (see `audience-description.md`'s keyword-matching problem for an example of what to avoid).
- File naming: lowercase-hyphenated.
- Links: plain relative Markdown links (not wiki-links), so they render on GitHub and for any agent.
- Decisions get logged in `docs/agent/decision-log.md`; the *current state* that resulted goes in the relevant `docs/` topic page, not inline history.

## Git
- Never commit, stage, or push unless explicitly asked that turn — standing approval from an earlier commit doesn't carry over.
- Single repo at the project root (`rcosta0112/shop.git`), `site/` included — `site/` previously had its own nested repo (a byproduct of the Next.js scaffold tool running its own `git init`), folded in on 2026-12-02 (see decision log).
