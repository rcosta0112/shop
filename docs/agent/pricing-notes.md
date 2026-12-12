# Agent notes — price-table.md sourcing

Not for human reading (see context.md). Background/sourcing for `docs/ecommerce/price-table.md`,
kept out of that doc.

- Prodigi cost figures: from `POST /v4.0/quotes` against the sandbox (destination DE, Standard
  shipping), quoted 2026-12-12. Not cross-checked against another destination for these 5 SKUs
  specifically, but A4/A3/A2 costs were previously confirmed destination-independent (PT vs DE,
  see `../website/website.md`) — assumed to hold here too, not re-verified.
- `GLOBAL-FAP-100X50` deliberately not offered — landed EU cost too high (shipping alone
  ~€77.70), owner rejected it outright. See `../website/print-specs.md`.
- All retail `Price` cells are TBD pending the 3-fixed-sizes decision (`decision-log.md`).
  `../website/print-specs.md` has an older 9-size/inch catalog with real cost figures too, but
  `price-table.md` (keyed to the 6 SKUs actually in use) is the live pricing reference now, not
  that file.
