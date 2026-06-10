package com.movieapp.admin.dto;

import java.time.Instant;

import com.movieapp.review.model.Review;

public record AdminReviewResponse(
    String id,
    String imdbId,
    String userId,
    String username,
    String content,
    int rating,
    Instant createdAt,
    Instant updatedAt,
    boolean isActive
) {
    public static AdminReviewResponse fromReview(Review review) {
        return new AdminReviewResponse(
                review.getId(),
                review.getImdbId(),
                review.getUserId(),
                review.getUsername(),
                review.getContent(),
                review.getRating(),
                review.getCreatedAt(),
                review.getUpdatedAt(),
                review.getIsActive()
        );
    }

}