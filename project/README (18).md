# Kinchit Kharb (075030): Courier Delivery and Restaurant Rating vs Revenue

_Individual part of the Group Project (originally submitted as Assignment 2)._


**Name:** Kinchit Kharb
**Roll No.:** 075030

## 1. Introduction

This assignment uses a food delivery dataset stored in MongoDB (6 collections, 316,200 orders) and investigates three distinct business problems with filters, counts, grouping and multi-stage aggregation pipelines. The data is documented and checked first, every result is reconciled against the cleaned source, and the answers are shown in a MongoDB Atlas Charts dashboard.

| Problem | Question | Stakeholder |
|---|---|---|
| 1. Courier delivery | Are some vehicle types, cities or couriers delivering late more often than others? | Operations / logistics manager |
| 2. Restaurant quality and sales | Does a restaurant's customer rating go with how much it sells? | Restaurant partnerships manager |
| 3. Orders and cancellations | How can the platform raise its order completion rate and reduce cancellations (status, timing, platform, delivery stages)? | Operations / order-management lead |

## 2. Folder structure

| Folder / file | Contents |
|---|---|
| `dataset/` | Dataset source, licence, collections, field list, relationships, sample documents |
| `documentation/` | Data documentation (checks, cleaning, preparation) and the problem statements, analysis, results and interpretation |
| `queries/` | The runnable MongoDB queries (files 01 to 05) with run order |
| `output/` | 24 screenshots of query results with an index, each dashboard chart as its own page (`dashboard_charts.pdf`), and the Problem 3 charts (`orders_charts.pdf`); screenshots are in `compass_screenshots.pdf` |
| `dashboard/` | Dashboard description (7 charts for Problems 1 and 2, 8 charts for Problem 3) and the screenshots |
| `README.md` | This overview |

## 3. Requirement coverage

| Requirement | Where to find it |
|---|---|
| Dataset source and preparation steps | `dataset/README.md` and `documentation/01_Data_Documentation.md` |
| Problem statements 1 and 2 | `documentation/02_Problems_and_Analysis.md` |
| Problem statement 3 (orders and cancellations) | `documentation/03_Problem3_Orders_Cancellation.md` |
| Runnable analysis queries | `queries/` |
| Results | `documentation/02_Problems_and_Analysis.md`, `output/`, `dashboard/` |
| Inferences | "Interpretation" in each problem, and "What each chart shows" in the dashboard README |
| Limitations | Each problem, the dashboard README, and "Overall limitations" |
| Dashboard | `dashboard/README.md` and `dashboard/dashboard_fooddelivery.png` |

## 4. Tools used

- MongoDB Atlas (cluster) and MongoDB Compass with mongosh
- MongoDB Atlas Charts (dashboard)
- Database: `FoodDelivery`; source collections: `Orders`, `Couriers`, `Customers`, `Restaurants`, `Restaurants Menu`, `Reviews`
- Derived collections (created with `$out`): `RestaurantSummary`, `LateByVehicle`, `LateByCity`, `DeliveryTimeBands`, `LateByCityVehicle`, `RatingQuartiles`

## 5. Results at a glance

| | Finding |
|---|---|
| Data quality | Every check found 0 issues in 316,200 orders and 127,500 reviews, so nothing was removed |
| Problem 1 | 16.82% of 291,042 delivered orders took 40 minutes or more. The late rate differs by only 0.57 points across vehicle types and 0.43 points across cities. The best and worst couriers lie on both sides of the average |
| Problem 1 recommendation | Do not retrain couriers or change the vehicle mix on this evidence; look at system-wide causes such as dispatch rules or kitchen waiting time |
| Problem 2 | Rating and revenue are essentially uncorrelated (r = -0.05) across 306 restaurants; the top-rated quartile has the lowest average revenue |
| Problem 2 recommendation | Do not choose restaurants to promote by rating alone; use order volume and revenue first. Check how the stored `average_rating` is calculated, because it does not match the reviews |
| Problem 3 | 7.96% of 316,200 orders are cancelled; the rate is flat across hours (about 6.5% to 8.6%). Total time from order to delivery is about 49.5 minutes: 4.5 acceptance, 17.5 until pickup, 27.5 on the road. iOS holds about half of the cancellations (a share, not a rate) |
| Main caution | The data looks synthetic (evenly spread delivery times, stored ratings that do not match reviews), so the results show the method, not real operations |

## 6. Step by step

**Step 1. Get the data.** Download the dataset from the Kaggle link in `dataset/README.md`. Note its licence and whether it is real or synthetic. The raw files are not included here because of their size.

**Step 2. Create the database and import.** In MongoDB Atlas create a cluster and open it in Compass. Create a database `FoodDelivery`. For each of the six files create a collection with the exact name (`Couriers`, `Customers`, `Orders`, `Restaurants`, `Restaurants Menu`, `Reviews`) and import it with **Add Data > Import JSON**.

**Step 3. Inspect the data.** Run `queries/01_import_and_inspect.js`. Expected counts: Orders 316,200, Customers 59,160, Reviews 127,500, Couriers 2,040, Restaurants 306, Restaurants Menu 7,344. Orders cover 2025-01-01 to 2026-03-31 (outputs S01 to S04).

**Step 4. Check the data quality.** Run `queries/02_quality_checks.js`. Expected: every check returns 0 or an empty result. Dates are stored as text, so later queries convert them with `$toDate` (outputs S04, S05, S07).

**Step 5. Define the two problems.** For each, write the stakeholder, decision, population, period, metric and the fields that make it answerable (see `documentation/02_Problems_and_Analysis.md`).

**Step 6. Analyse Problem 1.** Run `queries/03_problem1_courier_delivery.js`. Look at the delivery-time distribution to justify the 40-minute "late" threshold, then group the late rate by vehicle type, city and courier. Check that group totals add up to 291,042 orders and 48,940 late orders, and repeat with `THRESHOLD_MINS = 35` as a sensitivity check (outputs S06 to S14).

**Step 7. Analyse Problem 2.** Run `queries/04_problem2_restaurant_rating_revenue.js`. It builds `RestaurantSummary` (306 restaurants), reconciles it to 291,042 orders and 127,500 reviews, compares rating quartiles, computes the correlation and compares the stored rating with the one computed from reviews (outputs S15 to S24).

**Step 8. Build the dashboard.** Run `queries/05_dashboard_collections.js`, then build the 7 charts in Atlas Charts as described in `dashboard/README.md`. Save screenshots to `dashboard/` and `output/dashboard_charts/`.

**Step 9. Interpret and write up.** For each problem state the finding, what it means for the business, a recommendation the data supports, and the limitations. Keep what was observed separate from what is assumed, and make no cause-and-effect claims.
