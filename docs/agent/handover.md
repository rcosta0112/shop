# Handover — 2026-12-02 (session 12)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Owner profile/house rules: [context.md](context.md).

## Where we are
Repo housekeeping session, no feature work. The project is now a single git repo at the root (`rcosta0112/shop.git`, `main` @ `92d9129`), and `agent/`/`notes/` live under `docs/`.

## Done this session
- Found and fixed all path references to `agent/` and `notes/` after owner moved them to `docs/agent/` and `docs/notes/` (`docs/README.md`, `docs/conventions.md`, `docs/tech/stack.md`, `docs/agent/handover.md`, `docs/agent/decision-log.md`, `docs/agent/context.md`, `.claude/skills/handover/SKILL.md`).
- Diagnosed why there were two git repos: `site/` had its own independent `.git`/GitHub remote (`studio-cataplasma-site.git`), created as a side effect of the Next.js scaffold tool running its own `git init` inside the already-initialized root repo on 2026-12-01, never merged in.
- Folded `site/` into the root repo per owner's decision: removed `site/.git`, added its files as a fresh snapshot (no history preserved), added a root `.gitignore` mirroring `site/`'s ignore patterns. Left the old `studio-cataplasma-site.git` GitHub repo alone, unused.
- Committed and pushed both the `site/` fold-in (`4e45295`) and the `docs/` reorg + reference fixes (`92d9129`) to `main`.
- Full detail in decision log: "`agent/` and `notes/` moved under `docs/`" and "`site/` folded into the root repo, closing an accidental two-repo split."

## Not done / explicitly flagged
- Noticed an untracked `docs/notes/pieces.md` during this session — not part of any request, left untouched.
- `site/`'s one unpushed local commit from its old independent repo is now effectively orphaned (that `.git` no longer exists locally); its content matches what's already in the root repo's fold-in commit, so nothing was lost, but flagging in case the owner wants to confirm.

## Next task
No committed next step from this session — it was cleanup, not feature work. Per the prior handover, the standing next task is still: build Tablet and Mobile views of the Home page in the Studio Cataplasma — Store Figma file (see `tasks.md`).

## Resume line
"Read docs/agent/handover.md and docs/agent/tasks.md. Build the Tablet and Mobile views of the Home page in the Studio Cataplasma — Store Figma file, referencing the cleaned-up Desktop Home frame and cataplasma.net. Apply the design-system hygiene checklist (semantic naming, no stray fills, minimal nesting, tokens) while building, not after."
