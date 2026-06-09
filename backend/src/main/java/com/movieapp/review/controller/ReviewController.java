package com.movieapp.review.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.movieapp.auth.security.UserPrincipal;
import com.movieapp.common.dto.PaginatedResponse;
import com.movieapp.review.dto.CreateReviewRequest;
import com.movieapp.review.dto.ReviewResponse;
import com.movieapp.review.dto.UpdateReviewRequest;
import com.movieapp.review.service.ReviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping
    public ResponseEntity<ReviewResponse> createReview(@Valid @RequestBody CreateReviewRequest request) {
        UserPrincipal principal = currentUser();
        ReviewResponse response = reviewService.createReview(principal.getId(), principal.getUsername(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/movie/{imdbId}")
    public ResponseEntity<PaginatedResponse<ReviewResponse>> getReviewsForMovie(@PathVariable String imdbId) {
        List<ReviewResponse> reviews = reviewService.getReviewsForMovie(imdbId);
        return ResponseEntity.ok(new PaginatedResponse<>(reviews, reviews.size()));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<PaginatedResponse<ReviewResponse>> getMyReviews() {
        List<ReviewResponse> reviews = reviewService.getMyReviews(currentUser().getId());
        return ResponseEntity.ok(new PaginatedResponse<>(reviews, reviews.size()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("@reviewService.isReviewOwner(#id, principal.id)")
    public ResponseEntity<ReviewResponse> updateReview(
            @PathVariable String id,
            @Valid @RequestBody UpdateReviewRequest request) {
        return ResponseEntity.ok(reviewService.updateReview(id, currentUser().getId(), request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or @reviewService.isReviewOwner(#id, principal.id)")
    public ResponseEntity<Void> deleteReview(@PathVariable String id, @AuthenticationPrincipal UserPrincipal principal) {
        reviewService.deleteReview(id, principal.getId());
        return ResponseEntity.noContent().build();
    }

    private UserPrincipal currentUser() {
        return (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    }
}
