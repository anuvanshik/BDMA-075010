# Data Documentation: source, checks and preparation

Name: Kinchit Kharb | Roll No.: 075030

## 1. Source

| Item | Details |
|---|---|
| Dataset | Food Delivery NoSQL Database (MongoDB) |
| Source | https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb |
| Licence / permission | **[FILL IN from the Kaggle page, "License" box]** |
| Real or synthetic? | **[FILL IN from the Kaggle Description.]** The data shows signs of being synthetic (see section 4 below). |
| Period covered | Orders placed 2025-01-01 to 2026-03-31 (`placed_at` min/max, S04) |
| Different from Assignment 1 | Yes **[confirm]** |

## 2. Collections and record meaning

| Collection | Documents | One document is | Fields used |
|---|---|---|---|
| Orders | 316,200 | One order, with its items embedded as an array | `_id`, `status`, `placed_at`, `picked_up_at`, `delivered_at`, `subtotal`, `total`, `courier_id`, `restaurant_id`, `customer_id`, `items[]` |
| Couriers | 2,040 | One delivery partner | `_id`, `vehicle_type`, `city`, `rating`, `is_active` |
| Restaurants | 306 | One restaurant | `_id`, `name`, `city`, `average_rating` |
| Reviews | 127,500 | One review of one order | `_id`, `order_id`, `restaurant_id`, `rating` |
| Customers | 59,160 | One customer | not used in the two problems |
| Restaurants Menu | 7,344 | One menu item | not used in the two problems |

## 3. Relationships

- `Orders.courier_id` -> `Couriers._id`
- `Orders.restaurant_id` -> `Restaurants._id`
- `Orders.customer_id` -> `Customers._id`
- `Orders.items[].menu_item_id` -> `Restaurants Menu._id`
- `Reviews.order_id` -> `Orders._id`; `Reviews.restaurant_id` -> `Restaurants._id`

Order status values: `delivered` 291,042 and `cancelled` 25,158 (total 316,200).

## 4. Quality checks (queries in `../queries/02_quality_checks.js`)

| Check | Result | Screenshot |
|---|---|---|
| Delivered orders missing courier / pickup / delivery time | 0 | S04 |
| Delivered before pickup | 0 | S04 |
| Review rating outside 1-5 or null | 0 | S05 |
| Negative or null order total | 0 | S05 |
| Orders whose courier does not exist (orphans) | 0 | S05 |
| Orders with more than one review | 0 | S05 |
| Reviews on cancelled orders | 0 (all 127,500 are on delivered orders) | S07 |
| Review restaurant differs from order restaurant | 0 | S07 |
| Order `subtotal` differs from sum of item `line_total` | 0 | S05 |
| Date fields stored as strings | Yes, all 316,200 `placed_at` values | S04 |

**Cleaning applied:** no records were removed because every check found 0 issues (before = after = 316,200 orders). The only transformation is converting the ISO date strings with `$toDate` inside the queries; the stored data is unchanged.

**Observations about the data itself:**
- Delivery times (pickup to delivery) run from exactly 10 to 45 minutes with a mean of 27.53 and almost equal counts in each 10-minute band (S06). Real delivery times are normally not this flat.
- Average delivery time is 27.53 minutes for every vehicle type (S08).
- `Restaurants.average_rating` does not match ratings computed from `Reviews` (see Problem 2).

These point to synthetic data, so the results show the method rather than real operations.

## 5. Preparation steps, in order

1. Downloaded the six collections from the Kaggle dataset (link in section 1).
2. Created a database `FoodDelivery` on a MongoDB Atlas cluster and imported each file as a collection with MongoDB Compass (Add Data > Import JSON): `Couriers`, `Customers`, `Orders`, `Restaurants`, `Restaurants Menu`, `Reviews`.
3. Checked the counts and one sample document per collection (S01 to S03, `../queries/01_import_and_inspect.js`).
4. Ran the quality checks in section 4 (`../queries/02_quality_checks.js`). All returned 0 issues, so no records were removed or changed.
5. Handled the date strings with `$toDate` inside each query, because the stored dates are text.
6. Created `RestaurantSummary` (`../queries/04_problem2_restaurant_rating_revenue.js`), a derived collection that joins reviews, orders and restaurants. The source collections were never modified.
7. Created five small result collections for the dashboard (`../queries/05_dashboard_collections.js`).

Runnable queries for this file: `../queries/01_import_and_inspect.js` and `../queries/02_quality_checks.js`. Screenshots S01 to S07 are in `../output/` (index in `../output/README.md`).
