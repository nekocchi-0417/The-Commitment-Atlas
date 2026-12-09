# Red Lines Observatory

Historical precedents for AI commitments, red-lines and enforceable standards.

[Live dashboard](https://nekocchi-0417.github.io/The-Commitment-Atlas/) · [SPAR project](https://sparai.org/projects/f26/reciOUKjBN75LBbF2/) · [Report](https://docs.google.com/document/d/12k_QykMqg8Ruc9hrLZr95Tk0RQXizMHS4BE5QfT7ZWM/edit?usp=sharing)

## Use the observatory

- **Home:** purpose and a six-sector mechanism matrix. Select a cell to inspect its evidence and limitations.
- **Key findings:** three collection tabs. Historical Red Lines contains the five-stage lifecycle and ten source-linked findings; AI Red Lines and Institutions findings are pending.
- **Data dashboard:** search historical provisions, AI clauses and institutions; inspect sources and export filtered results.
- **Methodology:** definitions, research process with a short paragraph on how to interpret the evidence, correction form and complementary resources.
- **About:** SPAR project, a Mentor row above two researcher pairs; Zhang Yue, Shagufta Sen and Sakshi Chaubey have biographies. Zhang Yue, Shagufta Sen and Sakshi Chaubey also have portraits. Other biographies and photos are pending.

The strongest current use is finding and inspecting a precedent while developing or reviewing a governance proposal. The site does not rank sectors, estimate enforcement effectiveness, or provide a validated mapping from each AI commitment to a historical model. See [PARKING-LOT.md](PARKING-LOT.md) for user flows and remaining gaps.

## Evidence and interpretation

The collections contain 32 historical provisions across six sectors, 93 AI clauses, 162 institutions/arrangements, and 38 detailed institutional studies. These are selected samples with different inclusion criteria.

Original research fields remain in `data/`. Display summaries in `dist/app.js` may qualify source coding to avoid misleading claims. For example, a source consequence category does not prove that an international body directly imposes sanctions. Original quotations are preserved.

The mechanism matrix is a new editorial synthesis, not a set of ratings supplied in the original spreadsheets. Every cell cites its supporting record IDs and explains its scope. Green means a documented example; amber means qualified or indirect; grey means not established in the sampled provisions. These colours do not measure effectiveness or sector-wide absence.

See [AUDIT-NOTES.md](AUDIT-NOTES.md) for matrix lineage, editorial corrections, known issues and the scope of the publication audit. [HYBRID-NOTES.md](HYBRID-NOTES.md) describes source tables and joins.

## Corrections

Use **Suggest a correction** on a record, matrix cell or Methodology page. The public GitHub form prefills the affected item and requests a proposed change and supporting evidence. GitHub sign-in is required. Do not include private information. Suggestions are reviewed before incorporation; submission does not change the dataset automatically.

## Build and checks

Requires Node.js 18 or later; no package installation is needed.

```sh
node scripts/build.mjs
node scripts/check.mjs
node scripts/check-key-findings.mjs
```

`dist/index.html`, `dist/styles.css` and `dist/app.js` define the interface. The build regenerates data assets from `data/`, validates joins, and creates a standalone `output/red-lines-observatory.html`. GitHub Pages runs the build and checks before deployment. Automated checks cover all 287 card detail views, 24 matrix cells, source references, correction links, filters, exports, legacy routes, escaping and dialog navigation. Browser checks are separate.

The unused legacy institutional renderer and stylesheet have been removed. Comparisons and copy-link controls remain parked. `.openai/hosting.json` is legacy hosting metadata; its project identifier is not a credential. No licence has yet been selected for original project code or analysis; third-party quotations retain their own rights.

The separate provenance workbook named `Commitment-Atlas-Provenance-v2.5.xlsx` describes the earlier snapshot. Its lineage records remain useful, but its site-copy and treaty-chart tabs do not describe the current interface. The matrix and subsequent presentation corrections are documented in AUDIT-NOTES.md.

Research by: Zhang Yue & Shagufta Sen (Red-lines), Sakshi Chaubey & Nnenna Mazi (Institutional models).

Mentored by: Aryan Agarwal.

Institutional profile source: Dashboard data is authoritative. All 38 profiles use its fields; missing values are not supplemented from the deep-dive sheet. Field Mapping continues to supply institution identities and source URLs.

Release details and validation limits: [RELEASE-NOTES.md](RELEASE-NOTES.md).

Team portraits are stored in `dist/assets/portraits/` and referenced by the team entries in `dist/app.js`. The standalone build embeds these images so it works offline.


## Key findings lifecycle

The page is maintained in `dist/key-findings.html`, a self-contained HTML/CSS/JavaScript document. `data/lifecycle-findings.json` records the editorial content, source references and review status. The historical lifecycle is an organising framework, not a sequence that all commitments must follow or a measure of effectiveness. Direct stage and finding links are supported.

The portable build now includes `output/key-findings.html` beside `output/red-lines-observatory.html`; retain both files when using the portable version.
