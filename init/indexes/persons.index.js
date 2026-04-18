db.persons.createIndex({ fullName: "text" }, { name: "idx_persons_fulltext" });
