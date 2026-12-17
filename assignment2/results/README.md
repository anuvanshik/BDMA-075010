# Results and reconciliation

The result tables and CSV files in this directory contain source-derived calculations obtained by independently processing the original review JSONL file.

| Reconciliation metric | Reference total |
| --- | ---: |
| Review records | 127,500 |
| Reviews rated 1–2 | 12,789 |
| Written negative reviews | 10,179 |
| Negative reviews without comment | 2,610 |

The independent source check is reproduced by the Python standard-library script:

```bash
python assignment2/scripts/check_source.py /path/to/reviews.jsonl
```

The read-only MongoDB script contains the validation and both analysis queries:

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all.js
```

[Source results](SOURCE_RESULTS.md) · [Restaurant results](expected_restaurant_priority.csv) · [Complaint results](expected_platform_complaints.csv)

The reference counts are not presented as a live MongoDB execution log.
