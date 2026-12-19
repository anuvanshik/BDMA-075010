# Anuvanshika Sugandh (075010): Customer Dissatisfaction and Service Improvement

**Source collection:** `reviews_raw` (127,500 reviews) | **Tools:** MongoDB Compass (aggregation) and Atlas Charts

## 1. Problem statement

Which restaurants experience the highest customer dissatisfaction, what are their major complaints, and how can management prioritise improvements?

## 2. Data and method

| Item | Details |
|---|---|
| Data | 127,500 reviews across 306 restaurants, 1 Jan 2025 to 1 Apr 2026 (UTC) |
| Fields used | `rating`, `restaurant_id`, `comment` (also `order_id`, `customer_id`, `created_at` in the collection) |
| Dissatisfied / negative | rating 1 or 2 |
| Neutral | rating 3 |
| Satisfied / positive | rating 4 or 5 |
| Ranking rule | Dissatisfaction rate = negative reviews / that restaurant's own total reviews x 100. Only restaurants with at least 100 reviews are ranked, so a rate is not based on a handful of reviews |
| Complaint categories | Negative reviews (1 or 2 stars) that have a written comment are sorted into three categories by their comment text: Order Completeness, Delivery & Temperature, Quality & Value |

### How each pipeline works (full code in `queries/chart_pipelines.md`)

1. **Overall Customer Satisfaction:** `$addFields` adds a label ("5 Star") and a satisfaction category with `$switch`; the chart counts documents per label.
2. **Top 5 restaurants:** `$group` by `restaurant_id` (total and negative reviews), `$match` total >= 100, `$project` the rate in percent, `$sort` descending (restaurant ID breaks ties), `$limit` 5. The `$match` comes after `$group` because the review count only exists after grouping.
3. **Major complaints:** `$match` the five priority restaurants, rating 1 or 2 and a non-empty text comment; `$project` the category with `$switch`; `$group` and count.
4. **Restaurant-wise complaints:** same filter and categories, grouped by restaurant and category.

## 3. Results

| Measure | Value |
|---|---|
| Total reviews | 127,500 |
| Average rating | 4.20 |
| Restaurants reviewed | 306 |
| Positive reviews (4-5 stars) | 101,966 (79.97%) |
| Neutral reviews (3 stars) | 12,745 |
| Negative reviews (1-2 stars) | 12,789 (dissatisfaction rate 10.03%) |

| Rating | 5 Star | 4 Star | 3 Star | 2 Star | 1 Star |
|---|---|---|---|---|---|
| Reviews | 70,063 | 31,903 | 12,745 | 6,496 | 6,293 |

**Priority restaurants (highest dissatisfaction rate, at least 100 reviews):**

| Restaurant | Dissatisfaction rate | Written complaints |
|---|---|---|
| REST-1205 | 16.75% | 25 |
| REST-1095 | 14.62% | 19 |
| REST-1060 | 14.53% | 26 |
| REST-1015 | 14.48% | 42 |
| REST-1281 | 14.22% | 25 |
| **Top five together** | **173 negative of 1,166 reviews = 14.84%** | **137** |

**Complaint categories at the five restaurants (137 written complaints):** Order Completeness 50 (36.50%), Delivery & Temperature 44 (32.12%), Quality & Value 43 (31.39%).

## 4. Verification

- 70,063 + 31,903 = 101,966 positive; 6,496 + 6,293 = 12,789 negative; plus 12,745 neutral = 127,500 total.
- Restaurant complaint totals 42 + 26 + 25 + 25 + 19 = 137 = 50 + 44 + 43 (category totals).
- 173 negative reviews at the five restaurants = 137 with a written comment + 36 without a comment. The share is 173 / 1,166 = 14.84%.

## 5. Dashboard

![Reviews dashboard](dashboard/dashboard_reviews.png)

Six number cards (Total Customer Reviews, Average Customer Rating, Restaurants Reviewed, Positive Review Rate, Negative Reviews, Customer Dissatisfaction Rate) and four charts:

| Chart | Type | What it shows |
|---|---|---|
| Overall Customer Satisfaction | Stacked column | Number of reviews per star rating, coloured by satisfaction category |
| Top 5 Restaurants Requiring Quality Improvement | Horizontal bar | Dissatisfaction rate of the five highest restaurants |
| Major Complaints at Priority Restaurants | Donut | Share of the three complaint categories |
| Restaurant-wise Complaint Analysis | Stacked horizontal bar | Complaint categories for each of the five restaurants |

## 6. Interpretation

**Finding:** About 80% of reviews are positive and 10% are negative. The five priority restaurants have a negative rate of 14.84%, higher than the platform's 10.03%. Order completeness (missing items or utensils) is the largest complaint category, and REST-1015 has the most written complaints (42).

**Recommendation:** Audit the five partners first, using both the dissatisfaction rate and the number of complaints. Start with order completeness (packing checks), then look at delivery delays and food quality or portion consistency. Track the negative-review rate and category counts after the changes.

**Limitations:**
- Complaints show reported experiences, not proven causes.
- 36 of the 173 negative reviews at the priority restaurants have no comment, so they cannot be categorised.
- Only the five priority restaurants were analysed for complaints.

### Compilation note (added when the group files were put together; please check)

Each restaurant has about 417 reviews on average (127,500 / 306). Even if every restaurant had the same true dissatisfaction rate of 10%, the observed rates would still vary by roughly 1.5 percentage points, and the top of a 306-restaurant ranking would reach about 14% by chance. REST-1205 (16.75%) stands out most; the other four are closer to what chance could produce. The list is therefore best read as "restaurants to audit first", not as proven worst performers (rough estimate, no formal test). Also, all 137 written complaints matched one of three exact sentences, which suggests the comments are templated; the category split reflects those three sentences rather than free-text variety.

## 7. Files

| Folder | Contents |
|---|---|
| `queries/` | Atlas Charts pipelines, the six Compass pipelines (`compass_pipelines.md`), `run_all.js` |
| `output/` | Screenshots of the collection, the summary and the charts (index in `output/README.md`) |
| `dashboard/` | Dashboard screenshot |
| `documentation/` | One-pager (PDF) and the Word file with the chart pipelines |
