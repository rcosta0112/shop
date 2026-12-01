# Sales Scope & Fulfillment Partner

Status: first-pass research done, not finalized. Answers the "sales scope" and "print provider" open questions from [the project brief](../project-brief.md).

## Scope
Which markets to sell posters (multiple sizes) into, in what order, and which print-on-demand fulfillment partner to use. These two questions are linked: the viable partner for a market depends on whether that partner prints locally there.

## Decision
Going with **Prodigi** for now (owner's call, 2025-12-01 — **not sourced**, a decision not a research finding). Supersedes the earlier lean toward Gelato below; revisit if Prodigi's EU local-print coverage or pricing proves worse once landed pricing is checked (still an open item).

## Fulfillment partner options
| Partner | EU footprint | Notes |
| --- | --- | --- |
| [Gelato](https://www.gelato.com/print-on-demand/portugal) | Local print partners in 32 countries, including Portugal, plus most of EU/UK/Norway/Switzerland/Turkey/UAE | Network of local print partners, not owned facilities. Claims ~90% of orders produced locally. |
| [Printful](https://www.printful.com/europe-fulfillment-products) | Owned facilities in Spain, Latvia, UK; expanding in Poland | More vertically integrated than Gelato, fewer countries with local production. |
| Prodigi | UK-based aggregator; print labs across UK/EU/US/Australia | Relevant if US coverage is wanted later without owning US inventory. |

For posters, Gelato's Portugal-inclusive network is the most relevant starting point for local-ish EU production.

## Competitive landscape (sourced)
| Company | Base | Model | Scale (reported) |
| --- | --- | --- | --- |
| [Displate](https://www.cbinsights.com/company/displate) | Poland | Metal posters, D2C + licensing | ~7M units sold (2020); ~$11.8M revenue (third-party estimate, unaudited) |
| [Desenio / Poster Store](https://app.dealroom.co/companies/desenio) | Sweden | Affordable wall art, D2C e-commerce group | ~220–250 employees; ~SEK 1.3B (~€115M) group revenue |
| [Juniqe](https://techcrunch.com/2016/06/21/juniqe) | Germany | Curated art/decor, inventory-free on-demand | Shipped to 13 EU countries; >40% of revenue outside Germany (2016 data) |
| Society6 / Redbubble | US / Australia | Global marketplace, artist-uploaded designs, POD | Large, mature global platforms (not sourced in detail) |

This is not a greenfield niche — incumbents have years of brand equity, SEO, and ad-spend scale. Note: the competitors above are largely marketplaces/platforms for generic or third-party-uploaded designs; the owner is selling their own original illustrations, which is a different starting position (see Open items).

## Market sizing (sourced, wide range across sources)
- Europe wall-art market: ~€18.3B (2024) to ~€19.8B (2025 est.), ~5–8% CAGR depending on source.
- Global wall-art market: $61–67B (2025 estimates), 6.4–8.6% CAGR.
- Adjacent "art prints" category: ~$8.6B globally (2025 est.), Europe ~29% share.
- No source found with a clean Europe-specific online-only poster figure.

## Viable markets — phased
Reasoning (not sourced — business judgment, not a researched fact): global reach isn't viable at launch due to VAT/customs/currency complexity with no brand recognition to offset it. A staged approach, expanding only once each stage is validated, is the standard pattern used by the incumbents above (Desenio/Juniqe both describe multi-country EU expansion from a single home market).

1. **Portugal + EU.** OSS (One-Stop-Shop) VAT scheme covers all EU consumer sales from Portugal in a single return. Local EU printing (via Gelato's network) avoids customs friction for EU-to-EU orders.
2. **UK.** Separate customs territory post-Brexit, but Printful and Gelato both have local UK production — orders can be treated as local once UK VAT registration is in place (required past £90k in UK sales, or optional earlier).
3. **US.** Largest market, but most competitive and costliest to enter; needs a US-local print hub (Printful/Prodigi both have one) and a proven niche before the ad economics make sense.

## Sales economics (benchmarks, not project-specific — flagged as planning inputs only)
- POD poster gross margin typically 20–40% after print/shipping, before ad spend. (not independently sourced to one citation — general POD industry figure)
- 2025 cross-industry Meta Ads benchmarks: CPC ~€0.60–0.80, cold-traffic e-commerce conversion ~1–3%. ([WordStream](https://www.wordstream.com/blog/facebook-ads-benchmarks-2025))
- Break-even ROAS at 30% margin ≈ 3–3.5x.
- Illustrative only: €1,500–3,000/month ad spend at €25–35 AOV could plausibly yield ~100–400 orders/month in year one, before organic traffic — **not a forecast**, no project-specific ad test has been run.

## VAT/customs for selling (distinct from the registration-threshold VAT question in [business.md](../business/business.md))
- EU-wide B2C sales from Portugal: OSS scheme, single VAT return for all EU consumer sales.
- A 2025/2026 EU customs reform introduced a temporary flat ~€3 duty on low-value imports (through 2028), with the low-value exemption threshold being phased out toward 2028. ([European Commission](https://taxation-customs.ec.europa.eu/news/new-approach-vat-e-commerce-imports-simplify-trade-and-compliance-2025-05-15-0_en))
- US-side import duty/de minimis rules for EU→US shipments: not researched here — flagged as needed before committing to the US stage.

## Open items
- [ ] Get Gelato/Printful landed pricing for 2–3 poster sizes shipped to Germany, Netherlands, and Portugal.
- [ ] Run a small ad test (e.g. €200–300 on Meta) against a specific niche/design set to replace the generic benchmarks above with project-specific numbers.
- [ ] Confirm UK VAT registration threshold/process once UK stage is considered.
- [ ] Research US import duty/de minimis rules before committing to the US stage.
- [ ] Define positioning/audience for the owner's original illustration style against the competitive landscape above — differentiation comes from the art itself (original, not generic/stock), but which audience it's positioned to is still undecided.
