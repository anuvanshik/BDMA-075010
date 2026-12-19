# Food delivery group project — review and menu pipelines

These files reproduce the analytical results of the supplied dashboards. They are read-only. They are reconstructed from the original JSONL data and the screenshots, not exported from a live Atlas session. Use the actual source collection if named differently.

## Compass
Open the collection → Aggregations → Text View. Paste the entire array from ONE numbered JSON file. Click Run; save the pipeline and take a screenshot of the results. Repeat by number. Do not paste the JavaScript wrapper into the Aggregations tab. Alternatively, in the Compass mongosh select the correct database, then paste the corresponding run_all.js script. Do not import data again.

## Atlas Charts
Use the existing dashboard. Edit each chart and inspect its Query bar; copy existing query and use the top-right ellipsis → View Aggregation Pipeline to record its actual backing pipeline. To reproduce charts on the raw source, paste the relevant numbered JSON array into the Query bar, Apply, then configure the encodings below. Avoid replacing original charts until checking results (duplicate or make a temporary chart if necessary). The query results already contain aggregated values, so use SUM or MAX, not COUNT of result rows. Percentages are already 0–100; show a % suffix rather than multiplying by 100 again.

### Reviews (reviews_raw)
| Query | Chart / evidence | Encoding and expected result |
|---|---|---|
| 01_summary | Six number cards | MAX of total_reviews 127500, average_rating 4.20, restaurants_reviewed 306, positive_rate 79.97, negative_reviews 12789, dissatisfaction_rate 10.03 |
| 02_rating_distribution | Column chart | X rating_label (5 to 1), Y SUM review_count, series satisfaction_category. 70063, 31903, 12745, 6496, 6293 |
| 03_priority_restaurants | Horizontal bar | Y restaurant, X SUM dissatisfaction_rate, sort descending. REST-1205 16.75, REST-1095 14.62, REST-1060 14.53, REST-1015 14.48, REST-1281 14.22 |
| 04_priority_complaints | Donut | Label complaint; arc SUM complaint_count: 50 order completeness, 44 delivery & temperature, 43 quality & value |
| 05_restaurant_complaints | Stacked horizontal bar | Y restaurant, X SUM complaint_count, series complaint; sort by total descending. REST-1015 42, REST-1060 26, REST-1205 25, REST-1281 25, REST-1095 19 |
| 06_reconciliation | Compass evidence only | 1166 total reviews, 173 negative, 137 written negative, 36 without comment; 14.84% negative |

Ranking uses at least 100 reviews per restaurant, negative = 1–2 stars. Positive = 4–5, neutral = 3. The complaints are from the five priority restaurants only. If rerunning on a different snapshot, update the five IDs in queries 04–06 from query 03. Missing comments are not classified; other written text is counted as Other written feedback.

### Menu (menu_raw)
| Query | Chart / evidence | Encoding and expected result |
|---|---|---|
| 01_summary | Six number cards | MAX of total_items 7344, restaurants 306, available_items 6890, unavailable_items 454, availability_rate 93.82, affected_rate 81.70 |
| 02_gap_distribution | Column chart | X unavailable_items, Y SUM restaurant_count, sort by X ascending; 0–5 gaps: 56, 111, 91, 34, 11, 3 |
| 03_category_analysis | Column chart | X category, Y SUM total_items. main 3585, starter 1542, drink 1115, dessert 1102. Additional fields show unavailable counts and rates; drinks highest rate 6.82% |
| 04_most_unavailable_items | Horizontal bar | Y item, X SUM unavailable_count, sort descending; Mozzarella Sticks 27 and Churros 25 lead |
| 05_priority_restaurants | Table | restaurant as group; MAX total_items, available_items, unavailable_items, unavailability_rate. REST-1206 21.74%; REST-1010 20.83%; REST-1303 19.23%; REST-1127 19.05%; REST-1172 16.67% |
| 06_priority_reconciliation | Compass evidence only | 118 total, 95 available, 23 unavailable; weighted unavailability rate 19.49% |

Do not sum the unavailability percentages in the table total row. Rates use each restaurant's total listings; 23/118 = 19.49% across the five. The category chart in the original dashboard displays total item counts, not availability rates.

## Evidence
For each member: screenshot source collection with document count and fields; one screenshot of each of the six numbered Compass results (include pipeline or separate code if necessary); capture the existing dashboard; capture the Atlas chart builder query/backing pipeline for each of the four chart types and one representative number card. Save the remaining number-card backing pipelines as text if the professor requires every chart. Retain the actual screenshots; expected numbers here are source-file checks, not proof of live execution.
