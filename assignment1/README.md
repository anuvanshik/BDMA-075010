# Assignment 1 — Campus Library Lending

**Anuvanshika Sugandh (075010)**  
BDMA — MongoDB Basics & Data Preparation (individual)

This synthetic campus library database demonstrates how books, members and loans can be organized, checked and queried in MongoDB. The objective is to help a librarian identify overdue borrowings and understand lending activity. This dataset is original synthetic data, separate from the food delivery review data used in Assignment 2.

## Dataset and design

| Collection | Raw documents | Clean documents | Unit of observation |
| --- | ---: | ---: | --- |
| Books | 12 | 12 | One catalogue title |
| Members | 8 | 8 | One fictional library member |
| Loans | 28 | 24 | One borrowing event |
| Loan quarantine | — | 4 | One excluded raw loan row |

[Expected clean snapshots](data/cleaned/) are independently derived reference files in Extended JSON, not a MongoDB export. The raw dataset contains deliberately introduced category/type/date/reference and duplicate issues. Clean collections preserve valid records and quarantine rejected rows. See [generation rules and schema](docs/DATABASE_DESIGN.md), [field dictionary](docs/DATA_DICTIONARY.md), and [quality report](docs/DATA_QUALITY.md).

To reproduce independent source checks, run `python assignment1/scripts/check_source.py` from the repository root. See [the captured source-check output](results/source_check_output.txt).

## MongoDB implementation in Compass

1. Connect to your own MongoDB Atlas deployment or a local MongoDB server in Compass. Create/use a new database named `bdma075010_assignment1_library`. Avoid using the shared food-delivery database.
2. Open the [setup script](scripts/01_create_and_clean.js) on GitHub, choose Raw or copy its source. Open the embedded MongoDB Shell (mongosh) in Compass, paste the **entire script**, and run it. It creates collections, inserts the three raw datasets, normalizes types and labels, creates clean collections, preserves rejected loans in `loan_quarantine`, and adds indexes. It refuses to overwrite existing assignment collections. Do not run the setup a second time after success.
3. Refresh the database list in Compass. Confirm the raw and clean counts shown above. The raw JSON files in the data folder are also available for inspection; the setup script already inserts them, so do not import them again.
4. Copy the [query and validation script](scripts/02_queries_and_validation.js) into the shell and run it. Inspect the validation, filters, projections, sort, counts, and cross-collection aggregations.
5. Save actual shell outputs and optional screenshots in accordance with [the evidence checklist](results/README.md). Compare output against [expected results](results/EXPECTED_RESULTS.md).

If using installed mongosh instead, connect to the database using your personal URI, then use the scripts from the repository root:

```bash
mongosh "$MONGODB_URI" --file assignment1/scripts/01_create_and_clean.js
mongosh "$MONGODB_URI" --file assignment1/scripts/02_queries_and_validation.js
```

Keep the URI local; never commit credentials. The scripts explicitly select the assignment database.

## Key findings

- Four raw loan rows are excluded: one duplicate business ID, one invalid date range, one missing member ID and one nonexistent book ID.
- Of 24 valid loans, 16 are returned and 8 are open; 6 open loans are overdue as of the fixed analysis date of 31 January 2026 (UTC). Follow up on those six.
- Technology accounts for 14 of 24 borrowing events. Introduction to Databases is most borrowed (5 events). These figures illustrate how a librarian might prioritize collection review; synthetic counts do not establish real-world demand.

## Submission checklist

[Official BDMA assignment and submission guidelines](https://adityadua.com/BDMA/assignments.html). The assignment requires reproducible artefacts and actual query results, not screenshots alone. After completing the MongoDB execution, submit this individual repository link through the LMS. No dashboard is required for Assignment 1.

| Requirement | Where demonstrated |
| --- | --- |
| Create and document synthetic data | [Raw data](data/), [generation rules](docs/DATABASE_DESIGN.md) |
| Identify and explain relationships | [Design diagram](docs/DATABASE_DESIGN.md) |
| Describe fields, validity and units | [Data dictionary](docs/DATA_DICTIONARY.md) |
| Clean and validate, before/after evidence | [Cleaning log](docs/DATA_QUALITY.md), setup and validation scripts |
| MongoDB basics and relationship-aware queries | [Query script](scripts/02_queries_and_validation.js), [expected results](results/EXPECTED_RESULTS.md) |

AI tools were used in parts of the coursework to support research planning, query development, debugging, documentation and report drafting. Specific use is disclosed in the relevant assignment documentation. The student remains responsible for validating data and outputs, understanding the implementation, and being able to explain and defend the submitted work.
