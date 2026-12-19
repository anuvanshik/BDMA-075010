// Problem 1: Courier delivery time and late-delivery rate
// Delivery minutes = delivered_at - picked_up_at. "Late" = THRESHOLD_MINS or more.
// Sensitivity check: change THRESHOLD_MINS to 35 and run again.
use("FoodDelivery");
const THRESHOLD_MINS = 40;

const minutes = { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$picked_up_at" }] }, 60000] };
const lateRate = { $round: [{ $multiply: [{ $divide: ["$late", "$orders"] }, 100] }, 2] };

// Delivery time distribution (used to justify the threshold)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $project: { mins: minutes } },
  { $group: { _id: null, orders: { $sum: 1 }, avg_mins: { $avg: "$mins" },
              min_mins: { $min: "$mins" }, max_mins: { $max: "$mins" } } }
]);
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $project: { mins: minutes } },
  { $bucket: { groupBy: "$mins", boundaries: [0, 10, 20, 30, 40, 50, 60, 90, 1000],
               default: "other", output: { orders: { $sum: 1 } } } }
]);

// 1A. By courier vehicle type (reconcile: orders sum = 291,042, late sum = 48,940 at threshold 40)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: minutes } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $unwind: "$c" },
  { $group: { _id: "$c.vehicle_type", orders: { $sum: 1 }, avg_mins: { $avg: "$mins" },
              late: { $sum: { $cond: [{ $gte: ["$mins", THRESHOLD_MINS] }, 1, 0] } } } },
  { $project: { orders: 1, late: 1, avg_mins: { $round: ["$avg_mins", 2] }, late_rate_pct: lateRate } },
  { $sort: { late_rate_pct: -1 } }
]);

// 1B. By courier city (same reconciliation)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: minutes } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $unwind: "$c" },
  { $group: { _id: "$c.city", orders: { $sum: 1 }, avg_mins: { $avg: "$mins" },
              late: { $sum: { $cond: [{ $gte: ["$mins", THRESHOLD_MINS] }, 1, 0] } } } },
  { $project: { orders: 1, late: 1, avg_mins: { $round: ["$avg_mins", 2] }, late_rate_pct: lateRate } },
  { $sort: { late_rate_pct: -1 } }
]);

// 1C. Individual couriers with at least 100 delivered orders: highest late rate (sort -1)
// Change sort to 1 for the lowest late rates.
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $addFields: { mins: minutes } },
  { $group: { _id: "$courier_id", orders: { $sum: 1 }, avg_mins: { $avg: "$mins" },
              late: { $sum: { $cond: [{ $gte: ["$mins", THRESHOLD_MINS] }, 1, 0] } } } },
  { $match: { orders: { $gte: 100 } } },
  { $project: { orders: 1, avg_mins: { $round: ["$avg_mins", 2] }, late_rate_pct: lateRate } },
  { $sort: { late_rate_pct: -1 } },
  { $limit: 10 }
]);

// 1D. How many couriers qualify (threshold 100) and reconcile total orders (expected 2040 / 1933 / 291042)
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $group: { _id: "$courier_id", orders: { $sum: 1 } } },
  { $group: { _id: null, couriers: { $sum: 1 },
              with_100_plus: { $sum: { $cond: [{ $gte: ["$orders", 100] }, 1, 0] } },
              total_orders: { $sum: "$orders" } } }
]);
