# Results and verification

The results folder contains reference outputs for the campus library assignment. Counts and findings were independently calculated from the synthetic source records.

| Evidence | Description |
| --- | --- |
| [Expected results](EXPECTED_RESULTS.md) | Cleaning reconciliation, query tables and interpretations |
| [Source-check output](source_check_output.txt) | Captured output of the independent Python verification |
| [Cleaning report](../docs/DATA_QUALITY.md) | Before/after counts and treatment of anomalies |
| [MongoDB scripts](../scripts/) | Reproducible setup, cleaning and query commands |

The source evaluation confirms 12 titles, eight members, 28 raw loan records, 24 valid loans and four quarantined rows. The reference queries identify eight open loans, 16 returned loans and six overdue loans.

**Execution evidence:** Live MongoDB console output is not included in the current revision. The reference outputs are not represented as MongoDB execution records.
