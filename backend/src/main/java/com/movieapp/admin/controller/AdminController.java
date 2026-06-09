package com.movieapp.admin.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.movieapp.admin.dto.AdminUserResponse;
import com.movieapp.admin.dto.AdminReviewResponse;
import com.movieapp.admin.dto.UpdateRoleRequest;
import com.movieapp.admin.service.AdminService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    //User management endpoints
    @GetMapping("/users")
    public ResponseEntity<List<AdminUserResponse>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<AdminUserResponse> getUserById(@PathVariable String id) {
        return ResponseEntity.ok(adminService.getUserById(id));
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<AdminUserResponse> updateRole(
            @PathVariable String id,
            @Valid @RequestBody UpdateRoleRequest request) {
        return ResponseEntity.ok(adminService.updateRole(id, request));
    }

    @PatchMapping("/users/{id}/deactivate")
    public ResponseEntity<Void> deactivateUser(@PathVariable String id) {
        adminService.deactivateUser(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/users/{id}/reactivate")
    public ResponseEntity<Void> reactivateUser(@PathVariable String id) {
        adminService.reactivateUser(id);
        return ResponseEntity.ok().build();
    }

    // Review management endpoints
    @GetMapping("/reviews/movie/{imdbId}")
    public ResponseEntity<List<AdminReviewResponse>> getReviewsForMovie(@PathVariable String imdbId) {
        return ResponseEntity.ok(adminService.getReviewsForMovieAdmin(imdbId));
    }

    @GetMapping("/reviews/user/{userId}")
    public ResponseEntity<List<AdminReviewResponse>> getReviewsByUser(@PathVariable String userId) {
        return ResponseEntity.ok(adminService.getReviewsByUserAdmin(userId));
    }

    @PatchMapping("/reviews/{reviewId}/restore")
    public ResponseEntity<Void> restoreReview(@PathVariable String reviewId) {
        adminService.restoreReview(reviewId);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/reviews/{reviewId}/delete")
    public ResponseEntity<Void> deleteReview(@PathVariable String reviewId) {
        adminService.deleteReview(reviewId);
        return ResponseEntity.ok().build();
    }
}
