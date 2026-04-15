db.movies.createIndex({ title: "text", description: "text" }, { name: "idx_movies_fulltext" });
db.movies.createIndex({ releaseYear: 1 },  { name: "idx_movies_year" });
db.movies.createIndex({ avgRating: -1 },   { name: "idx_movies_rating_desc" });
db.movies.createIndex({ viewCount: -1 },   { name: "idx_movies_views_desc" });
db.movies.createIndex({ "genres.slug": 1 }, { name: "idx_movies_genre_slug" });
db.movies.createIndex({ country: 1 },      { name: "idx_movies_country" });
db.movies.createIndex({ createdAt: -1 },   { name: "idx_movies_created_desc" });
