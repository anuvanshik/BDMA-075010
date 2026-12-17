# Business analysis report

**Anuvanshika Sugandh — 075010**

Both questions cover all reviews recorded between 1 January 2025 and 1 April 2026 UTC. The analysis concerns reported experiences in the dataset, not every order completed by the platform.

## Problem 1: Restaurant partner quality

**Business question:** Which restaurants should the partner quality manager prioritize for improvement based on negative-review rates?

**Decision:** Select restaurants for quality audits rather than ranking merely by complaint volume. The relevant population is all reviews grouped by restaurant. Ratings 1–2 are treated as negative; ratings 3–5 remain in the denominator.

**Metric:** negative-review rate = negative reviews / total restaurant reviews × 100. A screening rule of at least 100 reviews reduces very small denominators; all 306 restaurants qualify. It is a managerial threshold, not a statistically validated cutoff.

### MongoDB method

[Run the restaurant pipeline](../queries/01_restaurant_priority.json).

1. `$group` by restaurant ID, counting all rows and conditional counts of ratings 1–2.
2. `$match` to keep restaurants with at least 100 reviews.
3. `$set` to calculate the raw percentage.
4. `$sort` by percentage descending (then ID), `$limit` to five.
5. `$project` to display restaurant, total, negative count and percentage rounded to two decimal places.

Grouping comes before the minimum-volume filter and percentage calculation because both require restaurant totals; the ranking uses unrounded values.

| Restaurant | Total reviews | Negative reviews | Rate |
| --- | ---: | ---: | ---: |
| REST-1205 | 191 | 32 | 16.75% |
| REST-1095 | 171 | 25 | 14.62% |
| REST-1060 | 234 | 34 | 14.53% |
| REST-1015 | 359 | 52 | 14.48% |
| REST-1281 | 211 | 30 | 14.22% |

**Interpretation:** The five restaurants record 173 negative reviews out of 1,166 (14.84%), 4.81 percentage points above the platform benchmark of 10.03%. REST-1205 leads by rate, whereas REST-1015 has the highest negative count among the selected restaurants (52). Using both indicators balances frequency and impact.

**Recommendation:** Investigate quality and fulfillment processes at the five restaurants, prioritizing high rate and high volume. Monitor negative-review rates in comparable future periods against the platform baseline; no improvement is claimed yet.

## Problem 2: Platform-wide complaint management

**Business question:** Which complaint categories should customer experience and operations management prioritize across the food delivery platform?

**Decision:** Direct operational investigation to the most frequently reported problems. The population is all 12,789 reviews rated 1–2, regardless of restaurant. Among those, 10,179 contain comments.

**Metric:** complaint category share = negative written reviews in a category / all written negative reviews × 100. Reviews without comments are counted separately; they are not part of the share denominator.

### MongoDB method

[Run the complaint pipeline](../queries/02_platform_complaints.json).

1. `$match` ratings 1–2, so positive feedback is not treated as a complaint.
2. `$group` exact comment values and count the records.
3. `$project` with `$switch`, mapping comments to three categories; missing/blank comments have a separate category and unknown comments fall into Other written feedback.
4. `$group` again by category to sum counts, `$project` the labels and `$sort` by count.
5. The analysis script computes percentages over the written rows only.

| Comment category | Count | Share of written negative reviews |
| --- | ---: | ---: |
| Delivery and temperature | 4,069 | 39.97% |
| Quality and value | 3,115 | 30.60% |
| Order completeness | 2,995 | 29.42% |
| No comment | 2,610 | Not applicable |

**Interpretation:** Approximately four out of ten written negative reviews report late or cold food. Quality/value and incomplete orders account for substantial shares too. This does not establish which party caused the issue.

**Recommendation:** Review preparation-to-dispatch handoffs, delivery timing and temperature control first. Then investigate food quality against price and use packing checks for missing items. Monitor complaint category counts per 100 reviews in comparable future periods.

## Verification and limitations

The [source results](../results/SOURCE_RESULTS.md) independently reconcile all 127,500 ratings and all 12,789 negative reviews. The MongoDB output still needs to be captured and compared; the source numbers in the tables are not execution screenshots.

Reviews are not all orders or unique customers. Comment text is repetitive, and 2,610 negative reviews lack comments. The file cannot identify causal relationships or prove that a recommendation will work. Source authenticity and redistribution permission remain to be confirmed.

## Optional visualization

Use a horizontal bar chart of the five restaurant IDs against negative-review percentage, and a bar or donut chart showing count of written negative reviews by complaint category. In Atlas Charts use an unfiltered full-platform [complaint chart pipeline](../queries/02_written_complaints_chart.json); do not filter to the five restaurants. A headline rate of 10.03% provides context. Charts support the findings but do not replace runnable queries and verification evidence.
