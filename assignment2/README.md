# Assignment 2 — Food delivery review analytics

**Student:** Anuvanshika Sugandh (075010)  
**Course:** BDMA / Database Management Systems  
**Assessment:** Individual, 15 marks

## Purpose

Customer reviews can help a food delivery platform decide which restaurant partners need attention and which reported operational problems to address first. This assignment uses MongoDB to investigate two distinct management decisions.

| Measure | Value |
| --- | ---: |
| Reviews | 127,500 |
| Restaurant IDs | 306 |
| Unique customer IDs | 50,216 |
| Negative reviews (1–2 stars) | 12,789 |
| Platform negative-review rate | 10.03% |

The period is January 2025–April 2026 (UTC). The source is the student-provided `reviews.jsonl`, reported to have been downloaded from Kaggle. The exact dataset page, licence and whether records are real or synthetic are unconfirmed. See [data dictionary and provenance](docs/DATA_DICTIONARY.md). Keep the dataset locally and confirm it differs from Assignment 1; it is not published here.

## Business questions

1. **Restaurant quality management:** Which restaurants should the partner quality manager prioritize based on the percentage of negative reviews?
2. **Platform customer experience:** Which reported complaint categories should operations management prioritize across the platform?

The [analysis report](docs/ANALYSIS_REPORT.md) explains the metrics, logic, findings and recommendations. [Source-file results](results/SOURCE_RESULTS.md) provide independently calculated numerical checks.

## Repository contents

| File | Purpose |
| --- | --- |
| [Analysis report](docs/ANALYSIS_REPORT.md) | Business questions, methods and managerial interpretation |
| [Data dictionary](docs/DATA_DICTIONARY.md) | Provenance, field types, relationships and quality checks |
| [MongoDB script](scripts/run_all.js) | Read-only validation and both analyses |
| [Compass pipelines](queries/) | Runnable JSON arrays for each query and supporting chart |
| [Independent source checker](scripts/check_source.py) | Recalculate results from original JSONL using Python 3 |
| [Results](results/) | Source-file results, expected CSVs and execution instructions |

## Run the assignment

1. In MongoDB Compass, select your own database or create one called `food_delivery_assignment2`.
2. Use collection `reviews_raw`; import local `reviews.jsonl` with Add Data → Import JSON or CSV. The file is JSON Lines, with one document per line, not a JSON array.
3. Confirm the document count is 127,500 before analysing. If already imported, do not import a second copy.
4. Open Aggregations, switch to text mode, paste one JSON pipeline at a time, and run it. The two primary queries are [restaurant priority](queries/01_restaurant_priority.json) and [platform complaints](queries/02_platform_complaints.json). Run the benchmark and rating distribution for validation.
5. To run all queries together in mongosh, select the correct database/collection and execute the script:

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all.js
```

Set `MONGODB_URI` locally with the target database in the URI path before any query options (do not commit it), or use the connected Compass shell. If your collection is named differently, edit the collection name near the start of the script. Save actual output following [execution evidence instructions](results/README.md).

## Visualization (optional)

An Atlas Charts dashboard can use the restaurant negative-rate ranking and full-platform written complaint categories; the latter excludes missing comments. Two charts are sufficient to communicate the core findings. See [dashboard suggestions](docs/ANALYSIS_REPORT.md#optional-visualization). The assignment guidelines require runnable queries and verified results, not screenshots specifically. Actual execution output is still necessary; screenshots are optional supporting evidence.

## Submission status

Source-file calculations have been verified independently. MongoDB queries are prepared, but no live Compass or Atlas execution output has been captured in this repository. Confirm source URL/licence, distinguish Assignment 1, execute the queries, reconcile the outputs and retain evidence before submission.

AI assistance was used to develop queries, review calculations and draft documentation. The student is responsible for checking outputs and explaining the analysis.
