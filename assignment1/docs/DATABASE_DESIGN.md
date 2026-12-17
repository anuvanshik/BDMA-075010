# Database design and generation rules

## Domain and purpose

A fictional university library catalogs book titles, registers members and records their loans. One book document represents a title (not an individual physical copy); one member document represents a fictional patron; one loan document represents a borrowing event. The system does not model individual copies or inventory limits.

## Relationships

```mermaid
erDiagram
  BOOKS ||--o{ LOANS : "book_id references _id"
  MEMBERS ||--o{ LOANS : "member_id references _id"
  BOOKS {
    string _id PK
    string title
    string category
    int publication_year
    object shelf
  }
  MEMBERS {
    string _id PK
    string display_name
    string member_type
    date joined_at
  }
  LOANS {
    string _id PK
    string book_id FK
    string member_id FK
    object loan_period
  }
```

| Relationship | Design decision |
| --- | --- |
| Book to loans | One-to-many reference, `loans.book_id` → `books._id` |
| Member to loans | One-to-many reference, `loans.member_id` → `members._id` |
| Book shelf | Embedded `shelf` object: aisle and slot belong to a title and are read together |
| Loan dates | Embedded `loan_period`: borrowing, due and return timestamps belong to the same event |

References avoid repeating title and member information in multiple loan documents. They also avoid unbounded loan arrays inside book/member records. Embedded objects keep small related attributes together without a join. MongoDB does not enforce these foreign references automatically, so the cleaning and validation scripts check them explicitly.

## Generation rules

The data are entirely synthetic, created for this assignment. There is no external dataset licence or actual personal data. Titles and member labels are fictional examples; no names, emails or phone numbers from real library users are included.

- 12 titles use IDs B001–B012, four titles per intended category (technology, fiction, history). Years range from 2016 to 2024; shelf aisles A–C each have four positions.
- Eight fictional members use M001–M008 and display labels Member 01–08. Six are students and two are staff. Joining dates are 1–8 September 2025.
- 24 intended events have IDs L001–L024, recorded 1–24 January 2026. Members cycle M001–M008. The book sequence is deliberately varied (see raw file); each due date is borrowing date + 14 days. Every third loan starting with L001 is open (null return date); other loans are returned after seven days.
- Raw row IDs R001–R028 differ from loan business IDs to allow a deliberate duplicate loan to exist before cleaning.
- Known defects: one publication year is a string, four category values need normalization (case, spaces or controlled spelling aliases), two member type labels need correction. Four extra loan rows deliberately contain a duplicate, an invalid date range, a missing identifier and a broken reference. No loan dates or IDs are guessed to fix these problems.
- All date-only source values use YYYY-MM-DD, converted to BSON dates at midnight UTC. Analysis is fixed at 2026-01-31T00:00:00Z, so results do not change over time.

[Raw books](../data/books_raw.json), [raw members](../data/members_raw.json), [raw loans](../data/loans_raw.json). The self-contained setup script contains the same arrays.

## Sample cleaned documents (illustrative Extended JSON)

**books**

```json
{"_id":"B001","title":"Introduction to Databases","category":"technology","publication_year":2021,"shelf":{"aisle":"A","slot":1}}
```

**members**

```json
{"_id":"M001","display_name":"Member 01","member_type":"student","joined_at":{"$date":"2025-09-01T00:00:00Z"}}
```

**loans**

```json
{"_id":"L001","book_id":"B001","member_id":"M001","loan_period":{"borrowed_at":{"$date":"2026-01-01T00:00:00Z"},"due_at":{"$date":"2026-01-15T00:00:00Z"},"returned_at":null}}
```

The clean loan ID is unique by MongoDB's intrinsic _id index. Additional indexes on book_id, member_id and return/due fields support searches. The raw collections stay intact for audit; the quarantine collection records rejected source rows and reasons.
