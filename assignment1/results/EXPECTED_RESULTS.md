# Expected results and interpretation

The following were calculated from the synthetic records and generation rules. The [independent source-check script](../scripts/check_source.py) was executed; see its [actual output](source_check_output.txt). The tables are reference values; no live MongoDB execution log is included in this revision.

## Cleaning and validation

Raw 12 books, 8 members, 28 loan rows; clean 12 books, 8 members, 24 loans; quarantine 4. The 28 raw rows reconcile as 24 accepted + 4 rejected. Expected final broken loan references, missing required loan fields, invalid loan dates: all zero.

| Raw row | Loan ID | Reason |
| --- | --- | --- |
| R025 | L001 | Duplicate business ID |
| R026 | L025 | Invalid loan date or date range |
| R027 | L026 | Missing required identifier |
| R028 | L027 | Broken book/member reference |

## Query 1 — Filter, projection and sorting

Technology titles published from 2020, showing title and publication year only, sorted newest first.

| Title | Year |
| --- | ---: |
| Practical Python | 2022 |
| Introduction to Databases | 2021 |
| Computer Networks | 2020 |

This helps locate newer technology resources. Uses find filter, projection and sort.

## Query 2 — Count active and returned loans

| Status | Count |
| --- | ---: |
| Active (null return date) | 8 |
| Returned | 16 |
| Total | 24 |

Null is valid for an open loan; it is not missing data.

## Query 3 — Relationship-aware overdue loans

As of 31 January 2026 UTC, six open loans have a due date before the cutoff. A loan due on the cutoff is not classified as overdue. The query uses two lookups to show the title and member without duplicating either in loan documents.

| Loan | Book | Member | Due date |
| --- | --- | --- | --- |
| L001 | Introduction to Databases | Member 01 | 2026-01-15 |
| L004 | Data Structures | Member 04 | 2026-01-18 |
| L007 | Midnight Letters | Member 07 | 2026-01-21 |
| L010 | A Quiet Road | Member 02 | 2026-01-24 |
| L013 | Introduction to Databases | Member 05 | 2026-01-27 |
| L016 | Trade and Empires | Member 08 | 2026-01-30 |

**Action:** Review or send reminders for the six overdue loans. Two remaining active loans are not overdue at the cutoff.

## Query 4 — Borrowing by category

| Category | Loan events |
| --- | ---: |
| Technology | 14 |
| Fiction | 6 |
| History | 4 |
| Total | 24 |

Technology represents 58.33% of these borrowing events. Review whether the category needs collection attention; these are synthetic events, not real demand evidence.

## Query 5 — Most borrowed titles

| Title | Loan events |
| --- | ---: |
| Introduction to Databases | 5 |
| Practical Python | 4 |
| Computer Networks | 3 |

The librarian can monitor repeated borrowings of these titles. Individual physical copies, real lending demand or availability are not modeled.

## Limitations

The dataset is small, deliberately generated and does not represent a real institution. There is no copy-level availability, fees, reservations or historical demand data beyond January 2026. It illustrates design and querying, not causal conclusions or real inventory forecasts.
