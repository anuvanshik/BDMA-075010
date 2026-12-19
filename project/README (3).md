# Output (screenshots)

| File | What it shows |
|---|---|
| `01_review_collection.png` | Source collection `reviews_raw` in Compass: 127,500 documents (fields `_id`, `rating`, `order_id`, `restaurant_id`, ...) |
| `02_review_summary.png` | Compass aggregation result: total reviews 127,500; positive 101,966; negative 12,789; neutral 12,745; average rating 4.2; 306 restaurants; positive rate 79.97; dissatisfaction rate 10.03 |
| `03_rating_distribution.png` | Atlas chart builder: Overall Customer Satisfaction (stacked column) with its query |
| `04_priority_restaurants.png` | Atlas chart builder: Top 5 Restaurants Requiring Quality Improvement (grouped bar). The image was taken while the chart showed "Updating chart...", so retake it if a clean image is needed |
| `05_major_complaints.png` | Atlas chart builder: Major Complaints at Priority Restaurants (donut) |
| `06_restaurant_complaints.png` | Atlas chart builder: Restaurant-wise Complaint Analysis (stacked bar) |

The full dashboard is in `../dashboard/dashboard_reviews.png`.

> **Note:** to keep the repository under GitHub's 100-files-per-upload limit, the six screenshots are bundled in `screenshots.pdf`. Each page is one image, in the order listed in the table above (page 1 = first row).
