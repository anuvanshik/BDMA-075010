# Assignment 2 — Food Delivery Review Analytics

**Anuvanshika Sugandh (075010)**  
BDMA — Two Business Problems Analysed with MongoDB

## Business context and objective

Customer reviews provide a way to identify restaurants requiring service improvement and to examine the types of complaints customers report across a food delivery platform. This assignment investigates two distinct management decisions using MongoDB aggregation pipelines.

| Dataset metric | Value |
| --- | ---: |
| Review records | 127,500 |
| Restaurant IDs | 306 |
| Unique customer IDs | 50,216 |
| Negative reviews (ratings 1–2) | 12,789 |
| Platform negative-review rate | 10.03% |

The analysis covers review timestamps from 1 January 2025 to 1 April 2026 (UTC). One record represents a review associated with an order, restaurant and customer. The original JSON Lines file is the basis for the independent verification; a [CSV file](reviews_raw.csv) is included in the repository. The original dataset URL, licence and authenticity are unconfirmed. These limitations are recorded in the [data dictionary](docs/DATA_DICTIONARY.md). The review dataset is distinct from the synthetic library dataset in Assignment 1.

## Business problem 1: Restaurant quality management

**Question:** Which restaurants should the partner quality manager prioritize for improvement based on their negative-review rates?

The rate is defined as reviews rated 1–2 divided by all reviews for a restaurant. Restaurants with at least 100 reviews qualify for the ranking; all 306 restaurants meet the threshold.

| Restaurant | Total reviews | Negative reviews | Rate |
| --- | ---: | ---: | ---: |
| REST-1205 | 191 | 32 | 16.75% |
| REST-1095 | 171 | 25 | 14.62% |
| REST-1060 | 234 | 34 | 14.53% |
| REST-1015 | 359 | 52 | 14.48% |
| REST-1281 | 211 | 30 | 14.22% |

The selected restaurants collectively have a 14.84% negative-review rate (173/1,166), above the platform benchmark of 10.03%. An audit of service quality, considering both dissatisfaction rate and complaint volume, is recommended.

[Restaurant priority aggregation](queries/01_restaurant_priority.json)

## Business problem 2: Customer experience management

**Question:** Which reported complaint categories should the platform prioritize to improve customer experience?

Written negative reviews are grouped into complaint categories. Shares use 10,179 written negative reviews as the denominator; the remaining 2,610 negative reviews lack comments.

| Complaint category | Reviews | Share |
| --- | ---: | ---: |
| Delivery and temperature | 4,069 | 39.97% |
| Quality and value | 3,115 | 30.60% |
| Order completeness | 2,995 | 29.42% |

Investigating delivery timing and temperature control is the primary recommendation, followed by quality and packing processes. The comments do not establish root causes or causal effects.

[Complaint aggregation](queries/02_platform_complaints.json)

## Data validation and reproducibility

Source-level checks reconcile 127,500 rating records and 12,789 negative reviews. Missing comments are retained for the overall dissatisfaction rate and excluded only from written-complaint shares. The independent verification was performed on the original JSONL; the uploaded CSV has not been independently reconciled.

The original file is imported into a MongoDB collection named `reviews_raw` in the selected database. The JSON pipelines can be executed through Compass Aggregations; the consolidated read-only script performs validation and both analyses.

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all.js
```

The URI selects the intended database, and credentials remain outside the repository. Independent source-file results are available; a captured live MongoDB execution log is not included in the current revision.

| Artefact | Purpose |
| --- | --- |
| [Analysis report](docs/ANALYSIS_REPORT.md) | Detailed methods, findings, recommendations and limitations |
| [Data dictionary](docs/DATA_DICTIONARY.md) | Provenance, fields, relationships and quality checks |
| [MongoDB script](scripts/run_all.js) | Read-only validation and business analyses |
| [Aggregation pipelines](queries/) | Individual Compass-ready JSON queries |
| [Independent verification](scripts/check_source.py) | Reference calculations from original JSONL |
| [Results](results/) | Source-derived outputs and reconciliation |

**AI disclosure:** AI assistance was used for query development, verification and documentation.
