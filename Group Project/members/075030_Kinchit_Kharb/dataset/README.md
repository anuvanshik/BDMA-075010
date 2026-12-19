# Dataset

## 1. Source

| Item | Details |
|---|---|
| Name | Food Delivery NoSQL Database (MongoDB) |
| Link | https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb |
| Licence / permission | **[FILL IN from the Kaggle page, "License" box]** |
| Real or synthetic | **[FILL IN from the Kaggle Description]**. The data shows signs of being synthetic (see `../documentation/01_Data_Documentation.md`, section 4) |
| Period covered | Orders placed 2025-01-01 to 2026-03-31 |
| Format used | Six collections imported into MongoDB Atlas, database `FoodDelivery` |

The raw data is **not** stored in this folder because it is large (316,200 orders). Download it from the link above. One sample document per collection is in `sample_documents.json`.

## 2. Collections

| Collection | Documents | One document is |
|---|---|---|
| `Orders` | 316,200 | One customer order, with its items embedded as an array |
| `Customers` | 59,160 | One customer |
| `Reviews` | 127,500 | One review of one delivered order |
| `Couriers` | 2,040 | One delivery partner |
| `Restaurants` | 306 | One restaurant |
| `Restaurants Menu` | 7,344 | One menu item of one restaurant |

## 3. Fields (as seen in the sample documents)

| Collection | Fields |
|---|---|
| `Orders` | `_id`, `status`, `placed_at`, `accepted_at`, `picked_up_at`, `delivered_at`, `subtotal`, `delivery_fee`, `tip`, `discount`, `total`, `payment_method`, `card{brand, last4}`, `platform`, `customer_id`, `courier_id`, `restaurant_id`, `items[]{item_name, unit_price, quantity, line_total, menu_item_id}` |
| `Couriers` | `_id`, `full_name`, `city`, `vehicle_type`, `rating`, `joined_date`, `is_active` |
| `Customers` | `_id`, `full_name`, `email`, `phone`, `signup_date`, `loyalty_tier`, `addresses[]{label, street, city, zip_code, latitude, longitude}` |
| `Restaurants` | `_id`, `name`, `city`, `cuisines[]`, `price_level`, `average_rating`, `opening_hour`, `closing_hour`, `latitude`, `longitude`, `is_active` |
| `Restaurants Menu` | `_id`, `restaurant_id`, `item_name`, `category`, `price`, `is_vegetarian`, `is_available` |
| `Reviews` | `_id`, `order_id`, `restaurant_id`, `customer_id`, `rating`, `comment`, `created_at` |

Dates are stored as ISO 8601 text (for example `2025-01-06T20:29:49Z`), not as MongoDB dates, so queries convert them with `$toDate`. Money values have no stated currency.

## 4. Relationships

- `Orders.customer_id` -> `Customers._id`
- `Orders.courier_id` -> `Couriers._id`
- `Orders.restaurant_id` -> `Restaurants._id`
- `Orders.items[].menu_item_id` -> `Restaurants Menu._id`
- `Reviews.order_id` -> `Orders._id`
- `Reviews.restaurant_id` -> `Restaurants._id`

## 5. Fields used in the two problems

| Problem | Fields |
|---|---|
| 1. Courier delivery | `Orders.status`, `picked_up_at`, `delivered_at`, `courier_id`; `Couriers.vehicle_type`, `city` |
| 2. Restaurant rating vs revenue | `Reviews.rating`, `restaurant_id`; `Orders.subtotal`, `status`, `restaurant_id`; `Restaurants.name`, `city`, `average_rating` |

Customers and Restaurants Menu were checked and documented but not needed for these two problems.

## 6. Data quality and cleaning

All checks found 0 issues, so no record was removed. The full table, the checks and the preparation steps are in `../documentation/01_Data_Documentation.md`; the queries are in `../queries/02_quality_checks.js`.
