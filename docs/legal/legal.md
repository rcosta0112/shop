# Legal & Compliance

Status: first-pass research across all areas below. This is a working reference for a non-lawyer founder, not a legal treatise — short, practical, sourced where possible, and explicit about what isn't. **This entire document, and all its sub-docs, require professional legal/accounting review before being relied on for an actual launch decision** — several items are genuinely unresolved even after a research pass that included official EU/Portuguese sources, and are flagged accordingly throughout.

Scope: all legal/compliance obligations for a Portugal-based, sole-owner, custom-built online shop selling original-illustration posters (multiple sizes) and merch (t-shirts, mugs) direct-to-consumer across the EU — no marketplace model.

## Sub-docs

- [VAT, Invoicing & Tax Reporting](vat-and-tax.md) — VAT registration, the EU €10,000 cross-border threshold, One Stop Shop (OSS), AT-certified invoicing software, SAF-T, record-keeping. (Overlaps with [business/business.md](../business/business.md) for the registration-path decision itself — not duplicated here.)
- [Consumer Protection](consumer-protection.md) — mandatory site info, T&Cs, pricing transparency, order confirmation, the 14-day right of withdrawal and its Article 16(c) exception, returns/refunds, legal guarantees, delivery obligations.
- [Privacy & Data Protection (GDPR)](gdpr-and-privacy.md) — lawful basis, privacy policy, Data Processing Agreements, data subject rights vs. retention duties, cookie consent, analytics/marketing consent.
- [Payment Processing & Security](payments.md) — PSD2/Strong Customer Authentication, 3D Secure, PCI DSS, Stripe/Mollie responsibility split.
- [Portugal-Specific Requirements](portugal-specific.md) — Livro de Reclamações Eletrónico, RAL/ADR disclosure, the (discontinued) EU ODR platform, DAC7, mandatory PT website disclosures, ASAE.
- [European Market Requirements](eu-market.md) — General Product Safety Regulation, textile/food-contact labelling, packaging & Extended Producer Responsibility (EPR), European Accessibility Act, CE marking/REACH.

## How to read the sourcing tags used throughout

- A cited article/regulation with a URL = confirmed against an official or near-official source.
- **"(not sourced)"** = could not be verified against any source in this research pass; treat as unconfirmed.
- **"(conflicting — not resolved)"** = multiple sources disagree and this pass did not resolve it.
- Several EU-level citations in this project were read from a UK legislation.gov.uk mirror of pre-Brexit EU law, or from EU Commission/agency pages, because EUR-Lex's own pages returned empty responses to automated fetching throughout this research pass (a repeated technical access issue, not a substantive finding). These are flagged inline in each sub-doc and should be spot-checked against eur-lex.europa.eu directly before final sign-off.

## Top open items needing legal/accounting advice or a founder decision

1. **Article 16(c) "made to consumer specifications" exception** ([consumer-protection.md](consumer-protection.md) §6) — whether standard-size, stock-illustration posters/merch can be exempted from the 14-day withdrawal right. Genuinely unresolved on the sources reachable in this research pass; get this read by a lawyer before publishing a returns policy that relies on it.
2. **Packaging EPR registration across 27 countries** ([eu-market.md](eu-market.md) §4) — likely requires separate producer registration (via national registers and/or a local Producer Responsibility Organisation/authorised representative) in Portugal and potentially every other EU country shipped to, with no single EU-wide registration. Get this resolved with an EPR compliance specialist before scaling cross-border volume.
3. **AT-certified invoicing software threshold** ([vat-and-tax.md](vat-and-tax.md) §4) — conflicting secondary figures (turnover thresholds from €50k to €100k, or simply "any software use") found; none confirmed on an official AT page. Confirm with a contabilista certificado before choosing invoicing software.
4. **GPSR "manufacturer" status: this business vs. the print-on-demand partner** ([eu-market.md](eu-market.md) §1) — affects who carries risk-analysis, technical-documentation, and recall obligations; get a lawyer's read, especially once a specific POD partner (EU- or non-EU-based) is chosen.
5. **Textile labelling language requirements across 27 markets** ([eu-market.md](eu-market.md) §2) — t-shirt fibre-content labels may need translation per destination country; needs a country-by-country check once actual shipping destinations are known.

## Practical implementation checklist

### 1. Before launching the website
- [ ] Confirm business registration path and resulting invoicing/accounting obligations with the chosen path's requirements (see [business/business.md](../business/business.md) and [vat-and-tax.md](vat-and-tax.md)).
- [ ] Choose and set up AT-certified invoicing software (don't rely on manual/paper invoices) — [vat-and-tax.md](vat-and-tax.md) §4.
- [ ] Decide the Article 16(c) returns-exception question (item 1 above) with legal input, and draft the returns policy accordingly.
- [ ] Resolve the packaging-EPR registration question for at least the first markets to be shipped to (item 2 above).
- [ ] Get Declarations of Compliance from ceramics (mug) and textile (t-shirt ink/dye) suppliers covering food-contact migration limits and REACH restrictions — [eu-market.md](eu-market.md) §3, §6.
- [ ] Confirm GPSR "manufacturer" responsibility with the chosen print-on-demand partner's contract terms — [eu-market.md](eu-market.md) §1.
- [ ] Choose a payment provider (Stripe/Mollie) and confirm which PCI DSS SAQ tier its integration method qualifies for — [payments.md](payments.md) §3-4.
- [ ] Document the business's microenterprise status (headcount/turnover) for the European Accessibility Act exemption, in case ever requested — [eu-market.md](eu-market.md) §5.

### 2. Legal pages and disclosures that must be published
- [ ] Legal notice / "Quem Somos" page: trading name, NIF, registered address, contact email, commercial registry number if applicable — [consumer-protection.md](consumer-protection.md) §1, [portugal-specific.md](portugal-specific.md) §4.
- [ ] Terms & Conditions page covering all CRD Art. 6(1) pre-contractual disclosures — [consumer-protection.md](consumer-protection.md) §2.
- [ ] Returns/withdrawal policy: 14-day period, model withdrawal form, refund timeline, who bears return shipping, and any Art. 16(c) exceptions (pending item 1 above) — [consumer-protection.md](consumer-protection.md) §5-7.
- [ ] Privacy Policy covering all GDPR Art. 13 disclosure items, including the retention-vs-erasure tension for order/invoice data — [gdpr-and-privacy.md](gdpr-and-privacy.md) §2, §5.
- [ ] Cookie consent banner/notice, with "strictly necessary" vs. consent-gated categories clearly separated — [gdpr-and-privacy.md](gdpr-and-privacy.md) §6.
- [ ] RAL/ADR dispute-resolution-entity disclosure (do **not** add an EU ODR platform link — it's discontinued) — [portugal-specific.md](portugal-specific.md) §2.
- [ ] Livro de Reclamações Eletrónico official icon/link, per the DGC icon spec — [portugal-specific.md](portugal-specific.md) §1.
- [ ] Textile fibre-content labelling on t-shirts (and food-contact-safe labelling on mugs where relevant), in the correct destination-country language(s) — [eu-market.md](eu-market.md) §2-3.

### 3. Features and functionality that must be implemented
- [ ] Checkout button using the explicit "order with obligation to pay" wording (the CRD "button rule") — [consumer-protection.md](consumer-protection.md) §4.
- [ ] VAT-inclusive pricing displayed everywhere, with the full order total (goods + VAT + shipping) shown before payment — [consumer-protection.md](consumer-protection.md) §3.
- [ ] Automatic order-confirmation email containing the full pre-contractual information set plus the model withdrawal form.
- [ ] Hosted/redirect or Elements-style payment integration (not a custom raw-card form) to stay within the simplest PCI DSS tier (SAQ A) — [payments.md](payments.md) §3.
- [ ] Cookie-consent-gated loading of analytics/marketing scripts (GA4, Meta Pixel, etc.) — [gdpr-and-privacy.md](gdpr-and-privacy.md) §6-7.
- [ ] Explicit, unticked opt-in checkbox for newsletter signup, with consent logged (timestamp, method, wording shown) — [gdpr-and-privacy.md](gdpr-and-privacy.md) §7.
- [ ] A process to honor data-subject erasure/access requests while still retaining the minimum invoice data required by Portuguese tax law — [gdpr-and-privacy.md](gdpr-and-privacy.md) §5.

### 4. Business registrations and third-party services required
- [ ] Business registration (see [business/business.md](../business/business.md) for the path decision).
- [ ] VAT registration once the art. 53 CIVA €15,000/yr domestic threshold is crossed — [vat-and-tax.md](vat-and-tax.md) §1.
- [ ] One Stop Shop (OSS) registration via Portal das Finanças once EU cross-border sales approach/cross the €10,000/yr threshold — [vat-and-tax.md](vat-and-tax.md) §2-3.
- [ ] AT-certified invoicing software subscription — [vat-and-tax.md](vat-and-tax.md) §4.
- [ ] Livro de Reclamações Eletrónico registration — [portugal-specific.md](portugal-specific.md) §1.
- [ ] Payment provider account (Stripe or Mollie) with its DPA and PCI documentation on file — [payments.md](payments.md) §4, [gdpr-and-privacy.md](gdpr-and-privacy.md) §4.
- [ ] Data Processing Agreements with every third party touching personal data: payment processor, email/newsletter platform, hosting provider, analytics tool, print-on-demand/fulfilment partner — [gdpr-and-privacy.md](gdpr-and-privacy.md) §4.
- [ ] Packaging-EPR producer registration(s) — likely in Portugal plus other destination countries (item 2 above) — [eu-market.md](eu-market.md) §4.

### 5. Ongoing compliance and reporting obligations
- [ ] Monthly SAF-T (faturação) submission once using certified invoicing software — [vat-and-tax.md](vat-and-tax.md) §5.
- [ ] Quarterly OSS VAT return (by the end of the month following each quarter) once registered — [vat-and-tax.md](vat-and-tax.md) §3.
- [ ] 10-year retention of invoices/accounting records (CIVA art. 52) — [vat-and-tax.md](vat-and-tax.md) §6.
- [ ] Respond to Livro de Reclamações complaints within 15 business days — [portugal-specific.md](portugal-specific.md) §1.
- [ ] Breach-notification readiness: a documented procedure to notify CNPD within 72 hours of becoming aware of a qualifying personal-data breach — [gdpr-and-privacy.md](gdpr-and-privacy.md) §1.
- [ ] Periodic review of the European Accessibility Act microenterprise-exemption status as the business grows — [eu-market.md](eu-market.md) §5.
- [ ] Re-check DAC7 applicability if the business model ever adds third-party sellers or a marketplace feature — [portugal-specific.md](portugal-specific.md) §3.

## Professional advice flag

**This document and its sub-docs are a research aid, not legal or accounting advice.** Before launch, at minimum get professional sign-off on: (1) the registration-path and tax-regime choice, (2) the Article 16(c) returns-exception question, (3) the packaging-EPR cross-border registration question, and (4) the privacy-policy wording for the data-retention-vs-erasure tension. Several EU-level primary sources (EUR-Lex pages for GPSR, the Packaging Regulation, the EAA, the GDPR, PSD2, and the Consumer Rights Directive) could not be fetched directly in this research pass due to a repeated technical access issue — treat every article-number citation across these sub-docs as needing a final spot-check against eur-lex.europa.eu before being relied upon.
