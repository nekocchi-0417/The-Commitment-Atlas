# Hybrid dashboard implementation

Hybrid update, 2 December 2026. Base: `nekocchi-0417/The-Commitment-Atlas`, commit `58a7f713234e914bae9a8023684ec31abfacac9f`. Publication authorized after the local review build.

## What changed

The existing dashboard now has an **Institutions & AI** navigation entry. It contains an institution directory, detailed profiles, institutional comparisons, contemporary AI clauses and institutional design lessons. The original cover links into this section. Relevant historical sector pages and provision dialogs link to institutional profiles, which link back to the historical provisions.

Institution profiles distinguish mandate, legal basis, verification, consequences, constraints and potential AI applications. The AI browser preserves source coding and full wording, and links to the instrument source. The design lessons group the institutional analysis into themes; they are interpretations, not effectiveness rankings.

The six historical sectors, 32 historical records, 17 milestones and 10 historical lessons are retained. `data/atlas.json` is byte-for-byte identical to the base snapshot. New institution and AI data use separate units and exports.

## Routes to inspect

| View | Hash route |
|---|---|
| Institution directory, detailed profiles by default | `#institutions` |
| Full register | `#institutions?coverage=all` |
| OPCW profile | `#institutions?view=profile&org=A201` |
| FATF register-only entry | `#institutions?view=profile&org=B201` |
| OPCW / BWC support-unit comparison | `#institutions?view=compare&ids=A201,A202` |
| AI commitments | `#institutions?view=ai` |
| Unmatched evidence case | `#institutions?view=ai&clause=EU-AIA-2024__Art24-2` |
| Institutional design lessons | `#institutions?view=lessons` |
| Historical provision with institution links | `#evidence?record=record-09` |

Open the standalone HTML and select **Institutions & AI**. Its external source links require internet access; the dashboard data and interface do not.

## Data structure

| Canonical array | Workbook source | Unit / key | Entries |
|---|---|---|---:|
| `orgs` | Field Mapping | Institution or arrangement / ID | 162 |
| `profiles` | Sakshis Deep Dive | Detailed institutional profile / ID | 38 |
| `clauses` | RedLines_Master | AI clause / RL_ID | 93 |
| `evidence` | Evidence_Full | Evidence row / RL_ID | 93 |
| `instruments` | Instruments | Instrument / Instrument_ID | 56 |
| `orgLinks` | Org_Links | Institution–instrument association | 68 |

The source's Dashboard data sheet repeats the 38 institutional profile entries. It is not another set of red lines and is not counted separately. The richer deep-dive fields supply the displayed profiles. Four featured summaries are explicit editorial condensations, stored in `editorialSummaries`.

The workbook is `RedLines_Workbook_merged_with_Institution_Tracker (2).xlsx`, SHA-256 `c4d350c50832191ee6e66d0e4d80f9c9f76e69cdb626465c718ac25e660c7c5b`. Worksheet names, original row numbers and source IDs are retained. Formula result fields were read from cached workbook values; no spreadsheet recalculation or source edits were performed. The build independently reconciles instrument and association clause counts.

Three supplied PDFs informed interpretation: `Institutional Models Working Doc.pdf` (midterm report), `(1).pdf` (literature review), and `(2).pdf` (feature analysis). Analytical condensations do not acquire the historical collection's source-reported Verified status.

## Qualifications retained in the interface

- Only 38 detailed profiles are supplied. The register marks 74 entries for deep dives; 36 assigned to Nnenna have no supplied detailed profile. A total of 124 register entries therefore remain register-only in this build. Missing data do not mean missing powers.
- Of 56 screened instruments, 27 contribute clauses and 29 are excluded. Excluded instrument metadata remain visible as screening context.
- Only 92 master clause IDs match full-evidence IDs. Master row 23 is `EU-AIA-2024__Art24-2`; evidence row 23 is `EU-AIA-2024__Art20-1`. The Article 24(2) clause shows the short master wording and an explicit mismatch notice. The unmatched Article 20(1) evidence is preserved in JSON but never silently attached by row position.
- All 93 clauses have source flags Human_Signoff=yes and Double_Coded=yes; Quote_Check is blank throughout and the Double_Coding sheet has no entries. The dashboard reports these fields without inferring an independent review history.
- The 68 source institution–instrument associations establish contextual or issuing-body connections, not enforcement powers. Associated clause counts overlap and must not be added to obtain a total.
- Contradictory or qualified source prose about bindingness and AI instruments is retained as text, not reduced to a binary score.
- Nineteen newly proposed historical relationships span eight institution entries and sixteen historical provisions. Each has a role, rationale, limit and pending-review status. IAEA verification, NSG coordination, BWC implementation support, UNSGM alleged-use investigation, ATT administrative support and FATF peer review remain distinct roles.

These qualifications do not block local design or implementation. Resolving the evidence mismatch, reviewing the 19 cross-links and supplying missing profiles are the concrete research improvements for a later revision. Existing qualifications can remain visible until those improvements are made.

## Code and maintenance

- `dist/institutions.js` implements the new collection; `dist/institutions.css` uses the existing light/dark palette and responsive components.
- `dist/app.js` integrates navigation, cover/sector/record links, methods and dialog routing.
- `dist/index.html` adds scripts, styles, institutional attribution and a separate AI-clause dialog.
- `scripts/build.mjs` validates both collections and generates the deployable assets and standalone HTML.
- `scripts/validate-institutions.mjs` checks keys, foreign references, count reconciliation and the explicitly acknowledged evidence mismatch.
- `scripts/check.mjs` retains historical regression checks and adds institutional routes, filters, comparisons, exports and dialog tests.
- `data/historical-institution-links.json` stores the provisional relationship layer separately from both source collections.

Run from the project directory:

```sh
node scripts/build.mjs
node scripts/check.mjs
```

The downloadable source archive is a snapshot, not a Git checkout. To integrate later, compare it against the pinned base and the current repository, preserve concurrent edits and hosting identity, and run the two commands above. The existing GitHub workflow deploys on a main-branch push.

## Validation and limits

Passed: original six-sector scope and routes; 24 historical sector views; 32 historical dialogs; historical filters/exports/theme; all 162 institution-entry page renders; all 93 clause dialogs; coverage/search/legal-force/evidence filters; comparison selection and three-entry limit; filtered CSV and full JSON exports; reciprocal links; mismatch handling; dialog open/close transitions and scroll locking; standalone bundling.

These are automated checks using a simulated DOM. Browser access to the local preview was unavailable, so the new layouts have not received browser-based visual, keyboard or mobile verification. Responsive styles and native dialog semantics are implemented, but those checks remain necessary before calling the public release validated. No comprehensive current-source legal or institutional audit was performed.
