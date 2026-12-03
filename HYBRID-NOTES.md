# Source integration and lineage

This document records data integration, not the current interface layout. See README.md for current navigation.

## Source collections

Historical records retain IDs, source rows, original values and inherited-field provenance. The 32 retained provisions cover the six project sectors and were marked Verified in the source tracker. Source-reported verification does not imply that every analytical summary or current legal status has been independently re-audited.

Institutional source: `RedLines_Workbook_merged_with_Institution_Tracker (2).xlsx`, SHA-256 `c4d350c50832191ee6e66d0e4d80f9c9f76e69cdb626465c718ac25e660c7c5b`.

| JSON array | Source sheet | Key | Count |
|---|---|---|---:|
| orgs | Field Mapping | ID | 162 |
| profiles | Sakshis Deep Dive | ID | 38 |
| clauses | RedLines_Master | RL_ID | 93 |
| evidence | Evidence_Full | RL_ID | 93 |
| instruments | Instruments | Instrument_ID | 56 |
| orgLinks | Org_Links | Instrument_ID + Org_ID | 68 |

Dashboard data repeats the 38 profile entries with some different wording. The app uses the deep-dive sheet as the canonical profile source; duplicates are not counted as additional studies. Formula results were read from cached workbook values without recalculation.

The three Institutional Models Working Doc PDFs informed interpretation. Their content is not automatically treated as equivalent to a clause-level primary source.

## Important join and review limitations

- 92 clause IDs match full-evidence IDs. `EU-AIA-2024__Art24-2` has no match; the evidence row is `EU-AIA-2024__Art20-1`. No quotation is assigned by row position to hide this mismatch.
- All 93 source clauses have Human_Signoff=yes and Double_Coded=yes. The source Quote_Check column is blank and the Double_Coding sheet has no entries. These flags do not independently establish a documented double-coding procedure.
- Of 56 screened instruments, 27 contribute clauses and 29 are excluded. Source metadata preserve those screening decisions.
- There are 124 register-only entries. Missing profiles do not imply missing powers. The 38 supplied detailed profiles are not coverage of every institution selected for further study.
- The 68 institution–instrument associations indicate issuing or contextual relationships, not enforcement powers. Associated counts overlap.
- Nineteen historical–institution links are editorial proposals, pending research review. Verification, coordination, administrative support and enforcement remain distinct roles.
- Original analytical text and source classifications remain available in JSON. Current display qualifications do not silently overwrite the original research record.

No exhaustive current-source legal or institutional audit has been performed. Known presentation corrections and remaining checks are recorded in AUDIT-NOTES.md.
