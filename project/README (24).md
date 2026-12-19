# Harshita Gangwani (075026): Restaurant Market Opportunities Across Cities

**Source collection:** `Restaurants` (306 restaurants) | **Tools:** MongoDB Atlas, MongoDB Compass, Atlas Charts

**Public dashboard:** https://charts.mongodb.com/charts-project-0-ufxnipo/public/dashboards/2798477e-ac70-4f2b-b000-5f3ffff03fa7

## 1. Problem statement

| Item | Details |
|---|---|
| Business problem | Restaurants differ by city in cuisine, price level and rating. Gaps in what is on offer are hard to see, so the platform cannot tell where to onboard new restaurants or where a restaurant could position itself differently |
| Stakeholder | Restaurant partnerships / onboarding manager |
| Decision supported | Which cities, cuisines and price levels to target when recruiting restaurant partners, and where to focus on quality |
| Population | All 306 restaurants, 6 cities. Charts about "active" restaurants use the 288 restaurants with `is_active = true` |
| Period | Snapshot of the restaurant records (no time dimension) |
| Metrics | Restaurants per city, restaurants per cuisine, restaurants per city-cuisine pair, share of highly rated restaurants per city, restaurants per price level |
| Fields used | `city`, `cuisines[]`, `price_level`, `average_rating`, `is_active` |

**Questions answered by the dashboard**

| # | Question | Chart that answers it |
|---|---|---|
| Q1 | Which city has the most and the fewest restaurants? | 6. Active restaurants by city |
| Q2 | Which cuisines are most and least represented? | 5. Cuisine distribution |
| Q3 | Which cities have limited options in particular cuisines? | 4. Cuisine availability across cities (heatmap) |
| Q4 | Which price categories dominate each city? | **Not answered yet:** the price-level chart has not been built. The pipeline is ready (`queries/chart_pipelines.md`, section 6) |
| Q5 | Which cities have fewer highly rated restaurants? | 7. Highly rated restaurants by city (%) |

Chart 1 to 3 are the number cards (Total Restaurants 306, Cities Covered 6, Price Level 4).

**Where this fits in the group problem:** *Restaurant operations* and *customer satisfaction* of the shared question (see `../../documentation/Group_Report.md`).

## 2. Data and method

| Item | Details |
|---|---|
| Unit | One document = one restaurant (`_id` such as `REST-1001`) |
| `cuisines` | An array. A restaurant can list more than one cuisine (the sample restaurant lists American and Italian), so the cuisine charts count **restaurant-cuisine pairs**, not restaurants |
| Active | `is_active = true` |
| Highly rated | `average_rating` at or above a threshold. **The threshold used on the dashboard must be stated here: [CONFIRM, the pipeline file uses 4.5 as a placeholder]** |
| Highly rated % | Highly rated active restaurants of a city / active restaurants of the city x 100 |
| Rating source | The stored `Restaurants.average_rating`. Kinchit's check found that this stored value does not match the rating computed from reviews (see limitations) |

### How each pipeline works (full code in `queries/chart_pipelines.md`, runnable file `queries/run_all.js`)

1. **Number cards:** `countDocuments`, distinct `city`, distinct `price_level`.
2. **Active by city:** `$match` `is_active: true`, `$group` by `city`.
3. **Cuisine distribution:** `$unwind` `cuisines`, `$group` by cuisine, `$sort` descending.
4. **Cuisine by city (heatmap):** `$unwind` `cuisines`, `$group` by city and cuisine.
5. **Highly rated %:** `$match` active, `$group` by city with total and count above the threshold, then the percentage.
6. **Price level by city (to build):** `$group` by city and `price_level`.

## 3. Results

| City | Active restaurants | Highly rated (%) | Highly rated (back-calculated count) |
|---|---|---|---|
| New York | 74 | ≈ 27 | 20 of 74 |
| Los Angeles | 61 | ≈ 28 | 17 of 61 |
| San Francisco | 43 | ≈ 30 | 13 of 43 |
| Chicago | 40 | 37.5 | 15 of 40 |
| Austin | 39 | ≈ 23 | 9 of 39 |
| Seattle | 31 | ≈ 45 | 14 of 31 |
| **Total** | **288 of 306** | | **88 of 288** |

The counts in the last column are worked back from the chart percentages and fit them (for example 15 / 40 = 37.5%, 14 / 31 = 45.2%, 9 / 39 = 23.1%). Confirm them with `run_all.js`.

| Cuisine | Restaurant-cuisine pairs | Share of the 306 restaurants |
|---|---|---|
| Mexican | 103 | 33.7% |
| Italian | 94 | 30.7% |
| American | 93 | 30.4% |
| Indian | 58 | 19.0% |
| Burgers | 51 | 16.7% |
| Japanese | 49 | 16.0% |
| Chinese | 42 | 13.7% |
| Pizza | 40 | 13.1% |
| Thai | 40 | 13.1% |
| Mediterranean | 39 | 12.7% |
| **Total pairs** | **609** | about 2 cuisines per restaurant |

## 4. Verification

- Active restaurants by city: 74 + 61 + 43 + 40 + 39 + 31 = **288**, so 306 - 288 = **18 restaurants are inactive** (5.9%).
- New York + Los Angeles = 135 of 288 = **46.9%** (the draft's "nearly 47%").
- The ten cuisine bars add up to 609 pairs for 306 restaurants, which is why a restaurant can appear in more than one bar. Shares in the table are therefore of restaurants, and they do not add up to 100%.
- Highly rated percentages match whole-number counts over the **active** restaurants of each city, so the denominator of chart 7 is the active count, not all 306.

## 5. Dashboard

![Restaurant dashboard](dashboard/dashboard_restaurants.png)

| Chart | Type | Population, unit |
|---|---|---|
| Total Restaurants / Cities Covered / Price Level | Number cards | 306 restaurants, 6 cities, 4 distinct price levels |
| Cuisine Availability Across Cities | Heatmap | Restaurant-cuisine pairs per city and cuisine |
| Cuisine Distribution (titled "City wise Cuisine Distribution" on the dashboard) | Column | Restaurant-cuisine pairs, all cities together |
| Highly Rated Restaurants by City (%) | Bar | % of active restaurants above the rating threshold |
| Active Restaurants by City | Column | Count of active restaurants |

Each chart is also saved on its own in `output/charts.pdf` (one page per chart). The column chart is titled "City wise" but adds all cities together; rename it to "Cuisine Distribution (all cities)".

## 6. Interpretation

**Finding 1, supply is uneven across cities.** New York has the most active restaurants (74) and Seattle the fewest (31). New York and Los Angeles together hold about 47% of all active restaurants.

**Finding 2, three cuisines dominate.** Mexican, Italian and American each appear in about 30% of restaurants; Mediterranean, Thai and Pizza are the thinnest, each in about 13%.

**Finding 3, some city-cuisine cells are thin.** In the heatmap the pale cells show where a cuisine has few restaurants in a city. Reading by eye, Chinese is thin in Seattle, Chicago and Austin, Pizza is thin in Austin, and Thai and Mediterranean are thin in most cities outside New York and Austin. Read the exact counts from the chart tooltips before acting.

**Finding 4, quality varies a lot by city.** Seattle has the highest share of highly rated restaurants (about 45%) and Austin the lowest (about 23%). The cities with the most restaurants (New York, Los Angeles) are among the lowest, at 27 to 28%.

**Recommendations**
1. **Austin:** it has few restaurants (39) and the lowest share of highly rated ones (about 23%). Onboard with a quality screen, not volume alone.
2. **Seattle:** it has the fewest restaurants (31) but the best quality. Add partners carefully so the quality share is kept, and check demand first.
3. **Thin cuisines:** pilot Thai, Mediterranean and Pizza partners in the cities where the heatmap is pale, and judge the pilot on orders.
4. **Price variety:** build the price-level chart (Q4) before making any price-based recommendation.

**Limitations**
- These are supply-side gaps. A thin cuisine is not proof of unmet demand; customer orders per cuisine and city are needed to confirm it.
- The price-level question (Q4) is not answered yet because the chart is missing.
- "Highly rated" depends on a threshold that has to be stated; the ranking of cities may change with another threshold.
- `average_rating` is the stored value, which does not match the rating computed from reviews in Kinchit's check (only 8 of 306 restaurants within 0.01), so the "highly rated" share is only as reliable as that stored field.
- 18 inactive restaurants are left out of the active and highly rated charts but are included in the cuisine charts (306 restaurants); the two groups of charts therefore use different populations.
- The dataset shows signs of being synthetic, so the results show the method rather than real market gaps.

## 7. Files

| Folder | Contents |
|---|---|
| `queries/` | Chart pipelines (`chart_pipelines.md`) and runnable `run_all.js` |
| `output/` | The seven dashboard items as separate images (`charts/`) and an index |
| `dashboard/` | Full dashboard screenshot |
| `documentation/` | Original draft submitted by the member (PDF) |
