package com.movieapp.watchlist.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import com.movieapp.watchlist.model.Watchlist;

public interface WatchlistRepository extends MongoRepository<Watchlist, String> {
    List<Watchlist> findByUserId(ObjectId userId);
    Optional<Watchlist> findByUserIdAndImdbId(ObjectId userId, String imdbId);
    void deleteByUserIdAndImdbId(ObjectId userId, String imdbId);
    long countByUserIdAndImdbId(ObjectId userId, String imdbId);
}
