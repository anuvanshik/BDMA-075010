# Independently checked source results

These figures were calculated by reading the supplied JSONL file outside MongoDB. They are **reference values for reconciliation**, not a captured MongoDB execution output.

## Dataset profile

| Metric | Value |
| --- | ---: |
| Documents | 127,500 |
| Unique review IDs | 127,500 |
| Unique order IDs | 127,500 |
| Unique restaurant IDs | 306 |
| Unique customer IDs | 50,216 |
| Missing comments | 37,837 |
| Invalid rating values/types | 0 |

## Rating distribution

| Stars | Reviews |
| ---: | ---: |
| 1 | 6,293 |
| 2 | 6,496 |
| 3 | 12,745 |
| 4 | 31,903 |
| 5 | 70,063 |
| **Total** | **127,500** |

Negative count: 6,293 + 6,496 = 12,789.  
Platform negative-review percentage: 12,789 / 127,500 × 100 = 10.03%.

## Problem results

- [Restaurant priority CSV](expected_restaurant_priority.csv): the highest rates are 16.75%, 14.62%, 14.53%, 14.48% and 14.22%, using the 100-review threshold.
- [Platform complaints CSV](expected_platform_complaints.csv): written negative comments total 10,179 (= 4,069 + 3,115 + 2,995). The remaining 2,610 negative reviews have no comment.
- Total negative reconciliation: 10,179 + 2,610 = 12,789.

The [actual independent check output](source_check_output.txt) records the completed local source check. The independent Python checker can reproduce these numbers from the local source file. See [execution instructions](README.md) for the required live MongoDB confirmation.
