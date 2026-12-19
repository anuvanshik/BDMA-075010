// Restaurant market analysis: Harshita Gangwani (075026)
// Run in mongosh after selecting the database that holds the Restaurants collection:
//   use FoodDelivery
//   load("run_all.js")
const col = db.getCollection("Restaurants");
const HIGH = 4.5;   // CONFIRM: the "highly rated" threshold used on the dashboard

function show(title, rows) {
  print("\n=== " + title + " ===");
  rows.forEach(r => printjson(r));
}
function check(label, actual, expected) {
  print((actual === expected ? "OK   " : "FAIL ") + label + ": " + actual + " (expected " + expected + ")");
}
const sumOf = (rows, f) => rows.reduce((s, r) => s + r[f], 0);

check("Total restaurants", col.countDocuments(), 306);
check("Cities covered", col.distinct("city").length, 6);
check("Price levels", col.distinct("price_level").length, 4);
check("Active restaurants", col.countDocuments({ is_active: true }), 288);

const active = col.aggregate([
  { $match: { is_active: true } },
  { $group: { _id: "$city", restaurant_count: { $sum: 1 } } },
  { $sort: { restaurant_count: -1 } }
]).toArray();
show("Active restaurants by city", active);
check("sum of active by city", sumOf(active, "restaurant_count"), 288);

const cuisines = col.aggregate([
  { $unwind: "$cuisines" },
  { $group: { _id: "$cuisines", restaurants: { $sum: 1 } } },
  { $sort: { restaurants: -1 } }
]).toArray();
show("Cuisine distribution", cuisines);
check("sum of restaurant-cuisine pairs", sumOf(cuisines, "restaurants"), 609);

const heat = col.aggregate([
  { $unwind: "$cuisines" },
  { $group: { _id: { city: "$city", cuisine: "$cuisines" }, restaurant_count: { $sum: 1 } } },
  { $sort: { restaurant_count: 1 } }
]).toArray();
print("\n=== Cuisine x city: ten thinnest cells ===");
heat.slice(0, 10).forEach(r => printjson(r));
check("sum of heatmap cells", sumOf(heat, "restaurant_count"), 609);

show("Highly rated % by city (threshold " + HIGH + ")", col.aggregate([
  { $match: { is_active: true } },
  { $group: { _id: "$city", active: { $sum: 1 }, highly_rated: { $sum: { $cond: [{ $gte: ["$average_rating", HIGH] }, 1, 0] } } } },
  { $addFields: { highly_rated_percentage: { $round: [{ $multiply: [{ $divide: ["$highly_rated", "$active"] }, 100] }, 2] } } },
  { $sort: { highly_rated_percentage: -1 } }
]).toArray());

show("Price level by city (chart still to build)", col.aggregate([
  { $group: { _id: { city: "$city", price_level: "$price_level" }, restaurants: { $sum: 1 } } },
  { $sort: { "_id.city": 1, "_id.price_level": 1 } }
]).toArray());
