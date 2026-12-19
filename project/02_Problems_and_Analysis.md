# Problem Statements, Analysis, Results and Interpretation

Name: Kinchit Kharb | Roll No.: 075030

Each problem has: problem statement, stage-by-stage explanation, results, verification against the cleaned source, and interpretation (finding, business meaning, recommendation, limitations). Runnable queries: `../queries/03_problem1_courier_delivery.js` and `../queries/04_problem2_restaurant_rating_revenue.js`. Screenshots S04 to S24 are in `../output/`.

---

## Problem 1: Are some couriers, vehicles or cities delivering late?

| Element | Definition |
|---|---|
| Stakeholder | Operations / logistics manager |
| Decision | Whether to retrain couriers, change the vehicle mix or add couriers in a city |
| Population | All delivered orders (291,042), Jan 2025 to Mar 2026 |
| Metric | Delivery minutes = `delivered_at` minus `picked_up_at`. Late = 40 minutes or more. Late rate = late orders / delivered orders x 100 |
| Fields | `Orders.status`, `picked_up_at`, `delivered_at`, `courier_id`; `Couriers.vehicle_type`, `city` |

**Why 40 minutes:** the data has no promised or estimated delivery time, so "late" is my own threshold. 40 to 45 minutes is the slowest band of the observed distribution (48,940 of 291,042 orders, 16.8%, S06). **Sensitivity check at 35 minutes: [FILL IN result after running `THRESHOLD_MINS = 35` in `../queries/03_problem1_courier_delivery.js`].**

**Stage order (1A to 1C):** `$match` delivered first, because cancelled orders have no delivery time and this shrinks the data early; `$addFields` computes minutes; `$lookup` + `$unwind` attach the courier; `$group` counts orders and late orders (numerator = late, denominator = orders in that group); `$project` computes the rate in percent; `$sort`. In 1C a `$match` on `orders >= 100` comes after `$group` because the count only exists after grouping. The 100-order floor is used because a rate from few orders is unstable (average is about 143 orders per courier). Unit of time is minutes; rates are percent.

### Results

**By vehicle type (S08):**

| Vehicle | Orders | Late | Avg minutes | Late rate % |
|---|---|---|---|---|
| bicycle | 48,603 | 8,369 | 27.53 | 17.22 |
| car | 163,436 | 27,418 | 27.53 | 16.78 |
| scooter | 79,003 | 13,153 | 27.53 | 16.65 |
| **Total** | **291,042** | **48,940** | | **16.82** |

**By city (S11, S12):**

| City | Orders | Late | Avg minutes | Late rate % |
|---|---|---|---|---|
| San Francisco | 39,336 | 6,710 | 27.57 | 17.06 |
| Seattle | 32,391 | 5,516 | 27.52 | 17.03 |
| New York | 83,778 | 14,162 | 27.55 | 16.90 |
| Los Angeles | 49,737 | 8,278 | 27.53 | 16.64 |
| Austin | 36,185 | 6,021 | 27.50 | 16.64 |
| Chicago | 49,615 | 8,253 | 27.48 | 16.63 |
| **Total** | **291,042** | **48,940** | | **16.82** |

**Individual couriers with 100+ orders (1,933 of 2,040 couriers; S14):**

| Highest late rate (S09, S10) | Orders | Avg min | Late % |
|---|---|---|---|
| COUR-1075 | 114 | 29.32 | 27.19 |
| COUR-2041 | 192 | 29.43 | 27.08 |
| COUR-1434 | 142 | 28.82 | 26.06 |
| COUR-2875 | 131 | 28.97 | 25.95 |
| COUR-1280 | see S09 | 29.98 | 25.83 |
| COUR-1228 | 120 | 29.14 | 25.83 |
| COUR-2782 | 124 | 29.86 | 25.81 |
| COUR-1617 | 155 | 30.74 | 25.81 |
| COUR-1557 | 158 | 27.99 | 25.32 |
| COUR-1604 | 111 | 27.64 | 25.23 |

| Lowest late rate (S13, S14) | Orders | Avg min | Late % |
|---|---|---|---|
| COUR-2733 | 107 | 25.36 | 7.48 |
| COUR-2994 | 133 | 26.19 | 7.52 |
| COUR-1961 | 138 | 25.79 | 7.97 |
| COUR-1055 | 109 | 25.71 | 8.26 |
| COUR-2274 | 175 | 26.95 | 8.57 |
| COUR-2438 | 115 | 26.66 | 8.70 |
| COUR-1235 | 103 | 24.72 | 8.74 |
| COUR-2018 | 114 | 26.19 | 8.77 |
| COUR-2956 | 102 | 25.84 | 8.82 |
| COUR-1497 | 124 | 26.40 | 8.87 |

### Verification

- Vehicle-type orders: 48,603 + 163,436 + 79,003 = 291,042 = delivered orders in the cleaned source. Late: 8,369 + 27,418 + 13,153 = 48,940.
- City orders: 39,336 + 32,391 + 83,778 + 49,737 + 36,185 + 49,615 = 291,042. Late: 6,710 + 5,516 + 14,162 + 8,278 + 6,021 + 8,253 = 48,940.
- Courier query: 2,040 couriers, total 291,042 orders (S14).
- Delivery-time bands: 80,664 + 80,653 + 80,785 + 48,940 = 291,042 (S06).

### Interpretation

**Finding (observation):** 16.82% of delivered orders took 40+ minutes; average 27.53 minutes. Late rate differs by only 0.57 points across vehicle types and 0.43 points across cities. The top 10 couriers are 25 to 27% late and the bottom 10 are 7 to 9% late, spread on both sides of the 16.8% average.

**Business meaning:** lateness is spread almost evenly, so there is no vehicle type or city that clearly needs action. The courier extremes sit about equally above and below the average, which is what chance variation produces when picking the extremes from 1,933 couriers with about 100 to 200 orders each. This is a judgement from the pattern; I did not run a formal statistical test.

**Recommendation (supported by the data):** do not retrain couriers or change the vehicle mix on this evidence. If a 16.8% late rate is too high, look at system-wide causes such as dispatch rules or kitchen waiting time.

**Limitations and assumptions:**
- "Late" is my own 40-minute threshold, not a business target.
- Time is measured from pickup, so kitchen waiting before pickup is not included.
- The data is observational and cannot explain why orders are late.
- Data appears synthetic (see section 4 of `01_Data_Documentation.md`).

---

## Problem 2: Does a restaurant's rating go with its sales?

| Element | Definition |
|---|---|
| Stakeholder | Restaurant partnerships manager |
| Decision | Which restaurants to promote and which to review for quality |
| Population | Restaurants with at least 100 reviews (all 306 qualify) |
| Period | Jan 2025 to Mar 2026 |
| Metric | Rating = mean of `Reviews.rating`. Revenue = sum of `subtotal` on delivered orders (delivery fee and tip excluded because they are not the restaurant's sales). Also order count and Pearson correlation |
| Fields | `Reviews.rating`, `restaurant_id`; `Orders.subtotal`, `status`, `restaurant_id`; `Restaurants.name`, `city`, `average_rating` |

**Stage order:** `$group` reviews by restaurant (count and mean rating); `$match` reviews >= 100 (after `$group`, since the count only exists then; 100 is used because a mean from few ratings is unstable, and restaurants average about 417 reviews); `$lookup` with an inner `$match` on `status: "delivered"` so only completed sales count, grouped to orders and revenue; `$lookup` to get the restaurant name; `$out` saves the result as `RestaurantSummary`, a derived collection (source collections are unchanged). Indexes on `restaurant_id` were created to speed up the lookups.

### Results

**Rating quartiles (S19, S20):**

| Quartile | Rating range | Restaurants | Avg revenue | Avg orders |
|---|---|---|---|---|
| Q1 (lowest) | 3.98 to 4.16 | 77 | 42,488 | 851 |
| Q2 | 4.16 to 4.20 | 77 | 54,832 | 1,107 |
| Q3 | 4.20 to 4.24 | 77 | 59,723 | 1,217 |
| Q4 (highest) | 4.24 to 4.38 | 75 | 31,037 | 621 |

**Correlation between rating and revenue across 306 restaurants:** r = -0.052 (S21).

**Highest rated 10 (S15 to S17):**

| Restaurant | City | Reviews | Rating | Stored rating | Orders | Revenue |
|---|---|---|---|---|---|---|
| The Blue Pepper | Chicago | 214 | 4.38 | 3.92 | 473 | 26,801.01 |
| Leila's Brasserie | Chicago | 199 | 4.36 | 3.82 | 424 | 20,856.45 |
| The Velvet Table | Austin | 231 | 4.34 | 4.34 | 502 | 22,107.24 |
| Ravi's Supper Club | San Francisco | 203 | 4.34 | 4.81 | 427 | 20,462.71 |
| Tony's Dining Room | Austin | 304 | 4.33 | 4.28 | 747 | 34,814.44 |
| The Salty Spoon | New York | 378 | 4.33 | 4.38 | 863 | 44,825.90 |
| Mei's Bistro | Seattle | 299 | 4.33 | 4.14 | 621 | 26,124.58 |
| The Salty Pepper | San Francisco | 209 | 4.32 | 4.41 | 464 | 22,272.58 |
| Aiko's Dining Room | San Francisco | 192 | 4.32 | 4.22 | 427 | 20,431.16 |
| Malik's Bistro | New York | 180 | 4.32 | 3.91 | 420 | 22,730.26 |

**Lowest rated 10 (S22 to S24):**

| Restaurant | City | Reviews | Rating | Orders | Revenue |
|---|---|---|---|---|---|
| Kenji's Brasserie | Seattle | 191 | 3.98 | 450 | 27,550.19 |
| The Red Fork | Seattle | 178 | 4.02 | 436 | 18,870.97 |
| The Red Kettle | San Francisco | 198 | 4.06 | 423 | 18,169.08 |
| Yara's Kitchen | Austin | 392 | 4.06 | 838 | 35,451.53 |
| Carlos's Bistro | New York | 412 | 4.07 | 938 | 52,855.11 |
| Kenji's Canteen | Chicago | 231 | 4.07 | 518 | 23,160.78 |
| The Lucky Lantern | New York | 359 | 4.07 | 782 | 33,517.58 |
| The Sunny Kettle | Chicago | 234 | 4.08 | 528 | 23,020.06 |
| Mina's Eatery | New York | 896 | 4.09 | 2,015 | 103,712.91 |
| Grace's Brasserie | New York | 266 | 4.09 | 683 | 36,814.43 |

**Stored rating check (S21):** the average absolute difference between the rating computed from `Reviews` and `Restaurants.average_rating` is 0.32; 234 of 306 restaurants differ by more than 0.1 and only 8 are within 0.01.

### Verification

- `RestaurantSummary`: 306 restaurants, 291,042 orders, 127,500 reviews, matching the cleaned Orders (delivered) and Reviews collections (S19).
- Quartile restaurants: 77 + 77 + 77 + 75 = 306. Quartile orders: 65,546 + 85,201 + 93,696 + 46,599 = 291,042.
- My first attempt used fixed rating bands (3.5, 4.0, 4.5) and put 305 of 306 restaurants into one band (S18), so it said nothing. Its totals still reconciled (450 + 290,592 = 291,042). I replaced it with equal-sized quartiles.

### Interpretation

**Finding (observation):** ratings across the 306 restaurants span only 3.98 to 4.38. Rating and revenue are essentially uncorrelated (r = -0.05). Average revenue by quartile has no steady pattern, and the highest-rated quartile has the lowest average revenue (31,037). Revenue follows order volume (compare average orders per quartile).

**Business meaning:** a restaurant's rating tells us very little about how much it sells. Differences in order volume between restaurants are much larger than differences in rating.

**Recommendation (supported by the data):** do not choose restaurants to promote or review on rating alone; use order volume and revenue as the primary signal, and use rating only as a secondary check. Before using `Restaurants.average_rating` for any ranking, find out how it is calculated, because it does not match the reviews.

**Limitations and assumptions:**
- Ratings exist only for reviewed orders (127,500 of 291,042 delivered orders, about 44%), so they may not represent all customers.
- Correlation measures only a straight-line relationship and says nothing about cause. City, cuisine and restaurant size are not controlled for.
- No formal significance test was run.
- Currency of `subtotal` is not stated in the dataset.
- Data appears synthetic (see section 4 of `01_Data_Documentation.md`).

---

## Overall limitations

- Both problems use observational data; none of the findings show cause and effect.
- The dataset looks synthetic, so conclusions demonstrate the analysis method and should not be applied to a real business.
- "Late" and the 100-order and 100-review floors are my choices and are justified above.
- Revenue is uneven across restaurants (a few are far larger than the rest), so averages by group can be pulled up by a few restaurants. I did not test this with medians.
