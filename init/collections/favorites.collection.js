db.createCollection("favorites", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "movieId", "addedAt"],
      properties: {
        userId:     { bsonType: "objectId" },
        movieId:    { bsonType: "objectId" },
        addedAt:    { bsonType: "date" }
      }
    }
  }
});