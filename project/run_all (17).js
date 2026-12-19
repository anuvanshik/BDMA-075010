// Courier analysis: Abhinav Chabbra (075001)
// Run in mongosh after selecting the database that holds the Couriers collection:
//   use FoodDelivery
//   load("run_all.js")
const col = db.getCollection("Couriers");
const TOTAL = 2040;

function show(title, rows) {
  print("\n=== " + title + " ===");
  rows.forEach(r => printjson(r));
}
function sumOf(rows, field) {
  return rows.reduce((s, r) => s + r[field], 0);
}
function check(label, actual, expected) {
  print((actual === expected ? "OK   " : "FAIL ") + label + ": " + actual + " (expected " + expected + ")");
}

check("documents in Couriers", col.countDocuments(), TOTAL);
check("couriers without rating", col.countDocuments({ rating: { $exists: false } }), 0);
check("couriers without city", col.countDocuments({ city: null }), 0);

const byCity = col.aggregate([
  { $group: { _id: "$city", couriers: { $sum: 1 } } },
  { $sort: { couriers: -1 } }
]).toArray();
show("1. Couriers by city", byCity);
check("sum of city counts", sumOf(byCity, "couriers"), TOTAL);

const byVehicle = col.aggregate([
  { $group: { _id: "$vehicle_type", couriers: { $sum: 1 } } },
  { $sort: { couriers: -1 } }
]).toArray();
show("2. Couriers by vehicle type", byVehicle);
check("sum of vehicle counts", sumOf(byVehicle, "couriers"), TOTAL);

const ratingByCity = col.aggregate([
  { $group: { _id: "$city", avgRating: { $avg: "$rating" }, couriers: { $sum: 1 } } },
  { $sort: { avgRating: -1 } }
]).toArray();
show("3. Average rating by city", ratingByCity);
check("couriers behind the averages", sumOf(ratingByCity, "couriers"), TOTAL);

const byActive = col.aggregate([
  { $group: { _id: "$is_active", couriers: { $sum: 1 } } }
]).toArray();
show("4. Active vs inactive", byActive);
check("sum of active + inactive", sumOf(byActive, "couriers"), TOTAL);

const bands = col.aggregate([
  { $bucket: { groupBy: "$rating", boundaries: [3, 3.5, 4, 4.5, 5, 5.5], default: "other", output: { couriers: { $sum: 1 } } } }
]).toArray();
show("5. Rating bands", bands);
check("sum of rating bands", sumOf(bands, "couriers"), TOTAL);

show("7. Extension: active couriers per city", col.aggregate([
  { $group: { _id: "$city", total: { $sum: 1 }, active: { $sum: { $cond: ["$is_active", 1, 0] } } } },
  { $sort: { active: -1 } }
]).toArray());
