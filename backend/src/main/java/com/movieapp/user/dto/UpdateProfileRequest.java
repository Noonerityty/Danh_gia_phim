package com.movieapp.user.dto;

import java.util.List;

public record UpdateProfileRequest (
    String fullName,
    String bio,
    String avatarUrl,
    List<String> favoriteGenres,
    PreferencesRequest preferences
) {
    public record PreferencesRequest (
        String language,
        Boolean emailNotifications,
        Boolean pushNotifications
    ) {}

}