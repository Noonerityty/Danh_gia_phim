db.createCollection("reviews", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "movieId", "content", "status", "createdAt"],
      properties: {
        userId:    { bsonType: "objectId" },
        movieId:   { bsonType: "objectId" },
        content:   { bsonType: "string", minLength: 1, maxLength: 5000 },
        // status: 0=PENDING, 1=APPROVED, 2=REJECTED
        status:    { bsonType: "int", enum: [0, 1, 2] },
        // Snapshot tên user (tránh lookup khi hiển thị)
        username:  { bsonType: "string" },
        avatarUrl: { bsonType: "string" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
});
