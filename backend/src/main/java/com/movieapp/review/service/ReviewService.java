package com.movieapp.review.service;

import java.time.Instant;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.movieapp.review.dto.CreateReviewRequest;
import com.movieapp.review.dto.ReviewResponse;
import com.movieapp.review.dto.UpdateReviewRequest;
import com.movieapp.review.model.Review;
import com.movieapp.review.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public ReviewResponse createReview(String userId, String username, CreateReviewRequest request) {
        reviewRepository.findByUserIdAndImdbId(userId, request.getImdbId()).ifPresent(existing -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already reviewed this movie");
        });

        Review review = new Review();
        review.setImdbId(request.getImdbId());
        review.setUserId(userId);
        review.setUsername(username);
        review.setContent(request.getContent());
        review.setRating(request.getRating());
        review.setCreatedAt(Instant.now());
        review.setUpdatedAt(Instant.now());

        return ReviewResponse.from(reviewRepository.save(review));
    }

    public List<ReviewResponse> getReviewsForMovie(String imdbId) {
        return reviewRepository.findByImdbIdOrderByCreatedAtDesc(imdbId)
                .stream()
                .map(ReviewResponse::from)
                .toList();
    }

    public List<ReviewResponse> getMyReviews(String userId) {
        return reviewRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(ReviewResponse::from)
                .toList();
    }

    public ReviewResponse updateReview(String reviewId, String userId, UpdateReviewRequest request) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Review not found"));

        if (!review.getUserId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only edit your own reviews");
        }

        review.setContent(request.getContent());
        review.setRating(request.getRating());
        review.setUpdatedAt(Instant.now());

        return ReviewResponse.from(reviewRepository.save(review));
    }

    public void deleteReview(String reviewId, String userId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Review not found"));

        if (!review.getUserId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own reviews");
        }

        reviewRepository.delete(review);
    }

    public boolean isReviewOwner(String reviewId, String userId) {
        return reviewRepository.findById(reviewId)
                .map(review -> review.getUserId().equals(userId))
                .orElse(false);
    }
}
