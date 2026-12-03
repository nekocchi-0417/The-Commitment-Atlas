# The Commitment Atlas — version 2.5

A comparative research atlas for AI governance. Historical provisions, AI commitments and institutional mechanisms can be explored through a single data dashboard.

Live: https://nekocchi-0417.github.io/The-Commitment-Atlas/

## Structure

- **Home:** project purpose, audience, sourced signature-to-entry-into-force treaty visual, data entry point and report link.
- **Data dashboard:** Red lines and Institutions; search, filters, source details and filtered CSV exports.
- **About:** three-month SPAR project, project-description link and five profile/photo placeholders.
- **Methodology:** scope, definitions, research process, material limitations and four complementary repositories and dashboards.

The home visual calculates elapsed time for the NPT, BWC and CWC from official treaty dates. CTBT is shown separately as pending. Entry into force does not establish effective enforcement. AI implications appear with the evidence, not in a separate lesson catalogue. Version-one record and institution bookmarks still resolve.

## Data and provenance

The historical dataset contains 32 provisions across six sectors. The institutional dataset contains 93 AI clauses, 162 institution/arrangement entries and 38 detailed studies. Underlying research files and provenance remain in `data/`; internal worksheet labels are not displayed in the public interface. No source records were discarded for this redesign.

Provisional historical–institution links remain identified as exploratory. The unresolved Article 24(2) quotation is not replaced by Article 20(1). A legal classification is not evidence of effective enforcement or current applicability.

## Build and checks

Requires Node.js 18 or later; no package installation is needed.

```sh
node scripts/build.mjs
node scripts/check.mjs
```

`dist/index.html`, `dist/styles.css` and `dist/app.js` define the active interface. `dist/data.js` and `dist/institutional-data.js` are generated from the source datasets. The build also creates a self-contained `output/commitment-atlas.html`. The old `dist/institutions.js` and `dist/institutions.css` are retained as version-one assets but are not loaded or bundled in version two.

The GitHub Pages workflow runs the build and checks before deployment. Checks cover all 125 provision and 162 institution detail views, filters, parked controls, source matching, legacy links, exports and HTML escaping. Browser smoke checks are separate from these deterministic render checks.

Research by: Zhang Yue & Shagufta Sen (red lines), Sakshi Chaubey & Nnenna Mazi (Institutional models).

Mentored by: Aryan Agarwal.

## Version 2.5

Comparison presets, selectors, trays and tables, plus clipboard/share controls, have been removed. See [PARKING-LOT.md](PARKING-LOT.md). Legacy comparison URLs resolve to ordinary results.

A separate provenance workbook audits all 287 cards, 4,809 fields/relationships and 3,105 original source cells across the historical v2 tracker, clean tracker and institutional workbook. It distinguishes source text, derived labels, editorial synthesis, external sources and missing assessments. This is a lineage audit, not an independent factual re-verification.
