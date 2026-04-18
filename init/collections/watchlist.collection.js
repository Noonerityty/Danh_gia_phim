db.createCollection("watchlist", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "movieId", "addedAt"],
      properties: {
        userId:     { bsonType: "objectId" },
        movieId:    { bsonType: "objectId" },
        movieTitle: { bsonType: "string" },
        posterUrl:  { bsonType: "string" },
        addedAt:    { bsonType: "date" }
      }
    }
  }
});