package com.movieapp.admin.dto;
import java.time.Instant;
import com.movieapp.user.model.User;

public record AdminUserResponse(
    String id,
    String username,
    String email,
    String role,
    Boolean isActive,
    Instant createdAt,
    Instant updatedAt,
    User.Profile profile
) {
    public static AdminUserResponse fromUser(User user) {
        return new AdminUserResponse(
            user.getId(),
            user.getUsername(),
            user.getEmail(),
            user.getRole(),
            user.getIsActive(),
            user.getCreatedAt(),
            user.getUpdatedAt(),
            user.getProfile()
        );
    }
}
