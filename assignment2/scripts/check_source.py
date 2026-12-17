"""Recalculate Assignment 2 reference counts from the local JSONL, without MongoDB."""
import collections
import hashlib
import json
import pathlib
import sys

CATEGORIES = {
    "Order was late and the food was cold.": "Delivery and temperature",
    "Disappointing quality for the price.": "Quality and value",
    "Missing items from the bag and no utensils included.": "Order completeness",
    None: "No comment",
    "": "No comment",
}

def main(path):
    digest = hashlib.sha256()
    ratings = collections.Counter()
    comments = collections.Counter()
    total_by_rest = collections.Counter()
    neg_by_rest = collections.Counter()
    ids = {f: set() for f in ("_id", "order_id", "restaurant_id", "customer_id")}
    required = (*ids, "rating", "created_at")
    missing_required = invalid_rating = missing_comment = total = 0
    dates = []
    with path.open("rb") as source:
        for line in source:
            digest.update(line)
            if not line.strip():
                continue
            row = json.loads(line)
            total += 1
            missing_required += any(row.get(f) is None for f in required)
            rating = row.get("rating")
            if type(rating) is not int or not 1 <= rating <= 5:
                invalid_rating += 1
                continue
            for field in ids:
                ids[field].add(row.get(field))
            dates.append(row.get("created_at"))
            ratings[rating] += 1
            restaurant = row.get("restaurant_id")
            total_by_rest[restaurant] += 1
            missing_comment += "comment" not in row
            if rating <= 2:
                neg_by_rest[restaurant] += 1
                comments[CATEGORIES.get(row.get("comment"), "Other written feedback")] += 1
    if invalid_rating or missing_required:
        raise ValueError(f"Quality checks failed: {invalid_rating=} {missing_required=}")
    negative = ratings[1] + ratings[2]
    written = negative - comments["No comment"]
    priority = sorted(
        (r for r, n in total_by_rest.items() if n >= 100),
        key=lambda r: (-neg_by_rest[r] / total_by_rest[r], r),
    )[:5]
    print("SHA-256:", digest.hexdigest())
    print("Documents:", total, "Unique IDs:", {k: len(v) for k, v in ids.items()})
    print("Missing required fields:", missing_required, "Invalid ratings:", invalid_rating)
    print("Missing comments:", missing_comment)
    print("Date range:", min(dates), max(dates))
    print("Rating distribution:", dict(sorted(ratings.items())))
    print("Platform negative reviews:", negative, f"({negative / total:.2%})")
    print("Restaurant priority:")
    for r in priority:
        n, neg = total_by_rest[r], neg_by_rest[r]
        print(r, n, neg, f"{neg / n:.2%}")
    print("Complaint categories:")
    for label, count in comments.most_common():
        share = "N/A" if label == "No comment" else f"{count / written:.2%}"
        print(label, count, share)
    assert sum(ratings.values()) == total == sum(total_by_rest.values())
    assert sum(comments.values()) == negative == sum(neg_by_rest.values())
    print("Reconciliation: PASS")

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python check_source.py /path/to/reviews.jsonl")
    main(pathlib.Path(sys.argv[1]))
