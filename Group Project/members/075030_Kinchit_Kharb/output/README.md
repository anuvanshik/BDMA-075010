# Output (screenshots of query results)

Every number in the report comes from one of these screenshots. Each was taken in MongoDB Compass (mongosh) after running the query named in the last column. Some outputs are long, so they are split into parts.

| ID | File | What it shows | Query file |
|---|---|---|---|
| S01 | `01_collection_counts_reviews_restaurants_couriers.png` | Document counts and a sample document for Reviews, Restaurants, Couriers | `01_import_and_inspect.js` |
| S02 | `02_sample_couriers_orders.png` | Sample Courier and Order documents (Orders count 316,200) | `01_import_and_inspect.js` |
| S03 | `03_sample_orders_items_customers_menu.png` | Order items, Customers (59,160) and Restaurants Menu (7,344) samples | `01_import_and_inspect.js` |
| S04 | `04_quality_status_dates_missing_values.png` | Order status counts, date type and period, missing values, time-order check | `01_...js`, `02_quality_checks.js` |
| S05 | `05_quality_orphan_rating_subtotal.png` | Rating range, orphan orders, multiple reviews, subtotal vs items | `02_quality_checks.js` |
| S06 | `06_delivery_time_stats_and_buckets.png` | Delivery time min 10, max 45, mean 27.53, and 10-minute bands | `03_problem1_courier_delivery.js` |
| S07 | `07_reviews_by_order_status_restaurant_match.png` | All 127,500 reviews are on delivered orders; restaurant mismatch is empty | `02_quality_checks.js` |
| S08 | `08_p1_late_rate_by_vehicle_type.png` | Late rate by vehicle type (reconciles to 291,042 / 48,940) | `03_problem1_courier_delivery.js` (1A) |
| S09 | `09_p1_top_late_couriers_part1.png` | Couriers with the highest late rate, part 1 | `03_...js` (1C) |
| S10 | `10_p1_top_late_couriers_part2.png` | Couriers with the highest late rate, part 2 | `03_...js` (1C) |
| S11 | `11_p1_late_rate_by_city_part1.png` | Late rate by city, part 1 | `03_...js` (1B) |
| S12 | `12_p1_late_rate_by_city_part2.png` | Late rate by city, part 2 | `03_...js` (1B) |
| S13 | `13_p1_lowest_late_couriers_part1.png` | Couriers with the lowest late rate, part 1 | `03_...js` (1C, sort ascending) |
| S14 | `14_p1_lowest_late_couriers_part2_and_courier_count.png` | Lowest late rate part 2, and 2,040 couriers / 1,933 with 100+ orders / 291,042 orders | `03_...js` (1C, 1D) |
| S15 | `15_p2_top10_rated_restaurants_part1.png` | Highest rated restaurants, part 1 | `04_problem2_...js` |
| S16 | `16_p2_top10_rated_restaurants_part2.png` | Highest rated restaurants, part 2 | `04_problem2_...js` |
| S17 | `17_p2_top10_rated_restaurants_part3.png` | Highest rated restaurants, part 3 | `04_problem2_...js` |
| S18 | `18_p2_first_bucket_attempt_all_in_one_band.png` | First attempt with fixed rating bands: 305 of 306 restaurants fell in one band, so it was replaced by quartiles | `04_problem2_...js` (earlier version) |
| S19 | `19_p2_summary_reconciliation_and_quartiles_part1.png` | RestaurantSummary reconciles (306 / 291,042 / 127,500); rating quartiles part 1 | `04_problem2_...js` |
| S20 | `20_p2_quartiles_part2_correlation_query.png` | Rating quartiles part 2 and the correlation query | `04_problem2_...js` |
| S21 | `21_p2_correlation_result_and_stored_rating_check.png` | Correlation r = -0.052; stored rating vs computed rating differences | `04_problem2_...js` |
| S22 | `22_p2_lowest_rated_restaurants_part1.png` | Lowest rated restaurants, part 1 | `04_problem2_...js` |
| S23 | `23_p2_lowest_rated_restaurants_part2.png` | Lowest rated restaurants, part 2 | `04_problem2_...js` |
| S24 | `24_p2_lowest_rated_restaurants_part3.png` | Lowest rated restaurants, part 3 | `04_problem2_...js` |

The dashboard screenshot is in `../dashboard/dashboard_fooddelivery.png`.

## Dashboard charts (individual screenshots)

`dashboard_charts.pdf` holds each dashboard chart as one page, cut from the full dashboard screenshot.

| File | Chart |
|---|---|
| `chart1_late_rate_by_vehicle_type_column.png` | Late Delivery Rate By Vehicle Type (%) |
| `chart2_delivered_orders_by_delivery_time_column.png` | Delivered orders by delivery time |
| `chart3_late_rate_by_city_column.png` | Late Delivery Rate By City (%) |
| `chart4_avg_revenue_by_rating_quartile_bar.png` | Average Revenue by Rating Quartile |
| `chart5_share_of_orders_by_delivery_time_donut.png` | Share of Delivered Orders By Delivery Time |
| `chart6_restaurant_rating_vs_revenue_scatter.png` | Restaurant Rating Vs Revenue |
| `chart7_late_rate_by_city_and_vehicle_heatmap.png` | Late Delivery Rate by City and Vehicle (%) |

## Problem 3: Orders dashboard charts (`orders_charts.pdf`)

| File | Chart |
|---|---|
| `01_order_status_distribution.png` | Delivered vs cancelled (donut) |
| `02_monthly_order_volume.png` | Orders per month, Jan 2025 to Mar 2026 (line) |
| `03_peak_order_placement_hours.png` | Orders per hour of the day (column) |
| `04_average_order_acceptance_time.png` | Number card: 4.5 minutes |
| `05_average_delivery_lifecycle_time.png` | Minutes per delivery stage (bar) |
| `06_cancelled_orders_by_platform.png` | Share of cancelled orders by platform (donut) |
| `07_hour_wise_cancellation_rate.png` | Cancellation rate by hour (line) |
| `08_weekly_cancellation_heatmap.png` | Cancellation rate by day and hour (heatmap) |

The original draft of this problem is `../documentation/075030_Orders_Original_Draft.pdf`.

> **Note:** to keep the repository under GitHub's 100-files-per-upload limit, images are bundled into three PDFs, one page per image in the table order: `compass_screenshots.pdf` (S1 to S24), `dashboard_charts.pdf` (charts 1 to 7), `orders_charts.pdf` (charts 01 to 08). The `.png` names in the tables are the page titles.
