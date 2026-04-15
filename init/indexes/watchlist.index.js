db.watchlist.createIndex(
  { userId: 1, movieId: 1 },
  { unique: true, name: "idx_watchlist_user_movie" }
);
db.watchlist.createIndex({ userId: 1, addedAt: -1 }, { name: "idx_watchlist_user_time" });
