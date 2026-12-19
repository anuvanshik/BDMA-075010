// Problem 3: Order completion and cancellations (Kinchit Kharb, 075030)
// Run in mongosh with the FoodDelivery database selected.
// Paste one statement at a time, or:  load("06_problem3_orders_cancellation.js")
const orders = db.getCollection("Orders");
const mins = (later, earlier) => ({ $divide: [{ $subtract: [{ $toDate: later }, { $toDate: earlier }] }, 60000] });
const sumOf = (rows, f) => rows.reduce((s, r) => s + r[f], 0);
function check(label, actual, expected) {
  print((actual === expected ? "OK   " : "FAIL ") + label + ": " + actual + " (expected " + expected + ")");
}
function show(title, rows) { print("\n=== " + title + " ==="); rows.forEach(r => printjson(r)); }

// A. Order status (chart 1) and cancellation rate
const status = orders.aggregate([{ $group: { _id: "$status", orders: { $sum: 1 } } }]).toArray();
show("A. Order status", status);
check("all orders", sumOf(status, "orders"), 316200);
const cancelled = (status.find(s => s._id === "cancelled") || { orders: 0 }).orders;
print("Cancellation rate %: " + (cancelled / 316200 * 100).toFixed(2) + "  (expected 7.96)");

// B. Orders per month (chart 2)
const monthly = orders.aggregate([
  { $group: { _id: { $dateToString: { format: "%Y-%m", date: { $toDate: "$placed_at" } } }, totalOrders: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]).toArray();
show("B. Orders per month", monthly);
check("sum of months", sumOf(monthly, "totalOrders"), 316200);

// C. Orders per hour of the day (chart 3), hour in UTC
const hourly = orders.aggregate([
  { $group: { _id: { $hour: { $toDate: "$placed_at" } }, totalOrders: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]).toArray();
show("C. Orders per hour (UTC)", hourly);
check("sum of hours", sumOf(hourly, "totalOrders"), 316200);

// D. Average acceptance time (chart 4), orders that have accepted_at
show("D. Average acceptance minutes", orders.aggregate([
  { $match: { accepted_at: { $ne: null } } },
  { $group: { _id: null, orders: { $sum: 1 }, avgAcceptMinutes: { $avg: mins("$accepted_at", "$placed_at") } } }
]).toArray());   // expected about 4.5

// E. Delivery lifecycle (chart 5), delivered orders only
show("E. Average minutes per stage", orders.aggregate([
  { $match: { status: "delivered", accepted_at: { $ne: null }, picked_up_at: { $ne: null }, delivered_at: { $ne: null } } },
  { $group: {
      _id: null,
      orders: { $sum: 1 },
      acceptance: { $avg: mins("$accepted_at", "$placed_at") },
      acceptedToPickup: { $avg: mins("$picked_up_at", "$accepted_at") },
      pickupToDelivered: { $avg: mins("$delivered_at", "$picked_up_at") },
      totalDelivery: { $avg: mins("$delivered_at", "$placed_at") }
  } }
]).toArray());   // expected: about 4.5, 17.5, 27.5, 49.5 (49.52)

// F. Platform: share of cancellations (chart 6) AND cancellation rate per platform
show("F. Cancellations and rate by platform", orders.aggregate([
  { $group: { _id: "$platform", orders: { $sum: 1 }, cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } } } },
  { $addFields: { cancellationRatePct: { $round: [{ $multiply: [{ $divide: ["$cancelled", "$orders"] }, 100] }, 2] } } },
  { $sort: { cancelled: -1 } }
]).toArray());

// G. Cancellation rate by hour (chart 7)
const rateByHour = orders.aggregate([
  { $group: { _id: { $hour: { $toDate: "$placed_at" } }, orders: { $sum: 1 }, cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } } } },
  { $addFields: { cancellationRatePct: { $round: [{ $multiply: [{ $divide: ["$cancelled", "$orders"] }, 100] }, 2] } } },
  { $sort: { _id: 1 } }
]).toArray();
show("G. Cancellation rate by hour", rateByHour);
check("orders behind the hourly rates", sumOf(rateByHour, "orders"), 316200);

// H. Day x hour heatmap (chart 8). Day 1 = Sunday ($dayOfWeek). 'orders' shows how small the night cells are.
show("H. Day x hour cells with fewest orders (rate is unreliable there)", orders.aggregate([
  { $group: {
      _id: { day: { $dayOfWeek: { $toDate: "$placed_at" } }, hour: { $hour: { $toDate: "$placed_at" } } },
      orders: { $sum: 1 },
      cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } }
  } },
  { $addFields: { cancellationRatePct: { $round: [{ $multiply: [{ $divide: ["$cancelled", "$orders"] }, 100] }, 2] } } },
  { $sort: { orders: 1 } },
  { $limit: 10 }
]).toArray());
