db.recommendations.createIndex(
  { userId: 1, strategy: 1 },
  { unique: true, name: "idx_rec_user_strategy" }
);
// TTL: tự regenerate sau 24h
db.recommendations.createIndex(
  { generatedAt: 1 },
  { expireAfterSeconds: 86400, name: "idx_rec_ttl" }
);