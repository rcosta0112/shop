# Business — Registration & Taxes

Status: initial research pass done, not finalized.

## Scope
Options for registering the business in Portugal and the tax/social-security obligations that come with each, optimizing for lowest cost and lowest complexity at low/near-zero initial revenue.

## Options

### 1. Trabalhador independente ("recibos verdes")
Self-employed status, no separate legal entity — invoice directly via Portal das Finanças.
- No registration fee; activity opened via "início de atividade" declaration on Portal das Finanças (not sourced — fee amount not found in search).
- Personally liable for business debts (not a separate legal entity). (CRN Contabilidade: https://crncontabilidade.pt/blog/empresario-em-nome-individual-vs-sociedade-unipessoal-qual-escolher/)
- IRS (income tax): under the simplified regime, 75% of invoiced services revenue is taxed (coefficient 0.75) (source: various accountant blogs — exact citation not confirmed against gov.pt text; **flagged as needing primary-source verification**).
- Social Security: standard rate 21.4% on 70% of invoiced revenue once contributing. (Facilite / fiz.co blogs — not primary source)
- **First-year Social Security exemption:** new independent workers are exempt from Social Security contributions for roughly their first 12 months of activity (exemption starts counting from the month activity opens, not the calendar year). Multiple third-party guides agree on this; conflicting claims exist on whether quarterly declarations are still required during the exemption period — not resolved here. (gov.pt service page: https://www2.gov.pt/en/servicos/requerer-a-isencao-do-pagamento-de-contribuicoes-para-a-seguranca-social — describes the request process but the search did not surface the specific 12-month rule text on an official page; **flagged as needing primary-source verification**)
- Quarterly IRS/Social Security declarations.

### 2. ENI — Empresário em Nome Individual (sole trader)
Still not a separate legal entity, but a step up from pure recibos verdes in formality; same unlimited personal liability as recibos verdes. (CRN Contabilidade: https://crncontabilidade.pt/blog/empresario-em-nome-individual-eni/)

### 3. Sociedade Unipessoal por Quotas (single-member Lda)
Separate legal entity; liability limited to company capital.
- Registration cost: official "Empresa na Hora" standard application = **€360**; a version with a trademark registration tied to a product/service class = **€200** + **€44 per additional class**. Online alternative "Empresa Online" = **€220** (pre-approved template articles) or **€360** (custom articles). (gov.pt: https://www2.gov.pt/en/servicos/criar-uma-empresa-na-hora ; InvoiceXpress: https://invoicexpress.com/blog/como-criar-empresa-online-na-hora/)
- Name/certificate of admissibility (if not using a pre-approved name): **€75** standard, **€150** with urgency. (Comparaja: https://www.comparaja.pt/blog/empresa-na-hora)
- Share capital must be deposited into a company bank account within 5 business days of incorporation. (Comparaja)
- **A certified accountant (contabilista certificado) is legally required** — named at incorporation or within 15 days of starting activity. Reported monthly cost: **€100–€250/month**. (gov.pt process description; cost figure from secondary sources, not confirmed against an official fee schedule — **flagged**)
- Corporate tax (IRC), 2026 rates: standard rate **19%**; reduced SME rate **15% on the first €50,000** of taxable profit, standard rate above that threshold (subject to EU de minimis state-aid rules). Rate is scheduled to fall further: 18% (2027), 17% (2028). (Deloitte Portugal Highlights 2026: https://deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-portugalhighlights-2026.pdf ; Garrigues: https://www.garrigues.com/en_GB/new/portugal-cit-rate-progressively-reduced-until-2028-17)
  - Sources conflict on the SME rate's effective date (1 Jan 2026 vs. 1 Jul 2026 per different firms) — not resolved here.

## VAT (IVA) — applies to all of the above
Under Article 53 of the VAT Code, a taxpayer is exempt from charging/filing VAT if **both**: (a) no export/related cross-border activity, and (b) prior-calendar-year national turnover did not exceed **€15,000**. No periodic VAT return or payment obligation while exempt. (Autoridade Tributária newsletter, Jan 2026: https://info.portaldasfinancas.gov.pt/pt/at/Divulgacao/publicacoes_internas/Newsletter_AT/Documents/Newsletter-39-janeiro-2026.pdf)
- The €15,000 threshold has applied since Decreto-Lei n.º 35/2025 (24 March 2025), replacing an earlier €13,500 figure. (lookuptax: https://lookuptax.com/docs/country/portugal-vat-guidelines-codigo-do-iva)
- One commercial source (Beancount, Aug 2026) claims AT now applies an **in-year** test rather than a prior-year test, which would mean VAT registration is triggered mid-year once the running total crosses €15,000. This conflicts with the official newsletter's stated prior-year test and is **not confirmed** — flagged, not relied on.
- A taxpayer can voluntarily opt out of the exemption and into normal VAT accounting.
- Separate EU cross-border scheme: €100,000 EU-wide turnover limit, only relevant for businesses established in another EU member state.

## Findings summary (sourced facts only)
| | Recibos verdes / ENI | Sociedade Unipessoal (Lda) |
| --- | --- | --- |
| Setup cost | No fee found for activity opening (not sourced) | €220–€360 registration + possible €75–€150 name certificate |
| Ongoing mandatory cost | None beyond IRS/SS once due | Certified accountant required, ~€100–250/month (not primary-sourced) |
| Liability | Personal, unlimited | Limited to company capital |
| First-year Social Security | ~12-month exemption (third-party sourced, not confirmed on an official page) | Same independent-worker rules do not apply the same way to directors of own company — not researched yet |
| VAT | Exempt under art. 53 below €15,000/yr turnover (both regimes) | Same |
| Corporate/income tax | IRS simplified regime, 75% of services revenue taxed as income | IRC 15% on first €50,000 profit (2026), 19% above |

## Open items
- [ ] Confirm official fee (if any) for opening "início de atividade" as trabalhador independente directly on Portal das Finanças.
- [ ] Confirm IRS simplified-regime coefficient (0.75) against an official Portal das Finanças/gov.pt source, not accountant blogs.
- [ ] Confirm the 12-month Social Security exemption rule and its declaration requirements against an official seg-social.pt or gov.pt page.
- [ ] Confirm certified-accountant monthly cost range against quotes from actual Portuguese accounting firms (not vendor blogs).
- [ ] Resolve the prior-year vs. in-year VAT threshold test conflict.
- [ ] Determine, given expected first-year revenue, which regime stays below the €15,000 VAT threshold and whether that matters for cross-border EU sales (see [E-commerce](../ecommerce/ecommerce.md) for OSS/VAT-on-sales implications, which are a separate question from VAT-on-registration-threshold above).
- [ ] Research whether a sole proprietor/ENI/recibos-verdes can sell physical goods (not just services) under the same IRS coefficient, since the 0.75 figure found applies to services — goods sales may use a different coefficient.
