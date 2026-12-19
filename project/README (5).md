# Sarthak Keshaw Nigam (075040): Menu Availability and Restaurant Operations

**Source collection:** `menu_raw` (7,344 menu listings) | **Tools:** MongoDB Compass (aggregation) and Atlas Charts

## 1. Problem statement

How can the food delivery platform identify menu availability gaps and prioritise restaurant-level improvements?

## 2. Data and method

| Item | Details |
|---|---|
| Data | 7,344 menu listings across 306 restaurants: mains, starters, drinks and desserts |
| Fields used | `restaurant_id`, `item_name`, `category`, `is_available` (also `price`, `is_vegetarian`) |
| Unavailable listing | `is_available = false` |
| Unavailability rate | unavailable items / that group's total items x 100 (a restaurant's rate uses its own item count) |
| Affected restaurant | a restaurant with at least one unavailable listing |

### How each pipeline works (full code in `queries/chart_pipelines.md`)

1. **Distribution of gaps:** `$group` by restaurant to count unavailable items, then `$group` again by that count to see how many restaurants have 0, 1, 2 ... unavailable items.
2. **Category analysis:** `$group` by `category` for total, available and unavailable items, then the rate per category.
3. **Most unavailable items:** `$group` by `item_name` (total listings and unavailable listings), sort by unavailable count (item name breaks ties), keep eight.
4. **Priority restaurants:** `$group` by restaurant, compute each restaurant's own unavailability rate, sort descending, keep five. The ranking uses rates, not counts, so a small and a large menu are compared fairly.

## 3. Results

| Measure | Value |
|---|---|
| Total menu items | 7,344 |
| Available / unavailable items | 6,890 / 454 |
| Overall menu availability | 93.82% (unavailable item rate 6.18%) |
| Restaurants with at least one unavailable item | 250 of 306 (81.70%) |

**Restaurants by number of unavailable items:**

| Unavailable items | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Restaurants | 56 | 111 | 91 | 34 | 11 | 3 |

**By category:**

| Category | Total items | Available | Unavailable | Unavailability rate |
|---|---|---|---|---|
| main | 3,585 | 3,374 | 211 | 5.89% |
| starter | 1,542 | 1,444 | 98 | 6.36% |
| drink | 1,115 | 1,039 | 76 | 6.82% |
| dessert | 1,102 | 1,033 | 69 | 6.26% |

**Most unavailable items (listings):** Mozzarella Sticks 27, Churros 25, Beef Burrito 22, Gelato Scoop 22, Iced Green Tea 21, Margherita Pizza 20, Pad Thai 20, Fettuccine Alfredo 20.

**Priority restaurants (highest unavailability rate):**

| Restaurant | Total items | Available | Unavailable | Rate |
|---|---|---|---|---|
| REST-1206 | 23 | 18 | 5 | 21.74% |
| REST-1010 | 24 | 19 | 5 | 20.83% |
| REST-1303 | 26 | 21 | 5 | 19.23% |
| REST-1127 | 21 | 17 | 4 | 19.05% |
| REST-1172 | 24 | 20 | 4 | 16.67% |
| **Together** | **118** | **95** | **23** | **19.49%** |

## 4. Verification

- 56 + 111 + 91 + 34 + 11 + 3 = 306 restaurants.
- Categories: 3,585 + 1,542 + 1,115 + 1,102 = 7,344 items; unavailable 211 + 98 + 76 + 69 = 454.
- 6,890 + 454 = 7,344; 250 / 306 = 81.70%; 454 / 7,344 = 6.18%.
- Priority restaurants: 24 + 21 + 24 + 23 + 26 = 118 items; 5 + 4 + 4 + 5 + 5 = 23 unavailable; 23 / 118 = 19.49%.
- The dashboard table's total row shows 97.52 for the rate column. That is the five percentages added together and is **not** a combined rate; the correct combined rate is 19.49%.

## 5. Dashboard

![Menu dashboard](dashboard/dashboard_menu.png)

Six number cards (Total Menu Items, Total Restaurants, Available Items, Unavailable Items, Overall Menu Availability, Restaurants Affected) and four visuals:

| Visual | Type | What it shows |
|---|---|---|
| Distribution of Menu Availability Gaps | Column | Number of restaurants by count of unavailable items |
| Category-wise Menu Availability Analysis | Column | Total items per category (main, starter, drink, dessert) |
| Most Unavailable Menu Items | Horizontal bar | Items with the most unavailable listings |
| Priority Restaurants: Menu Availability | Table | Five restaurants requiring targeted operational intervention |

## 6. Interpretation

**Finding:** 93.82% of items are available, but 250 of 306 restaurants (81.70%) have at least one unavailable item. REST-1206 has 5 of 23 items unavailable (21.74%); the five priority restaurants together have 23 of 118 unavailable (19.49%), about three times the platform rate of 6.18%. Mozzarella Sticks and Churros lead by item name. Mains have the most listings (3,585) and the most unavailable items (211); drinks have the highest category rate (6.82%).

**Recommendation:** Monitor availability restaurant by restaurant rather than relying on the platform average. Audit the five priority partners first, starting with REST-1206, and assign responsibility for keeping their menu listings current. Review recurring stock gaps for the most unavailable items and hide unavailable listings until supply is restored. Use counts to plan workload and rates to compare categories fairly.

**Limitations:**
- The data is one availability snapshot. It does not show how long items were unavailable, lost orders or the causes.
- Percentages cannot be added across restaurants (97.52 is not a meaningful total).

### Compilation note (added when the group files were put together; please check)

Restaurants have about 24 items each. If every item had the same 6.18% chance of being unavailable, a rough calculation expects about 66, 105, 79, 38, 13 and 4 restaurants with 0, 1, 2, 3, 4 and 5 or more unavailable items. The observed counts (56, 111, 91, 34, 11 and 3) are close to that. This suggests the gaps are spread fairly evenly and that restaurants with 4 or 5 unavailable items out of about 24 may reflect small-number variation as much as a real operational problem (rough estimate, no formal test). The audit is still low cost, but the data does not prove these five restaurants are worse than the rest.

## 7. Files

| Folder | Contents |
|---|---|
| `queries/` | Atlas Charts pipelines, the six Compass pipelines (`compass_pipelines.md`), `run_all.js` |
| `output/` | Screenshots of the collection, Compass results and charts (index in `output/README.md`) |
| `dashboard/` | Dashboard screenshot |
| `documentation/` | One-pager (PDF) and the Word file with the chart pipelines |
