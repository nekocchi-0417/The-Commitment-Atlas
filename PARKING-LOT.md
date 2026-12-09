# User flows and parking lot

## Product purpose

Help a user find a relevant precedent, understand its mechanism and limits, and inspect the source before using it in an AI-governance argument. The useful output is a defensible example or a sharper design question, not a recommendation generated from a sector score.

These are intended use cases, not findings from user testing.

| User and context | Question | Current route | Useful output | Current limit |
|---|---|---|---|---|
| Policy researcher drafting a proposal for pre-deployment review | What does independent approval require in practice? | Home → human-research approval cell → Helsinki provision → source and AI interpretation | An example separating independent committee review, consent and suspension authority | No validated mapping to a specific AI deployment category |
| Policymaker or adviser evaluating an international AI oversight proposal | Who can obtain evidence, and who can act on it? | Home → checking/response cells → nuclear or chemical example → related institution → mandate/source | Distinction between inspector, secretariat, decision-maker and national authority | Institutional summaries vary in citation depth; links need research review |
| Researcher reviewing a corporate AI commitment | Does a promise contain a threshold, a check and a consequence? | Data dashboard → AI clauses → search relevant commitment → wording, legal force and primary source | Source-backed description of the commitment and questions about missing mechanisms | Historical and AI records are not yet systematically matched; many AI check/response fields are unassessed |
| Student, journalist or interested reader preparing an explanation | What is an enforceable red-line, and why is a ban alone insufficient? | Home matrix → one cell → supporting records → Methodology | A concrete example, definitions and explicit caveats | The site does not establish which governance system works best |
| Research contributor spotting an error | How can I correct this record with evidence? | Card or matrix cell → Suggest a correction → public issue form | Traceable proposal with record ID and primary source | Requires GitHub account; no promise of a response time |

## Priority improvements not yet implemented

1. **Mechanism-based discovery.** Add researcher-reviewed tags and filters for independent evaluation, inspection access, prior approval, suspension, sanctions, reporting and technical thresholds across both datasets. Current search only approximates this task. Acceptance: users can find relevant examples without already knowing a treaty or sector.
2. **Reviewed historical-to-AI mappings.** For a small set of AI clauses, record the historical mechanism, precise transferable feature, mismatch, evidence and reviewer decision. Start with independent approval, stopping rules and verification access. Acceptance: each link can support an explicit argument without implying institutional equivalence.
3. **Claim-level institutional citations and review status.** Tie substantive profile claims to an article, official document and checked date; reconcile the original Article 24(2) evidence row with the verified display override and source review flags. Acceptance: readers can inspect evidence for each power rather than only an institution homepage.
4. **Researcher copy and fact sign-off.** Keep the agreed four-fellow review focused on copy, factual spot-checks and an explicit scoped decision. Yue/Shagufta review red-lines; Sakshi/Nnenna review institutions. Do not treat a small sample as approval of all records. Broader journey testing remains optional, not part of the current review assignment.
5. **Maintainable publication and provenance.** Regenerate a versioned audit workbook with each release, including all new matrix cells and editorial corrections; add a public change log. The existing v2.5 workbook is a historical snapshot, not a live export.
6. **Lower-friction corrections.** Consider a form not requiring GitHub only after a responsible inbox, storage destination and review owner are agreed. The current public GitHub form is operational.

## Parked controls

Comparison selectors, trays, presets, side-by-side tables and copy-link controls remain removed. Previous code is retained in [Git history](https://github.com/nekocchi-0417/The-Commitment-Atlas/blob/acda25c2f4d4d5dd5862fcca3eba02077f7e731d/dist/app.js).

Do not restore a generic comparison builder before a clear user task and reviewed comparable dimensions exist. A narrowly scoped comparison might become useful after priority 2. Copy-link remains parked until user testing establishes a distinct need. Record URLs still support navigation.


## Review run 1–2 triage — 3 December 2026

All 56 issues in the supplied review CSV were triaged. This section is a work queue, not a factual correction or researcher sign-off.

The approved changes are deployed in commit f06917f786943dd8427915523ccbdfcc93425462 (Pages run 47175372583). Build/data checks passed; a fresh visual browser pass was unavailable. The source tracker file was written locally before the workspace disconnected.

### Next priorities requiring research review

1. **Issue 39:** inspect document-level links for 24 AI clauses, starting with Hiroshima Code of Conduct versus Guiding Principles and the shared UNECE tracker link. Verify replacement documents against the quoted clauses.
2. **Issue 40:** review the applicability and status of vehicle regulations and court judgments before replacing generic binding-law labels.
3. **Issue 41:** correct the confirmed UNESCO paragraph 68 quotation truncation after approval; retain an explicit omission marker or quote the complete sentence.
4. **Issues 5, 19, 33, 34 and 44:** review the unsourced NPT country analogy, seven “none” access entries, dated chip/CTBT claims, and institutional claim-level citations.
5. **Issue 8:** manually confirm the report opens for a signed-out reader. Automated access failure is not proof of a sharing problem.

### Held changes and lower-priority work

- Issue 2: alternative-collection search link; draft prepared, not published.
- C1–C5: linked Home counts/AI tile, visible related institutions, expanded CSV columns, twelve-card pagination and a citation section; drafts prepared, not published.
- C6: social preview image and metadata; not implemented.
- Issues 17, 18, 26 and 32: sector label, matrix draft wording, optional Global Call paraphrase and general historical-status display; hold for approval.
- Issues 22, 25, 35–38 and 42–43: institutional shorthand, citation/page cleanup, category wording, Oviedo assessment consistency, glossary classification, quotation annotations and dated membership figures.
- Issue 21: manually check IAEA PDF reader access.
- Issue 45: 36 overview entries have a source planning flag for a deep dive, but no Dashboard data profile. The UI correctly labels them overview-only. Do not import another sheet or clear the original planning flags.

Do not restore comparison/copy-link controls. Do not publish the new layout, feature or substantive-content proposals without user approval. Previously requested and approved corrections remain authorised.



## Visual consistency review — parked, 9 December 2026

Later: review typography, font sizes and weights, colours, headings, descriptions, navigation, tabs and spacing throughout the site, including mobile and dark mode. The current change aligns Key findings with Data dashboard only; the wider audit has not been started. Shared page heading, description, tab and header rules are in `dist/page-chrome.css`.
