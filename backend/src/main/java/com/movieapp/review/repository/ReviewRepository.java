package com.movieapp.review.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.movieapp.review.model.Review;

public interface ReviewRepository extends MongoRepository<Review, String> {
    List<Review> findByImdbIdOrderByCreatedAtDesc(String imdbId);
    List<Review> findByUserIdOrderByCreatedAtDesc(String userId);
    Optional<Review> findByUserIdAndImdbId(String userId, String imdbId);
}
