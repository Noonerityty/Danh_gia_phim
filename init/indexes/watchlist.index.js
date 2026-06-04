db.watchlist.createIndex(
  { userId: 1, imdbId: 1 },
  { unique: true, name: "idx_watchlist_user_imdb" }
);
db.watchlist.createIndex({ userId: 1, addedAt: -1 }, { name: "idx_watchlist_user_time" });
