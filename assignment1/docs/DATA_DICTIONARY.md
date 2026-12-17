# Data dictionary

Types describe clean MongoDB documents unless stated otherwise. No monetary amounts are recorded.

## books

| Field | Type | Meaning / units | Allowed values | Missing valid? |
| --- | --- | --- | --- | --- |
| _id | String | Unique title identifier | B001–B012 | No |
| title | String | Catalogue title | Non-empty string | No |
| category | String | Subject classification | technology, fiction, history | No |
| publication_year | Integer | Calendar year | 1900–2026 (screening range) | No |
| shelf | Object | Embedded location | Aisle and slot | No |
| shelf.aisle | String | Shelf aisle | A, B, C | No |
| shelf.slot | Integer | Shelf position | 1–4 | No |

## members

| Field | Type | Meaning / units | Allowed values | Missing valid? |
| --- | --- | --- | --- | --- |
| _id | String | Unique member identifier | M001–M008 | No |
| display_name | String | Fictional display label | Member 01–08 | No |
| member_type | String | Borrower classification | student, staff | No |
| joined_at | BSON Date | Registration date (UTC) | Valid date, 1–8 Sep 2025 in this dataset | No |

## loans

| Field | Type | Meaning / units | Allowed values | Missing valid? |
| --- | --- | --- | --- | --- |
| _id | String | Unique borrowing identifier | L001–L024 | No |
| book_id | String | Reference to books._id | Existing book ID | No |
| member_id | String | Reference to members._id | Existing member ID | No |
| loan_period | Object | Embedded loan dates | Three date fields | No |
| loan_period.borrowed_at | BSON Date | UTC date borrowed | Valid date | No |
| loan_period.due_at | BSON Date | UTC deadline | At or after borrowing | No |
| loan_period.returned_at | BSON Date or null | UTC date returned | Null for open loan; otherwise at/after borrowing | Explicit null valid; absent invalid |

Raw books and members preserve original identifiers; raw loan documents use unique row IDs `_id`, a separate `loan_id` and top-level date strings. Clean loans use `loan_id` as their _id. In quarantine, `_id` is the raw row ID, `reason` is text, and `raw` is the complete rejected raw record. No missing quarantine fields are valid.
