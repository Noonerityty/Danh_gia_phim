db.createCollection("ratings", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "movieId", "createdAt"],
      properties: {
        userId:    { bsonType: "objectId" },
        movieId:   { bsonType: "objectId" },
        score:     { bsonType: "double", minimum: 0, maximum: 10 },
        // reaction: 1=like, -1=dislike, 0=neutral
        reaction:  { bsonType: "int", enum: [-1, 0, 1] },
        createdAt: { bsonType: "date" }
      }
    }
  }
});