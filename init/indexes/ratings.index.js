db.ratings.createIndex(
  { userId: 1, movieId: 1 },
  { unique: true, name: "idx_ratings_user_movie" }
);
db.ratings.createIndex({ movieId: 1 }, { name: "idx_ratings_movie" });
db.ratings.createIndex({ userId: 1 },  { name: "idx_ratings_user" });
