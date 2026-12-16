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

# Always try a design-system token before an arbitrary value

For any spacing/size value (padding, gap, width, etc.), check the theme's scale
(`cataplasma-ui-kit`'s `tokens.css` — spacing: xs 8 / paragraph 10 / sm 12 / md 16 / lg 20 / xl 24
/ 2xl 40 / 3xl 60 / 4xl 120) for a close match before reaching for an arbitrary Tailwind value like
`py-[39px]`. This applies even when the target number comes from the user's own instruction (e.g.
"triple this 13px value") — they're often giving an approximate figure from memory, not a value
they've checked against the scale themselves. If nothing on the scale is close, or snapping to the
scale would meaningfully change the result, flag the gap and ask rather than silently picking one
or the other.

# Never invent content — hard rule

Do not add any content to the site without direct instruction from the owner. This covers every
content type: copy/descriptions/titles, images, sound — anything user-facing or crawlable (meta
descriptions, OG/Twitter text, alt text, keyword lists, on-image text, placeholder-looking fields
included). A task that clearly implies some text is needed ("add SEO meta tags") does not license
writing new description copy to fill the gap.

When a task needs content that doesn't already exist verbatim in the project (docs, existing copy,
product data, the owner's own words), stop and either:
1. Flag the gap and ask the owner for the real content, or
2. Use an obvious placeholder (e.g. `"TODO: description"`) and flag it clearly as a placeholder
   that needs the owner's real content before ship.

Never silently write finished-sounding copy, pick images, or generate audio to fill the gap.
