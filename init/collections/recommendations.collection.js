db.createCollection("recommendations", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "strategy", "generatedAt"],
      properties: {
        userId:    { bsonType: "objectId" },
        // strategy: COLLABORATIVE | CONTENT_BASED | TRENDING
        strategy:  { bsonType: "string", enum: ["COLLABORATIVE", "CONTENT_BASED", "TRENDING"] },
        // Mảng phim gợi ý với điểm relevance
        items: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["movieId", "score"],
            properties: {
              movieId:    { bsonType: "objectId" },
              movieTitle: { bsonType: "string" },
              posterUrl:  { bsonType: "string" },
              score:      { bsonType: "double" }
            }
          }
        },
        generatedAt: { bsonType: "date" }
      }
    }
  }
});