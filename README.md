# BDMA | Assignment 2 — Food Delivery Review Analytics

Two distinct business decisions analysed with MongoDB Compass and optional Atlas Charts.

## Source and setup
- Source: Kaggle, reviews.jsonl, supplied by the student. **Fill in the original dataset URL, licence/permission and real/synthetic status before submission.**
- Confirm this is not the dataset used in Assignment 1.
- Snapshot: 1 January 2025 to 1 April 2026 UTC; 127,500 individual reviews, 306 restaurant identifiers. IDs link logically to restaurant, customer and order collections; referential integrity requires those collections and has not been checked.
- Fields: _id (unique review ID), order_id, restaurant_id, customer_id (string references), rating (integer 1–5), created_at (ISO-8601 string), comment (optional string). No changes necessary for these queries. Missing comments remain in rating analysis.
- Import reviews.jsonl into Compass in the correct project database as reviews_raw (or adjust script collection name). No credentials or raw data included here.
- In Aggregations > Text Mode paste each JSON array in queries/ and click Run. Alternatively select the database in mongosh and run load("C:/path/to/queries/run_all.js"); or paste the complete JS into the selected shell. The script is read-only.
- Capture query output, validation and reconciliation; replace/add actual MongoDB results in results/. Files prefixed expected_ are independent calculations from the raw supplied file, not MongoDB execution evidence.

## Problem 1 — Restaurant quality intervention
Which restaurants should the partner quality manager prioritize for improvement based on their negative-review rates?
Population: all reviews, full period. Negative reviews are ratings 1–2; rate = negative reviews / all reviews at that restaurant × 100. Rank restaurants with at least 100 reviews (chosen screening rule; all 306 qualify), highest exact rates first, tie by ID, top five.
Finding: REST-1205 has highest rate (16.75%; 32/191). Five combined: 173/1166 or 14.84%, versus 12789/127500 = 10.03%. REST-1015 has 52 negative reviews, highest among selected five. Investigate both rate and volume. Pilot the five restaurants; target the platform benchmark and monitor comparable subsequent review windows. No claim of statistical significance or achieved improvement.

## Problem 2 — Platform service improvement
Which reported complaint categories account for the largest share of written negative reviews across the platform?
Stakeholder: customer experience and operations manager. Decision: prioritize platform-wide service process investigations. Population: all ratings 1–2 across full period, then written feedback for category share. Group exact comment text, map to categories, count and rank. Among 10179 written negative reviews, 4069 delivery/temperature (39.97%), 3115 quality/value (30.60%), 2995 completeness (29.42%). A further 2610 negative reviews lack a comment. Investigate dispatch/packaging first while retaining other priorities. No causal or demand conclusions.

## Verification
Expected source file totals: 127500 documents, 127500 unique review IDs and order IDs; no invalid rating values, missing essential fields or null values; 37837 absent comments, 127500 string dates. Distribution 6293,6496,12745,31903,70063; sum 127500. Negative total 12789; complaints 10179 written + 2610 without comment. Use run_all.js and retain actual output. If results differ investigate before claiming reconciliation.
Limitations: reviews are not all orders or unique customers, only nine distinct non-missing comment texts, no operational causality, potential selection bias, no proof of source authenticity. No dates converted as full-period analysis needs no date operations.

## Dashboard (optional support; not a substitute for queries)
Reuse rating distribution and existing restaurant ranking chart if scope matches. Problem 2 needs a NEW chart with full-platform negatives (previous chart filtered to top five). Use 02_written_complaints_chart.json, Grouped Bar or Donut, complaint category and SUM(count). No filters limiting restaurants. Add dashboard link and screenshot if used.

## Before submission
Fill data provenance, owner/roll number, Assignment 1 dataset confirmation. Add actual MongoDB outputs, dashboard link (if used), evidence of validation, and one-pager. Keep credentials and unlicensed raw data out of GitHub. AI assistance: disclose actual usage and independently verify all calculations and queries.
 
## Files
- [One-page assignment summary](ONE_PAGER.md)
- [MongoDB validation and analysis script](queries/run_all.js)
- [Problem 1 pipeline](queries/01_restaurant_priority.json)
- [Problem 2 pipeline](queries/02_platform_complaints.json)
- [Expected restaurant results](results/expected_restaurant_priority.csv)
- [Expected complaint results](results/expected_platform_complaints.csv)
