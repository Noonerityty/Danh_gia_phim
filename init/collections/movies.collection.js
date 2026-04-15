db.createCollection("movies", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "releaseYear", "createdAt"],
      properties: {
        title:           { bsonType: "string", minLength: 1, maxLength: 255 },
        description:     { bsonType: "string" },
        releaseYear:     { bsonType: "int", minimum: 1888, maximum: 2100 },
        country:         { bsonType: "string" },
        durationMinutes: { bsonType: "int", minimum: 1 },
        posterUrl:       { bsonType: "string" },
        trailerUrl:      { bsonType: "string" },
        avgRating:       { bsonType: "double", minimum: 0, maximum: 10 },
        ratingCount:     { bsonType: "int" },
        viewCount:       { bsonType: "int" },
        createdAt:       { bsonType: "date" },
        updatedAt:       { bsonType: "date" },

        // Embedded arrays (thay cho bảng nối SQL)
        genres: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["genreId", "name"],
            properties: {
              genreId: { bsonType: "objectId" },
              name:    { bsonType: "string" },
              slug:    { bsonType: "string" }
            }
          }
        },
        cast: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["personId", "fullName", "role"],
            properties: {
              personId:      { bsonType: "objectId" },
              fullName:      { bsonType: "string" },
              role:          { bsonType: "string", enum: ["ACTOR", "DIRECTOR", "PRODUCER", "WRITER"] },
              characterName: { bsonType: "string" },
              photoUrl:      { bsonType: "string" }
            }
          }
        }
      }
    }
  },
  validationLevel: "moderate",
  validationAction: "warn"
});