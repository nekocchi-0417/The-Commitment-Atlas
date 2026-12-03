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
