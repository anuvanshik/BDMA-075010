# Execution and reconciliation

## 1. Verify the source locally

From the repository root, with the original file saved locally:

```bash
python assignment2/scripts/check_source.py /path/to/reviews.jsonl
```

This script uses only Python's standard library.

## 2. Run against MongoDB

Import the JSONL into `reviews_raw` in the correct database, then use Compass Aggregations or run the read-only script from the repository root:

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all.js > assignment2/results/execution_output.txt
```


## 3. Confirm the counts

- Total documents and rating counts: 127,500.
- Negative rating count and category counts including no comment: 12,789.
- Written negative comments: 10,179.
- Five restaurant rows match the expected CSV.
- Script reconciliation reports `counts_match: true`.

