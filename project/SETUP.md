# Setup and reproduction guide

Follow these steps to reproduce every result and dashboard in this repository.

## 1. What you need

- A free MongoDB Atlas account and cluster (M0 is enough)
- MongoDB Compass and `mongosh` (installed with Compass or separately)
- The dataset from Kaggle (link in `dataset/README.md`)
- MongoDB Atlas Charts (included with Atlas) to rebuild the dashboards

## 2. Import the data

1. In Atlas create a cluster and open it in Compass.
2. Create a database `FoodDelivery`.
3. For each of the six files create a collection with this exact name and import it with **Add Data > Import JSON**: `Couriers`, `Customers`, `Orders`, `Restaurants`, `Restaurants Menu`, `Reviews`.
4. Check the counts: Orders 316,200, Customers 59,160, Reviews 127,500, Couriers 2,040, Restaurants 306, Restaurants Menu 7,344.

Anuvanshika's and Sarthak's scripts read collections named `reviews_raw` and `menu_raw`. Create them as copies in `FoodDelivery`:
```js
use FoodDelivery
db.Reviews.aggregate([{ $out: "reviews_raw" }])
db.getCollection("Restaurants Menu").aggregate([{ $out: "menu_raw" }])
```

## 3. Run the analysis

Run the scripts from `mongosh` with `use FoodDelivery`. Each script prints its results and lines starting with `OK` or `FAIL` for its reconciliation checks. Every line should say `OK`.

| Order | Script | Owner |
|---|---|---|
| 1 | `members/075030_Kinchit_Kharb/queries/01_import_and_inspect.js`, then `02_quality_checks.js` | Data validation (shared) |
| 2 | `queries/group_dashboard_pipelines.js` | Group |
| 3 | `members/075001_Abhinav_Chabbra/queries/run_all.js` | Abhinav |
| 4 | `members/075010_Anuvanshika_Sugandh/queries/run_all.js` | Anuvanshika |
| 5 | `members/075026_Harshita_Gangwani/queries/run_all.js` (set `HIGH` first) | Harshita |
| 6 | `members/075030_Kinchit_Kharb/queries/03_...js`, `04_...js`, `05_...js`, `06_problem3_orders_cancellation.js` | Kinchit |
| 7 | `members/075040_Sarthak_Keshaw_Nigam/queries/run_all.js` | Sarthak |

Compass users can instead paste the JSON pipelines in `members/075010_.../queries/compass_pipelines.md` and `members/075040_.../queries/compass_pipelines.md` into Aggregations > Text view.

## 4. Rebuild the dashboards

1. In Atlas open **Charts**, add the cluster as a data source and create one dashboard per owner (the group dashboard, then one for each member).
2. For each chart choose the chart type and fields listed in the member's `dashboard/README.md` or `queries/chart_pipelines.md`, paste the pipeline in the **Query** bar and press Apply.
3. Use **Dashboard > Share > Enable public access** to get the public link and add it to the member's `dashboard/README.md`.
4. Save a screenshot of the dashboard and of each chart under the member's `dashboard/` and `output/` folders.

## 5. Dashboard access

| Dashboard | Link |
|---|---|
| Restaurants (Harshita) | https://charts.mongodb.com/charts-project-0-ufxnipo/public/dashboards/2798477e-ac70-4f2b-b000-5f3ffff03fa7 |
| Group, Couriers, Reviews, Menu, Delivery and Orders | **[add the public Atlas Charts link of each]** |

Screenshots of every dashboard are in `dashboard/` and in each member's folder, so the work can be checked without access to Atlas.
