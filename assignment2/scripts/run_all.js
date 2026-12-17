// Assignment 2: read-only review analytics. Select the correct database first.
// Change reviews_raw to your collection name if required. No credentials here.
(() => {
  const reviews = db.getCollection("reviews_raw");
  const show = (label, value) => { print("\n" + label); printjson(value); };
  const total = reviews.countDocuments({});
  show("Total documents", total);
  if (total === 0) { throw new Error("Empty or wrong collection. Select the proper database and collection."); }
  show("Invalid rating values", reviews.countDocuments({rating: {$nin: [1,2,3,4,5]}}));
  show("Invalid rating types", reviews.countDocuments({$expr: {$not: [{$in:[{$type:"$rating"},["int","long"]]}]}}));
  show("Missing/null essential fields", reviews.countDocuments({$or: ["rating","restaurant_id","customer_id","order_id","created_at"].map(f => ({[f]:null}))}));
  show("Absent comments", reviews.countDocuments({comment: {$exists:false}}));
  show("String dates", reviews.countDocuments({created_at: {$type:"string"}}));
  show("Duplicate order IDs", reviews.aggregate([{$group:{_id:"$order_id",count:{$sum:1}}},{$match:{count:{$gt:1}}}]).toArray());
  const benchmark = [
  {
    "$group": {
      "_id": null,
      "total_reviews": {
        "$sum": 1
      },
      "average_rating": {
        "$avg": "$rating"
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
    "$project": {
      "_id": 0,
      "total_reviews": 1,
      "average_rating": {
        "$round": [
          "$average_rating",
          2
        ]
      },
      "negative_reviews": 1,
      "negative_rate": {
        "$round": [
          {
            "$multiply": [
              {
                "$divide": [
                  "$negative_reviews",
                  "$total_reviews"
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
];
  const distribution = [
  {
    "$group": {
      "_id": "$rating",
      "count": {
        "$sum": 1
      }
    }
  },
  {
    "$sort": {
      "_id": 1
    }
  }
];
  const restaurantPriority = [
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
      "rate_raw": {
        "$multiply": [
          {
            "$divide": [
              "$negative_reviews",
              "$total_reviews"
            ]
          },
          100
        ]
      }
    }
  },
  {
    "$sort": {
      "rate_raw": -1,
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
      "negative_rate": {
        "$round": [
          "$rate_raw",
          2
        ]
      }
    }
  }
];
  const platformComplaints = [
  {
    "$match": {
      "rating": {
        "$in": [
          1,
          2
        ]
      }
    }
  },
  {
    "$group": {
      "_id": "$comment",
      "count": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "complaint": {
        "$switch": {
          "branches": [
            {
              "case": {
                "$eq": [
                  "$_id",
                  "Order was late and the food was cold."
                ]
              },
              "then": "Delivery and temperature"
            },
            {
              "case": {
                "$eq": [
                  "$_id",
                  "Disappointing quality for the price."
                ]
              },
              "then": "Quality and value"
            },
            {
              "case": {
                "$eq": [
                  "$_id",
                  "Missing items from the bag and no utensils included."
                ]
              },
              "then": "Order completeness"
            },
            {
              "case": {
                "$in": [
                  "$_id",
                  [
                    null,
                    ""
                  ]
                ]
              },
              "then": "No comment"
            }
          ],
          "default": "Other written feedback"
        }
      },
      "count": 1
    }
  },
  {
    "$group": {
      "_id": "$complaint",
      "count": {
        "$sum": "$count"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "complaint": "$_id",
      "count": 1
    }
  },
  {
    "$sort": {
      "count": -1,
      "complaint": 1
    }
  }
];

  const baseline = reviews.aggregate(benchmark).toArray()[0];
  const ratings = reviews.aggregate(distribution).toArray();
  const priority = reviews.aggregate(restaurantPriority).toArray();
  const complaints = reviews.aggregate(platformComplaints).toArray();
  show("Platform benchmark", baseline);
  show("Rating distribution", ratings);
  show("Problem 1: ranked restaurants", priority);
  show("Problem 2: platform negative reviews by complaint (including no comment)", complaints);
  const complaintTotal = complaints.reduce((s,r)=>s+r.count,0);
  const written = complaints.filter(r=>r.complaint!=="No comment");
  const writtenTotal = written.reduce((s,r)=>s+r.count,0);
  show("Problem 2: written feedback shares (%)", written.map(r=>({...r,share_percent:Number((100*r.count/writtenTotal).toFixed(2))})));
  const restaurantTotals = reviews.aggregate([{$group:{_id:"$restaurant_id",n:{$sum:1},neg:{$sum:{$cond:[{$in:["$rating",[1,2]]},1,0]}}}},{$group:{_id:null,total:{$sum:"$n"},negative:{$sum:"$neg"},restaurants:{$sum:1}}}]).toArray()[0];
  const topTotal = priority.reduce((s,r)=>s+r.total_reviews,0);
  const topNegative = priority.reduce((s,r)=>s+r.negative_reviews,0);
  show("Reconciliation", {source_total:total, rating_sum:ratings.reduce((s,r)=>s+r.count,0),restaurant_sum:restaurantTotals.total,restaurants:restaurantTotals.restaurants,negative_count:baseline.negative_reviews,restaurant_negative_sum:restaurantTotals.negative,complaint_sum:complaintTotal,written_negative:writtenTotal,top5_total:topTotal,top5_negative:topNegative,top5_rate_percent:topTotal?Number((100*topNegative/topTotal).toFixed(2)):null,counts_match:total===baseline.total_reviews && total===ratings.reduce((s,r)=>s+r.count,0) && total===restaurantTotals.total && baseline.negative_reviews===complaintTotal && baseline.negative_reviews===restaurantTotals.negative});
})();
