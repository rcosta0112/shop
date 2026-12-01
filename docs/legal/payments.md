# Payment Processing & Security

Status: first-pass research. PSD2/RTS article text confirmed via a UK mirror of the EU legal text (EUR-Lex itself returned empty responses on repeated fetch attempts in this research pass — flagged below; recommend a spot-check against eur-lex.europa.eu before final sign-off). PCI DSS points confirmed against official PCI Security Standards Council FAQs. Stripe/Mollie specifics are each company's own published statements, not legislation — labelled accordingly.

Assumption: the shop uses a third-party payment provider (Stripe or Mollie) via a hosted checkout / Elements-style integration, never handling raw card numbers on its own servers.

## 1. PSD2 and Strong Customer Authentication (SCA)

| Item | Detail |
|---|---|
| Who the legal duty falls on | The payer's payment service provider (PSP) — in practice the card issuer (cardholder's bank), which decides whether to trigger a 3DS2 challenge, and the acquirer/PSP (Stripe/Mollie). **The merchant is not a PSP and has no direct statutory SCA obligation.** |
| When SCA applies | Where the payer accesses a payment account online, initiates an electronic payment, or takes a remote-channel action carrying fraud risk. |
| Legal basis | Directive (EU) 2015/2366 (PSD2), Art. 97(1). Read via UK mirror https://www.legislation.gov.uk/eudr/2015/2366/article/97/data.xht — **EUR-Lex original not independently confirmed in this pass (repeated empty responses from eur-lex.europa.eu); the wording is expected to be unchanged from the EU original since this article predates Brexit and isn't UK-amended, but treat as (not independently verified against EUR-Lex).** |
| Level | EU-wide (directive, transposed into Portuguese law; Banco de Portugal is the competent authority for PT-supervised PSPs). |
| Dynamic linking | Where SCA applies to a remote transaction, the authentication code must be tied to that specific amount and payee (PSD2 art. 97(2); detail in RTS Art. 5, Commission Delegated Regulation (EU) 2018/389). Implemented inside the PSP/issuer's 3DS2 flow — the merchant's only job is making sure its checkout integration passes the correct order amount/currency to the PSP, which any standard Stripe/Mollie integration already does. |

**SCA exemptions** — decided by the PSP/issuer's risk systems, not by the merchant:
- **Low-value remote exemption** (RTS Art. 16): no SCA required where the transaction is ≤€30 AND either the cumulative total of the payer's prior remote transactions since the last SCA is ≤€100, or no more than 5 consecutive prior transactions have occurred since the last SCA. (**Exact connector logic between these sub-conditions was ambiguous in the mirrored text fetched — verify against EUR-Lex before quoting precisely.**)
- **Transaction Risk Analysis (TRA) exemption** (RTS Art. 18): no SCA required where the PSP's real-time fraud-risk engine scores the transaction low-risk, the PSP's own fraud rate for that payment type is at or below a reference rate, and the value is below an Exemption Threshold Value (indicative tiers found: ≤€500 at a card fraud rate ≤0.01%, ≤€250 at ≤0.06%, ≤€100 at ≤0.13% — **not independently re-verified against EUR-Lex Annex text in this pass**).
- **Practical implication for this business:** none directly. Exemptions are applied by Stripe/Mollie's and the card issuer's own systems; a small merchant using hosted checkout does not configure them.
- **Liability if SCA isn't properly supported:** standard card-scheme practice suggests a possible liability shift for unauthenticated remote transactions, but this was **not sourced against the PSD2/RTS legal text itself in this pass** — flagged, not relied upon.

## 2. 3D Secure (3DS2)

- 3DS2 is the card-network technical protocol (EMVCo specification, not itself defined in EU legislation) that issuers/networks use to carry out SCA for card-not-present transactions.
- Using a 3DS2-compliant checkout flow is the practical way a merchant supports SCA for card payments; PSD2/RTS are technology-neutral and don't name "3DS2" directly.
- **What the merchant needs to do:** use the PSP's documented hosted/redirect or Elements/Payment-Element integration as-is (do not build a custom raw-card form) and ensure the checkout page doesn't block the 3DS2 challenge step (correct return URLs, no pop-up blockers breaking an iframe/redirect). That is the extent of the merchant's technical burden — the PSP/issuer handle the rest. (**An explicit Stripe/Mollie statement that their hosted checkout "handles SCA/3DS2 automatically" was not captured verbatim from their pages in this pass — strongly implied by product design, but flagged as not quoted directly.**)

## 3. PCI DSS

- **Nature of the obligation:** PCI DSS is an industry/contractual security standard set by the PCI Security Standards Council (card brands — Visa, Mastercard, etc.), **not EU or Portuguese law.** It is enforced through the merchant's agreement with its acquirer/payment processor, not through EUR-Lex or Banco de Portugal.
- **SAQ A eligibility** (the relevant category for a merchant using a hosted-checkout integration that never touches raw card data): per official PCI SSC FAQ 1293 (https://www.pcisecuritystandards.org/faqs/1293/), "all elements of the payment pages must only originate from PCI DSS compliant service provider(s), and no single element of a payment page can originate from the merchant's website."
- **Script-security nuance** (PCI SSC FAQ 1588, https://www.pcisecuritystandards.org/faqs/1588): for an *embedded iframe* payment form, SAQ A also requires either protecting the page under PCI DSS Requirements 6.4.3/11.6.1 (script authorization/integrity monitoring), or getting written confirmation from the PCI-DSS-compliant provider that its solution already protects the page. This extra requirement does **not** apply to merchants using a full page redirect or a fully outsourced payment page — i.e., Stripe Checkout's hosted redirect or Mollie's hosted Checkout fall outside it; an embedded Stripe Payment Element (iframe-based) would need the 6.4.3/11.6.1 protections or a vendor confirmation letter.
- **Mandatory/conditional:** contractually mandatory for any merchant accepting card payments, globally, regardless of EU/non-EU status. Which SAQ tier applies depends on the integration method (hosted redirect/vendor iframe/mobile SDK → SAQ A; merchant's own form touching card data → a higher tier).
- **Level:** global industry standard — not EU- or Portugal-specific, applies identically everywhere.
- **Practical requirement for this business:** complete and retain the applicable SAQ (likely SAQ A) as an annual self-attestation (no external auditor needed at the transaction volumes this business will have); if using an embedded element rather than full redirect, confirm script-integrity protection per 6.4.3/11.6.1 or get the vendor's written confirmation; never let raw card data touch merchant servers/logs; keep the PSP's Attestation of Compliance (AoC) on file in case the acquirer asks.

## 4. Stripe / Mollie responsibility split

Framing note: everything below is each company's own published statement, not legislation. Cross-check against the merchant's actual signed Stripe/Mollie terms before relying on it.

**Stripe** (stripe.com/guides/pci-compliance, support.stripe.com/questions/pci-compliance-faq):
- Checkout, Elements/Payment Element, mobile SDKs, Connect → merchant qualifies for SAQ A (lowest burden); card fields are hosted in a Stripe-served iframe/SDK, so card data never reaches merchant servers.
- Stripe.js v2 embedded in a form hosted on the merchant's own site → SAQ A-EP (higher burden).
- Sending raw card data to Stripe's API directly from merchant code → SAQ D (highest burden) — Stripe's own guidance: if asked to fill out SAQ D, it's "most likely because your integration passes raw card numbers through your own code before they reach Stripe," and migrating to Elements/Checkout/a mobile SDK reduces this to SAQ A.
- Stripe states it is itself PCI DSS Level 1 certified, and frames PCI compliance as a "shared responsibility" — the merchant remains responsible for its own environment (not logging card data, securing its own site/CMS).

**Mollie** (mollie.com/gb/security):
- States it meets PCI DSS Level 1 and can provide an Attestation of Compliance (AoC) on request.
- Frames security as "a partnership": Mollie protects its own platform end-to-end; the merchant manages "operational security" via the Mollie Dashboard.
- States it acts as the merchant's Data Controller for certain customer payment data (a data-protection point, separate from PCI).
- **Mollie's detailed PCI responsibility matrix (help.mollie.com "What does PCI DSS mean for me?") could not be fetched in this research pass (403 Forbidden both attempts)** — recommend the founder pull this directly from their own Mollie dashboard/support channel before finalizing a provider choice.

## 5. Security requirements for payment and customer information

- **GDPR Art. 32 (security of processing)** requires the merchant, as data controller for ordinary customer personal data (name, address, email, order history), to implement risk-appropriate technical/organisational measures: pseudonymisation/encryption where appropriate, ongoing confidentiality/integrity/availability/resilience of processing systems, ability to restore data after an incident, and a process to regularly test/evaluate these measures (GDPR Art. 32(1)-(2); read via UK mirror https://www.legislation.gov.uk/eur/2016/679/article/32/data.xht — **EUR-Lex original not independently confirmed in this pass**; note the UK mirror flags Art. 32(3) as UK-amended by a 2025 UK Data Act — irrelevant to an EU/Portugal merchant). Supervised in Portugal by CNPD, not Banco de Portugal.
  - Note: if the merchant genuinely never receives/stores card numbers via a tokenizing hosted-checkout integration, that specific data point sits with Stripe/Mollie, not the merchant — but GDPR Art. 32 still applies in full to all the other customer personal data the merchant's own site/database holds.
- **PSD2 incident reporting (Art. 96)** requires PSPs — not merchants — to notify their home competent authority of major operational/security incidents without undue delay, and to inform affected users if there's impact on their financial interests. This duty binds Stripe/Mollie as regulated PSPs, not this business. **Threshold criteria for "major incident" are set by EBA Guidelines (originally EBA/GL/2017/10, reportedly revised in 2021) — not independently fetched in this pass.** If a security incident at the merchant's own site involves customer personal data, the merchant's own GDPR Art. 33/34 breach-notification duties to CNPD and affected customers apply separately — see [gdpr-and-privacy.md](gdpr-and-privacy.md).
- **(Not sourced)** Whether DORA (Digital Operational Resilience Act) has superseded or will supersede the PSD2/EBA incident-reporting framework — flagged in research but not independently verified; likely affects PSPs, not this merchant, but not confirmed.

## Open items / needs professional confirmation
- [ ] Spot-check all PSD2/RTS/GDPR article citations above against the official EUR-Lex text directly — this research pass could not get EUR-Lex's own pages to return content and relied on a UK legislation.gov.uk mirror of the (pre-Brexit, unamended) EU text.
- [ ] Confirm RTS Art. 16's exact low-value-exemption connector logic (AND/OR structure between the three sub-conditions).
- [ ] Pull Mollie's full PCI responsibility documentation directly (blocked by 403 in this research pass) before choosing between Stripe and Mollie.
- [ ] Get written confirmation from whichever PSP is chosen about whether their specific integration (hosted redirect vs. embedded Elements) is SAQ A or requires the extra 6.4.3/11.6.1 script protections.
- [ ] No action required on PSD2 SCA/incident-reporting compliance itself — these duties sit with the PSP, not the merchant — but confirm this understanding with the chosen PSP's own documentation before launch.
