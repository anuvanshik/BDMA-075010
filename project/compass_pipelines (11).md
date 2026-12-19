# Compass pipelines

Paste each block into Compass > Aggregations > Text view (collection named in the member README / `queries/README.md`). Each block is one pipeline.

## 01_summary

```json
[
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_items": {
        "$sum": 1
      },
      "available_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                true
              ]
            },
            1,
            0
          ]
        }
      },
      "unavailable_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                false
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$group": {
      "_id": null,
      "total_items": {
        "$sum": "$total_items"
      },
      "available_items": {
        "$sum": "$available_items"
      },
      "unavailable_items": {
        "$sum": "$unavailable_items"
      },
      "restaurants": {
        "$sum": 1
      },
      "affected_restaurants": {
        "$sum": {
          "$cond": [
            {
              "$gt": [
                "$unavailable_items",
                0
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "total_items": 1,
      "available_items": 1,
      "unavailable_items": 1,
      "restaurants": 1,
      "affected_restaurants": 1,
      "availability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$available_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      },
      "affected_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$affected_restaurants",
                  "$restaurants"
                ]
              }
            ]
          },
          2
        ]
      },
      "unavailability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$unavailable_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  }
]
```

## 02_gap_distribution

```json
[
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_items": {
        "$sum": 1
      },
      "available_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                true
              ]
            },
            1,
            0
          ]
        }
      },
      "unavailable_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                false
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$group": {
      "_id": "$unavailable_items",
      "restaurant_count": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "unavailable_items": "$_id",
      "restaurant_count": 1
    }
  },
  {
    "$sort": {
      "unavailable_items": 1
    }
  }
]
```

## 03_category_analysis

```json
[
  {
    "$group": {
      "_id": "$category",
      "total_items": {
        "$sum": 1
      },
      "available_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                true
              ]
            },
            1,
            0
          ]
        }
      },
      "unavailable_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                false
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "category": "$_id",
      "total_items": 1,
      "available_items": 1,
      "unavailable_items": 1,
      "unavailability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$unavailable_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  },
  {
    "$sort": {
      "total_items": -1,
      "category": 1
    }
  }
]
```

## 04_most_unavailable_items

```json
[
  {
    "$match": {
      "is_available": false
    }
  },
  {
    "$group": {
      "_id": "$item_name",
      "unavailable_count": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "item": "$_id",
      "unavailable_count": 1
    }
  },
  {
    "$sort": {
      "unavailable_count": -1,
      "item": 1
    }
  },
  {
    "$limit": 8
  }
]
```

## 05_priority_restaurants

```json
[
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_items": {
        "$sum": 1
      },
      "available_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                true
              ]
            },
            1,
            0
          ]
        }
      },
      "unavailable_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                false
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$set": {
      "raw_rate": {
        "$divide": [
          "$unavailable_items",
          "$total_items"
        ]
      }
    }
  },
  {
    "$sort": {
      "raw_rate": -1,
      "_id": 1
    }
  },
  {
    "$limit": 5
  },
  {
    "$project": {
      "_id": 0,
      "restaurant": "$_id",
      "total_items": 1,
      "available_items": 1,
      "unavailable_items": 1,
      "unavailability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$unavailable_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  }
]
```

## 06_priority_reconciliation

```json
[
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_items": {
        "$sum": 1
      },
      "available_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                true
              ]
            },
            1,
            0
          ]
        }
      },
      "unavailable_items": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$is_available",
                false
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$set": {
      "raw_rate": {
        "$divide": [
          "$unavailable_items",
          "$total_items"
        ]
      }
    }
  },
  {
    "$sort": {
      "raw_rate": -1,
      "_id": 1
    }
  },
  {
    "$limit": 5
  },
  {
    "$project": {
      "_id": 0,
      "restaurant": "$_id",
      "total_items": 1,
      "available_items": 1,
      "unavailable_items": 1,
      "unavailability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$unavailable_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  },
  {
    "$group": {
      "_id": null,
      "total_items": {
        "$sum": "$total_items"
      },
      "available_items": {
        "$sum": "$available_items"
      },
      "unavailable_items": {
        "$sum": "$unavailable_items"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "total_items": 1,
      "available_items": 1,
      "unavailable_items": 1,
      "unavailability_rate": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$unavailable_items",
                  "$total_items"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  }
]
```
