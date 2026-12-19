# Chart pipelines: Couriers (Abhinav Chabbra, 075001)

Collection: `Couriers` (2,040 documents). In Atlas Charts paste the array into the chart's **Query** bar (or build the chart from the fields shown). In Compass use Aggregations > Text view.

> These pipelines were written from the chart definitions on the dashboard (field names come from the dataset's `Couriers` documents). Re-run them in your own Atlas project and keep a screenshot of each result as evidence.

## 1. City Wise Courier Workforce (column)
Chart fields: X `city`, Y `count(_id)`, sorted by value, descending.
```js
[
  { $group: { _id: "$city", couriers: { $sum: 1 } } },
  { $sort: { couriers: -1 } }
]
```

## 2. Vehicle Type Distribution (donut)
Chart fields: Label `vehicle_type`, Arc `count(_id)`.
```js
[
  { $group: { _id: "$vehicle_type", couriers: { $sum: 1 } } },
  { $sort: { couriers: -1 } }
]
```

## 3. Average Courier Rating by City (column)
Chart fields: X `city`, Y `mean(rating)`, sorted descending.
```js
[
  { $group: { _id: "$city", avgRating: { $avg: "$rating" }, couriers: { $sum: 1 } } },
  { $sort: { avgRating: -1 } }
]
```
Tip: set the Y axis minimum to 4.4 in Atlas Charts to make the small differences visible, and say so in the chart title or notes.

## 4. Active vs Inactive Couriers (donut)
Chart fields: Label `is_active`, Arc `count(_id)`.
```js
[
  { $group: { _id: "$is_active", couriers: { $sum: 1 } } }
]
```

## 5. Courier Rating Distribution (column)
Chart fields: X `rating` (binned, 0.5), Y `count(_id)`.
```js
[
  { $bucket: {
      groupBy: "$rating",
      boundaries: [3, 3.5, 4, 4.5, 5, 5.5],
      default: "other",
      output: { couriers: { $sum: 1 } }
  } }
]
```

## 6. Reconciliation (must equal 2,040)
```js
db.Couriers.countDocuments()                       // 2040
db.Couriers.aggregate([{ $group: { _id: null, n: { $sum: 1 } } }])
db.Couriers.countDocuments({ rating: { $exists: false } })   // 0 expected
db.Couriers.countDocuments({ city: null })                    // 0 expected
```
The group totals of pipelines 1, 2, 4 and 5 must each add up to 2,040. `run_all.js` checks this automatically.

## 7. Extension: active couriers per city (not on the dashboard)
```js
[
  { $group: {
      _id: "$city",
      total: { $sum: 1 },
      active: { $sum: { $cond: ["$is_active", 1, 0] } }
  } },
  { $addFields: { activeRate: { $round: [{ $multiply: [{ $divide: ["$active", "$total"] }, 100] }, 2] } } },
  { $sort: { active: -1 } }
]
```

## 8. Extension: workforce by joining year (planned, no chart yet)
`joined_date` is stored as ISO text, so it is converted with `$toDate`.
```js
[
  { $group: { _id: { $year: { $toDate: "$joined_date" } }, couriers: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]
```
