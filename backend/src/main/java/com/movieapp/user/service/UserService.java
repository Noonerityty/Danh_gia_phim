package com.movieapp.user.service;

import java.time.Instant;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.movieapp.user.dto.UserProfileResponse;
import com.movieapp.user.dto.UpdateProfileRequest;
import com.movieapp.user.model.User;
import com.movieapp.user.repository.UserRepository;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public UserProfileResponse getUserProfile(String userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        return UserProfileResponse.fromUser(user);
    }

    public UserProfileResponse updateProfile(String id, UpdateProfileRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        // get existing profile or create new one if null
        User.Profile profile = user.getProfile() != null ? user.getProfile() : new User.Profile();

        // only update fields that are non-null in the request (PATCH behaviour)
        if (request.fullName() != null)       profile.setFullName(request.fullName());
        if (request.bio() != null)            profile.setBio(request.bio());
        if (request.avatarUrl() != null)      profile.setAvatarUrl(request.avatarUrl());
        if (request.favoriteGenres() != null) profile.setFavoriteGenres(request.favoriteGenres());

        if (request.preferences() != null) {
            User.Preferences prefs = profile.getPreferences() != null
                    ? profile.getPreferences()
                    : new User.Preferences();

            if (request.preferences().language() != null)
                prefs.setLanguage(request.preferences().language());
            if (request.preferences().emailNotifications() != null)
                prefs.setEmailNotifications(request.preferences().emailNotifications());
            if (request.preferences().pushNotifications() != null)
                prefs.setPushNotifications(request.preferences().pushNotifications());

            profile.setPreferences(prefs);
        }

        profile.setUpdatedAt(Instant.now());
        user.setProfile(profile);
        userRepository.save(user);

        return UserProfileResponse.fromUser(user);
    }
}
