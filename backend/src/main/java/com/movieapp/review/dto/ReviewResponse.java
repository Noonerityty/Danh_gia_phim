package com.movieapp.review.dto;

import java.time.Instant;

import com.movieapp.review.model.Review;

public class ReviewResponse {

    private String id;
    private String imdbId;
    private String userId;
    private String username;
    private String content;
    private int rating;
    private Instant createdAt;
    private Instant updatedAt;

    public static ReviewResponse from(Review review) {
        ReviewResponse r = new ReviewResponse();
        r.id = review.getId();
        r.imdbId = review.getImdbId();
        r.userId = review.getUserId();
        r.username = review.getUsername();
        r.content = review.getContent();
        r.rating = review.getRating();
        r.createdAt = review.getCreatedAt();
        r.updatedAt = review.getUpdatedAt();
        return r;
    }

    public String getId() { return id; }
    public String getImdbId() { return imdbId; }
    public String getUserId() { return userId; }
    public String getUsername() { return username; }
    public String getContent() { return content; }
    public int getRating() { return rating; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    public void setId(String id) { this.id = id; }
    public void setImdbId(String imdbId) { this.imdbId = imdbId; }
    public void setUserId(String userId) { this.userId = userId; }
    public void setUsername(String username) { this.username = username; }
    public void setContent(String content) { this.content = content; }
    public void setRating(int rating) { this.rating = rating; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
