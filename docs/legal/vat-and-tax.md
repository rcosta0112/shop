# VAT, Invoicing & Tax Reporting

Status: first-pass research. Core invoicing/record-keeping rules confirmed against official AT (Portal das Finanças) text; OSS mechanics confirmed against the European Commission's official OSS portal; several items remain flagged for accountant confirmation.

Scope: tax/invoicing/reporting obligations once the shop is operating and selling to EU consumers. Registration-path choice (recibos verdes / ENI / Lda) and the domestic VAT exemption threshold (art. 53 CIVA, €15,000/yr) are covered in [business/business.md](../business/business.md) — not repeated here.

## 1. VAT registration once trading

Once the art. 53 CIVA €15,000/yr domestic exemption threshold is exceeded (see business.md), the seller must register for the normal VAT regime (declaração de alteração de atividade, Portal das Finanças), charge VAT on taxable supplies, issue invoices for every supply including B2C (CIVA art. 29(1)(b) — confirmed via https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva29.aspx), and keep VAT-adequate accounting (art. 29(1)(g), same source). Level: Portugal.

## 2. Cross-border EU VAT: the €10,000 threshold

| Obligation | Mandatory/Conditional | Basis | Level |
|---|---|---|---|
| Below €10,000/yr cumulative EU-wide (current + preceding calendar year) cross-border B2C distance sales of goods + certain digital services: may keep charging home-country (Portuguese) VAT | Conditional on turnover | VAT Directive 2006/112/EC, Article 59c, as inserted by Council Directive (EU) 2017/2455 (substance corroborated via the European Commission's own OSS pages — direct EUR-Lex fetch of the consolidated article text was not obtainable in this research pass; **(not independently verified against the EUR-Lex article text itself)**) | EU |
| Above €10,000/yr: must charge the destination country's VAT rate on each sale (or opt in below the threshold) | Mandatory once crossed | Same | EU |

Given this business sells EU-wide from day one, this threshold is very likely to be crossed quickly once sales begin.

## 3. One Stop Shop (OSS) — Union scheme

Confirmed directly against the European Commission's official OSS portal (https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en, https://vat-one-stop-shop.ec.europa.eu/one-stop-shop/register-oss_en, https://vat-one-stop-shop.ec.europa.eu/one-stop-shop/declare-and-pay-oss_en):

- **Optional mechanism, not-optional liability:** OSS registration itself is optional ("the OSS schemes are optional for taxable persons" — EC OSS overview). The underlying duty to charge destination-country VAT once over €10,000/yr is not optional — compliance can happen either via OSS (one registration, one return) or via separate VAT registration in every destination country. For a shop selling EU-wide, OSS is the practical route.
- **All-or-nothing:** once opted in, OSS must be used for all eligible cross-border supplies to all Member States — not selectively per country.
- **Registration:** done electronically through the seller's home ("identification") Member State — for a Portugal-established seller, via Portal das Finanças. Takes effect from the first day of the calendar quarter following the quarter in which the trader notifies intent to use the scheme (EC page, direct). The specific Portal das Finanças menu path was found via secondary sources (AT FAQ search snippets) but not independently re-fetched/quoted — **(not fully independently verified)**.
- **Reporting:** quarterly OSS VAT return, separate from the normal domestic Portuguese VAT return (which continues for domestic sales). Deadlines (EC declare-and-pay page, direct): Q1 (Jan–Mar) → 30 April; Q2 (Apr–Jun) → 31 July; Q3 (Jul–Sep) → 31 October; Q4 (Oct–Dec) → 31 January of the following year. A nil return is required even with zero qualifying sales in a quarter. Payment is due by the same deadline.
- **Return content:** per Member State of consumption, taxable amount and VAT split by standard/reduced rate.
- **Record-keeping:** EU rules are generally understood to require multi-year retention of OSS-scheme records, consistent with the general 10-year Portuguese retention rule in §6 — **(not independently sourced for OSS specifically in this pass)**.
- Legal basis: Directive 2017/2455 and Directive 2006/112/EC as amended (Union scheme provisions); reporting format set in Commission Implementing Regulation (EU) 2020/194, Annex III (per EC page).
- **Future change (not yet in force):** ViDA reform (Directive (EU) 2025/516, secondary-sourced only) is reported to expand OSS scope from 1 July 2028 and move toward mandatory e-invoicing/real-time reporting around 2030 — **(not sourced against EUR-Lex directly — forward-looking, not a current obligation; do not plan around it yet)**.

## 4. Invoicing requirements

Confirmed directly against CIVA (Código do IVA) official text on Portal das Finanças.

**Mandatory invoice content** (CIVA art. 36(5), https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx):
- Supplier's and buyer's name/address with NIF (buyer's NIF only mandatory if the buyer is itself a taxable person, or on request from a private consumer — art. 36(16); ordinary B2C sales do not require the consumer's NIF unless they ask for it).
- Quantity and usual description of goods, with details needed to determine the applicable VAT rate.
- Price net of VAT and other taxable-amount elements.
- Applicable VAT rate(s) and tax amount due (shown per rate if an invoice mixes rates).
- Reason for non-application of VAT, where relevant.
- Date goods were made available, if different from the issue date.
- Must be dated and sequentially numbered (series + ATCUD).
- **Timing:** issue no later than the 5th business day after the taxable event (art. 36(1)); immediately for prepayments.
- Electronic invoices allowed subject to recipient acceptance (art. 36(10)).

**Must issue an invoice for every sale, B2C included**, even if the customer doesn't ask for one, and for prepayments (CIVA art. 29(1)(b) and (19)).

**AT-certified invoicing software — threshold unresolved:**
- Confirmed legal instruments governing the *certification process* (Portaria n.º 363/2010, amended by Portaria n.º 22-A/2012 and Portaria n.º 340/2013; technical spec in Despacho n.º 8632/2014) were found on official gov.pt/Portal das Finanças pages, but these govern certification of software products, not which businesses must use certified software.
- **The exact turnover/regime threshold that triggers the obligation to use certified software could not be confirmed against any official page in this research pass.** Secondary sources disagree: one source says all VAT taxable persons with "contabilidade organizada" regardless of turnover; another cites a €50,000 turnover threshold; a third cites €75,000; a fourth cites €100,000 + 500 invoices/year (likely referencing an older, superseded rule). **(Conflicting — not resolved. Confirm directly with a contabilista certificado or the CIRC art. 123 text before choosing invoicing software.)**
- Practical takeaway regardless of the exact threshold: any use of invoicing software (likely from day one at any real sales volume) tends to trigger the certification requirement in practice — budget for AT-certified software (e.g. InvoiceXpress, Vendus) from the start rather than relying on manual/paper invoices, which in any case are only legally valid if pre-printed by an authorised print shop with ATCUD.

**Qualified electronic signature on PDF invoices:** reported (secondary sources — 2026 State Budget, Lei n.º 73-A/2025, not independently fetched from Diário da República) to become mandatory from 1 January 2027; PDF invoices without it accepted through 31 December 2026. **(Not independently verified against the primary budget-law text.)** No action needed before 2027 if issuing via certified software.

**Structured e-invoicing (B2C):** not currently mandatory as of December 2026 per secondary sources; B2G e-invoicing is already mandatory and is extending to small public-sector suppliers by 1 January 2027. Not relevant unless selling to public-sector buyers. **(Not independently verified against a primary AT/Diário da República source.)**

## 5. SAF-T (PT)

Confirmed against Portal das Finanças FAQ (https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00082.aspx) and the official 2026 AT fiscal calendar (https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/calendario_fiscal/Pages/Quadro_res_Decl_2026.aspx):

- **What it is:** a standardised XML file (Standard Audit File for Tax) of invoicing/accounting records, used by AT for tax auditing and the monthly invoice-data communication.
- **Who must submit:** per the official FAQ, "os sujeitos passivos que exerçam, a título principal, atividade comercial, industrial ou agrícola" (taxable persons whose main activity is commercial, industrial, or agricultural), extending to "os sujeitos passivos que utilizem programa de faturação certificado" (those using certified invoicing software). Whether a solo online illustration/poster seller counts as "atividade comercial" was not explicitly addressed in the text found — treated here as likely yes, but **(not explicitly confirmed for this specific business type)**.
- **No small-business/sole-trader exemption was found** in the fetched text either way — **(not sourced — exemption neither confirmed nor ruled out)**.
- **SAF-T de faturação (invoicing):** monthly communication; the official 2026 AT calendar gives a per-month deadline that is usually (but not always) the 5th of the following month — several months in 2026 are extended by specific Despachos (e.g. January, April, May). Check the official calendar table for the current month's exact deadline rather than assuming "the 5th" every time.
- **SAF-T de contabilidade (accounting):** covers the full fiscal year; whether this is a periodic filing obligation or produced only on AT request (e.g. during an audit) for a business this size was **not clearly resolved** from the official FAQ text retrieved — secondary sources (Vendus, Sage) describe it as on-request/audit-only, consistent with but not confirmed by the official text.
- **Legal basis found on official pages:** Portaria n.º 302/2016 (2 Dec, governs SAF-T file structure/version) amending Portaria n.º 321-A/2007; the FAQ references CIVA arts. 46 and 29 as context. The specific statutory basis for the "communication to AT" duty itself appears to trace to Decreto-Lei n.º 28/2019 per a footnote-level reference — **(not independently confirmed against the Decree-Law text)**.
- Generating SAF-T correctly is a function of the invoicing software, not something to build manually — another reason certified software (§4) matters from the start.

## 6. Record-keeping and accounting

Confirmed against CIVA art. 52, official AT text (https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/pages/iva52.aspx), current version reflecting the amendment by DL 49/2025 (in force 1 July 2025):

- **Retention period: 10 civil (calendar) years** following the year of the record — "arquivar e conservar em boa ordem durante os 10 anos civis subsequentes todos os registos e respetivos documentos de suporte" (CIVA art. 52(1)), including documentation of electronic-accounting processing where accounting is computerised.
- For records subject to the special regularisation rules of art. 51, the 10-year period runs from the date of the last regularisation (art. 52(2)), not from the invoice date.
- Detailed electronic-archiving mechanics are deferred by art. 52(3) and art. 36(17) to "legislação especial" — secondary sources point to Decreto-Lei n.º 28/2019, **(not independently verified against that Decree-Law's text)**.
- General accounting duty: CIVA art. 29(1)(g) requires taxable persons to keep accounting adequate for assessing and inspecting the tax.
- Art. 29(16)(a) exempts a taxable person from the annual IES declaration and supplier-summary statement specifically if they "não possuam nem sejam obrigados a possuir contabilidade organizada para efeitos de IRS" — relevant if the seller stays on the IRS "regime simplificado" — but this does **not** exempt from the 10-year CIVA record-retention duty itself.
- Level: Portugal (CIVA is domestic law; the EU VAT Directive sets its own minimum invoice/record standards but these were not independently cross-checked against CIVA art. 52 in this pass).
- A certified accountant is legally required for a Sociedade Unipessoal; recibos verdes/ENI do not require one by law, but one is strongly advisable once invoicing volume and OSS reporting start. (See [business/business.md](../business/business.md) for registration-path-specific accountant requirements.)
- GDPR's data-minimization principle and this statutory 10-year retention duty will sometimes conflict for customer order data — flagged in [gdpr-and-privacy.md](gdpr-and-privacy.md) §5.

## Open items / needs professional confirmation
- [ ] Confirm the exact AT-certified-software turnover/regime threshold with a contabilista certificado or against CIRC art. 123 — conflicting figures found (contabilidade organizada / €50k / €75k / €100k+500 invoices), none confirmed on an official page.
- [ ] Confirm the exact Portal das Finanças menu path and procedural detail for OSS registration (only secondary-sourced in this pass).
- [ ] Confirm VAT Directive art. 59c's exact wording directly on EUR-Lex (fetch attempts in this pass returned empty/non-functional responses; substance was corroborated only via the EC's own OSS explainer pages).
- [ ] Resolve whether this business (solo online illustration/poster/merch seller) counts as "atividade comercial" for SAF-T purposes, and whether a small-business SAF-T exemption exists.
- [ ] Confirm whether the 2027 qualified-signature e-invoicing date and the "B2C not yet mandated" status hold against the primary 2026 State Budget law (Lei n.º 73-A/2025) text.
- [ ] Seek professional (accountant) sign-off before going live on: invoicing software choice, OSS registration, and the first VAT return once cross-border sales begin.
