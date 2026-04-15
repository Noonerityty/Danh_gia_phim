db.createCollection("watchHistory", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "movieId", "watchedAt"],
      properties: {
        userId:      { bsonType: "objectId" },
        movieId:     { bsonType: "objectId" },
        // Snapshot tiêu đề phim cho hiển thị nhanh
        movieTitle:  { bsonType: "string" },
        posterUrl:   { bsonType: "string" },
        progressPct: { bsonType: "int", minimum: 0, maximum: 100 },
        watchedAt:   { bsonType: "date" }
      }
    }
  }
});
