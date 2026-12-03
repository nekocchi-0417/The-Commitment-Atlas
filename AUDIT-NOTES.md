# Evidence and publication audit — 2 December 2026

## Scope and limits

Reviewed the current public repository tree and its local text files; inspected the active interface, source schemas, unresolved joins, review flags, and new matrix claims; spot-checked primary sources supporting the new or corrected descriptions. Checked the 46 available commit metadata entries to understand development history, not every historical blob. This is not an exhaustive secret scan of Git history or an independent re-verification of every institutional claim.

No common credential patterns, private keys, local home-directory paths or email addresses were found in the scanned project text files. Source/research links and team names are intentionally public. Public JSON includes original research notes, coder/review fields and draft analysis even where the interface hides them. Hiding a field on the website does not make it private.

## Material qualifications

| Area | Finding | Treatment |
|---|---|---|
| AI Act Article 24(2) | Master clause ID does not match the full-quotation ID, which is Article 20(1) | Keep explicit quotation warning; no substitute quote. Requires source-dataset correction. |
| AI review flags | All 93 rows report Human_Signoff=yes and Double_Coded=yes, but source Quote_Check is blank and the Double_Coding sheet is empty | Describe the researcher-reported manual process; do not claim an independently documented double-code audit. |
| Institutional profiles | Many claims cite an institution homepage rather than a specific supporting document; 38 profiles vary in depth | Label as research summaries. Claim-level citations and re-audit remain priorities. |
| Suggested links | 19 historical–institution connections are proposed interpretations | Keep exploratory language, not enforcement assertions. |
| Effectiveness claims | Source profiles contain evaluative phrases such as what “works”, whether a model “could enforce AI”, and claims about political obstacles | Treat as analysis, not measured causal effectiveness. They need claim-level review before supporting strong recommendations. |
| Dated institutional details | Membership numbers, funding, sanctions panels, AI instruments and planned regulatory dates can change | Snapshot-only. No blanket claim of currentness; subsequent institutional re-audit remains open. |
| Legal force | Binding text, current applicability and enforcement are different | Explain this on Methodology and preserve proposal/voluntary/law distinctions. |
| Matrix | New qualitative coding is not in the supplied spreadsheets | Every cell records its cited IDs, rationale and limit. Colours refer only to selected evidence, not a sector-wide score. |
| Provenance workbook | Existing v2.5 workbook predates this update | Preserve as a dated artifact. Its site-copy and treaty-chart tabs are superseded; this document supplies matrix and new editorial lineage. |

## Presentation corrections in this update

Original source records and quotations are retained. The following `brief` overrides in `dist/app.js` are editorial clarifications, not silent edits to the original spreadsheet:

- **record-01:** removed the overconfident suggestion that prohibited transfers would likely become visible; distinguished supplier obligations from recipient safeguards. The raw source narrative is retained for lineage, not re-endorsed.
- **record-02 / record-03:** scoped IAEA verification to safeguards agreements and recipient material; removed the implication that the UN Security Council is the only possible sanctions actor.
- **record-04:** made clear that the CTBT is not in force and its treaty inspection/compliance regime is not fully operational.
- **record-37 / 38 / 39 / 40 / 41:** distinguished FATF standards, national supervision, jurisdiction-level pressure and legal sanctions; removed an unqualified claim about current UN panels; separated grey-list monitoring from high-risk calls for action.
- **record-42:** clarified that Basel standards are implemented by national supervisors, rather than the Basel Committee directly excluding banks from markets.
- **record-59 / 60 / 61 / 62 / 66:** distinguished national export restrictions and authorisation decisions from a central regime sanctions power.
- **A102 / A202:** clarified the difference between treaty legal force and the mandate of a preparatory commission or implementation support unit.

Prior corrections remain, including the IAEA significant-quantity distinction (verification reference, not possession ban), Helsinki review/consent, voluntary Seoul stopping commitments, EU conformity-assessment qualifications and ICRC proposal status.

Primary checks used for these distinctions include the [IAEA Statute](https://www.iaea.org/about/statute), [CTBTO treaty account](https://www.ctbto.org/our-mission/the-treaty), [CWC Article XII](https://www.opcw.org/chemical-weapons-convention/articles/article-xii-measures-redress-situation-and-ensure-compliance), [Oviedo Convention](https://rm.coe.int/168007cf98), [Declaration of Helsinki](https://www.wma.net/policies-post/wma-declaration-of-helsinki/), [FATF jurisdiction process](https://www.fatf-gafi.org/en/topics/high-risk-and-other-monitored-jurisdictions.html) and [MTCR FAQ](https://www.mtcr.info/en/faq). The original FATF, ATT, Basel and NSG instrument citations remain on the cards. Source checks are bounded; they do not validate every fact in the underlying record.

## Attribution and external context

- The Global Call launched on **22 September 2025** during UNGA. Its [press release](https://cdn.red-lines.ai/press-release-0.pdf) identifies CeSIA, The Future Society and UC Berkeley CHAI as organisers. It is not a UN resolution or an endorsement of this Atlas.
- The SPAR link describes the broader project proposal. The website describes completed outputs and does not claim to have delivered all proposal ambitions.
- The [AI Risk Repository](https://airisk.mit.edu/risks) is attributed to the MIT AI Risk Initiative.
- [Global Governance of AI](https://global-governance.ai/) is attributed to the Future of Life Institute.
- [Frontier AI Risk Management Framework v1.5](https://concordia-ai.com/wp-content/uploads/2026/02/Frontier-AI-Risk-Management-Framework-v1.5.pdf) is by Shanghai AI Laboratory in collaboration with Concordia AI; it is voluntary guidance.
- [Where Do We Draw the Line?](https://thefuturesociety.org/wp-content/uploads/2026/05/IASEAI-report-3.pdf) is Tereza Zoumpalova’s March 2026 workshop report. Work in support of UNESCO does not imply official UNESCO policy.
- The [OECD.AI Wonk article](https://oecd.ai/en/wonk/ai-governance-through-global-red-lines-can-help-prevent-unacceptable-risks) is author commentary, not necessarily an OECD/GPAI position.

## Repository publication findings

- `.openai/hosting.json` contains a legacy hosting project identifier. It is not a credential and is not used by the GitHub Pages workflow. Retained to avoid changing a separate hosting configuration without need.
- `dist/institutions.js` and `dist/institutions.css` are unused legacy assets. They remain publicly retrievable even though not loaded. Git history already preserves the old interface; removing these files from the current tree is optional cleanup, not a privacy erasure.
- HYBRID-NOTES.md was rewritten to remove obsolete interface/deployment claims. REVISION-NOTES.md is marked as archived and its unrelated project-development note was removed. Historical copies remain in Git history.
- Raw JSON contains unpolished and partly unreviewed research interpretations. Review those fields before promoting the repository as a fully verified dataset. No raw Excel files, biographies, photographs, personal contact details or private reports were added in this update.
- No project-wide licence is present. Public visibility alone does not grant an open-source licence; third-party source material has its own rights. A maintainer decision is needed before adding a licence.
- The report document is linked at the user’s request. Its sharing settings and contents are controlled separately from this repository.

## Matrix lineage

The historical source is **Red-Line Tracker v2.xlsx**, sheet **Red lines (precedents)**. Row numbers below are original source rows, not dashboard positions. Core evidence fields are title E, quote K, locator L, source M, threshold Q, verifier V, access W, consequence X, transfer AC and limit AD. Some existing display values also reflect the Clean tracker revisions recorded in the v2.5 audit workbook. Matrix cells combine those record fields and, where named, additional primary documents; the status is a new editorial judgement.

| Cell ID | Selected evidence and source rows | Status | Display label |
|---|---|---|---|
| 01-trigger | record-06 → row 9 | explicit | Safeguards quantities |
| 01-check | record-02 → row 5; record-03 → row 6 | explicit | IAEA safeguards |
| 01-gate | record-03 → row 6 | explicit | Safeguarded supply |
| 01-response | record-02 → row 5 | qualified | Escalation to other bodies |
| 02-trigger | record-09 → row 12; record-10 → row 13; record-11 → row 14; record-12 → row 15 | unassessed | Purpose-based boundaries |
| 02-check | record-09 → row 12; record-11 → row 14 | qualified | CWC and BWC differ |
| 02-gate | record-09 → row 12; record-10 → row 13; record-11 → row 14; record-12 → row 15 | unassessed | Bans, not approval gates |
| 02-response | record-09 → row 12; record-11 → row 14 | qualified | Different response routes |
| 03-trigger | record-13 → row 16; record-14 → row 17 | unassessed | Purpose and effects |
| 03-check | record-13 → row 16; record-14 → row 17 | unassessed | No check specified here |
| 03-gate | record-13 → row 16; record-14 → row 17 | unassessed | No gate specified here |
| 03-response | record-13 → row 16; record-14 → row 17 | qualified | Domestic legal measures |
| 06-trigger | record-28 → row 31; record-29 → row 32 | unassessed | Risk, not a number |
| 06-check | record-31 → row 34 | explicit | Independent ethics review |
| 06-gate | record-31 → row 34; record-32 → row 35 | explicit | Approval before research |
| 06-response | record-31 → row 34 | explicit | Suspend or withdraw approval |
| 07-trigger | record-38 → row 41 | explicit | Due-diligence threshold |
| 07-check | record-38 → row 41; record-42 → row 45 | explicit | Supervision and peer review |
| 07-gate | record-38 → row 41 | qualified | Due diligence before access |
| 07-response | record-40 → row 43; record-41 → row 44 | qualified | National action and pressure |
| 10-trigger | record-59 → row 62 | explicit | Payload and range |
| 10-check | record-59 → row 62; record-66 → row 69 | qualified | Recipient safeguards |
| 10-gate | record-61 → row 64; record-62 → row 65 | explicit | Transfer authorisation |
| 10-response | record-59 → row 62; record-60 → row 63; record-61 → row 64 | qualified | National implementation |

All 24 rationale/limit statements are stored beside these references in `sectorMatrix` in `dist/app.js`. The interface presents primary-source links and record detail links. Mechanism names and AI questions are analytical framing, not extracted quotations.
