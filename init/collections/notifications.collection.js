db.createCollection("notifications", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "type", "message", "isRead", "createdAt"],
      properties: {
        userId:    { bsonType: "objectId" },
        movieId:   { bsonType: "objectId" },
        // type: NEW_RELEASE | RECOMMENDATION | SYSTEM
        type:      { bsonType: "string", enum: ["NEW_RELEASE", "RECOMMENDATION", "SYSTEM"] },
        message:   { bsonType: "string" },
        isRead:    { bsonType: "bool" },
        createdAt: { bsonType: "date" }
      }
    }
  }
});