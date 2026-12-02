---
name: handover
description: End-of-session handover for the Print Shop project — updates docs/agent/decision-log.md, docs/agent/tasks.md, docs/agent/handover.md, and the docs/ page touched by any decision made this session. Use when the user says to wrap up, hand over, or end the session.
---

Run this at the end of a work block, in order:

1. **Decision log** — for anything decided this session, append an entry to `docs/agent/decision-log.md` (newest first) in the existing format: `Decision` / `Why` / `Instead of` / `Status`. If a substantive conversation happened but settled nothing, add an entry with `Status: Open` instead of skipping it. Routine fixes (typos, small non-decisions) are not logged.
2. **Reference pages** — for each decision logged, check whether a `docs/<topic>/` page needs updating to reflect the resulting current state (not a narrative — state only). Reference pages describe *now*; history stays in the decision log.
3. **`docs/agent/handover.md`** — overwrite (do not append) with: where things are, what was done this session, what was explicitly deferred and why, the next task, and a resume line the next session can paste back in. Keep it short.
4. **`docs/agent/tasks.md`** — tick or remove finished items, remove anything now out of scope (with a one-line note on where its detail went), keep stable references for anything numbered.
5. **Do not commit, stage, or push** — in either the outer repo or `site/` — unless the user's own message this turn explicitly asked for a commit. List the changed files instead and stop there.
6. Report back in a few lines: what changed, what's still open, and the exact resume line to paste into a fresh session.
