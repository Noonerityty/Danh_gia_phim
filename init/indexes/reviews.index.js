
db.reviews.createIndex({ movieId: 1, status: 1, createdAt: -1 }, { name: "idx_reviews_movie_approved" });
db.reviews.createIndex({ userId: 1 },  { name: "idx_reviews_user" });
db.reviews.createIndex({ status: 1 },  { name: "idx_reviews_status" }); // admin moderation
