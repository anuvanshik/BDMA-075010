# Data cleaning and validation

Raw collections are preserved. [Expected cleaned versions](../data/cleaned/) are included for comparison; they were independently derived, not exported from MongoDB. The setup script normalizes recognized variants and writes separate clean collections, and quarantines rows with ambiguous or invalid loan information.

| Quality issue | Before | Treatment | After |
| --- | ---: | --- | ---: |
| Duplicate book/member IDs | 0 | Keep unique IDs | 0 |
| Duplicate loan business ID (extra row) | 1 | Keep earliest raw row R001; quarantine R025 | 0 |
| Missing required loan member ID | 1 | Quarantine R027; do not guess patron | 0 |
| Book category variants | 4 | Trim, lowercase; tech → technology; fict ion → fiction | 0 |
| Member type variants | 2 | Trim/lowercase; studnt → student | 0 |
| Publication year stored as string | 1 | Convert to integer | 0 |
| Member joined_at stored as string | 8 | Convert to BSON Date | 0 |
| Valid loan borrowing/due/return date strings | 64 across 24 accepted rows | Convert to BSON Date; preserve 8 explicit null returns | 0 strings in clean loans |
| Invalid due date earlier than borrowing | 1 | Quarantine R026 | 0 |
| Broken non-missing book reference | 1 | Quarantine R028 | 0 |
| Other invalid publication year ranges | 0 | Validate range 1900–2026 | 0 |

Raw loans include 28 rows, of which 24 are accepted and four are quarantined. The number of clean loan documents is not artificially increased by filling a missing member ID or correcting an unknown reference. Quarantine retains full records for traceability.

| Collection | Before | After |
| --- | ---: | ---: |
| Books | 12 | 12 |
| Members | 8 | 8 |
| Loans | 28 | 24 |
| Quarantined loans | 0 | 4 |

**Validation method:** `01_create_and_clean.js` performs normalization, deduplication and reference/date screening. `02_queries_and_validation.js` independently checks record counts, final data types, allowed category/member values, missing loan fields and relationships using `$lookup`. MongoDB's default unique _id index prevents duplicate clean identifiers. The expected clean totals and quarantine reasons are documented in the [results](../results/EXPECTED_RESULTS.md).

The reported counts were independently derived from the synthetic source; live MongoDB execution evidence is not included in this revision.
