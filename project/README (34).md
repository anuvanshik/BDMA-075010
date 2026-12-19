# Dataset (shared by the group)

## 1. Source

| Item | Details |
|---|---|
| Name | Food Delivery NoSQL Database (MongoDB) |
| Link | https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb |
| Licence / permission | **[FILL IN from the Kaggle page, "License" box]** |
| Real or synthetic | **[FILL IN from the Kaggle Description]**. Several signs point to synthetic data (see `../documentation/Group_Report.md`, section 10) |
| Period covered | Orders placed 2025-01-01 to 2026-03-31; reviews up to about 1 Apr 2026 |
| Cities | Austin, Chicago, Los Angeles, New York, San Francisco, Seattle |
| Format | Six MongoDB collections imported into MongoDB Atlas |
| Personal data | Customer names, e-mails, phones and card digits exist in the source. None of them is published in this repository (sample documents are masked) |

The raw data is not stored here because it is large (316,200 orders). Download it from the link above.

## 2. Collections

| Collection | Documents | One document is |
|---|---|---|
| `Orders` | 316,200 | One customer order with its items embedded |
| `Customers` | 59,160 | One customer |
| `Reviews` | 127,500 | One review of one delivered order |
| `Couriers` | 2,040 | One delivery partner |
| `Restaurants` | 306 | One restaurant |
| `Restaurants Menu` | 7,344 | One menu item of one restaurant |

## 3. Data dictionary (fields as seen in the sample documents)

| Collection | Fields |
|---|---|
| `Orders` | `_id`, `status` (delivered / cancelled), `placed_at`, `accepted_at`, `picked_up_at`, `delivered_at`, `subtotal`, `delivery_fee`, `tip`, `discount`, `total`, `payment_method`, `card{brand, last4}`, `platform` (ios / android / web), `customer_id`, `courier_id`, `restaurant_id`, `items[]{item_name, unit_price, quantity, line_total, menu_item_id}` |
| `Couriers` | `_id`, `full_name`, `city`, `vehicle_type` (car / scooter / bicycle), `rating`, `joined_date`, `is_active` |
| `Restaurants` | `_id`, `name`, `city`, `cuisines[]`, `price_level`, `average_rating`, `opening_hour`, `closing_hour`, `latitude`, `longitude`, `is_active` |
| `Restaurants Menu` | `_id`, `restaurant_id`, `item_name`, `category`, `price`, `is_vegetarian`, `is_available` |
| `Reviews` | `_id`, `order_id`, `restaurant_id`, `customer_id`, `rating` (1 to 5), `comment`, `created_at` |
| `Customers` | `_id`, `full_name`, `email`, `phone`, `signup_date`, `loyalty_tier`, `addresses[]{label, street, city, zip_code, latitude, longitude}` |

Dates are stored as ISO 8601 text ending in `Z` (UTC), for example `2025-01-06T20:29:49Z`, so queries convert them with `$toDate`. Money values have no stated currency. One sample document per collection is in `../members/075030_Kinchit_Kharb/dataset/sample_documents.json`.

## 4. Relationships (the data model)

```
Customers 1 ---- * Orders * ---- 1 Couriers
                     |  * ---- 1 Restaurants 1 ---- * Restaurants Menu
                     |
                     1 ---- 0..1 Reviews * ---- 1 Restaurants
```

- `Orders.customer_id` -> `Customers._id`; `Orders.courier_id` -> `Couriers._id`; `Orders.restaurant_id` -> `Restaurants._id`
- `Orders.items[].menu_item_id` -> `Restaurants Menu._id`
- `Reviews.order_id` -> `Orders._id`; `Reviews.restaurant_id` -> `Restaurants._id`
- `Restaurants Menu.restaurant_id` -> `Restaurants._id`

Storage choice: orders embed their items (one read gives the whole order); all other entities are separate collections linked by ID, so each can be analysed alone and joined with `$lookup` only where needed. Combining collections uses these IDs as join keys, and the checks below confirm that no join loses or duplicates records.

## 5. Cleaning and validation log

Run by Kinchit (`../members/075030_Kinchit_Kharb/queries/02_quality_checks.js`, results in `../members/075030_Kinchit_Kharb/documentation/01_Data_Documentation.md`).

| Check | Result |
|---|---|
| Delivered orders missing courier, pickup or delivery time | 0 |
| Delivered before pickup | 0 |
| Review rating outside 1 to 5, or null | 0 |
| Negative or null order total | 0 |
| Orders whose courier does not exist (orphans) | 0 |
| Orders with more than one review | 0 |
| Reviews on cancelled orders | 0 (all 127,500 reviews are on delivered orders) |
| Review restaurant differs from order restaurant | 0 |
| Order `subtotal` differs from sum of item `line_total` | 0 |
| Dates stored as text | Yes, all 316,200 `placed_at` values; converted with `$toDate` inside queries |

**Cleaning applied:** no record was removed, because every check found 0 issues (316,200 orders before and after). Source collections were never modified; derived collections (`RestaurantSummary` and the dashboard collections) were written separately.

**Reconciliation across members** (same dataset everywhere): 316,200 orders = 291,042 delivered + 25,158 cancelled; 127,500 reviews; 2,040 couriers; 306 restaurants; 7,344 menu items.

## 6. Can the data answer every problem statement?

| Problem statement | Owner | Collections and fields | Evidence the data can answer it |
|---|---|---|---|
| Overall business performance (shared) | Group | `Orders.status`, `placed_at`, `delivered_at`; `Reviews.rating`; `Couriers.vehicle_type`; `Restaurants.city`, `average_rating` | Counts reconcile to the totals above in all members' work |
| Courier distribution and performance | Abhinav | `Couriers.city`, `vehicle_type`, `rating`, `is_active` | Group sizes add up to 2,040 couriers; no nulls in `rating` or `city` (checked in `run_all.js`) |
| Customer dissatisfaction | Anuvanshika | `Reviews.rating`, `restaurant_id`, `comment` | 70,063 + 31,903 + 12,745 + 6,496 + 6,293 = 127,500; complaint totals reconcile (137) |
| Restaurant market opportunities | Harshita | `Restaurants.city`, `cuisines[]`, `price_level`, `average_rating`, `is_active` | 288 active + 18 inactive = 306; 609 restaurant-cuisine pairs. Price level chart still to build |
| Courier delivery; rating vs revenue; orders and cancellations | Kinchit | `Orders`, `Couriers`, `Reviews`, `Restaurants` | Groups add up to 291,042 delivered and 48,940 late orders; 306 restaurants join to 291,042 orders and 127,500 reviews; status counts add up to 316,200 |
| Menu availability | Sarthak | `Restaurants Menu.restaurant_id`, `category`, `is_available` | 7,344 items; 454 unavailable; restaurant counts reconcile |

**What the dataset cannot answer:** why an order was cancelled (no reason field), demand per city (orders have no city; it would have to be joined through the restaurant), costs and profit, and local time of day (timestamps are UTC).

**Known data issues**
- `Restaurants.average_rating` (stored) does not match the average computed from `Reviews` (only 8 of 306 within 0.01). Charts built on the stored value are marked as such.
- Signs of synthetic data (flat delivery-time distribution, identical average delivery time for every vehicle type, templated review comments).
- "Delivery time" appears with two definitions in the project: pickup to delivered (mean 27.53 minutes) and placed to delivered (mean 49.52 minutes). Both are correct; each chart states which one it uses.
