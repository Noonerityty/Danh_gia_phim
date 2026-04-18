db.createCollection("persons", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["fullName"],
      properties: {
        fullName:  { bsonType: "string" },
        role:      { bsonType: "string", enum: ["ACTOR", "DIRECTOR", "PRODUCER", "WRITER"] },
        photoUrl:  { bsonType: "string" },
        bio:       { bsonType: "string" },
        birthDate: { bsonType: "date" },
        country:   { bsonType: "string" }
      }
    }
  }
});