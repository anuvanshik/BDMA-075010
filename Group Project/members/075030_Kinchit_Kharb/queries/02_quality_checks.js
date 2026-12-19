use("FoodDelivery");

// 1. Delivered orders with a missing courier / pickup time / delivery time (expected 0)
db.Orders.countDocuments({ status: "delivered",
  $or: [{ courier_id: null }, { picked_up_at: null }, { delivered_at: null }] });

// 2. Delivered before pickup (expected 0)
db.Orders.countDocuments({ status: "delivered", $expr: { $lt: ["$delivered_at", "$picked_up_at"] } });

// 3. Ratings outside 1-5 or null (expected 0)
db.Reviews.countDocuments({ $or: [{ rating: { $lt: 1 } }, { rating: { $gt: 5 } }, { rating: null }] });

// 4. Negative or null order totals (expected 0)
db.Orders.countDocuments({ $or: [{ total: { $lt: 0 } }, { total: null }] });

// 5. Orphan orders: courier_id that does not exist in Couriers (expected [])
db.Orders.aggregate([
  { $match: { courier_id: { $ne: null } } },
  { $lookup: { from: "Couriers", localField: "courier_id", foreignField: "_id", as: "c" } },
  { $match: { c: { $size: 0 } } },
  { $count: "orphan_orders" }
]).toArray();

// 6. More than one review for the same order (expected [])
db.Reviews.aggregate([
  { $group: { _id: "$order_id", n: { $sum: 1 } } },
  { $match: { n: { $gt: 1 } } },
  { $count: "orders_with_multiple_reviews" }
]).toArray();

// 7. Which order statuses do reviews belong to? (all 127,500 are delivered)
db.Reviews.aggregate([
  { $lookup: { from: "Orders", localField: "order_id", foreignField: "_id", as: "o" } },
  { $unwind: "$o" },
  { $group: { _id: "$o.status", reviews: { $sum: 1 } } }
]);

// 8. Review restaurant differs from the order's restaurant (expected [])
db.Reviews.aggregate([
  { $lookup: { from: "Orders", localField: "order_id", foreignField: "_id", as: "o" } },
  { $unwind: "$o" },
  { $match: { $expr: { $ne: ["$restaurant_id", "$o.restaurant_id"] } } },
  { $count: "mismatch" }
]).toArray();

// 9. Order subtotal differs from the sum of its items' line_total (expected [])
db.Orders.aggregate([
  { $match: { status: "delivered" } },
  { $project: { subtotal: 1, itemsSum: { $sum: "$items.line_total" } } },
  { $match: { $expr: { $gt: [{ $abs: { $subtract: ["$subtotal", "$itemsSum"] } }, 0.01] } } },
  { $count: "subtotal_mismatch" }
]).toArray();
