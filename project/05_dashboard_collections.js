// Dashboard source collections (built with $out so Atlas Charts can read them directly).
// Charts reads these small result collections; no query is typed inside Charts.
// Run these in mongosh one at a time, after 04_problem2_restaurant_rating_revenue.js
// (RatingQuartiles reads the RestaurantSummary collection created there).
use("FoodDelivery");

// 1. LateByVehicle: late rate per vehicle type (3 documents)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] } } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $unwind: "$c" },
  { $group: { _id: "$c.vehicle_type", orders: { $sum: 1 }, avg_mins: { $avg: "$mins" }, late: { $sum: { $cond: [{ $gte: ["$mins", 40] }, 1, 0] } } } },
  { $project: { _id: 0, vehicle_type: "$_id", orders: 1, late: 1, avg_mins: { $round: ["$avg_mins", 2] }, late_rate_pct: { $round: [{ $multiply: [{ $divide: ["$late", "$orders"] }, 100] }, 2] } } },
  { $out: "LateByVehicle" }
]);

// 2. LateByCity: late rate per courier city (6 documents)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] } } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $unwind: "$c" },
  { $group: { _id: "$c.city", orders: { $sum: 1 }, avg_mins: { $avg: "$mins" }, late: { $sum: { $cond: [{ $gte: ["$mins", 40] }, 1, 0] } } } },
  { $project: { _id: 0, city: "$_id", orders: 1, late: 1, avg_mins: { $round: ["$avg_mins", 2] }, late_rate_pct: { $round: [{ $multiply: [{ $divide: ["$late", "$orders"] }, 100] }, 2] } } },
  { $out: "LateByCity" }
]);

// 3. DeliveryTimeBands: delivered orders per 10-minute band (4 documents)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $project: { mins: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] } } },
  { $bucket: { groupBy: "$mins", boundaries: [0, 10, 20, 30, 40, 50], default: "other", output: { orders: { $sum: 1 } } } },
  { $project: { _id: 0, band_start: "$_id", orders: 1, band: { $concat: [{ $toString: "$_id" }, " to under ", { $toString: { $add: ["$_id", 10] } }, " min"] } } },
  { $out: "DeliveryTimeBands" }
]);

// 4. LateByCityVehicle: late rate per city and vehicle type (18 documents, used by the heatmap)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] } } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $unwind: "$c" },
  { $group: { _id: { city: "$c.city", vehicle_type: "$c.vehicle_type" }, orders: { $sum: 1 }, late: { $sum: { $cond: [{ $gte: ["$mins", 40] }, 1, 0] } } } },
  { $project: { _id: 0, city: "$_id.city", vehicle_type: "$_id.vehicle_type", orders: 1, late: 1, late_rate_pct: { $round: [{ $multiply: [{ $divide: ["$late", "$orders"] }, 100] }, 2] } } },
  { $out: "LateByCityVehicle" }
]);

// 5. RatingQuartiles: average revenue per rating quartile (4 documents)
db.RestaurantSummary.aggregate([
  { $bucketAuto: { groupBy: "$avg_rating", buckets: 4, output: { restaurants: { $sum: 1 }, avg_revenue: { $avg: "$revenue" }, avg_orders: { $avg: "$orders" } } } },
  { $project: { _id: 0, restaurants: 1, avg_revenue: { $round: ["$avg_revenue", 0] }, avg_orders: { $round: ["$avg_orders", 0] }, rating_band: { $concat: [{ $toString: { $round: ["$_id.min", 2] } }, " to ", { $toString: { $round: ["$_id.max", 2] } }] } } },
  { $out: "RatingQuartiles" }
]);

// The scatter chart reads RestaurantSummary directly (306 documents).

// Reconciliation: expected [ 3, 6, 4, 18, 4 ] documents, and every order total = 291,042
[db.LateByVehicle.countDocuments(), db.LateByCity.countDocuments(), db.DeliveryTimeBands.countDocuments(),
 db.LateByCityVehicle.countDocuments(), db.RatingQuartiles.countDocuments()];
db.LateByCityVehicle.aggregate([{ $group: { _id: null, orders: { $sum: "$orders" }, late: { $sum: "$late" } } }]); // 291042 / 48940

// Optional check: how skewed is revenue? (a few very large restaurants are visible in the scatter chart)
db.RestaurantSummary.find({}, { name: 1, city: 1, orders: 1, revenue: 1, avg_rating: 1 }).sort({ revenue: -1 }).limit(5);

// Optional, not used in the dashboard: late rate by month
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] } } },
  { $group: { _id: { $substrBytes: ["$placed_at", 0, 7] }, orders: { $sum: 1 }, late: { $sum: { $cond: [{ $gte: ["$mins", 40] }, 1, 0] } } } },
  { $project: { _id: 0, month: "$_id", orders: 1, late: 1, late_rate_pct: { $round: [{ $multiply: [{ $divide: ["$late", "$orders"] }, 100] }, 2] } } },
  { $sort: { month: 1 } }
]);
