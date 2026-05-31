db = db.getSiblingDB("movieapp_test");

load("/init/collections/favorites.collection.js");
load("/init/collections/genres.collection.js");
load("/init/collections/movies.collection.js");
load("/init/collections/notifications.collection.js");
load("/init/collections/persons.collection.js");
load("/init/collections/ratings.collection.js");
load("/init/collections/recommendations.collection.js");
load("/init/collections/reviews.collection.js");
load("/init/collections/users.collection.js");
load("/init/collections/watchHistory.collection.js");
load("/init/collections/watchlist.collection.js");

load("/init/indexes/favorites.index.js");
load("/init/indexes/genres.index.js");
load("/init/indexes/movies.index.js");
load("/init/indexes/notifications.index.js");
load("/init/indexes/persons.index.js");
load("/init/indexes/ratings.index.js");
load("/init/indexes/recommendations.index.js");
load("/init/indexes/reviews.index.js");
load("/init/indexes/users.index.js");
load("/init/indexes/watchHistory.index.js");
load("/init/indexes/watchlist.index.js");
