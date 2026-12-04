@AGENTS.md

# Visual verification is mandatory for UI changes

Any change to colors, spacing, typography, or component markup — including a change that looks
like "just a CSS token" — must be verified with a screenshot against the running dev server before
being reported as done. Do not rely on `tsc`/lint passing as a substitute: those catch type errors,
not what the page actually looks like (cascade/specificity bugs, a token used in more places than
expected, low contrast, etc. all pass type-checking fine).

Use Playwright (already a dependency — see `test:visual`/`test:a11y` in package.json) to take the
screenshot: write a throwaway script, run it with `node`, `Read` the resulting PNG, then delete the
script and image — don't commit them. This applies per-change, not just at the end of a multi-step
task: if you touch three buttons, screenshot after the change, not just once at the very end.
