# Atlas Charts pipelines (reviews)

These four pipelines are the ones pasted into the **Query** bar of the matching Atlas Charts chart (from `ANU_REVIEW_VISUALIZATION_AGG.docx`). The six number cards on the dashboard use the summary pipeline `compass_pipelines.md` (section `01_summary`).

## 1. Overall Customer Satisfaction

**Chart type:** Stacked Column  
**Encoding:** X `rating_label` (sorted by value), Y `_id` COUNT, series `satisfaction_category`  
**Source collection:** `reviews_raw`

```js
[
  {
    $addFields: {
      rating_label: {
        $concat: [{ $toString: "$rating" }, " Star"]
      },
      satisfaction_category: {
        $switch: {
          branches: [
            {
              case: { $lte: ["$rating", 2] },
              then: "Dissatisfied"
            },
            {
              case: { $eq: ["$rating", 3] },
              then: "Neutral"
            },
            {
              case: { $gte: ["$rating", 4] },
              then: "Satisfied"
            }
          ],
          default: "Other"
        }
      }
    }
  }
]
```

## 2. Top 5 Restaurants Requiring Quality Improvement

**Chart type:** Grouped Bar  
**Encoding:** X `dissatisfaction_rate` SUM, Y `restaurant` (sorted by value)  
**Source collection:** `reviews_raw`

```js
[
  {
    $group: {
      _id: "$restaurant_id",
      total_reviews: { $sum: 1 },
      negative_reviews: {
        $sum: {
          $cond: [{ $in: ["$rating", [1, 2]] }, 1, 0]
        }
      }
    }
  },
  {
    $match: {
      total_reviews: { $gte: 100 }
    }
  },
  {
    $project: {
      _id: 0,
      restaurant: "$_id",
      dissatisfaction_rate: {
        $multiply: [
          {
            $divide: ["$negative_reviews", "$total_reviews"]
          },
          100
        ]
      }
    }
  },
  {
    $sort: {
      dissatisfaction_rate: -1,
      restaurant: 1
    }
  },
  { $limit: 5 }
]
```

## 3. Major Complaints at Priority Restaurants

**Chart type:** Donut  
**Encoding:** Label `_id`, arc `complaint_count` SUM  
**Source collection:** `reviews_raw`

_The restaurant IDs in `$in` are the five restaurants returned by pipeline 2. Update them if the data snapshot changes._

```js
[
  {
    $match: {
      restaurant_id: {
        $in: [
          "REST-1205",
          "REST-1095",
          "REST-1060",
          "REST-1015",
          "REST-1281"
        ]
      },
      rating: { $in: [1, 2] },
      comment: {
        $type: "string",
        $ne: ""
      }
    }
  },
  {
    $project: {
      complaint: {
        $switch: {
          branches: [
            {
              case: {
                $eq: [
                  "$comment",
                  "Order was late and the food was cold."
                ]
              },
              then: "Delivery & Temperature"
            },
            {
              case: {
                $eq: [
                  "$comment",
                  "Disappointing quality for the price."
                ]
              },
              then: "Quality & Value"
            },
            {
              case: {
                $eq: [
                  "$comment",
                  "Missing items from the bag and no utensils included."
                ]
              },
              then: "Order Completeness"
            }
          ],
          default: "Other"
        }
      }
    }
  },
  {
    $group: {
      _id: "$complaint",
      complaint_count: { $sum: 1 }
    }
  }
]
```

## 4. Restaurant-wise Complaint Analysis

**Chart type:** Stacked Bar  
**Encoding:** X `complaint_count` SUM, Y `restaurant` (sorted by value), series `complaint`  
**Source collection:** `reviews_raw`

_Same five restaurant IDs as pipeline 3._

```js
[
  {
    $match: {
      restaurant_id: {
        $in: [
          "REST-1205",
          "REST-1095",
          "REST-1060",
          "REST-1015",
          "REST-1281"
        ]
      },
      rating: { $in: [1, 2] },
      comment: {
        $type: "string",
        $ne: ""
      }
    }
  },
  {
    $project: {
      restaurant: "$restaurant_id",
      complaint: {
        $switch: {
          branches: [
            {
              case: {
                $eq: [
                  "$comment",
                  "Order was late and the food was cold."
                ]
              },
              then: "Delivery & Temperature"
            },
            {
              case: {
                $eq: [
                  "$comment",
                  "Disappointing quality for the price."
                ]
              },
              then: "Quality & Value"
            },
            {
              case: {
                $eq: [
                  "$comment",
                  "Missing items from the bag and no utensils included."
                ]
              },
              then: "Order Completeness"
            }
          ],
          default: "Other"
        }
      }
    }
  },
  {
    $group: {
      _id: {
        restaurant: "$restaurant",
        complaint: "$complaint"
      },
      complaint_count: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      restaurant: "$_id.restaurant",
      complaint: "$_id.complaint",
      complaint_count: 1
    }
  }
]
```
