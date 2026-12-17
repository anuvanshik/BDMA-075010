# Assignment 2 — Food Delivery Review Analytics
**Name / Roll No.: [fill] | Source: Kaggle [original URL and licence]**

**Data:** 127,500 reviews, 306 restaurants, 1 Jan 2025–1 Apr 2026 (UTC). One document is one review. Fields: rating (1–5 integer), restaurant_id, order_id, customer_id, _id (string identifiers), created_at (ISO string), optional comment. References link to related entities; cross-collection matches unverified. Source checks: 0 duplicate review/order IDs, 0 invalid ratings, 37,837 absent comments. No cleaning required for the analyses; retain missing comments for rating calculations. Confirm distinct dataset from Assignment 1 and attach actual MongoDB validation output.

## Problem 1 — Restaurant quality priorities
**Question:** Which restaurants should the partner quality manager prioritize for improvement based on negative-review rates?
**Decision/method:** Full-period all reviews; negative = 1–2 stars. Group by restaurant, count all/negative, calculate negative/total × 100, require ≥100 reviews (screening threshold), sort descending and limit five. Query: queries/01_restaurant_priority.json.
**Finding:** REST-1205 leads at 16.75% (32/191); REST-1015 has 52 negatives, highest among the selected five. The five collectively have 173/1166 = 14.84%, versus 10.03% platform-wide.
**Recommendation:** Pilot targeted quality audits at the five; consider volume as well as rate. Aim toward the 10.03% benchmark and compare later review periods.

## Problem 2 — Platform complaint priorities
**Question:** Which reported complaint categories should customer experience management prioritize across the platform?
**Decision/method:** Filter full-period 1–2 star reviews, group exact comments, categorize and count, sort. Share denominator = 10,179 negative reviews with written comments. Query: queries/02_platform_complaints.json.
**Finding:** Delivery/temperature 4,069 (39.97%); quality/value 3,115 (30.60%); order completeness 2,995 (29.42%). No comment: 2,610.
**Recommendation:** Investigate dispatch and temperature-control processes first, then quality and packing; track complaint counts per 100 reviews in comparable future periods.

**Reconciliation:** Rating counts sum to 127,500; 6,293 + 6,496 = 12,789 negative reviews; 4,069 + 3,115 + 2,995 + 2,610 = 12,789. Expected results independently computed from supplied file; attach live MongoDB outputs before submission.

**Limitations:** Reported experiences do not establish causes; reviews are not all orders or unique customers; comments are template-like and sometimes absent; source authenticity to verify. Targets are proposed, not achieved.
**Repository:** https://github.com/anuvanshik/PROJECT | **Dashboard (optional):** [URL] | **AI-use disclosure:** [actual use]
