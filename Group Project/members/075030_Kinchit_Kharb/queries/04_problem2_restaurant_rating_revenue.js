// Problem 2: Restaurant rating vs revenue
// Rating = average of Reviews.rating. Revenue = sum of subtotal on delivered orders.
// Only restaurants with at least 100 reviews are kept.
use("FoodDelivery");

db.Orders.createIndex({ restaurant_id: 1 });
db.Reviews.createIndex({ restaurant_id: 1 });

// Build the derived collection RestaurantSummary (source collections are not changed)
db.Reviews.aggregate([
  { $group: { _id: "$restaurant_id", reviews: { $sum: 1 }, avg_rating: { $avg: "$rating" } } },
  { $match: { reviews: { $gte: 100 } } },
  { $lookup: { from: "Orders", let: { rid: "$_id" }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ["$restaurant_id", "$$rid"] }, { $eq: ["$status", "delivered"] }] } } },
      { $group: { _id: null, orders: { $sum: 1 }, revenue: { $sum: "$subtotal" } } }
  ], as: "s" } },
  { $unwind: "$s" },
  { $lookup: { from: "Restaurants", localField: "_id", foreignField: "_id", as: "r" } },
  { $unwind: "$r" },
  { $project: { name: "$r.name", city: "$r.city", reviews: 1, avg_rating: 1,
                stored_rating: "$r.average_rating", orders: "$s.orders", revenue: "$s.revenue" } },
  { $out: "RestaurantSummary" }
]);

// Reconcile (expected 306 restaurants, 291042 orders, 127500 reviews)
db.RestaurantSummary.aggregate([
  { $group: { _id: null, restaurants: { $sum: 1 }, orders: { $sum: "$orders" }, reviews: { $sum: "$reviews" } } }
]);

// Rating quartiles vs revenue (equal-sized groups of restaurants)
db.RestaurantSummary.aggregate([
  { $bucketAuto: { groupBy: "$avg_rating", buckets: 4, output: {
      restaurants: { $sum: 1 }, avg_revenue: { $avg: "$revenue" },
      avg_orders: { $avg: "$orders" }, total_orders: { $sum: "$orders" } } } }
]);

// Pearson correlation between rating and revenue
db.RestaurantSummary.aggregate([
  { $group: { _id: null, n: { $sum: 1 }, sx: { $sum: "$avg_rating" }, sy: { $sum: "$revenue" },
      sxy: { $sum: { $multiply: ["$avg_rating", "$revenue"] } },
      sxx: { $sum: { $multiply: ["$avg_rating", "$avg_rating"] } },
      syy: { $sum: { $multiply: ["$revenue", "$revenue"] } } } },
  { $project: { n: 1, r: { $divide: [
      { $subtract: [{ $multiply: ["$n", "$sxy"] }, { $multiply: ["$sx", "$sy"] }] },
      { $sqrt: { $multiply: [
        { $subtract: [{ $multiply: ["$n", "$sxx"] }, { $multiply: ["$sx", "$sx"] }] },
        { $subtract: [{ $multiply: ["$n", "$syy"] }, { $multiply: ["$sy", "$sy"] }] } ] } } ] } } }
]);

// Does Restaurants.average_rating match the rating computed from Reviews?
db.RestaurantSummary.aggregate([
  { $addFields: { diff: { $abs: { $subtract: ["$avg_rating", "$stored_rating"] } } } },
  { $group: { _id: null, restaurants: { $sum: 1 }, avg_abs_diff: { $avg: "$diff" },
      differ_by_over_0_1: { $sum: { $cond: [{ $gt: ["$diff", 0.1] }, 1, 0] } },
      within_0_01: { $sum: { $cond: [{ $lte: ["$diff", 0.01] }, 1, 0] } } } }
]);

// Highest and lowest rated 10 restaurants
db.RestaurantSummary.find({}, { name: 1, city: 1, reviews: 1, avg_rating: 1, stored_rating: 1, orders: 1, revenue: 1 })
  .sort({ avg_rating: -1 }).limit(10);
db.RestaurantSummary.find({}, { name: 1, city: 1, reviews: 1, avg_rating: 1, orders: 1, revenue: 1 })
  .sort({ avg_rating: 1 }).limit(10);
