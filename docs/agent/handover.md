# Handover — 2026-12-10 (session 23, updated same day)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Overall launch checklist: [../plan.md](../plan.md).

## Where we are

Still on the **separate print-pipeline track** from the site/ e-commerce launch work
(untouched, sitting at step 2 of `../plan.md` since session 19).

Session 23 built a Blender soft-proof-checking addon (profile picker, on-demand
snapshot button, bake-to-file operator) through all 7 of its planned build
steps, then discovered interactively that the live-preview half of that plan
wasn't viable (final renders are Cycles; its Rendered-mode viewport doesn't
expose its buffer to the technique used) and replaced it with a snapshot
button instead. **Later the same day, that addon was spun out as its own
separate project** — `C:\Users\31658\Desktop\Blender Soft Proof\` — since it's
a generic soft-proof-checking tool (works with any render + any ICC profile),
not something specific to this store. Its source, plan doc, and in-progress
debugging state all moved there; see that project's own
`docs/agent/handover.md` for its current status (as of the move: color math
verified correct against GIMP, a real viewport-capture bug found and fixed but
not yet retested interactively).

What stays here, unaffected by that move: the actual print-pipeline defect the
addon was built to help diagnose (the yellow soft-proof stain on the red
bird's head) is still a store-specific, unresolved problem — see
`tasks.md`'s "print pipeline" section for its two remaining tracks
(Blender-side Glare/compositor root cause; the post-process gamut-clamp
script). Still open, blocking both: asking Prodigi whether their production
RIP does its own gamut mapping.

## Done this session

- Built and then relocated the Blender soft-proof addon (see above) —
  `resources/blender-softproof-addon/` and
  `docs/agent/blender-softproof-addon-plan.md` no longer exist in this repo;
  moved to the new project along with the real Prodigi ICC profile reference
  and the key GIMP-comparison reference images used to validate it.
- Updated `docs/agent/decision-log.md` and `docs/agent/tasks.md` to reflect
  the split (the addon's own decision history now lives in the new project,
  condensed from this repo's log).

## Not done / explicitly deferred

- **Asking Prodigi whether their production RIP uses smarter gamut mapping**
  than this soft-proof profile implies — raised repeatedly across many
  sessions now, still not done. Still blocks both remaining print-pipeline
  defect tracks.
- The full-res Glare crash / Blender-side root-cause fix (session 20's track)
  — untouched, still exactly where session 20 left it.
- site/ e-commerce launch track — untouched, still exactly where session 19
  left it.

## Next task

Pick up the print-pipeline yellow-stain defect from either remaining track
(see `tasks.md`), or the site/ launch track, whichever the owner prioritizes
next. The Blender addon track no longer lives in this project — see
`C:\Users\31658\Desktop\Blender Soft Proof\docs\agent\handover.md` if that
work resumes.

## Resume line

"Read docs/agent/handover.md and docs/agent/tasks.md. The Blender soft-proof
addon that was built here across sessions 22-23 has been spun out as its own
separate project at C:\Users\31658\Desktop\Blender Soft Proof\ (moved
2026-12-10) — it's a generic tool, not store-specific, so it no longer lives
in this repo. What stays here is the actual print-pipeline defect it was
trying to help diagnose (the yellow soft-proof stain on the red bird's head),
which is still open on two tracks (Blender-side Glare/compositor root cause;
a working post-process gamut-clamp script), both still blocked on asking
Prodigi whether their production RIP does its own gamut mapping. Separately,
the site/ e-commerce launch track is untouched since session 19."
