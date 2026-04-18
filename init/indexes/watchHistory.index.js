db.watchHistory.createIndex({ userId: 1, watchedAt: -1 }, { name: "idx_history_user_time" });
db.watchHistory.createIndex({ movieId: 1 },               { name: "idx_history_movie" });
