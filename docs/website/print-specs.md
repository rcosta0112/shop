# Print specs: Enhanced Matte Art (FAP) sizes, pricing, and source resolution

Reference table for the standard fine art paper (`GLOBAL-FAP-*`) sizes offered in
`site/content/products.ts`. Cost figures are real Prodigi sandbox Quotes API quotes
(Standard shipping, Germany destination — see decision log / price audit, 2026-12-08),
not estimates. Pixel dimensions are the minimum source-image size for a true 300dpi print
at that size (width × height, px = inches × 300), so artwork can be exported at the right
resolution before upload.

| Label | SKU | Print cost | EU shipping | Tax | Landed cost (EU) | Retail price | Pixel size @ 300dpi |
|---|---|---|---|---|---|---|---|
| A4 | `GLOBAL-FAP-A4` | €5.00 | €7.00 | €2.28 | €14.28 | €100 (flat) | 2480 × 3508 |
| A3 | `GLOBAL-FAP-A3` | €7.00 | €7.25 | €2.71 | €16.96 | €100 (flat) | 3508 × 4961 |
| A2 | `GLOBAL-FAP-A2` | €10.00 | €7.25 | €3.28 | €20.53 | €100 (flat) | 4961 × 7016 |
| 20×28" | `GLOBAL-FAP-20X28` | €12.00 | €10.75 | €4.32 | €27.07 | €54 (2× landed, placeholder) | 6000 × 8400 |
| A1 | `GLOBAL-FAP-A1` | €14.00 | €10.75 | €4.70 | €29.45 | €59 (2× landed, placeholder) | 7016 × 9933 |
| 24×36" | `GLOBAL-FAP-24X36` | €18.00 | €10.75 | €5.46 | €34.21 | €68 (2× landed, placeholder) | 7200 × 10800 |
| 30×40" | `GLOBAL-FAP-30X40` | €23.00 | €10.75 | €6.41 | €40.16 | €80 (2× landed, placeholder) | 9000 × 12000 |
| A0 | `GLOBAL-FAP-A0` | €26.00 | €11.80 | €7.18 | €44.98 | €90 (2× landed, placeholder) | 9933 × 14043 |
| 40×60" | `GLOBAL-FAP-40X60` | €37.00 | €11.80 | €9.27 | €58.07 | €116 (2× landed, placeholder) | 12000 × 18000 |

**Not offered:** 100×50" (`GLOBAL-FAP-100X50`) — landed EU cost €178.14, driven mainly by
€77.70 shipping alone. Owner rejected it outright; not in the catalog at any price.

**Open:**
- The 2× placeholder pricing for 20×28"–40×60" is not a final pricing decision — see `tasks.md`.
- Whether consumer-facing sales tax needs to be charged on top of the retail price is unresolved — see `tasks.md`.
