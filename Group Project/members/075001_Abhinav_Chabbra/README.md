# Abhinav Chabbra (075001): Courier Distribution and Operational Performance

**Source collection:** `Couriers` (2,040 delivery partners) | **Tools:** MongoDB Atlas, MongoDB Compass, Atlas Charts

## 1. Problem statement

| Item | Details |
|---|---|
| Business problem | Courier services run in several cities with different numbers of delivery partners, vehicle types, ratings and activity levels. Without a city-by-city view it is hard to see where the workforce is thin, which vehicles dominate and how much of the workforce is actually active |
| Stakeholder | Delivery operations / workforce planning manager |
| Decision supported | Where to recruit couriers, which vehicle types to plan around, and whether to run engagement or training programmes |
| Population | All 2,040 couriers in the `Couriers` collection, 6 cities |
| Period | Snapshot of the courier records (no time dimension is used) |
| Metrics | Courier count, share of each vehicle type, average courier rating, share of active couriers, number of couriers per rating band |
| Fields used | `city`, `vehicle_type`, `rating`, `is_active` (`joined_date` exists but is not used, see section 6) |

**Questions answered by the dashboard**

| # | Question | Chart that answers it |
|---|---|---|
| Q1 | Which city has the most and the fewest couriers? | 1. City-wise courier workforce |
| Q2 | Which vehicle type is used most? | 2. Vehicle type distribution |
| Q3 | Do average courier ratings differ between cities? | 3. Average courier rating by city |
| Q4 | What share of couriers is active? | 4. Active vs inactive couriers |
| Q5 | How are couriers spread across rating bands? | 5. Courier rating distribution |

**Where this fits in the group problem:** *Delivery efficiency* and *Courier operations* of the shared question "How can a food delivery platform improve overall business performance?" (see `../../documentation/Group_Report.md`).

## 2. Data and method

| Item | Details |
|---|---|
| Unit | One document = one courier (`_id` such as `COUR-1001`) |
| `is_active` | `true` = active courier, `false` = inactive |
| Rating bands | 0.5-wide bands from 3 to 5.5 (the top band "5 - 5.5" holds ratings of exactly 5.0 because a band includes its lower edge and excludes its upper edge) |
| Average rating by city | Simple mean of `rating` over all couriers of the city (active and inactive, each courier counts once) |
| Filters | None. All 2,040 couriers are included in every chart |

### How each pipeline works (full code in `queries/chart_pipelines.md`, runnable file `queries/run_all.js`)

1. **Workforce by city:** `$group` by `city`, count, `$sort` descending.
2. **Vehicle type:** `$group` by `vehicle_type`, count.
3. **Average rating by city:** `$group` by `city` with `$avg` of `rating`, `$sort` descending.
4. **Active vs inactive:** `$group` by `is_active`, count.
5. **Rating bands:** `$bucket` on `rating` with boundaries 3, 3.5, 4, 4.5, 5, 5.5.

Every pipeline in `run_all.js` also checks that its groups add up to 2,040.

## 3. Results

Values were **read from the dashboard charts** and are approximate (the Atlas tooltip gives the exact count). Replace them with the exact output of `run_all.js` before the presentation.

| City | Couriers (approx.) | Average rating (approx.) |
|---|---|---|
| New York | ≈ 495 | ≈ 4.59 to 4.62 (all six cities lie in this narrow range) |
| Los Angeles | ≈ 445 | |
| Chicago | ≈ 308 | |
| Austin | ≈ 305 | |
| San Francisco | ≈ 296 | |
| Seattle | ≈ 196 | |
| **Total** | **≈ 2,045 (source: 2,040)** | |

| Measure | Approximate value |
|---|---|
| Car | a little over half of couriers (≈ 55%) |
| Scooter | ≈ 28% |
| Bicycle | ≈ 17% |
| Active couriers | ≈ 88% (≈ 12% inactive, about 245 couriers) |
| Rating below 4.0 | ≈ 52 couriers (≈ 2.5%) |
| Rating 4.0 to 4.5 | ≈ 675 couriers (≈ 33%) |
| Rating 4.5 and above | ≈ 1,320 couriers (≈ 65%) |

## 4. Verification

- The bar heights of chart 1 add up to about 2,045, which matches the 2,040 couriers in the collection within reading error. The exact check is in `run_all.js` (`sum of city counts = 2040`).
- The rating bands add up to about 2,047, again matching 2,040 within reading error.
- The vehicle-type donut here and the courier donut in the group dashboard come from the same collection and look identical.

## 5. Dashboard

![Courier dashboard](dashboard/dashboard_couriers.png)

| Chart | Type | What it shows | Population, filter, unit |
|---|---|---|---|
| City Wise Courier Workforce | Column | Couriers per city | All 2,040 couriers, count |
| Vehicle Type Distribution | Donut | Share of car, scooter, bicycle | All 2,040 couriers, share of couriers |
| Average Courier Rating by City | Column | Mean rating per city | All couriers, scale 0 to 5 |
| Active vs Inactive Couriers | Donut | Share of `is_active` true / false | All 2,040 couriers, share of couriers |
| Courier Rating Distribution | Column | Couriers per 0.5 rating band | All couriers, count |

Each chart is also saved on its own in `output/charts.pdf` (one page per chart).

## 6. Interpretation

**Finding 1, workforce is concentrated.** New York and Los Angeles together hold roughly 46% of couriers; Seattle has the fewest (about 196, under 10%). This mirrors the restaurant side, where New York and Los Angeles hold about 47% of active restaurants.

**Finding 2, cars dominate.** Just over half of couriers use a car, about a quarter to a third use scooters and about one in six uses a bicycle.

**Finding 3, ratings are almost identical across cities.** All six averages lie within a few hundredths of 4.6. The bars are ordered from highest to lowest, which places Seattle first and Los Angeles last. The gap is far too small to call one city better, and the chart's 0 to 5 axis makes all bars look equal.

**Finding 4, about one courier in eight is inactive.** The active workforce, not the headcount, is what delivers orders, so the usable capacity is smaller than the 2,040 on the books.

**Finding 5, ratings are high and bunched.** About two thirds of couriers rate 4.5 or above and very few rate below 4.0.

**Recommendations**
1. Check demand per city before recruiting. Seattle has the fewest couriers, but this data cannot show whether that is a shortage (see limitations). Compare couriers with orders per city first.
2. Plan vehicle-specific operations around cars first, and check whether scooters and bicycles are used in dense city centres where they are quicker.
3. Treat inactive couriers (about 12%) as a re-activation pool: contact them, find out why they stopped, and measure how many return.
4. Do not start city-specific rating or training programmes on this evidence, because city averages differ by only a few hundredths. Use the low-rating tail (below 4.0, about 2.5% of couriers) for targeted coaching instead.

**Limitations**
- The data has no order counts per courier, delivery times per courier or demand per city here, so it cannot show whether a workforce is too small or too large.
- Inactive couriers are included in the rating averages and in the city counts. Active couriers per city are not shown (a pipeline for it is in `queries/chart_pipelines.md`, section 7).
- A courier's rating is a single stored number; how it is calculated is not documented in the dataset.
- Joining dates (`joined_date`) were planned as a sixth analysis, but no chart was built, so the question about the workforce by joining date is **not** answered. A ready pipeline is in `queries/chart_pipelines.md`, section 8.
- The dataset shows signs of being synthetic (see `../../documentation/Group_Report.md`), so the results show the method rather than real operations.

## 7. Files

| Folder | Contents |
|---|---|
| `queries/` | Chart pipelines (`chart_pipelines.md`) and runnable `run_all.js` |
| `output/` | The five dashboard charts as separate images (`charts/`) and an index |
| `dashboard/` | Full dashboard screenshot |
| `documentation/` | Original draft submitted by the member (PDF) |
