# The Commitment Atlas — version 2

A comparative research atlas for AI governance. Historical provisions, AI commitments and institutional mechanisms can be inspected and compared through a single data dashboard.

Live: https://nekocchi-0417.github.io/The-Commitment-Atlas/

## Structure

- **Home:** project purpose, audience, coverage chart, data entry point and report link.
- **Data dashboard:** Red lines and Institutions; search, filters, two-example comparison, source details and filtered CSV exports.
- **Methodology:** scope, definitions, research process and material limitations.
- **Other resources:** six selected repositories, policy comparisons, papers and related dashboards.

The home chart counts selected historical provisions by sector. It does not score governance quality or effectiveness. AI implications appear with the evidence, not in a separate lesson catalogue. Version-one record and institution bookmarks still resolve.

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

The GitHub Pages workflow runs the build and checks before deployment. Checks cover all 125 provision and 162 institution detail views, filters, comparison selection, source matching, legacy links, exports and HTML escaping. Browser smoke checks are separate from these deterministic render checks.

Research: Zhang Yue and Shagufta Sen (historical precedents); Sakshi Chaubey and Nnenna Mazi (institutional models and AI commitments).
