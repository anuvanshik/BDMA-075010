# Queries (index)

Every member keeps their queries with their own work. This page is the map. All analyses can be re-run from the source data with the steps in `../SETUP.md`.

| Owner | Problem | Collections | Where the queries are |
|---|---|---|---|
| Group (shared) | Overall business performance | `Orders`, `Reviews`, `Couriers`, `Restaurants` | `group_dashboard_pipelines.js` (this folder) |
| Abhinav Chabbra (075001) | Courier distribution and performance | `Couriers` | `../members/075001_Abhinav_Chabbra/queries/` |
| Anuvanshika Sugandh (075010) | Customer dissatisfaction | `reviews_raw` (copy of `Reviews`) | `../members/075010_Anuvanshika_Sugandh/queries/` |
| Harshita Gangwani (075026) | Restaurant market opportunities | `Restaurants` | `../members/075026_Harshita_Gangwani/queries/` |
| Kinchit Kharb (075030) | Courier delivery, rating vs revenue, orders and cancellations | `Orders`, `Couriers`, `Reviews`, `Restaurants` | `../members/075030_Kinchit_Kharb/queries/` (files 01 to 06) |
| Sarthak Keshaw Nigam (075040) | Menu availability | `menu_raw` (copy of `Restaurants Menu`) | `../members/075040_Sarthak_Keshaw_Nigam/queries/` |

`Query_Pack_README.md` is the README of the query pack used for the review and menu pipelines. Its own text says those pipelines were **reconstructed** from the original data and screenshots rather than exported from a live Atlas session, so re-run them and keep your own screenshots as evidence. The same applies to the pipelines of Abhinav, Harshita, the group dashboard and Problem 3: they were written from the chart definitions and carry built-in checks (lines starting with `OK` or `FAIL`).

## How to run any pipeline

- **Compass:** open the collection, go to Aggregations > Text view, paste the full array of one pipeline and press Run.
- **mongosh:** select the database (`use FoodDelivery`) and run `load("file.js")` or paste one statement at a time.
- **Atlas Charts:** paste the pipeline array into the chart's Query bar and press Apply, then set the chart type and fields listed with it.
