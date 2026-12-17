# Assignment 1 — Campus Library Lending

**Anuvanshika Sugandh | 075010**  


## Background and objective

This assignment models a campus library using MongoDB to explore the relationships between catalogue titles, members and borrowing events. The objectives are to establish a consistent document model, identify data-quality issues and demonstrate basic and relationship-aware queries that support library operations.

## Dataset and document model

The dataset is an original synthetic library catalogue and borrowing register, separate from the food-delivery dataset used in Assignment 2. It contains fictional member identifiers and titles, with intentionally introduced defects to demonstrate reproducible data preparation. The analysis uses a fixed reference date of 31 January 2026 (UTC).

| Entity | Source records | Valid records | Unit of observation |
| --- | ---: | ---: | --- |
| Books | 12 | 12 | Catalogue title |
| Members | 8 | 8 | Library member |
| Loans | 28 | 24 | Borrowing event |

Books and members are separate collections referenced by loan documents through their identifiers. Shelf details are embedded within books, and borrowing, due and return dates are embedded within each loan. This avoids repeated title/member information while keeping event-specific data together.

[Database design and sample documents](docs/DATABASE_DESIGN.md) · [Data dictionary](docs/DATA_DICTIONARY.md)

## Data preparation and validation

The preparation workflow retains the raw records and creates normalized collections. Category and member-type variants are standardized, numeric and date types are converted, duplicate business identifiers are identified, and loan dates and references are checked. Four invalid loan rows are isolated in a quarantine collection rather than discarded without explanation.

| Quality issue | Source count | Treatment |
| --- | ---: | --- |
| Duplicate loan ID | 1 | Quarantine duplicate |
| Missing member ID | 1 | Quarantine incomplete record |
| Invalid loan date range | 1 | Quarantine invalid range |
| Broken book reference | 1 | Quarantine invalid reference |
| Category spelling/case variants | 4 | Standardize |
| Member-type variants | 2 | Standardize |
| String publication year | 1 | Convert to integer |

The independent source evaluation reconciles 28 input loan rows with 24 accepted rows and four quarantined rows. The reference clean snapshots are stored as Extended JSON.

[Cleaning and validation report](docs/DATA_QUALITY.md) · [Raw records](data/) · [Reference cleaned data](data/cleaned/) · [Source-check output](results/source_check_output.txt)

## MongoDB queries and findings

| Query | MongoDB operations | Source-derived result |
| --- | --- | --- |
| Recent technology titles | Filter, projection, sorting | Three titles published from 2020 |
| Active and returned loans | Count | 8 active, 16 returned |
| Overdue loans and member details | Lookup, match, projection | Six overdue loans |
| Borrowing by category | Lookup, group, sort | Technology: 14; fiction: 6; history: 4 |
| Most borrowed books | Group, sort, limit, lookup | Introduction to Databases: 5 loans |

The six overdue loans illustrate a priority list for follow-up. Technology accounts for 58.33% of the valid borrowing events. The results demonstrate how a librarian could review lending activity, but the synthetic dataset does not represent actual library demand.

[Full analysis and reference outputs](results/EXPECTED_RESULTS.md)

## Reproducible implementation

The database is named `bdma075010_assignment1_library`. The implementation consists of a setup/cleaning script followed by a read-only query and validation script. Both can be reproduced in the embedded mongosh environment in MongoDB Compass or from the command line.

| Sequence | Artefact | Function |
| --- | --- | --- |
| 1 | [01_create_and_clean.js](scripts/01_create_and_clean.js) | Create collections, insert source records, clean, quarantine and index |
| 2 | [02_queries_and_validation.js](scripts/02_queries_and_validation.js) | Validate normalized data and demonstrate queries |
| Reference | [check_source.py](scripts/check_source.py) | Independently reproduce source counts and analysis |

```bash
mongosh "$MONGODB_URI" --file assignment1/scripts/01_create_and_clean.js
mongosh "$MONGODB_URI" --file assignment1/scripts/02_queries_and_validation.js
```

The setup script protects existing assignment collections from accidental overwriting. Connection credentials remain outside the repository. Source-level calculations and script syntax have been checked; a live MongoDB execution log is not yet included.

## Limitations

This is a small synthetic dataset designed for database modeling and query demonstration. It does not distinguish physical book copies or model reservations, fees, or actual long-term borrowing demand.


**AI disclosure:** AI tools were used in parts of the coursework to support research planning, query development, debugging, documentation and report drafting. Specific use is disclosed in the relevant assignment documentation. The student remains responsible for validating data and outputs, understanding the implementation, and being able to explain and defend the submitted work.
