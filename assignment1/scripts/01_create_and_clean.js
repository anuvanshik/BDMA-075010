// BDMA Assignment 1 — synthetic campus library.
// Paste the entire script into Compass's embedded mongosh, or run with mongosh.
// Creates a dedicated database. No existing data is deleted or overwritten.
(function () {
  const library = db.getSiblingDB("bdma075010_assignment1_library");
  const names = ["raw_books", "raw_members", "raw_loans", "books", "members", "loans", "loan_quarantine"];
  if (library.getCollectionNames().some(n => names.includes(n))) {
    throw new Error("Assignment collections already exist. Do not run setup twice; use script 02 instead.");
  }
  const rawBooks = [
  {
    "_id": "B001",
    "title": "Introduction to Databases",
    "category": "TECHNOLOGY",
    "publication_year": "2021",
    "shelf": {
      "aisle": "A",
      "slot": 1
    }
  },
  {
    "_id": "B002",
    "title": "Practical Python",
    "category": "technology",
    "publication_year": 2022,
    "shelf": {
      "aisle": "A",
      "slot": 2
    }
  },
  {
    "_id": "B003",
    "title": "Computer Networks",
    "category": "tech",
    "publication_year": 2020,
    "shelf": {
      "aisle": "A",
      "slot": 3
    }
  },
  {
    "_id": "B004",
    "title": "Data Structures",
    "category": "technology",
    "publication_year": 2019,
    "shelf": {
      "aisle": "A",
      "slot": 4
    }
  },
  {
    "_id": "B005",
    "title": "The Paper Garden",
    "category": "fiction",
    "publication_year": 2018,
    "shelf": {
      "aisle": "B",
      "slot": 1
    }
  },
  {
    "_id": "B006",
    "title": "Midnight Letters",
    "category": "Fict ion",
    "publication_year": 2023,
    "shelf": {
      "aisle": "B",
      "slot": 2
    }
  },
  {
    "_id": "B007",
    "title": "A Quiet Road",
    "category": "fiction",
    "publication_year": 2020,
    "shelf": {
      "aisle": "B",
      "slot": 3
    }
  },
  {
    "_id": "B008",
    "title": "The Hill Station",
    "category": "fiction",
    "publication_year": 2017,
    "shelf": {
      "aisle": "B",
      "slot": 4
    }
  },
  {
    "_id": "B009",
    "title": "Cities Through Time",
    "category": "history",
    "publication_year": 2018,
    "shelf": {
      "aisle": "C",
      "slot": 1
    }
  },
  {
    "_id": "B010",
    "title": "Modern India",
    "category": " History ",
    "publication_year": 2021,
    "shelf": {
      "aisle": "C",
      "slot": 2
    }
  },
  {
    "_id": "B011",
    "title": "Trade and Empires",
    "category": "history",
    "publication_year": 2016,
    "shelf": {
      "aisle": "C",
      "slot": 3
    }
  },
  {
    "_id": "B012",
    "title": "Everyday History",
    "category": "history",
    "publication_year": 2024,
    "shelf": {
      "aisle": "C",
      "slot": 4
    }
  }
];
  const rawMembers = [
  {
    "_id": "M001",
    "display_name": "Member 01",
    "member_type": "studnt",
    "joined_at": "2025-09-01"
  },
  {
    "_id": "M002",
    "display_name": "Member 02",
    "member_type": " STUDENT ",
    "joined_at": "2025-09-02"
  },
  {
    "_id": "M003",
    "display_name": "Member 03",
    "member_type": "student",
    "joined_at": "2025-09-03"
  },
  {
    "_id": "M004",
    "display_name": "Member 04",
    "member_type": "student",
    "joined_at": "2025-09-04"
  },
  {
    "_id": "M005",
    "display_name": "Member 05",
    "member_type": "student",
    "joined_at": "2025-09-05"
  },
  {
    "_id": "M006",
    "display_name": "Member 06",
    "member_type": "student",
    "joined_at": "2025-09-06"
  },
  {
    "_id": "M007",
    "display_name": "Member 07",
    "member_type": "staff",
    "joined_at": "2025-09-07"
  },
  {
    "_id": "M008",
    "display_name": "Member 08",
    "member_type": "staff",
    "joined_at": "2025-09-08"
  }
];
  const rawLoans = [
  {
    "_id": "R001",
    "loan_id": "L001",
    "book_id": "B001",
    "member_id": "M001",
    "borrowed_at": "2026-01-01",
    "due_at": "2026-01-15",
    "returned_at": null
  },
  {
    "_id": "R002",
    "loan_id": "L002",
    "book_id": "B002",
    "member_id": "M002",
    "borrowed_at": "2026-01-02",
    "due_at": "2026-01-16",
    "returned_at": "2026-01-09"
  },
  {
    "_id": "R003",
    "loan_id": "L003",
    "book_id": "B003",
    "member_id": "M003",
    "borrowed_at": "2026-01-03",
    "due_at": "2026-01-17",
    "returned_at": "2026-01-10"
  },
  {
    "_id": "R004",
    "loan_id": "L004",
    "book_id": "B004",
    "member_id": "M004",
    "borrowed_at": "2026-01-04",
    "due_at": "2026-01-18",
    "returned_at": null
  },
  {
    "_id": "R005",
    "loan_id": "L005",
    "book_id": "B001",
    "member_id": "M005",
    "borrowed_at": "2026-01-05",
    "due_at": "2026-01-19",
    "returned_at": "2026-01-12"
  },
  {
    "_id": "R006",
    "loan_id": "L006",
    "book_id": "B005",
    "member_id": "M006",
    "borrowed_at": "2026-01-06",
    "due_at": "2026-01-20",
    "returned_at": "2026-01-13"
  },
  {
    "_id": "R007",
    "loan_id": "L007",
    "book_id": "B006",
    "member_id": "M007",
    "borrowed_at": "2026-01-07",
    "due_at": "2026-01-21",
    "returned_at": null
  },
  {
    "_id": "R008",
    "loan_id": "L008",
    "book_id": "B002",
    "member_id": "M008",
    "borrowed_at": "2026-01-08",
    "due_at": "2026-01-22",
    "returned_at": "2026-01-15"
  },
  {
    "_id": "R009",
    "loan_id": "L009",
    "book_id": "B001",
    "member_id": "M001",
    "borrowed_at": "2026-01-09",
    "due_at": "2026-01-23",
    "returned_at": "2026-01-16"
  },
  {
    "_id": "R010",
    "loan_id": "L010",
    "book_id": "B007",
    "member_id": "M002",
    "borrowed_at": "2026-01-10",
    "due_at": "2026-01-24",
    "returned_at": null
  },
  {
    "_id": "R011",
    "loan_id": "L011",
    "book_id": "B008",
    "member_id": "M003",
    "borrowed_at": "2026-01-11",
    "due_at": "2026-01-25",
    "returned_at": "2026-01-18"
  },
  {
    "_id": "R012",
    "loan_id": "L012",
    "book_id": "B009",
    "member_id": "M004",
    "borrowed_at": "2026-01-12",
    "due_at": "2026-01-26",
    "returned_at": "2026-01-19"
  },
  {
    "_id": "R013",
    "loan_id": "L013",
    "book_id": "B001",
    "member_id": "M005",
    "borrowed_at": "2026-01-13",
    "due_at": "2026-01-27",
    "returned_at": null
  },
  {
    "_id": "R014",
    "loan_id": "L014",
    "book_id": "B002",
    "member_id": "M006",
    "borrowed_at": "2026-01-14",
    "due_at": "2026-01-28",
    "returned_at": "2026-01-21"
  },
  {
    "_id": "R015",
    "loan_id": "L015",
    "book_id": "B010",
    "member_id": "M007",
    "borrowed_at": "2026-01-15",
    "due_at": "2026-01-29",
    "returned_at": "2026-01-22"
  },
  {
    "_id": "R016",
    "loan_id": "L016",
    "book_id": "B011",
    "member_id": "M008",
    "borrowed_at": "2026-01-16",
    "due_at": "2026-01-30",
    "returned_at": null
  },
  {
    "_id": "R017",
    "loan_id": "L017",
    "book_id": "B003",
    "member_id": "M001",
    "borrowed_at": "2026-01-17",
    "due_at": "2026-01-31",
    "returned_at": "2026-01-24"
  },
  {
    "_id": "R018",
    "loan_id": "L018",
    "book_id": "B005",
    "member_id": "M002",
    "borrowed_at": "2026-01-18",
    "due_at": "2026-02-01",
    "returned_at": "2026-01-25"
  },
  {
    "_id": "R019",
    "loan_id": "L019",
    "book_id": "B001",
    "member_id": "M003",
    "borrowed_at": "2026-01-19",
    "due_at": "2026-02-02",
    "returned_at": null
  },
  {
    "_id": "R020",
    "loan_id": "L020",
    "book_id": "B012",
    "member_id": "M004",
    "borrowed_at": "2026-01-20",
    "due_at": "2026-02-03",
    "returned_at": "2026-01-27"
  },
  {
    "_id": "R021",
    "loan_id": "L021",
    "book_id": "B004",
    "member_id": "M005",
    "borrowed_at": "2026-01-21",
    "due_at": "2026-02-04",
    "returned_at": "2026-01-28"
  },
  {
    "_id": "R022",
    "loan_id": "L022",
    "book_id": "B006",
    "member_id": "M006",
    "borrowed_at": "2026-01-22",
    "due_at": "2026-02-05",
    "returned_at": null
  },
  {
    "_id": "R023",
    "loan_id": "L023",
    "book_id": "B003",
    "member_id": "M007",
    "borrowed_at": "2026-01-23",
    "due_at": "2026-02-06",
    "returned_at": "2026-01-30"
  },
  {
    "_id": "R024",
    "loan_id": "L024",
    "book_id": "B002",
    "member_id": "M008",
    "borrowed_at": "2026-01-24",
    "due_at": "2026-02-07",
    "returned_at": "2026-01-31"
  },
  {
    "_id": "R025",
    "loan_id": "L001",
    "book_id": "B001",
    "member_id": "M001",
    "borrowed_at": "2026-01-01",
    "due_at": "2026-01-15",
    "returned_at": null
  },
  {
    "_id": "R026",
    "loan_id": "L025",
    "book_id": "B005",
    "member_id": "M002",
    "borrowed_at": "2026-01-15",
    "due_at": "2026-01-10",
    "returned_at": null
  },
  {
    "_id": "R027",
    "loan_id": "L026",
    "book_id": "B002",
    "borrowed_at": "2026-01-18",
    "due_at": "2026-02-01",
    "returned_at": null
  },
  {
    "_id": "R028",
    "loan_id": "L027",
    "book_id": "B999",
    "member_id": "M004",
    "borrowed_at": "2026-01-18",
    "due_at": "2026-02-01",
    "returned_at": null
  }
];

  names.forEach(n => library.createCollection(n));
  library.raw_books.insertMany(rawBooks);
  library.raw_members.insertMany(rawMembers);
  library.raw_loans.insertMany(rawLoans);
  print("RAW COUNTS");
  printjson({ books: library.raw_books.countDocuments({}), members: library.raw_members.countDocuments({}), loans: library.raw_loans.countDocuments({}) });

  // Raw records stay unchanged. Normalize recorded spelling and types into clean collections.
  const cleanBooks = library.raw_books.aggregate([
    { $set: { category: { $toLower: { $trim: { input: "$category" } } },
              publication_year: { $convert: { input: "$publication_year", to: "int", onError: null, onNull: null } } } },
    { $set: { category: { $switch: { branches: [
        { case: { $eq: ["$category", "tech"] }, then: "technology" },
        { case: { $eq: ["$category", "fict ion"] }, then: "fiction" }
      ], default: "$category" } } } }
  ]).toArray();
  const cleanMembers = library.raw_members.aggregate([
    { $set: { member_type: { $toLower: { $trim: { input: "$member_type" } } },
        joined_at: { $convert: { input: "$joined_at", to: "date", onError: null, onNull: null } } } },
    { $set: { member_type: { $cond: [{ $eq: ["$member_type", "studnt"] }, "student", "$member_type"] } } }
  ]).toArray();
  const bookIds = new Set(cleanBooks.map(b => b._id));
  const memberIds = new Set(cleanMembers.map(m => m._id));
  if (cleanBooks.some(b => !["technology","fiction","history"].includes(b.category) ||
      b.publication_year == null || b.publication_year < 1900 || b.publication_year > 2026) ||
      cleanMembers.some(m => !["student","staff"].includes(m.member_type) || !m.joined_at)) {
    throw new Error("Unexpected invalid book/member records. Review raw data before continuing.");
  }
  library.books.insertMany(cleanBooks);
  library.members.insertMany(cleanMembers);

  // Deduplicate loan business IDs. Keep earliest raw row ID and quarantine extra rows.
  const uniqueLoans = library.raw_loans.aggregate([
    { $sort: { _id: 1 } },
    { $group: { _id: "$loan_id", chosen: { $first: "$$ROOT" }, rows: { $push: "$$ROOT" } } }
  ]).toArray();
  const accepted = [], rejected = [];
  const parse = value => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const dt = new Date(value + "T00:00:00Z");
    return Number.isNaN(dt.valueOf()) || dt.toISOString().slice(0,10) !== value ? null : dt;
  };
  for (const grouped of uniqueLoans) {
    for (const extra of grouped.rows.slice(1)) rejected.push({ _id: extra._id, reason: "duplicate loan_id", raw: extra });
    const r = grouped.chosen;
    const borrowed = parse(r.borrowed_at), due = parse(r.due_at);
    const returned = r.returned_at === null ? null : parse(r.returned_at);
    let reason = null;
    if (!r.loan_id || !r.book_id || !r.member_id) reason = "missing required identifier";
    else if (!bookIds.has(r.book_id) || !memberIds.has(r.member_id)) reason = "broken book/member reference";
    else if (!borrowed || !due || due < borrowed ||
             (r.returned_at !== null && (!returned || returned < borrowed))) reason = "invalid loan date or date range";
    if (reason) rejected.push({ _id: r._id, reason, raw: r });
    else accepted.push({ _id: r.loan_id, book_id: r.book_id, member_id: r.member_id,
      loan_period: { borrowed_at: borrowed, due_at: due, returned_at: returned } });
  }
  library.loans.insertMany(accepted);
  library.loan_quarantine.insertMany(rejected);
  library.loans.createIndex({ book_id: 1 });
  library.loans.createIndex({ member_id: 1 });
  library.loans.createIndex({ "loan_period.returned_at": 1, "loan_period.due_at": 1 });

  print("CLEAN COUNTS AND QUARANTINE");
  printjson({ books: library.books.countDocuments({}), members: library.members.countDocuments({}),
    loans: library.loans.countDocuments({}), loan_quarantine: library.loan_quarantine.countDocuments({}) });
  printjson(library.loan_quarantine.find({}, { reason: 1, "raw.loan_id": 1 }).sort({ _id: 1 }).toArray());
  print("SAMPLE CLEAN DOCUMENTS");
  printjson(library.books.findOne({ _id: "B001" }));
  printjson(library.members.findOne({ _id: "M001" }));
  printjson(library.loans.findOne({ _id: "L001" }));
})();
