// Select the database containing the source collection first. Read-only.
(() => {
  const c = db.getCollection("reviews_raw");
  print("Database: " + db.getName() + " | Source: " + c.getName());
  if (!db.getCollectionNames().includes(c.getName()) || c.countDocuments({}) === 0) throw new Error("Select the correct database/collection first.");
  const pipelines = {
  "01_summary": [
    {
      "$group": {
        "_id": null,
        "total_reviews": {
          "$sum": 1
        },
        "average_rating": {
          "$avg": "$rating"
        },
        "restaurants": {
          "$addToSet": "$restaurant_id"
        },
        "positive_reviews": {
          "$sum": {
            "$cond": [
              {
                "$in": [
                  "$rating",
                  [
                    4,
                    5
                  ]
                ]
              },
              1,
              0
            ]
          }
        },
        "negative_reviews": {
          "$sum": {
            "$cond": [
              {
                "$in": [
                  "$rating",
                  [
                    1,
                    2
                  ]
                ]
              },
              1,
              0
            ]
          }
        },
        "neutral_reviews": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$rating",
                  3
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
        "total_reviews": 1,
        "average_rating": {
          "$round": [
            "$average_rating",
            2
          ]
        },
        "restaurants_reviewed": {
          "$size": "$restaurants"
        },
        "positive_reviews": 1,
        "negative_reviews": 1,
        "neutral_reviews": 1,
        "positive_rate": {
          "$round": [
            {
              "$multiply": [
                100,
                {
                  "$divide": [
                    "$positive_reviews",
                    "$total_reviews"
                  ]
                }
              ]
            },
            2
          ]
        },
        "dissatisfaction_rate": {
          "$round": [
            {
              "$multiply": [
                100,
                {
                  "$divide": [
                    "$negative_reviews",
                    "$total_reviews"
                  ]
                }
              ]
            },
            2
          ]
        }
      }
    }
  ],
  "02_rating_distribution": [
    {
      "$group": {
        "_id": "$rating",
        "review_count": {
          "$sum": 1
        }
      }
    },
    {
      "$project": {
        "_id": 0,
        "rating": "$_id",
        "rating_label": {
          "$concat": [
            {
              "$toString": "$_id"
            },
            " Star"
          ]
        },
        "review_count": 1,
        "satisfaction_category": {
          "$switch": {
            "branches": [
              {
                "case": {
                  "$lte": [
                    "$_id",
                    2
                  ]
                },
                "then": "Dissatisfied"
              },
              {
                "case": {
                  "$eq": [
                    "$_id",
                    3
                  ]
                },
                "then": "Neutral"
              }
            ],
            "default": "Satisfied"
          }
        }
      }
    },
    {
      "$sort": {
        "rating": -1
      }
    }
  ],
  "03_priority_restaurants": [
    {
      "$group": {
        "_id": "$restaurant_id",
        "total_reviews": {
          "$sum": 1
        },
        "negative_reviews": {
          "$sum": {
            "$cond": [
              {
                "$in": [
                  "$rating",
                  [
                    1,
                    2
                  ]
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
      "$match": {
        "total_reviews": {
          "$gte": 100
        }
      }
    },
    {
      "$set": {
        "raw_rate": {
          "$divide": [
            "$negative_reviews",
            "$total_reviews"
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
        "total_reviews": 1,
        "negative_reviews": 1,
        "dissatisfaction_rate": {
          "$round": [
            {
              "$multiply": [
                100,
                {
                  "$divide": [
                    "$negative_reviews",
                    "$total_reviews"
                  ]
                }
              ]
            },
            2
          ]
        }
      }
    }
  ],
  "04_priority_complaints": [
    {
      "$match": {
        "restaurant_id": {
          "$in": [
            "REST-1205",
            "REST-1095",
            "REST-1060",
            "REST-1015",
            "REST-1281"
          ]
        },
        "rating": {
          "$in": [
            1,
            2
          ]
        },
        "comment": {
          "$exists": true,
          "$nin": [
            null,
            ""
          ]
        }
      }
    },
    {
      "$set": {
        "complaint": {
          "$switch": {
            "branches": [
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Missing items from the bag and no utensils included."
                  ]
                },
                "then": "Order Completeness"
              },
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Order was late and the food was cold."
                  ]
                },
                "then": "Delivery & Temperature"
              },
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Disappointing quality for the price."
                  ]
                },
                "then": "Quality & Value"
              }
            ],
            "default": "Other written feedback"
          }
        }
      }
    },
    {
      "$group": {
        "_id": "$complaint",
        "complaint_count": {
          "$sum": 1
        }
      }
    },
    {
      "$project": {
        "_id": 0,
        "complaint": "$_id",
        "complaint_count": 1
      }
    },
    {
      "$sort": {
        "complaint_count": -1,
        "complaint": 1
      }
    }
  ],
  "05_restaurant_complaints": [
    {
      "$match": {
        "restaurant_id": {
          "$in": [
            "REST-1205",
            "REST-1095",
            "REST-1060",
            "REST-1015",
            "REST-1281"
          ]
        },
        "rating": {
          "$in": [
            1,
            2
          ]
        },
        "comment": {
          "$exists": true,
          "$nin": [
            null,
            ""
          ]
        }
      }
    },
    {
      "$set": {
        "complaint": {
          "$switch": {
            "branches": [
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Missing items from the bag and no utensils included."
                  ]
                },
                "then": "Order Completeness"
              },
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Order was late and the food was cold."
                  ]
                },
                "then": "Delivery & Temperature"
              },
              {
                "case": {
                  "$eq": [
                    "$comment",
                    "Disappointing quality for the price."
                  ]
                },
                "then": "Quality & Value"
              }
            ],
            "default": "Other written feedback"
          }
        }
      }
    },
    {
      "$group": {
        "_id": {
          "restaurant": "$restaurant_id",
          "complaint": "$complaint"
        },
        "complaint_count": {
          "$sum": 1
        }
      }
    },
    {
      "$project": {
        "_id": 0,
        "restaurant": "$_id.restaurant",
        "complaint": "$_id.complaint",
        "complaint_count": 1
      }
    },
    {
      "$sort": {
        "restaurant": 1,
        "complaint": 1
      }
    }
  ],
  "06_reconciliation": [
    {
      "$match": {
        "restaurant_id": {
          "$in": [
            "REST-1205",
            "REST-1095",
            "REST-1060",
            "REST-1015",
            "REST-1281"
          ]
        }
      }
    },
    {
      "$group": {
        "_id": null,
        "total_reviews": {
          "$sum": 1
        },
        "negative_reviews": {
          "$sum": {
            "$cond": [
              {
                "$in": [
                  "$rating",
                  [
                    1,
                    2
                  ]
                ]
              },
              1,
              0
            ]
          }
        },
        "written_negative": {
          "$sum": {
            "$cond": [
              {
                "$and": [
                  {
                    "$in": [
                      "$rating",
                      [
                        1,
                        2
                      ]
                    ]
                  },
                  {
                    "$ne": [
                      {
                        "$ifNull": [
                          "$comment",
                          ""
                        ]
                      },
                      ""
                    ]
                  }
                ]
              },
              1,
              0
            ]
          }
        },
        "uncommented_negative": {
          "$sum": {
            "$cond": [
              {
                "$and": [
                  {
                    "$in": [
                      "$rating",
                      [
                        1,
                        2
                      ]
                    ]
                  },
                  {
                    "$not": [
                      {
                        "$ne": [
                          {
                            "$ifNull": [
                              "$comment",
                              ""
                            ]
                          },
                          ""
                        ]
                      }
                    ]
                  }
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
        "total_reviews": 1,
        "negative_reviews": 1,
        "written_negative": 1,
        "uncommented_negative": 1,
        "dissatisfaction_rate": {
          "$round": [
            {
              "$multiply": [
                100,
                {
                  "$divide": [
                    "$negative_reviews",
                    "$total_reviews"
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
};
  for (const [name, pipeline] of Object.entries(pipelines)) {
    print("\n" + name);
    printjson(c.aggregate(pipeline).toArray());
  }
})();
