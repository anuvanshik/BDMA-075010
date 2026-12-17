# Execution and reconciliation

The submission needs runnable MongoDB queries **and their actual outputs**. The CSV files and source results here are independently checked expectations from the JSONL; they do not claim MongoDB execution.

## 1. Verify the source locally

From the repository root, with the original file saved locally:

```bash
python assignment2/scripts/check_source.py /path/to/reviews.jsonl
```

This script uses only Python's standard library. Verify the reported checksum against the data dictionary.

## 2. Run against MongoDB

Import the JSONL into `reviews_raw` in the correct database, then use Compass Aggregations or run the read-only script from the repository root:

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all.js > assignment2/results/execution_output.txt
```

The URI must select the target database (for example, the path is `/food_delivery_assignment2` before any query options). On Windows PowerShell use your local connection variable instead (e.g. `$env:MONGODB_URI`). Never paste a password into repository files. Review the output before committing: remove connection credentials or personal information if any are present.

## 3. Confirm the counts

- Total documents and rating counts: 127,500.
- Negative rating count and category counts including no comment: 12,789.
- Written negative comments: 10,179.
- Five restaurant rows match the expected CSV.
- Script reconciliation reports `counts_match: true`.

If anything differs, check database/collection, filters, imported rating types, and duplicate imports; do not overwrite expected numbers to force agreement.

Screenshots are optional supporting evidence, not a stated requirement in the Assignment 2 instructions. A genuine text output file or exported aggregation results is sufficient evidence to retain unless the professor specifically asks for screenshots. If you use an Atlas dashboard, save a screenshot or link as optional context.

**Current status:** live MongoDB execution output has not been provided. Do not submit an empty or fabricated log.
