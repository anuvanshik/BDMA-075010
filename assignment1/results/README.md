# Execution evidence and screenshot checklist

The Assignment 1 instructions ask for runnable creation, insertion and query commands, sample documents, a relationship diagram and data cleaning evidence. Screenshots are not explicitly mandated in the supplied assignment image, but the following are useful proof from MongoDB Compass.

1. **Database overview:** show `bdma075010_assignment1_library` and seven collections (raw_books, raw_members, raw_loans, books, members, loans, loan_quarantine).
2. **Before and after:** capture the setup script's raw counts, clean counts and four quarantine entries. If there is not enough space, use two screenshots.
3. **Document design:** open one book and one loan document; expand shelf or loan_period to show embedded fields and references. The design diagram and sample documents already exist in docs.
4. **MongoDB basics:** capture the query script outputs for the filter/projection/sort and active/returned counts.
5. **Relationship-aware analysis:** capture the overdue lookup result and borrowing by category. Capture the validation output showing counts_match true and zero broken references / invalid dates / missing required fields.

Suggested names: 01_collections.png, 02_cleaning.png, 03_document_design.png, 04_basic_queries.png, 05_relationship_queries.png. Images are optional if your actual console outputs already provide the required evidence; follow any additional professor instructions.

Save actual output in `results/execution_output.txt` or a short Markdown file. Never fabricate screenshots or commit a URI, password or account credentials. Check the values against [expected results](EXPECTED_RESULTS.md). No Atlas Charts dashboard is necessary for this assignment: the emphasis is MongoDB modeling, preparation and basics.

**Status:** Actual MongoDB execution evidence is pending. The expected results are based on the synthetic source records.
