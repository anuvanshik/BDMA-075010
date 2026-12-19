# Queries: Harshita Gangwani (075026)

| File | Purpose |
|---|---|
| `chart_pipelines.md` | Pipelines for every dashboard item, the missing price-level chart and the reconciliation checks |
| `run_all.js` | The same pipelines in one mongosh script with checks (306 restaurants, 288 active, 609 restaurant-cuisine pairs) |

Run order: import the data (see `../../../SETUP.md`), then `use FoodDelivery` and `load("run_all.js")`. Set `HIGH` at the top of the file to the threshold used on the dashboard.
