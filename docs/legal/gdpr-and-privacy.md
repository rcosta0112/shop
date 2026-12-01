# Privacy & Data Protection (GDPR)

Status: first-pass research. EUR-Lex itself returned empty responses to automated fetch throughout this research pass; GDPR/ePrivacy article text below was cross-checked against the gdpr-info.eu mirror (a widely-used verbatim OJ mirror) and the legislation.gov.uk EU-retained-law mirror — recommend a direct word-for-word spot-check against eur-lex.europa.eu before relying on exact wording. Two EDPB PDF guidance documents (Consent 05/2020; Technical Scope of Art. 5(3) 2/2023) could not be text-extracted — findings on those rest on law-firm secondary summaries only, flagged inline. No dedicated official CNPD cookie-guidance document was found on cnpd.pt (checked the Diretrizes listing, which has 5 items, none on cookies) — treat as "not found," not as confirmed absence.

## 1. Core GDPR obligations

| Obligation | Mandatory/Conditional | Basis | Level | Practical implementation |
|---|---|---|---|---|
| Lawful basis for every processing operation | Mandatory | GDPR Art. 6(1)(a)-(f) | EU | Order/payment processing = contract necessity (6(1)(b)); invoicing = legal obligation (6(1)(c)); newsletter marketing = consent (6(1)(a)); basic security logging = legitimate interest (6(1)(f)) |
| Data minimization — collect only what's needed for the stated purpose | Mandatory | GDPR Art. 5(1)(c) | EU | Don't require a phone number/birthdate at checkout unless actually needed for delivery/support |
| Security of processing (appropriate technical/organisational measures) | Mandatory (risk-based) | GDPR Art. 32 | EU | HTTPS/TLS, hashed passwords if accounts exist, admin-panel access controls, rely on Stripe/Mollie's PCI-DSS hosted checkout so card data never touches the merchant's own server |
| Breach notification to CNPD within 72 hours of becoming aware, unless unlikely to risk data subjects' rights | Conditional (triggered by an actual breach) | GDPR Art. 33(1) | EU; Portuguese authority is CNPD | Keep a breach log/procedure ready in advance — Art. 33(5) requires documenting all breaches even when notification wasn't required |
| Notify affected individuals directly if a breach is high-risk | Conditional on high-risk breaches | GDPR Art. 34 | EU | E.g. a payment-processor-side breach exposing names+addresses+order history would likely trigger this; a breach of fully encrypted backups likely would not |
| Maintain a Record of Processing Activities (RoPA) | Conditional — Art. 30(5) exempts organisations under 250 employees from this specific duty, **unless** the processing (i) risks data subjects' rights, (ii) is not occasional, or (iii) involves special-category/criminal data | GDPR Art. 30(1)-(5); narrow-reading position endorsed by EDPB (Art. 29 WP legacy opinion) | EU | Regularly processing customer orders/emails/payment data is almost certainly "not occasional" — this is the core repeated business activity — so the exemption likely does **not** apply in practice despite being a one-person business. Keep a lightweight RoPA (a spreadsheet: what data, why, legal basis, shared with whom, retention period) regardless. |

A proposed "EU Omnibus IV" change that would loosen the Art. 30(5) exemption for SMEs is reported in secondary sources but its adoption status is **(not sourced — treat as not yet in force).**

## 2. Privacy policy / notice requirements (Arts. 13–14)

When collecting data directly from the customer (the normal checkout/signup case), must disclose at collection time:
1. Controller's identity/contact details (and DPO, if any).
2. Purpose(s) of processing and legal basis for each.
3. Legitimate interests pursued, if relying on Art. 6(1)(f).
4. Recipients/categories of recipients.
5. Any international transfers and safeguards used.
6. Retention period or the criteria used to determine it.
7. Data subject rights (access, rectification, erasure, restriction, objection, portability).
8. Right to withdraw consent, where consent is the basis.
9. Right to lodge a complaint with a supervisory authority (CNPD).
10. Whether providing the data is a statutory/contractual requirement, and the consequences of not providing it.
11. Existence of any automated decision-making/profiling, with meaningful info about its logic/consequences.

Legal basis: GDPR Art. 13(1)-(2) (Art. 14 applies with modifications when data is not obtained directly from the subject — e.g. if a print-on-demand partner passes data collected elsewhere — adds "source of data," drops certain items, different timing rules). Level: EU-wide. Practical implementation: one public Privacy Policy page covering checkout, account, newsletter, and cookie-related processing (cross-referencing a separate cookie banner — §6) satisfies this if each item above is covered per purpose.

## 3. Typical shop data: accounts, orders, addresses, payment

Customer accounts, order records, and shipping addresses are personal data and subject to the full regime above (minimization, lawful basis, security, retention limits) — GDPR Art. 4(1) definition; Arts. 5, 6, 32. Mandatory; applies automatically wherever personal data of EU individuals is processed, there's no opt-out.

- If using Stripe/Mollie hosted checkout (redirect or embedded Elements), card numbers/CVV typically never reach the merchant's own servers. Stripe/Mollie themselves sit as controller/processor for the payment-processing mechanics and PCI-DSS obligations, while the merchant remains the controller for the underlying order/customer relationship data and still needs an Art. 28 DPA with the processor for any customer data (name, email, amount, address) it handles on the merchant's behalf.
- This specific controller/processor characterization for payment data reflects standard industry contractual practice, **not a passage quoted from GDPR itself — confirm against Stripe's/Mollie's own published DPA documentation.**

## 4. Data Processing Agreements (Art. 28)

Any third party processing personal data **on behalf of** the controller must be governed by a written contract that:
- Sets out the subject-matter, duration, nature, purpose of processing, data types, and categories of data subjects, plus the controller's rights/obligations.
- Binds the processor to: process only on documented instructions; ensure staff confidentiality; take Art. 32 security measures; only engage sub-processors with controller-approved conditions; assist with data-subject-rights requests; assist with Arts. 32–36 obligations (security, breach notice, DPIAs); delete or return all data at contract end (unless law requires retention); make information available to demonstrate compliance and allow audits.

Mandatory wherever a third party processes personal data on the business's behalf. Legal basis: GDPR Art. 28(3)(a)-(h). Level: EU-wide.

**Who needs one for this shop:**
| Third party | Needs a DPA? | Why |
|---|---|---|
| Payment processor (Stripe/Mollie) | Yes | Handles customer/order data even under hosted checkout; both publish standard DPAs accepted via their terms |
| Email/newsletter platform (Mailchimp, Brevo, etc.) | Yes | Processes subscriber emails/names on the business's behalf |
| Hosting provider | Yes | If it stores personal data (order database, backups) |
| Web analytics tool (GA4, etc.) | Yes, if any personal data (IP address, device ID) is processed | Google provides a DPA; GA/Google processing is also subject to EU–US data-transfer safeguards |
| Print-on-demand / fulfilment partner | Yes | Receives the customer's name and shipping address to print and ship the order — a processor (or possibly a separate controller if it reuses that data for its own purposes; check its terms) |

In practice, most SaaS vendors' standard terms already incorporate an Art. 28-compliant DPA accepted at signup — verify each vendor's DPA page explicitly rather than assuming.

## 5. Data subject rights vs. retention obligations — explicit tension

Data subjects can request access (Art. 15), rectification (Art. 16), erasure/"right to be forgotten" (Art. 17), and portability (Art. 20 — only where processing is consent- or contract-based **and** automated). Mandatory to honor "without undue delay." Erasure is **not absolute**: Art. 17(3)(b) exempts processing "necessary for compliance with a legal obligation which requires processing by Union or Member State law."

**The tension:** a customer may request erasure of order/invoice data, but Portuguese tax law requires retaining invoices/accounting records for roughly 10 years (see [vat-and-tax.md](vat-and-tax.md) §6, CIVA art. 52 — one of the two GDPR-research agents flagged a conflicting secondary reference to "Art. 123" instead; the VAT research in this doc confirmed **art. 52** directly against the official AT text, so treat art. 52 as the correct citation).

Standard practice (not itself a worked example spelled out in the GDPR text — a reasoned synthesis of Art. 17(3)(b) + Portuguese tax law): honor erasure immediately for data **not** needed for tax/accounting (marketing profile, account login, browsing history, newsletter subscription), but retain the minimum invoice/transaction data required by tax law for the statutory 10-year period, clearly disclosed in the privacy policy as relying on Art. 17(3)(b).

## 6. Cookie consent (ePrivacy Directive 2002/58/EC as amended) + CNPD

- **Core rule:** storing or accessing information on a user's device (cookies, local storage, device fingerprinting, tracking pixels) requires prior consent, after clear information about the processing purpose — **unless** one of two narrow exemptions applies: (i) technical storage/access solely to carry out transmission of a communication over a network, or (ii) storage/access "strictly necessary" to provide an information-society service explicitly requested by the user (e.g. shopping-cart session cookie, login/authentication cookie, CSRF-protection token). Legal basis: ePrivacy Directive Art. 5(3) (2002/58/EC, as amended by 2009/136/EC); implemented into Portuguese law via Lei n.º 41/2004, as amended. Level: EU-wide directive + Portuguese transposition.
- **Practical implication:** cart/session/login/CSRF cookies — no consent banner needed. Google Analytics, Meta Pixel, any ad/marketing/retargeting tracking — consent **required** before the script/pixel fires, meaning a banner that blocks non-essential scripts until active opt-in, with granular accept/reject options (not just a dismissible notice).
- **What counts as valid consent** (EDPB Guidelines 05/2020 on consent — PDF content not independently text-extracted in this pass; findings rest on law-firm secondary summaries, flagged accordingly): must be freely given, specific, informed, and an unambiguous affirmative act. Scrolling/continuing to browse does **not** constitute valid consent. "Cookie walls" (blocking all access unless the user accepts non-essential cookies) are treated as not freely given. A real "Reject" option must be as prominent as "Accept," with no pre-ticked boxes for non-essential categories, and the site must not be degraded for users who reject.
- **Technical scope beyond classic cookies** (EDPB Guidelines 2/2023 on technical scope of Art. 5(3) — also not independently text-extracted; secondary-sourced only): reportedly confirms Art. 5(3) covers tracking pixels/links and device fingerprinting too, not just HTTP cookies — **(not independently verified against the primary PDF — flagged)**. If confirmed, a Meta/Facebook Pixel requires the same prior consent as a cookie.
- **CNPD-specific cookie guidance:** no dedicated official CNPD document on cookies was located after checking CNPD's own Diretrizes listing (5 items, none on cookies). **(Not sourced — treat as "not found," not confirmed absence.)** Absent Portugal-specific guidance, apply the EU-level Art. 5(3) + EDPB consent standard above; CNPD, as the competent Portuguese authority, enforces that same EU framework.

## 7. Analytics and marketing consent

- **Analytics & ad pixels:** GA4, Meta Pixel, and similar tools process identifiers (cookies, IP, device IDs) and require the same Art. 5(3) consent as cookies (§6), plus a GDPR lawful basis of their own — typically consent, since legitimate interest is difficult to justify for third-party ad-tech tracking under EDPB's generally narrow reading **(general regulatory consensus — not sourced to one specific confirmed passage given the PDF-extraction failures noted above)**. Use a consent-management banner that blocks these scripts until opt-in.
- **Newsletter signup — opt-in vs. opt-out:** using email for direct marketing generally requires prior, freely-given, specific, informed opt-in consent (not opt-out/pre-ticked boxes) — the EU default for marketing to people who are not yet customers. Legal basis: ePrivacy Directive Art. 13(1)-(2); in Portugal implemented via Lei n.º 41/2004, Art. 13-A, per CNPD's Diretriz 1/2022 **(secondary-sourced summary only — the primary CNPD PDF could not be text-extracted in this pass; re-verify before relying on specifics)**.
  - **"Soft opt-in" exception:** a business that obtained a customer's email in the context of a sale may market its own similar products to that same customer without fresh consent, provided the customer was clearly and distinctly given a free, easy opportunity to object both at collection time and with every subsequent marketing message, and did not object.
  - Practical: use an explicit, unticked opt-in checkbox at signup (not bundled into "I agree to terms"), record the consent (timestamp, method, wording shown) as audit proof, and provide a one-click/free unsubscribe in every email. Post-purchase "similar product" emails to existing customers may rely on the soft opt-in if checkout clearly offered an easy opt-out at purchase time — but per the secondary-sourced CNPD guidance, such offers must be entity-specific (not bundled as "partners"/"group companies"), and consent obtained without full Art. 13 disclosure, or as a condition of entering a contest/accessing the site, is treated as invalid.
- **EU "no disguised sender" rule:** ePrivacy Art. 13(4) prohibits marketing emails that disguise/conceal the sender's identity or lack a valid opt-out address. Every marketing email needs a real sender identity and a working, free unsubscribe mechanism — standard email-marketing platforms (Mailchimp/Brevo/etc.) build this in by default.

## Open items / needs professional confirmation
- [ ] Spot-check all GDPR/ePrivacy article citations above directly against eur-lex.europa.eu (this research pass relied on the gdpr-info.eu and legislation.gov.uk mirrors because EUR-Lex itself returned empty responses to automated fetch).
- [ ] Independently verify EDPB Guidelines 05/2020 (consent) and 2/2023 (technical scope of Art. 5(3)) directly from the PDFs — both rest on secondary law-firm summaries in this pass.
- [ ] Verify CNPD's Diretriz 1/2022 on direct marketing directly from its PDF (located on cnpd.pt but not text-extractable) — current content here is from secondary legal-firm summaries.
- [ ] Confirm whether CNPD has any cookie-specific guidance beyond what was found (none located as of this research pass).
- [ ] Before launch, decide and document: which cookies/trackers are "strictly necessary" vs. consent-gated, and implement a compliant consent-management banner (not just a notice) accordingly.
- [ ] Seek professional (privacy/legal) advice on the privacy policy's wording for the erasure-vs-tax-retention tension (§5) before publishing.
