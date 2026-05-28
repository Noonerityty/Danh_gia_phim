package com.movieapp.watchlist.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import com.movieapp.watchlist.model.Watchlist;

public interface WatchlistRepository extends MongoRepository<Watchlist, String> {
    List<Watchlist> findByUserId(ObjectId userId);
    Optional<Watchlist> findByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
    void deleteByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
    long countByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
}
