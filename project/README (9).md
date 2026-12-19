# Queries (menu, `menu_raw`)

| File | Use |
|---|---|
| `chart_pipelines.md` | The four pipelines pasted into the Atlas Charts query bar (from `SARTHAK_MENU_VISUALIZATION_AGG.docx`), with chart type and encoding |
| `compass_pipelines.md` (section `01_summary`) | Totals, available / unavailable items, affected restaurants and rates. Feeds the six number cards |
| `compass_pipelines.md` (section `02_gap_distribution`) | Number of restaurants by count of unavailable items |
| `compass_pipelines.md` (section `03_category_analysis`) | Items and unavailability rate per category |
| `compass_pipelines.md` (section `04_most_unavailable_items`) | Eight items with the most unavailable listings |
| `compass_pipelines.md` (section `05_priority_restaurants`) | Five restaurants with the highest unavailability rate |
| `compass_pipelines.md` (section `06_priority_reconciliation`) | Check: 118 items, 95 available, 23 unavailable, 19.49% combined rate |
| `run_all.js` | Runs all six in mongosh. Select the right database first; it only reads data |

**How to run in Compass:** open `menu_raw` > Aggregations > Text view, paste the whole array from one numbered JSON file and press Run. Do not paste the JavaScript wrapper of `run_all.js` into the Aggregations tab; use it in mongosh instead.

**Important:** the numbered JSON files and `run_all.js` come from the group's query pack, whose own README states they were reconstructed from the original data and screenshots and not exported from a live Atlas session. Treat the expected numbers as source-file checks, and take your own screenshots after running them in your Atlas to serve as evidence.
