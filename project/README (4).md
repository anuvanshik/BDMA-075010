# Queries (reviews, `reviews_raw`)

| File | Use |
|---|---|
| `chart_pipelines.md` | The four pipelines pasted into the Atlas Charts query bar (from `ANU_REVIEW_VISUALIZATION_AGG.docx`), with chart type and encoding |
| `compass_pipelines.md` (section `01_summary`) | Totals, average rating, positive / negative / neutral counts, rates. Feeds the six number cards |
| `compass_pipelines.md` (section `02_rating_distribution`) | Reviews per star rating with satisfaction category |
| `compass_pipelines.md` (section `03_priority_restaurants`) | Five restaurants with the highest dissatisfaction rate (at least 100 reviews) |
| `compass_pipelines.md` (section `04_priority_complaints`) | Complaint categories across the five restaurants |
| `compass_pipelines.md` (section `05_restaurant_complaints`) | Complaint categories per restaurant |
| `compass_pipelines.md` (section `06_reconciliation`) | Checks: 1,166 reviews, 173 negative, 137 written, 36 without comment |
| `run_all.js` | Runs all six in mongosh. Select the right database first; it only reads data |

**How to run in Compass:** open `reviews_raw` > Aggregations > Text view, paste the whole array from one numbered JSON file and press Run. Do not paste the JavaScript wrapper of `run_all.js` into the Aggregations tab; use it in mongosh instead.

**Important:** the numbered JSON files and `run_all.js` come from the group's query pack, whose own README states they were reconstructed from the original data and screenshots and not exported from a live Atlas session. Treat the expected numbers as source-file checks, and take your own screenshots after running them in your Atlas to serve as evidence.
