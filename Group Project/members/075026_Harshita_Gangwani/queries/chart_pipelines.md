# Chart pipelines: Restaurants (Harshita Gangwani, 075026)

Collection: `Restaurants` (306 documents). Paste a pipeline into the chart's **Query** bar in Atlas Charts, or into Compass (Aggregations > Text view).

> These pipelines were written from the chart definitions on the dashboard, using the field names of the `Restaurants` documents (`city`, `cuisines[]`, `price_level`, `average_rating`, `is_active`). Re-run them in your own Atlas project and keep a screenshot of each result as evidence. The dashboard may have used derived collections (fields `restaurant_count` and `highly rated percentage`); these pipelines produce the same numbers directly from `Restaurants`.

## 1. Number cards
```js
db.Restaurants.countDocuments()                      // Total Restaurants: 306
db.Restaurants.distinct("city").length               // Cities Covered: 6
db.Restaurants.distinct("price_level").length        // Price Level: 4
```

## 2. Active Restaurants by City (column)
```js
[
  { $match: { is_active: true } },
  { $group: { _id: "$city", restaurant_count: { $sum: 1 } } },
  { $sort: { restaurant_count: -1 } }
]
```
Expected: New York 74, Los Angeles 61, San Francisco 43, Chicago 40, Austin 39, Seattle 31 (total 288).

## 3. Cuisine Distribution (column)
A restaurant has an array of cuisines, so `$unwind` makes one row per restaurant-cuisine pair.
```js
[
  { $unwind: "$cuisines" },
  { $group: { _id: "$cuisines", restaurants: { $sum: 1 } } },
  { $sort: { restaurants: -1 } }
]
```
Expected: Mexican 103, Italian 94, American 93, Indian 58, Burgers 51, Japanese 49, Chinese 42, Pizza 40, Thai 40, Mediterranean 39 (total 609).

## 4. Cuisine Availability Across Cities (heatmap)
Chart fields: X `city`, Y `cuisine`, colour `sum(restaurant_count)`.
```js
[
  { $unwind: "$cuisines" },
  { $group: { _id: { city: "$city", cuisine: "$cuisines" }, restaurant_count: { $sum: 1 } } },
  { $project: { _id: 0, city: "$_id.city", cuisine: "$_id.cuisine", restaurant_count: 1 } },
  { $sort: { cuisine: 1, city: 1 } }
]
```
Thin cells (fewest restaurants) for the "limited options" question:
```js
[
  { $unwind: "$cuisines" },
  { $group: { _id: { city: "$city", cuisine: "$cuisines" }, restaurant_count: { $sum: 1 } } },
  { $sort: { restaurant_count: 1 } },
  { $limit: 10 }
]
```

## 5. Highly Rated Restaurants by City, % (bar)
The threshold is a placeholder: set `HIGH` to the value the dashboard used.
```js
const HIGH = 4.5;   // CONFIRM: threshold used for "highly rated"
[
  { $match: { is_active: true } },
  { $group: {
      _id: "$city",
      active: { $sum: 1 },
      highly_rated: { $sum: { $cond: [{ $gte: ["$average_rating", HIGH] }, 1, 0] } }
  } },
  { $addFields: { highly_rated_percentage: { $round: [{ $multiply: [{ $divide: ["$highly_rated", "$active"] }, 100] }, 2] } } },
  { $sort: { highly_rated_percentage: -1 } }
]
```
Expected percentages: Seattle ≈ 45, Chicago 37.5, San Francisco ≈ 30, Los Angeles ≈ 28, New York ≈ 27, Austin ≈ 23.

## 6. Price Level by City (stacked column), the missing chart for Q4
```js
[
  { $group: { _id: { city: "$city", price_level: "$price_level" }, restaurants: { $sum: 1 } } },
  { $project: { _id: 0, city: "$_id.city", price_level: "$_id.price_level", restaurants: 1 } },
  { $sort: { city: 1, price_level: 1 } }
]
```
Share of each price level inside a city (to see which level dominates):
```js
[
  { $group: { _id: { city: "$city", price_level: "$price_level" }, n: { $sum: 1 } } },
  { $group: { _id: "$_id.city", total: { $sum: "$n" }, levels: { $push: { price_level: "$_id.price_level", n: "$n" } } } },
  { $unwind: "$levels" },
  { $project: { _id: 0, city: "$_id", price_level: "$levels.price_level", restaurants: "$levels.n",
                share_pct: { $round: [{ $multiply: [{ $divide: ["$levels.n", "$total"] }, 100] }, 1] } } },
  { $sort: { city: 1, share_pct: -1 } }
]
```
In Atlas Charts: stacked column, X `city`, Y `count(_id)`, Series `price_level`.

## 7. Reconciliation
```js
db.Restaurants.countDocuments()                              // 306
db.Restaurants.countDocuments({ is_active: true })           // 288
db.Restaurants.countDocuments({ is_active: false })          // 18
db.Restaurants.aggregate([{ $group: { _id: null, pairs: { $sum: { $size: "$cuisines" } } } }])   // 609
```
