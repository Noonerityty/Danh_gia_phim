db.createCollection("reviews", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "imdbId", "content", "rating", "createdAt", "isActive"],
      properties: {
        userId:    { bsonType: "string" },
        imdbId:    { bsonType: "string" },
        content:   { bsonType: "string", minLength: 1, maxLength: 5000 },
        rating:    { bsonType: "int", minimum: 1, maximum: 10 },
        username:  { bsonType: "string" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
        isActive:  { bsonType: "bool" }
      }
    }
  }
});
