# Dataset and data quality

## Source details

- File: `reviews.jsonl` (student-supplied; reported Kaggle source).
- Dataset URL, licence/permission, original author and real/synthetic status: **not yet confirmed**.
- File size: 25,153,438 bytes; 127,500 JSON Lines records.
- SHA-256: `716c2535d1057591c1bca954935bf7162216eed0b6c6dc1edae51555c75b5a0b`.
- Earliest recorded timestamp: 2025-01-01T11:27:51Z. Latest: 2026-04-01T12:15:32Z. These are observed record dates, not a documented extraction date.
- Unit of observation: one customer review linked to an order, restaurant and customer.

Do not redistribute the file unless its source licence permits it. The file is excluded from the public repository. Check the original dataset page and ensure Assignment 1 used a different dataset before submission.

## Fields

| Field | Source type | Meaning / use | Missing |
| --- | --- | --- | ---: |
| `_id` | String | Unique review ID | 0 |
| `order_id` | String | Order reference (unique within this file) | 0 |
| `restaurant_id` | String | Restaurant reference, used to group reviews | 0 |
| `customer_id` | String | Customer reference; some customers have multiple reviews | 0 |
| `rating` | Integer | Star rating, from 1 to 5 | 0 |
| `created_at` | String | ISO-8601 UTC review timestamp | 0 |
| `comment` | String, optional | Written feedback; absent does not mean satisfied | 37,837 |

The identifiers can logically link reviews to orders, restaurants and customers; only the reviews file was used. Foreign-key matches across separate collections have not been checked. Import the source values as-is so the queries can reproduce the independent results. Date strings are sufficient because both questions cover the full observed period.

## Quality checklist

| Check | Result |
| --- | --- |
| Records / unique review IDs | 127,500 / 127,500 |
| Unique order IDs | 127,500 |
| Unique restaurant IDs | 306 |
| Unique customer IDs | 50,216 |
| Invalid rating values or types | 0 |
| Missing/null required fields | 0 |
| Missing comments | 37,837 |
| Non-missing comment texts | 89,663; nine distinct phrases |
| Dates | 127,500 ISO-formatted strings |

No cleaning transformation was required for these two questions. Do not fill in missing comments or discard those reviews: they are included in denominator counts for restaurant dissatisfaction, and the complaint shares explicitly exclude unwritten feedback. The limited vocabulary suggests possible generated/template-based feedback; its authenticity remains unverified.

See the [source verification](../results/SOURCE_RESULTS.md) and [checker](../scripts/check_source.py).
