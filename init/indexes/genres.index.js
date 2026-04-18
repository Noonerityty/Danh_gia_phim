db.genres.createIndex({ slug: 1 }, { unique: true, name: "idx_genres_slug" });
