db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "email", "passwordHash", "role", "createdAt"],
      properties: {
        username:     { bsonType: "string", minLength: 3, maxLength: 50 },
        email:        { bsonType: "string", pattern: "^.+@.+\\..+$" },
        passwordHash: { bsonType: "string" },
        role:         { bsonType: "string", enum: ["USER", "ADMIN"] },
        isActive:     { bsonType: "bool" },
        createdAt:    { bsonType: "date" },
        updatedAt:    { bsonType: "date" },
        // Embedded profile (denormalized for fast reads)
        profile: {
          bsonType: "object",
          properties: {
            fullName:       { bsonType: "string" },
            bio:            { bsonType: "string" },
            avatarUrl:      { bsonType: "string" },
            favoriteGenres: { bsonType: "array", items: { bsonType: "string" } },
            preferences: {
              bsonType: "object",
              properties: {
                language:           { bsonType: "string" },
                emailNotifications: { bsonType: "bool" },
                pushNotifications:  { bsonType: "bool" }
              }
            },
            updatedAt: { bsonType: "date" }
          }
        }
      }
    }
  },
  validationLevel: "moderate",
  validationAction: "warn"
});