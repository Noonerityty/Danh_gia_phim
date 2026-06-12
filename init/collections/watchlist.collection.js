db.createCollection("watchlist", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "imdbId", "addedAt"],
      properties: {
        userId:     { bsonType: "objectId" },
        imdbId:     { bsonType: "string" },
        addedAt:    { bsonType: "date" }
      }
    }
  }
});