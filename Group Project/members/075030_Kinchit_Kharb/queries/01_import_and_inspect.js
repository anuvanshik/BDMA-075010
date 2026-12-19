// Run in mongosh, connected to the cluster that holds the FoodDelivery database.
// Data was imported with MongoDB Compass (Add Data > Import JSON) into 6 collections.
use("FoodDelivery");

// Count and one sample document per collection
db.getCollectionNames().forEach(c => {
  print("== " + c + " : " + db.getCollection(c).countDocuments());
  printjson(db.getCollection(c).findOne());
});

// Period covered (dates are stored as ISO strings, so min/max sort correctly)
db.Orders.aggregate([
  { $group: { _id: { $type: "$placed_at" }, n: { $sum: 1 },
              first: { $min: "$placed_at" }, last: { $max: "$placed_at" } } }
]);

// Order status values
db.Orders.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }, { $sort: { n: -1 } }]);
