# Atlas Charts pipelines (menu)

These four pipelines are the ones pasted into the **Query** bar of the matching Atlas Charts chart (from `SARTHAK_MENU_VISUALIZATION_AGG.docx`). The six number cards on the dashboard use the summary pipeline `compass_pipelines.md` (section `01_summary`).

## 1. Distribution of Menu Availability Gaps

**Chart type:** Grouped Column  
**Encoding:** X `unavailable_items` (category, text), Y `restaurant_count` SUM  
**Source collection:** `menu_raw`

```js
[
  {
    $group: {
      _id: "$restaurant_id",
      unavailable_items: {
        $sum: {
          $cond: [
            { $eq: ["$is_available", false] },
            1,
            0
          ]
        }
      }
    }
  },
  {
    $group: {
      _id: "$unavailable_items",
      restaurant_count: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      unavailable_items: { $toString: "$_id" },
      restaurant_count: 1
    }
  }
]
```

## 2. Category-wise Menu Availability Analysis

**Chart type:** Stacked Column  
**Encoding:** X `category`, Y item count  
**Source collection:** `menu_raw`

_The dashboard screenshot labels the Y axis count(item_name); the totals (3,585 / 1,542 / 1,115 / 1,102) are the same as `total_items` returned by this pipeline._

```js
[
  {
    $group: {
      _id: "$category",
      total_items: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      total_items: 1
    }
  },
  {
    $sort: {
      total_items: -1
    }
  }
]
```

## 3. Most Unavailable Menu Items

**Chart type:** Grouped Bar  
**Encoding:** X `unavailable_count` SUM, Y `item` (sorted by value)  
**Source collection:** `menu_raw`

```js
[
  {
    $group: {
      _id: "$item_name",
      total_listings: { $sum: 1 },
      unavailable_count: {
        $sum: {
          $cond: [
            { $eq: ["$is_available", false] },
            1,
            0
          ]
        }
      }
    }
  },
  {
    $sort: {
      unavailable_count: -1,
      _id: 1
    }
  },
  {
    $limit: 8
  },
  {
    $project: {
      _id: 0,
      item: "$_id",
      total_listings: 1,
      unavailable_count: 1,
      unavailability_rate: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$unavailable_count",
                  "$total_listings"
                ]
              },
              100
            ]
          },
          2
        ]
      }
    }
  }
]
```

## 4. Priority Restaurants — Menu Availability

**Chart type:** Table  
**Encoding:** Group `restaurant`; values MAX of `total_items`, `available_items`, `unavailable_items`, `unavailability_rate`  
**Source collection:** `menu_raw`

```js
[
  {
    $group: {
      _id: "$restaurant_id",
      total_items: { $sum: 1 },
      unavailable_items: {
        $sum: {
          $cond: [
            { $eq: ["$is_available", false] },
            1,
            0
          ]
        }
      }
    }
  },
  {
    $set: {
      unavailability_rate: {
        $multiply: [
          {
            $divide: [
              "$unavailable_items",
              "$total_items"
            ]
          },
          100
        ]
      }
    }
  },
  {
    $sort: {
      unavailability_rate: -1,
      _id: 1
    }
  },
  {
    $limit: 5
  },
  {
    $project: {
      _id: 0,
      restaurant: "$_id",
      total_items: 1,
      unavailable_items: 1,
      available_items: {
        $subtract: [
          "$total_items",
          "$unavailable_items"
        ]
      },
      unavailability_rate: {
        $round: ["$unavailability_rate", 2]
      }
    }
  }
]
```
