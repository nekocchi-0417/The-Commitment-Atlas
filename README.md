# The Commitment Atlas

A research dashboard connecting historical red-line precedents with institutional mechanisms and contemporary AI commitments. The historical collection contains 32 provisions marked Verified in its source workbook across the six sectors in the midterm paper. The separate institutional collection contains 162 register entries, 38 supplied detailed profiles, and 93 AI clauses.

## Use

Open `output/commitment-atlas.html` in a modern browser, or serve `dist/` on a static host. The standalone file works without an account, installation or network connection; external sources require internet access. Hosted URLs preserve filters and open records. Local file links work only on the same computer.

- Six sector profiles with source-linked examples and proposed takeaways.
- 17 selected historical milestones linked to included provisions.
- Comparison of up to three sectors.
- Ten proposed AI lessons organised by five lifecycle lenses.
- Search, sector and boundary-type filters; filtered CSV and full JSON downloads.
- White default theme and a saved day/night toggle.

The historical collection’s six sectors are nuclear; chemical and biological weapons; biotech and human genetics; pharmaceuticals and human research; finance and anti-money laundering; and export controls. Historical views and historical exports share this scope. The institutional register covers 15 sectors and uses separate filters and exports.

## Hybrid implementation — 2 December 2026

This hybrid update is based on GitHub commit `58a7f713234e914bae9a8023684ec31abfacac9f`. Publication was authorized after review of the local implementation. Research qualifications remain visible in the published interface. See `HYBRID-NOTES.md` for the data model, qualifications and implementation checks.

- Institutions & AI navigation with searchable institution profiles and register entries.
- Qualitative comparison of up to three institutions.
- Contemporary AI clause browser with instrument links, full recorded evidence and coding rationale.
- Six grouped institutional design lessons.
- Nineteen explicitly provisional links connecting eight institution entries with sixteen historical provisions; links work in both directions.
- Separate filtered CSV exports, full institutional JSON and cross-link export.

Research: Sakshi Chaubey and Nnenna Mazi. Source: the supplied merged workbook and three institutional working documents. Institution-level verification has not been independently established.

## Evidence

Source snapshot: 20 November 2026. Workbook modification date: 29 October 2026, from Drive metadata. Authors: Zhang Yue and Shagufta Sen.

- [Workbook](https://docs.google.com/spreadsheets/d/1kT2igmcThhO0EwrEAmsQuemUioZal_HZ/edit)
- [Midterm paper](https://docs.google.com/document/d/1Dy3qgh0-cQTOYL6E_e3VyC_vHPw-aWnclB1T6V8EC7c/edit)

Verification reports the workbook checkbox; it does not establish independent review of dashboard synthesis. Sector summaries, selected chronology and AI lessons are AI-assisted interpretations. Separate human approval of these additions is not recorded. Original quotes and source fields are preserved. A record is one mapped provision or boundary, which need not be an absolute ban.

The dataset is static. Changing the Google workbook does not automatically update this website. The lifecycle lens organises questions, without scores, rankings or an assumed universal sequence.

Duplicate source IDs retain unique dashboard keys and worksheet-row locators. The IAEA significant-quantity title is corrected for display, with the original title preserved. Four explicit continuation rows resolve instrument-level fields from their earlier same-instrument entries; raw blanks remain available.

## Maintain

`data/atlas.json` is the canonical historical snapshot. `data/institutional-research.json` holds the institutional source snapshot, and `data/historical-institution-links.json` holds the provisional relationships. Edit the canonical files, then rebuild; do not hand-edit generated `dist/*-data.json`, `dist/*-data.js`, or `output/commitment-atlas.html`. Preserve original fields and unique `uid` keys. Sector and lesson references use these unique keys, and milestones use `linkedRecordUids`.

Run:

```sh
node scripts/build.mjs
node scripts/check.mjs
```

The build rejects out-of-scope sectors, unverified records and unresolved references. It regenerates `dist/data.js`, `dist/atlas-data.json` and the self-contained HTML in `output/`. A deliberate source revision that changes record counts also requires updating the build's reviewed-count guard.

The interface is buildless HTML, CSS and JavaScript with no third-party runtime dependencies, external fonts, analytics or images. Theme preference is stored locally in the browser. To preview, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`.

This local API-fetched source snapshot does not include deployment credentials or Sites identity. Preserve any existing `.openai/hosting.json` when integrating these files into a real checkout.

## Validation

Automated checks cover six-sector scope, all routes and 24 sector views, all 32 record dialogs, rejection of excluded records, filters, CSV exports, methods content and theme preference. Retained source fields were compared against the preceding snapshot and preserved.

The original dashboard’s previously recorded browser checks covered light and dark layouts, persistence after reload, evidence filtering, pointer and keyboard record opening, Escape dismissal and the methods page. Rendered text contrast checks on cover, lessons and methods found no ratios below 4.5:1 in the checked states. Width checks at 390 and 1440 CSS pixels showed no page overflow; the desktop grid had three columns. These checks are not a full accessibility audit or research validation.


The new hybrid routes were validated with a simulated DOM, including all 162 entry pages, all 93 AI clause dialogs, filtered exports, comparison selection, modal transitions and evidence mismatch handling. Browser-based visual inspection of the hybrid additions was unavailable in this environment. The original browser-check results above do not validate the new layouts.
