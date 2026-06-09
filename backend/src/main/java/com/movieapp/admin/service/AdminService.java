package com.movieapp.admin.service;

import java.time.Instant;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.movieapp.admin.dto.AdminUserResponse;
import com.movieapp.admin.dto.AdminReviewResponse;
import com.movieapp.admin.dto.UpdateRoleRequest;
import com.movieapp.user.model.User;
import com.movieapp.user.repository.UserRepository;
import com.movieapp.review.model.Review;
import com.movieapp.review.repository.ReviewRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;

    public AdminService(UserRepository userRepository, ReviewRepository reviewRepository) {
        this.userRepository = userRepository;
        this.reviewRepository = reviewRepository;
    }

    // get any user by id
    public AdminUserResponse getUserById(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return AdminUserResponse.fromUser(user);
    }

    // get all users
    public List<AdminUserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(AdminUserResponse::fromUser)
                .toList();
    }

    // update user role
    public AdminUserResponse updateRole(String id, UpdateRoleRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!request.role().equals("USER") && !request.role().equals("ADMIN")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role, must be USER or ADMIN");
        }

        user.setRole(request.role());
        userRepository.save(user);
        return AdminUserResponse.fromUser(user);
    }

    // disable user (soft delete)
    public void deactivateUser(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!user.getIsActive()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User is already inactive");
        }

        user.setIsActive(false);
        userRepository.save(user);
    }

    // re-enable user
    public void reactivateUser(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (user.getIsActive()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User is already active");
        }

        user.setIsActive(true);
        userRepository.save(user);
    }

    public List<AdminReviewResponse> getReviewsForMovieAdmin(String imdbId) {
        return reviewRepository.findByImdbIdOrderByCreatedAtDesc(imdbId)
                .stream()
                .map(AdminReviewResponse::fromReview)
                .toList();
    }

    public List<AdminReviewResponse> getReviewsByUserAdmin(String userId) {
        return reviewRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(AdminReviewResponse::fromReview)
                .toList();
    }

    public void restoreReview(String reviewId) {
        var reviewOpt = reviewRepository.findById(reviewId);
        if (reviewOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Review not found");
        }
        var review = reviewOpt.get();
        if (review.getIsActive()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Review is already active");
        }
        review.setIsActive(true);
        reviewRepository.save(review);
    }

    public void deleteReview(String reviewId) {
    Review review = reviewRepository.findById(reviewId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Review not found"));

    if (!review.getIsActive()) {
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Review is already deleted");
    }

    review.setIsActive(false);
    reviewRepository.save(review);
}
}
