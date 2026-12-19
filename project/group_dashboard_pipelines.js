// Group problem dashboard (shared): five charts + checks
// Database: FoodDelivery (collections Orders, Reviews, Couriers, Restaurants)
//   use FoodDelivery
//   load("group_dashboard_pipelines.js")
// These pipelines reproduce the five tiles of the group dashboard from the source collections.
// Re-run them in your own Atlas project and keep a screenshot of the output as evidence.
const sumOf = (rows, f) => rows.reduce((s, r) => s + r[f], 0);
function check(label, actual, expected) {
  print((actual === expected ? "OK   " : "FAIL ") + label + ": " + actual + " (expected " + expected + ")");
}
function show(title, rows) { print("\n=== " + title + " ==="); rows.forEach(r => printjson(r)); }

// 1. Order Status: Delivered vs Cancelled (donut)
const status = db.getCollection("Orders").aggregate([
  { $group: { _id: "$status", orders: { $sum: 1 } } }
]).toArray();
show("1. Order status", status);
check("all orders", sumOf(status, "orders"), 316200);
const cancelled = (status.find(s => s._id === "cancelled") || { orders: 0 }).orders;
print("Cancellation rate %: " + (cancelled / 316200 * 100).toFixed(2) + "  (expected 7.96)");

// 2. Customer Satisfaction: rating distribution (column)
const ratings = db.getCollection("Reviews").aggregate([
  { $group: { _id: "$rating", totalReviews: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]).toArray();
show("2. Reviews per rating", ratings);
check("all reviews", sumOf(ratings, "totalReviews"), 127500);

// 3. Courier distribution by vehicle type (donut)
const vehicles = db.getCollection("Couriers").aggregate([
  { $group: { _id: "$vehicle_type", couriers: { $sum: 1 } } },
  { $sort: { couriers: -1 } }
]).toArray();
show("3. Couriers by vehicle type", vehicles);
check("all couriers", sumOf(vehicles, "couriers"), 2040);

// 4. Average delivery time in minutes (number card): order placed to delivered, delivered orders only
show("4. Average delivery time (placed_at to delivered_at)", db.getCollection("Orders").aggregate([
  { $match: { status: "delivered", delivered_at: { $ne: null } } },
  { $group: {
      _id: null,
      deliveredOrders: { $sum: 1 },
      avgMinutes: { $avg: { $divide: [{ $subtract: [{ $toDate: "$delivered_at" }, { $toDate: "$placed_at" }] }, 60000] } }
  } },
  { $project: { _id: 0, deliveredOrders: 1, avgMinutes: { $round: ["$avgMinutes", 2] } } }
]).toArray());   // expected 291042 orders, about 49.52 minutes

// 5. City-wise average restaurant rating (column): mean of the STORED Restaurants.average_rating
show("5. Average stored restaurant rating by city", db.getCollection("Restaurants").aggregate([
  { $group: { _id: "$city", avgRating: { $avg: "$average_rating" }, restaurants: { $sum: 1 } } },
  { $sort: { avgRating: -1 } }
]).toArray());   // expected Seattle 4.3485 ... Austin 4.2346

// Check: the review-based rating (used by Anuvanshika and Kinchit) is a different number
show("5b. Average rating computed from reviews", db.getCollection("Reviews").aggregate([
  { $group: { _id: null, avgRating: { $avg: "$rating" } } },
  { $project: { _id: 0, avgRating: { $round: ["$avgRating", 2] } } }
]).toArray());   // expected 4.20
