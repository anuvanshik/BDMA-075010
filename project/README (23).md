# Queries

Run these in mongosh (inside MongoDB Compass or a terminal) against the `FoodDelivery` database, in this order. Collection names are case-sensitive and must be kept as they are (`Orders`, `Couriers`, `Restaurants`, `Reviews`, `Customers`, `Restaurants Menu`).

| Order | File | Purpose | Creates |
|---|---|---|---|
| 1 | `01_import_and_inspect.js` | Count and sample every collection, find the period, list order statuses | nothing |
| 2 | `02_quality_checks.js` | Missing values, impossible values, orphans, duplicates, consistency between collections | nothing |
| 3 | `03_problem1_courier_delivery.js` | Problem 1: delivery time and late rate by vehicle type, city and courier. Change `THRESHOLD_MINS` to 35 for the sensitivity check | nothing |
| 4 | `04_problem2_restaurant_rating_revenue.js` | Problem 2: rating vs revenue, quartiles, correlation, stored-rating check | `RestaurantSummary` |
| 5 | `05_dashboard_collections.js` | Small result collections that the dashboard charts read | `LateByVehicle`, `LateByCity`, `DeliveryTimeBands`, `LateByCityVehicle`, `RatingQuartiles` |

Notes:
- Each statement can be run on its own. In Compass, paste one statement at a time, because pasting several makes the shell show only the last output.
- Expected numbers (use them to check your own run): 316,200 orders (291,042 delivered, 25,158 cancelled); 16.82% late at 40 minutes (48,940 orders); 306 restaurants; correlation r about -0.05.
- Files 04 and 05 write new collections with `$out`. They never change the six source collections.

## Problem 3 (orders and cancellations)

`06_problem3_orders_cancellation.js` holds queries A to H for the eight Orders charts, with checks against 316,200 orders and the 7.96% cancellation rate, and one extra query (F) that gives the cancellation **rate** per platform. Run it after `01_import_and_inspect.js`.
