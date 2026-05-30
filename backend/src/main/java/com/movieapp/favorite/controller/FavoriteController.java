package com.movieapp.favorite.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.movieapp.auth.security.UserPrincipal;
import com.movieapp.favorite.dto.AddToFavoriteRequest;
import com.movieapp.favorite.dto.IsFavoriteResponse;
import com.movieapp.favorite.dto.FavoriteItemDto;
import com.movieapp.favorite.service.FavoriteService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    private String getCurrentUserId() {
        var principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return principal.getId();
    }

    @PostMapping
    public ResponseEntity<Void> addToFavorites(@Valid @RequestBody AddToFavoriteRequest request) {
        String userId = getCurrentUserId();
        favoriteService.addToFavorites(userId, request.getMovieId());
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping("/{movieId}")
    public ResponseEntity<Void> removeFromFavorites(@PathVariable String movieId) {
        String userId = getCurrentUserId();
        favoriteService.removeFromFavorites(userId, movieId);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<FavoriteItemDto>> getFavorites() {
        String userId = getCurrentUserId();
        List<FavoriteItemDto> favorites = favoriteService.getUserFavorites(userId);
        return ResponseEntity.ok(favorites);
    }

    @GetMapping("/{movieId}")
    public ResponseEntity<IsFavoriteResponse> isFavorite(@PathVariable String movieId) {
        String userId = getCurrentUserId();
        boolean isFavorite = favoriteService.isFavorite(userId, movieId);
        return ResponseEntity.ok(new IsFavoriteResponse(isFavorite));
    }
}
