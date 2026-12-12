# Products

Source of truth right now: `site/content/products.ts` (static TypeScript, no database table —
see `docs/agent/decision-log.md`). This doc mirrors that data in a form meant to eventually drive
a static-page-generation workflow (not built yet — no action on that pending).

Blurb text marked **lorem ipsum** is still a placeholder (see `docs/plan.md` step 6).

## Collections

| Slug | Label |
|---|---|
| `baka-kaiju` | Baka Kaiju |

<!-- Commented out — not in scope yet, only Baka Kaiju / Ramen is live right now.
| `eigodojo` | Eigodojo |
| `big-moon-tiny-moon` | Big Moon Tiny Moon |
-->

---

## Baka Kaiju

### Broth is the soul of ramen (`broth-is-the-soul-of-ramen`)

- **Type:** poster
- **Blurb:** lorem ipsum
- **Card image:** `site/content/media/products/broth-is-the-soul-of-ramen.png`, aspect ratio 1.82
- **Print sizes (current)** — the IKEA-frame formats actually being exported right now (see
  `docs/print-production/ikea-frame-sizes.md` for the full sizing table); the old A4–A0/inch
  9-size catalog in `products.ts` is stale and not what's being produced:

  | IKEA frame | Prodigi SKU | Price |
  |---|---|---|
  | 13 × 18 cm | `GLOBAL-FAP-5X7` | TBD |
  | 21 × 30 cm | `GLOBAL-FAP-A4` | TBD |
  | 40 × 50 cm | `GLOBAL-FAP-16X20` | TBD |
  | 50 × 50 cm | `GLOBAL-FAP-20X20` | TBD |
  | 32 × 32 cm | `GLOBAL-FAP-12X12` | TBD |
  | 50 × 70 cm | `GLOBAL-FAP-20X28` | TBD |

  **Not yet added as `products.ts` variants** — pricing is undecided, pending the 3-fixed-sizes
  decision (`docs/agent/decision-log.md`).

- **Print production:**
  - Full-res print master: `resources/Print Files/Baka Kaiju/Ramen/Ramen_print-master.jpg`
    (18000×12000 source render, gamut-corrected — see `docs/print-production/print-pipeline.md`).
  - Per-size exports generated from that master with
    `resources/print-sizing/generate_ikea_frame_prints.py`, landing alongside it as
    `Ramen_print-master_<size>.jpg` (a `_landscape` suffix marks a size whose canvas got rotated
    to match the master's orientation — see `docs/print-production/print-pipeline.md`).

<!-- Commented out — not in scope yet, only the Ramen illustration is live right now.

### Sugarcrush (`sugarcrush`)
- **Type:** poster · **Blurb:** lorem ipsum
- Same 9-size variant structure/pricing as above (A4–40x60, same SKUs/prices).

### Skatepark (`skatepark`)
- **Type:** poster · **Blurb:** lorem ipsum
- Same 9-size variant structure/pricing as above.

### Let's densha! (`lets-densha`)
- **Type:** poster · **Blurb:** lorem ipsum
- Same 9-size variant structure/pricing as above.

-->

<!-- Commented out — not in scope yet, only Baka Kaiju / Ramen is live right now.

---

## Eigodojo

### What's new? (`whats-new`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### What can I get you? (`what-can-i-get-you`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Hi! (`hi`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Ami drinks coffee (`ami-drinks-coffee`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Bunny on the phone (`bunny-on-the-phone`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Ami drinks coffee — variant 2 (`ami-drinks-coffee-2`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.
- Second illustration sharing the "Ami drinks coffee" title — distinct artwork, same title text.

---

## Big Moon Tiny Moon

### What's new? (`bmtm-whats-new`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### What can I get you? (`bmtm-what-can-i-get-you`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### What can I get you? — variant 2 (`bmtm-what-can-i-get-you-2`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Hi! (`bmtm-hi`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

### Hi! — variant 2 (`bmtm-hi-2`)
- **Type:** poster · **Blurb:** lorem ipsum · same 9-size variant structure/pricing.

---

-->

## Open
- Other illustrations (Sugarcrush, Skatepark, Let's densha!, all of Eigodojo and Big Moon Tiny
  Moon) exist in `products.ts` but are commented out above — not in scope yet, only Baka Kaiju /
  Ramen is live right now. Un-comment and fill in their print-production sections (same
  tile-render → composite → gamut-fix → print-master pipeline as Ramen) when they come into
  scope.
- Static-page-generation workflow driven off this document: not designed yet, no action pending.
