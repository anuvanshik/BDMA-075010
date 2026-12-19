# Queries: Abhinav Chabbra (075001)

| File | Purpose |
|---|---|
| `chart_pipelines.md` | The five dashboard pipelines, the reconciliation checks and two extensions (active couriers per city, workforce by joining year) |
| `run_all.js` | The same pipelines in one mongosh script; prints each result and checks that every group adds up to 2,040 couriers |

Run order: import the data (see `../../../SETUP.md`), then `use FoodDelivery` and `load("run_all.js")`. Every line starting with `OK` is a passed check.
