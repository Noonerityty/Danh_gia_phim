db.favorites.createIndex(
  { userId: 1, movieId: 1 },
  { unique: true, name: "idx_favorites_user_movie" }
);
db.favorites.createIndex({ userId: 1, addedAt: -1 }, { name: "idx_favorites_user_time" });