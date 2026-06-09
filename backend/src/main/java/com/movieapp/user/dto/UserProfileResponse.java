package com.movieapp.user.dto;
import com.movieapp.user.model.User;

public record UserProfileResponse (
    String id,
    String username,
    String email,
    String role,
    User.Profile profile
) {

    public static UserProfileResponse fromUser(User user) {
        return new UserProfileResponse(user.getId(), user.getUsername(), user.getEmail(), user.getRole(), user.getProfile());
    }

}