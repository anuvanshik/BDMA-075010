// Read-only validation and MongoDB basics for Assignment 1.
(function () {
  const library = db.getSiblingDB("bdma075010_assignment1_library");
  if (library.loans.countDocuments({}) === 0) throw new Error("Run script 01 first.");
  const show = (label, value) => { print("\n" + label); printjson(value); };
  const total = library.loans.countDocuments({});
  const rawTotal = library.raw_loans.countDocuments({});
  const quarantined = library.loan_quarantine.countDocuments({});
  const validBooks = library.books.countDocuments({category: {$in:["technology","fiction","history"]}, publication_year: {$type:"int",$gte:1900,$lte:2026}});
  const validMembers = library.members.countDocuments({member_type:{$in:["student","staff"]},joined_at:{$type:"date"}});
  const join = [
    {$lookup:{from:"books",localField:"book_id",foreignField:"_id",as:"book"}},
    {$lookup:{from:"members",localField:"member_id",foreignField:"_id",as:"member"}}
  ];
  const broken = library.loans.aggregate([...join,
    {$match:{$or:[{book:{$size:0}},{member:{$size:0}}]}},{$count:"n"}]).toArray()[0]?.n ?? 0;
  const invalidDates = library.loans.countDocuments({$expr:{$or:[
    {$ne:[{$type:"$loan_period.borrowed_at"},"date"]},
    {$ne:[{$type:"$loan_period.due_at"},"date"]},
    {$lt:["$loan_period.due_at","$loan_period.borrowed_at"]},
    {$and:[{$ne:["$loan_period.returned_at",null]},{$or:[
      {$ne:[{$type:"$loan_period.returned_at"},"date"]},
      {$lt:["$loan_period.returned_at","$loan_period.borrowed_at"]}
    ]}]}
  ]}});
  const missingLoans=library.loans.countDocuments({$or:[
    {book_id:null},{member_id:null},{"loan_period.borrowed_at":null},{"loan_period.due_at":null},
    {"loan_period.returned_at":{$exists:false}}
  ]});
  show("VALIDATION", {raw_loans:rawTotal,clean_loans:total,quarantined,counts_match:rawTotal===total+quarantined,
    valid_books:validBooks,valid_members:validMembers,broken_references:broken,invalid_loan_dates:invalidDates,missing_required_loan_fields:missingLoans});
  show("1. Filter, projection, sorting: technology titles published from 2020", library.books.find(
    {category:"technology",publication_year:{$gte:2020}}, {_id:0,title:1,publication_year:1}
  ).sort({publication_year:-1,title:1}).toArray());
  show("2. Count: active and returned loans", {
    active:library.loans.countDocuments({"loan_period.returned_at":null}),
    returned:library.loans.countDocuments({"loan_period.returned_at":{$type:"date"}})
  });
  const asOf = new Date("2026-01-31T00:00:00Z");
  show("3. Relationship query: overdue loans as of 2026-01-31 UTC", library.loans.aggregate([
    {$match:{"loan_period.returned_at":null,"loan_period.due_at":{$lt:asOf}}},
    ...join, {$unwind:"$book"},{$unwind:"$member"},
    {$project:{_id:1,title:"$book.title",member:"$member.display_name",due:"$loan_period.due_at"}},
    {$sort:{due:1,_id:1}}
  ]).toArray());
  show("4. Borrowing by category", library.loans.aggregate([
    {$lookup:{from:"books",localField:"book_id",foreignField:"_id",as:"book"}},
    {$unwind:"$book"},{$group:{_id:"$book.category",loans:{$sum:1}}},{$sort:{loans:-1,_id:1}}
  ]).toArray());
  show("5. Most borrowed titles", library.loans.aggregate([
    {$group:{_id:"$book_id",loans:{$sum:1}}},{$sort:{loans:-1,_id:1}},{$limit:3},
    {$lookup:{from:"books",localField:"_id",foreignField:"_id",as:"book"}},{$unwind:"$book"},
    {$project:{_id:1,title:"$book.title",loans:1}}
  ]).toArray());
})();
