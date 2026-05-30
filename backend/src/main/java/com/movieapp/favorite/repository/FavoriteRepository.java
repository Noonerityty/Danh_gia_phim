package com.movieapp.favorite.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import com.movieapp.favorite.model.Favorite;

public interface FavoriteRepository extends MongoRepository<Favorite, String> {
    List<Favorite> findByUserId(ObjectId userId);
    Optional<Favorite> findByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
    void deleteByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
    long countByUserIdAndMovieId(ObjectId userId, ObjectId movieId);
}
