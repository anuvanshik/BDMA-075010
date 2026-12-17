"""Independent check of the committed synthetic JSON, without connecting to MongoDB."""
from collections import Counter
from datetime import date
from pathlib import Path
import json

data = Path(__file__).resolve().parents[1] / "data"
books, members, loans = (
    json.loads((data / f"{name}_raw.json").read_text(encoding="utf-8"))
    for name in ("books", "members", "loans")
)
by_book = {b["_id"]: b for b in books}
by_member = {m["_id"]: m for m in members}
assert len(by_book) == len(books) == 12
assert len(by_member) == len(members) == 8
def normalize(s):
    return {"tech": "technology", "fict ion": "fiction"}.get(s.strip().lower(), s.strip().lower())
def member_type(s):
    return {"studnt": "student"}.get(s.strip().lower(), s.strip().lower())
assert all(normalize(b["category"]) in {"technology", "fiction", "history"} and 1900 <= int(b["publication_year"]) <= 2026 for b in books)
assert all(member_type(m["member_type"]) in {"student", "staff"} and date.fromisoformat(m["joined_at"]) for m in members)
seen = set()
valid, rejected = [], {}
for row in sorted(loans, key=lambda x: x["_id"]):
    key = row["loan_id"]
    reason = None
    if key in seen:
        reason = "duplicate loan_id"
    elif not all(row.get(k) for k in ("loan_id", "book_id", "member_id")):
        reason = "missing required identifier"
    elif row["book_id"] not in by_book or row["member_id"] not in by_member:
        reason = "broken book/member reference"
    elif date.fromisoformat(row["due_at"]) < date.fromisoformat(row["borrowed_at"]) or (
        row["returned_at"] is not None and date.fromisoformat(row["returned_at"]) < date.fromisoformat(row["borrowed_at"])
    ):
        reason = "invalid loan date or date range"
    seen.add(key)
    if reason:
        rejected[row["_id"]] = reason
    else:
        valid.append(row)
active = [r for r in valid if r["returned_at"] is None]
overdue = [r for r in active if date.fromisoformat(r["due_at"]) < date(2026,1,31)]
by_category = Counter(normalize(by_book[r["book_id"]]["category"]) for r in valid)
by_title = Counter(r["book_id"] for r in valid)
assert len(loans) == len(valid) + len(rejected) == 28
assert len(valid) == 24 and len(active) == 8 and len(overdue) == 6
assert by_category == Counter(technology=14, fiction=6, history=4)
assert by_title["B001"] == 5 and by_title["B002"] == 4 and by_title["B003"] == 3
print("Raw counts:", len(books), len(members), len(loans))
print("Category variants:", sum(b["category"] != normalize(b["category"]) for b in books))
print("Member type variants:", sum(m["member_type"] != member_type(m["member_type"]) for m in members))
print("String publication years:", sum(isinstance(b["publication_year"],str) for b in books))
print("Clean counts:", len(books), len(members), len(valid))
print("Rejected:", rejected)
print("Active:", len(active), "Returned:", len(valid)-len(active))
print("Overdue:", [r["loan_id"] for r in overdue])
print("Category totals:", dict(by_category))
print("Most borrowed:", by_title.most_common(3))
print("Source reconciliation: PASS (not live MongoDB output)")
